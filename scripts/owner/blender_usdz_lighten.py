#!/usr/bin/env python3
"""Lightens a packaged runtime USDZ, or a GLB, without a visible change.

Runs inside Blender (`blender --background --python ... -- ...`). It stores each
vertex once instead of once per face corner, closes hairline seams, simplifies the
meshes, rounds values far below what the eye sees, and re-encodes the textures
(a GLB keeps its textures).
Each candidate is rendered from seven views and compared with the input. The lightest one that
passes the similarity limits is written to --output. If none does, nothing is.
"""

from __future__ import annotations

import argparse
import json
import math
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

import bpy  # type: ignore
import numpy as np  # type: ignore
from mathutils import Vector  # type: ignore
from mathutils.kdtree import KDTree  # type: ignore
from pxr import Sdf, Usd, UsdGeom, UsdShade, UsdUtils, Vt  # type: ignore

# Share of the triangles to keep: 31 steps of 8 %, so 5 renders find the limit.
RATIOS = tuple(round(1.08 ** (step - 30), 3) for step in range(31))
# Azimuth, elevation, distance. The views after the first four are close-ups.
VIEWS = (
    (30, 35, 2.3), (150, 25, 2.3), (270, 50, 2.3), (80, 12, 2.3),
    (40, 40, 1.15), (200, 30, 1.15), (90, 75, 1.2),
)
FAR_VIEWS = 4
# Limits checked by eye on 64 dishes.
MIN_VIEW_SIMILARITY = 0.99
MIN_CLOSE_UP_SIMILARITY = 0.965
# Pixels of a color the source does not have nearby: cracks and slivers, which similarity averages away.
# A clean USDZ dish reached 31. On GLB dishes, faint slivers were still visible at 20.
MAX_NEW_COLOR_PIXELS = {".usdz": 35, ".glb": 15}
# Border vertices closer than this share of the largest side are one seam (0.26 mm on a plate).
SEAM_GAP = 1e-3
# JPEG qualities to try for each role, lightest first. "data": roughness, metallic, occlusion.
TEXTURE_QUALITIES = {"data": (75, 80, 85, 92), "normal": (80, 85, 90, 96), "color": (80, 85, 90, 96)}
MIN_TEXTURE_SIMILARITY = 0.999
# Separates full from halved color resolution on real dishes.
MIN_CLOSE_UP_TEXTURE_SIMILARITY = 0.9975
# Steps kept per unit: 1/16384 of the largest side for positions.
POSITION_STEPS, UV_STEPS, NORMAL_STEPS = 2**14, 2**13, 2**7
RENDER_SIZE = 900


def snap(values, steps: float):
    """Rounds to a power-of-two step. Repeated values compress much better."""
    return (np.round(values.astype(np.float64) * steps) / steps).astype(np.float32)


def run_node(script: str, *args: str) -> str:
    return subprocess.run(
        ["node", str(Path(__file__).with_name(script)), *args],
        check=True,
        capture_output=True,
        text=True,
        timeout=120,
    ).stdout


def per_corner(values, indices, corner_count: int):
    """Returns one value per face corner, or None for another layout."""
    if len(values) == corner_count:
        return values
    if len(values) == int(indices.max()) + 1:
        return values[indices]
    return None


def read_mesh(prim: Usd.Prim):
    """Returns (uv name, positions, uvs, normals) per corner, or None when a rewrite could lose data."""
    mesh = UsdGeom.Mesh(prim)
    counts = np.array(mesh.GetFaceVertexCountsAttr().Get() or [])
    if len(counts) == 0 or (counts != 3).any() or UsdGeom.Subset.GetAllGeomSubsets(mesh):
        return None
    primvars = [
        item
        for item in UsdGeom.PrimvarsAPI(prim).GetPrimvarsWithAuthoredValues()
        if item.GetInterpolation() != UsdGeom.Tokens.constant
    ]
    if len(primvars) != 1 or primvars[0].GetTypeName() != Sdf.ValueTypeNames.TexCoord2fArray:
        return None
    positions = np.array(mesh.GetPointsAttr().Get(), dtype=np.float32)
    indices = np.array(mesh.GetFaceVertexIndicesAttr().Get(), dtype=np.int64)
    uvs = per_corner(np.array(primvars[0].ComputeFlattened(), dtype=np.float32), indices, len(indices))
    normals = mesh.GetNormalsAttr().Get()
    if normals:
        normals = per_corner(np.array(normals, dtype=np.float32), indices, len(indices))
    else:
        corners = positions[indices].reshape(-1, 3, 3)
        flat = np.cross(corners[:, 1] - corners[:, 0], corners[:, 2] - corners[:, 0])
        flat /= np.linalg.norm(flat, axis=1, keepdims=True) + 1e-12
        normals = np.repeat(flat, 3, axis=0).astype(np.float32)
    if uvs is None or normals is None:
        return None
    return primvars[0].GetPrimvarName(), positions[indices], uvs, normals


def close_seams(positions):
    """Joins border vertices that almost touch. The simplifier would pull such borders apart."""
    points, corners = np.unique(positions, axis=0, return_inverse=True)
    corners = corners.ravel()
    triangles = corners.reshape(-1, 3)
    edges = np.sort(np.concatenate([triangles[:, [0, 1]], triangles[:, [1, 2]], triangles[:, [2, 0]]]), axis=1)
    edges, uses = np.unique(edges, axis=0, return_counts=True)
    border = np.unique(edges[uses == 1])
    tree = KDTree(len(border))
    for index, vertex in enumerate(border):
        tree.insert(points[vertex], index)
    tree.balance()
    gap = SEAM_GAP * float(np.ptp(positions, axis=0).max())
    target = np.full(len(border), -1)
    for index, vertex in enumerate(border):
        if target[index] < 0:
            for _, near, _ in tree.find_range(points[vertex], gap):
                if target[near] < 0:
                    target[near] = index
    points[border] = points[border[target]]
    return points[corners]


def write_mesh(prim: Usd.Prim, uv_name: str, positions, uvs, normals, ratio: float, prefix: str) -> None:
    positions = close_seams(positions)
    key = np.c_[positions.view(np.int32), np.round(uvs * 65535), np.round(normals * 127)].astype(np.int64)
    _, first, indices = np.unique(key, axis=0, return_index=True, return_inverse=True)
    indices = indices.ravel().astype(np.uint32)
    positions[first].tofile(prefix + ".p")
    np.c_[uvs[first], normals[first]].astype(np.float32).tofile(prefix + ".a")
    indices.tofile(prefix + ".i")
    run_node("usdz_simplify.mjs", prefix, str(ratio))
    # Number the vertices by first use: consecutive indices compress best.
    kept, first_use, indices = np.unique(
        np.fromfile(prefix + ".o", np.uint32), return_index=True, return_inverse=True
    )
    order = np.argsort(first_use)
    rank = np.empty_like(order)
    rank[order] = np.arange(len(order))
    indices = rank[indices.ravel()]
    used = kept[order]
    # The simplifier may have moved the vertices.
    positions = np.fromfile(prefix + ".p", np.float32).reshape(-1, 3)[used]
    uvs, normals = np.split(np.fromfile(prefix + ".a", np.float32).reshape(-1, 5)[used], [2], axis=1)
    mesh = UsdGeom.Mesh(prim)
    size = float(np.ptp(positions, axis=0).max()) or 1.0
    position_steps = POSITION_STEPS / 2.0 ** math.floor(math.log2(size))
    mesh.GetPointsAttr().Set(Vt.Vec3fArray.FromNumpy(snap(positions, position_steps)))
    mesh.GetFaceVertexIndicesAttr().Set(Vt.IntArray.FromNumpy(indices.astype(np.int32)))
    mesh.GetFaceVertexCountsAttr().Set(Vt.IntArray.FromNumpy(np.full(len(indices) // 3, 3, np.int32)))
    mesh.CreateNormalsAttr().Set(Vt.Vec3fArray.FromNumpy(snap(normals, NORMAL_STEPS)))
    mesh.SetNormalsInterpolation(UsdGeom.Tokens.vertex)
    primvars = UsdGeom.PrimvarsAPI(prim)
    primvars.RemovePrimvar(uv_name)
    primvars.CreatePrimvar(uv_name, Sdf.ValueTypeNames.TexCoord2fArray, UsdGeom.Tokens.vertex).Set(
        Vt.Vec2fArray.FromNumpy(snap(uvs, UV_STEPS))
    )


def extract(package: Path, workspace: Path) -> Path:
    """Unpacks into a new folder and returns the root layer."""
    folder = Path(tempfile.mkdtemp(dir=workspace))
    with zipfile.ZipFile(package) as archive:
        archive.extractall(folder)
        return folder / archive.namelist()[0]


def package(stage: Usd.Stage, root: Path, output: Path) -> None:
    # Export drops the replaced arrays that Save would leave inside the binary layer.
    layer = root.with_name("lightened.usdc" if root.name != "lightened.usdc" else "lightened-textures.usdc")
    stage.GetRootLayer().Export(str(layer))
    if not UsdUtils.CreateNewUsdzPackage(str(layer), str(output)):
        raise RuntimeError("USDZ packaging failed.")


def build(source: Path, output: Path, ratio: float, workspace: Path) -> tuple[int, int]:
    """Writes the candidate and returns its triangle counts, or (0, 0) if no mesh can change."""
    if source.suffix == ".glb":
        before, after = json.loads(run_node("glb_simplify.mjs", str(source), str(output), str(ratio)))
        return before, after
    root = extract(source, workspace)
    stage = Usd.Stage.Open(str(root))
    before = after = 0
    for prim in [item for item in stage.Traverse() if item.IsA(UsdGeom.Mesh)]:
        data = read_mesh(prim)
        if data is None:
            continue
        before += len(data[1]) // 3
        write_mesh(prim, *data, ratio, str(root.with_name("mesh")))
        after += len(UsdGeom.Mesh(prim).GetFaceVertexCountsAttr().Get())
    if before:
        package(stage, root, output)
    return before, after


def texture_inputs(stage: Usd.Stage) -> list[tuple]:
    """Returns (file input, path, role) of each texture that a preview surface uses."""
    roles = {"diffuseColor": "color", "emissiveColor": "color", "normal": "normal"}
    found = {}
    for prim in stage.Traverse():
        surface = UsdShade.Shader(prim)
        if not surface or surface.GetShaderId() != "UsdPreviewSurface":
            continue
        for item in surface.GetInputs():
            for connection in item.GetConnectedSources()[0]:
                file_input = UsdShade.Shader(connection.source.GetPrim()).GetInput("file")
                asset = file_input.Get() if file_input else None
                if asset and asset.resolvedPath:
                    role = roles.get(item.GetBaseName(), "data")
                    found[file_input.GetAttr().GetPath()] = (file_input, Path(asset.resolvedPath), role)
    return list(found.values())


def retexture(source: Path, output: Path, quality: dict[str, int], workspace: Path) -> bool:
    """Writes a copy with lighter textures. Returns False when none can get lighter."""
    root = extract(source, workspace)
    stage = Usd.Stage.Open(str(root))
    inputs = texture_inputs(stage)
    # A texture shared by several roles keeps the strictest encoding.
    role_of = {}
    for _, path, role in inputs:
        role_of[path] = role if role_of.get(path, role) == role else "data"
    target = {path: path.with_name(f"{path.stem}-{index}.jpg") for index, path in enumerate(role_of)}
    jobs = [
        {"input": str(path), "output": str(target[path]), "quality": quality[role], "role": role}
        for path, role in role_of.items()
        if role in quality and path.suffix.lower() in {".png", ".jpg", ".jpeg"}
    ]
    jobs_path = root.with_name("textures.json")
    jobs_path.write_text(json.dumps(jobs), encoding="utf-8")
    written = set(json.loads(run_node("usdz_textures.mjs", str(jobs_path))))
    for file_input, path, _ in inputs:
        if str(target[path]) in written:
            file_input.Set(Sdf.AssetPath(target[path].relative_to(root.parent).as_posix()))
    if written:
        package(stage, root, output)
    return bool(written)


def render(path: Path, workspace: Path, frame=None):
    """Returns the RGB image of each view and the framing, which a candidate must reuse."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    if path.suffix == ".glb":
        plain = workspace / "plain.glb"  # Blender does not read every compression.
        run_node("glb_simplify.mjs", str(path), str(plain))
        bpy.ops.import_scene.gltf(filepath=str(plain))
    else:
        bpy.ops.wm.usd_import(filepath=str(path))
    scene = bpy.context.scene
    if frame is None:
        corners = [
            obj.matrix_world @ Vector(corner)
            for obj in scene.objects
            if obj.type == "MESH"
            for corner in obj.bound_box
        ]
        low, high = Vector(map(min, zip(*corners))), Vector(map(max, zip(*corners)))
        frame = ((low + high) / 2, (high - low).length / 2)
    center, radius = frame

    world = bpy.data.worlds.new("review")
    scene.world = world
    world.use_nodes = True
    background = world.node_tree.nodes["Background"]
    background.inputs[0].default_value = (0.8, 0.85, 1, 1)
    background.inputs[1].default_value = 0.6
    for energy, rotation in ((3.5, (0.7, 0.2, 0.5)), (1.5, (1.1, -0.3, -2))):
        light = bpy.data.lights.new("review", "SUN")
        light.energy = energy
        light.angle = 0.05
        lamp = bpy.data.objects.new("review", light)
        lamp.rotation_euler = rotation
        scene.collection.objects.link(lamp)
    camera_data = bpy.data.cameras.new("review")
    camera_data.angle = math.radians(50)
    camera_data.clip_start = radius / 100
    camera_data.clip_end = radius * 100
    camera = bpy.data.objects.new("review", camera_data)
    scene.collection.objects.link(camera)
    scene.camera = camera
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = scene.render.resolution_y = RENDER_SIZE
    scene.view_settings.view_transform = "Standard"
    scene.eevee.taa_render_samples = 32

    images = []
    for azimuth, elevation, distance in VIEWS:
        a, e = math.radians(azimuth), math.radians(elevation)
        direction = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)))
        camera.location = center + direction * radius * distance
        camera.rotation_euler = (-direction).to_track_quat("-Z", "Y").to_euler()
        scene.render.filepath = str(workspace / "view.png")
        bpy.ops.render.render(write_still=True)
        image = bpy.data.images.load(scene.render.filepath)
        pixels = np.empty(RENDER_SIZE * RENDER_SIZE * 4, np.float32)
        image.pixels.foreach_get(pixels)
        bpy.data.images.remove(image)
        images.append(pixels.reshape(RENDER_SIZE, RENDER_SIZE, 4)[..., :3])
    return images, frame


def similarity(a, b) -> float:
    """SSIM on 8 px blocks of each color channel, without the empty background. NaN (rejected) for a blank render."""

    def blocks(image):
        size = RENDER_SIZE // 8
        return image[: size * 8, : size * 8].reshape(size, 8, size, 8, 3).mean((1, 3))

    mean_a, mean_b = blocks(a), blocks(b)
    var_a, var_b = blocks(a * a) - mean_a**2, blocks(b * b) - mean_b**2
    covariance = blocks(a * b) - mean_a * mean_b
    score = ((2 * mean_a * mean_b + 1e-4) * (2 * covariance + 9e-4)) / (
        (mean_a**2 + mean_b**2 + 1e-4) * (var_a + var_b + 9e-4)
    )
    visible = (var_a > 1e-6) | (var_b > 1e-6)
    return float(score[visible].mean()) if visible.any() else float("nan")


def new_color_pixels(source, candidate) -> int:
    """Counts pixels much darker or lighter than every source pixel within 3 px."""
    low, high = source, source
    for axis in (0, 1):
        low = np.min([np.roll(low, shift, axis) for shift in range(-3, 4)], axis=0)
        high = np.max([np.roll(high, shift, axis) for shift in range(-3, 4)], axis=0)
    return int(((candidate < low - 0.2) | (candidate > high + 0.2)).any(-1).sum())


def lighten_geometry(source: Path, reference, frame, workspace: Path):
    """Returns the lightest candidate that looks like the source: (path, images, metrics), or None."""
    best = None
    low, high = 0, len(RATIOS) - 1
    while low <= high:
        middle = (low + high) // 2
        candidate = workspace / f"candidate-{middle}{source.suffix}"
        before, after = build(source, candidate, RATIOS[middle], workspace)
        if before == 0:
            return None
        images, _ = render(candidate, workspace, frame)
        scores = [similarity(a, b) for a, b in zip(reference, images)]
        new_colors = [new_color_pixels(a, b) for a, b in zip(reference, images)]
        if (
            all(score >= MIN_VIEW_SIMILARITY for score in scores[:FAR_VIEWS])
            and all(score >= MIN_CLOSE_UP_SIMILARITY for score in scores[FAR_VIEWS:])
            and max(new_colors) <= MAX_NEW_COLOR_PIXELS[source.suffix]
        ):
            metrics = {
                "ratio": RATIOS[middle],
                "trianglesBefore": before,
                "trianglesAfter": after,
                "similarity": [round(score, 4) for score in scores],
                "newColorPixels": new_colors,
            }
            best = (candidate, images, metrics)
            high = middle - 1
        else:
            low = middle + 1
    return best if best and best[0].stat().st_size < source.stat().st_size else None


def lighten_textures(source: Path, reference, frame, workspace: Path):
    """Returns (path, metrics) for the lightest textures that look the same, or None."""
    best = None
    chosen: dict[str, int] = {}
    size = source.stat().st_size
    for role, qualities in TEXTURE_QUALITIES.items():
        for quality in qualities:
            candidate = workspace / f"textures-{role}-{quality}.usdz"
            attempt = {**chosen, role: quality}
            if not retexture(source, candidate, attempt, workspace) or candidate.stat().st_size >= size:
                break  # A higher quality is only heavier.
            images, _ = render(candidate, workspace, frame)
            scores = [similarity(a, b) for a, b in zip(reference, images)]
            if all(score >= MIN_TEXTURE_SIMILARITY for score in scores[:FAR_VIEWS]) and all(
                score >= MIN_CLOSE_UP_TEXTURE_SIMILARITY for score in scores[FAR_VIEWS:]
            ):
                size = candidate.stat().st_size
                chosen = attempt
                best = candidate, {
                    "textureQualities": chosen,
                    "textureSimilarity": [round(score, 4) for score in scores],
                }
                break
    return best


def lighten(source: Path, output: Path) -> dict:
    with tempfile.TemporaryDirectory(prefix="vistaire-lighten-", ignore_cleanup_errors=True) as folder:
        workspace = Path(folder)
        images, frame = render(source, workspace)
        result = source
        metrics = {"trianglesBefore": 0, "trianglesAfter": 0}
        geometry = lighten_geometry(source, images, frame, workspace)
        if geometry:
            result, images, geometry_metrics = geometry
            metrics.update(geometry_metrics)
        textures = None if source.suffix == ".glb" else lighten_textures(result, images, frame, workspace)
        if textures:
            result = textures[0]
            metrics.update(textures[1])
        if result is source:
            return {"status": "skipped", "reason": "No lighter file keeps the look."}
        shutil.copyfile(result, output)
        return {
            "status": "done",
            **metrics,
            "bytesBefore": source.stat().st_size,
            "bytesAfter": output.stat().st_size,
        }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--metrics", type=Path, required=True)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1 :])
    args.metrics.write_text(json.dumps(lighten(args.input, args.output), indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
