#!/usr/bin/env python3
"""Lightens a packaged runtime USDZ, or a GLB, without a visible change.

Runs inside Blender (`blender --background --python ... -- ...`). It stores each
vertex once instead of once per face corner, closes hairline seams, simplifies the
meshes except where they break, rounds values far below what the eye sees, and
re-encodes the textures (glb_simplify.mjs handles those of a GLB).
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
from bisect import bisect_left
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import bpy  # type: ignore
import numpy as np  # type: ignore
from mathutils import Vector  # type: ignore
from mathutils.bvhtree import BVHTree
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
VIEW_ANGLE = 50
# Limits checked by eye on 64 dishes.
MIN_VIEW_SIMILARITY = 0.99
MIN_CLOSE_UP_SIMILARITY = 0.965
# Pixels of a color the source does not have nearby: cracks and slivers, which similarity averages away.
# Faint slivers were still visible at 20. A dish with tiny cracks of its own reaches 20 to 31 without any
# simplification, as scattered pixels: accepted once the repairs are used up.
CLEAN_NEW_COLOR_PIXELS = 15
MAX_NEW_COLOR_PIXELS = 35
# Candidates to build for one share of the triangles, each protecting what broke in the previous ones.
REPAIRS = 4
# Border vertices closer than this share of the largest side are one seam (0.26 mm on a plate).
SEAM_GAP = 1e-3
# Share of the largest side to keep unchanged around a spot that broke.
SPOT_REACH = 0.01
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


def unique_rows(rows):
    """Same as np.unique(axis=0) with the first index and the inverse, in another order and far faster."""
    rows = np.ascontiguousarray(rows)
    keys = rows.view(np.dtype((np.void, rows.itemsize * rows.shape[1]))).ravel()
    _, first, inverse = np.unique(keys, return_index=True, return_inverse=True)
    return first, inverse.ravel()


def close_seams(positions):
    """Joins border vertices that almost touch. The simplifier would pull such borders apart."""
    positions = positions + 0.0  # -0.0 and 0.0 are the same place.
    first, corners = unique_rows(positions)
    points = positions[first]
    triangles = corners.reshape(-1, 3)
    edges = np.sort(np.concatenate([triangles[:, [0, 1]], triangles[:, [1, 2]], triangles[:, [2, 0]]]), axis=1)
    edges, uses = np.unique(edges @ [len(points), 1], return_counts=True)
    border = np.unique(np.divmod(edges[uses == 1], len(points)))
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


def weld(positions, uvs, normals):
    """Returns the positions, the other values and the indices with each vertex stored once."""
    positions = close_seams(positions)
    key = np.c_[positions.view(np.int32), np.round(uvs * 65535), np.round(normals * 127)].astype(np.int64)
    first, indices = unique_rows(key)
    return positions[first], np.c_[uvs[first], normals[first]].astype(np.float32), indices.astype(np.uint32)


def near_spots(positions, spots):
    """Returns 1 for each vertex close to a spot where a previous candidate broke, else 0."""
    near = np.zeros(len(positions), np.uint8)
    reach = SPOT_REACH * float(np.ptp(positions, axis=0).max())
    for spot in spots:
        near |= (((positions - np.float32(spot)) ** 2).sum(1) < reach**2).astype(np.uint8)
    return near


def write_mesh(prim: Usd.Prim, uv_name: str, welded, ratio: float, spots, prefix: str) -> None:
    for values, suffix in zip((*welded, near_spots(welded[0], spots)), (".p", ".a", ".i", ".l")):
        values.tofile(prefix + suffix)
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


def prepare(source: Path, workspace: Path, fine: bool):
    """Returns what every candidate shares: the source GLB and its rounding, or the USD stage with its welded meshes."""
    if source.suffix == ".glb":
        return source, fine
    root = extract(source, workspace)
    stage = Usd.Stage.Open(str(root))
    meshes = []
    for prim in [item for item in stage.Traverse() if item.IsA(UsdGeom.Mesh)]:
        data = read_mesh(prim)
        if data is not None:
            meshes.append((prim, data[0], weld(*data[1:])))
    return stage, root, meshes


def build(prepared, output: Path, ratio: float, spots) -> tuple[int, int]:
    """Writes the candidate and returns its triangle counts, or (0, 0) if no mesh can change."""
    if len(prepared) == 2:
        source, fine = prepared
        spots_path = output.with_suffix(".json")
        spots_path.write_text(json.dumps([SPOT_REACH, *spots]), encoding="utf-8")
        before, after = json.loads(
            run_node(
                "glb_simplify.mjs", str(source), str(output), str(ratio), str(spots_path), *(["fine"] if fine else [])
            )
        )
        return before, after
    stage, root, meshes = prepared
    before = after = 0
    for prim, uv_name, welded in meshes:
        before += len(welded[2]) // 3
        write_mesh(prim, uv_name, welded, ratio, spots, str(root.with_name("mesh")))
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


def view_direction(azimuth: float, elevation: float):
    a, e = math.radians(azimuth), math.radians(elevation)
    return Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)))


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
    camera_data.angle = math.radians(VIEW_ANGLE)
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
        direction = view_direction(azimuth, elevation)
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


def new_colors(source, candidate):
    """Marks pixels much darker or lighter than every source pixel within 3 px."""
    low, high = source, source
    for axis in (0, 1):
        low = np.min([np.roll(low, shift, axis) for shift in range(-3, 4)], axis=0)
        high = np.max([np.roll(high, shift, axis) for shift in range(-3, 4)], axis=0)
    return ((candidate < low - 0.2) | (candidate > high + 0.2)).any(-1)


def read_surface():
    """Returns the triangles of the scene for ray casts, their corners, and the vertices in mesh coordinates."""
    vertices, places, triangles = [], [], []
    for obj in [item for item in bpy.context.scene.objects if item.type == "MESH"]:
        obj.data.calc_loop_triangles()
        triangles += [[len(vertices) + index for index in item.vertices] for item in obj.data.loop_triangles]
        vertices += [vertex.co.to_tuple() for vertex in obj.data.vertices]
        places += [obj.matrix_world @ vertex.co for vertex in obj.data.vertices]
    return BVHTree.FromPolygons(places, triangles), triangles, vertices


def broken_spots(marks, frame, surface) -> list:
    """Returns the source vertices, in mesh coordinates, around what the marked pixels of the scene show."""
    tree, triangles, vertices = surface
    center, radius = frame
    scene = bpy.context.scene
    depsgraph = bpy.context.evaluated_depsgraph_get()
    spread = math.tan(math.radians(VIEW_ANGLE / 2))
    spots = set()
    for (azimuth, elevation, distance), marked in zip(VIEWS, marks):
        direction = view_direction(azimuth, elevation)
        turn = (-direction).to_track_quat("-Z", "Y")
        for row, column in np.argwhere(marked)[::2]:
            x, y = ((2 * value + 1) / RENDER_SIZE - 1 for value in (column, row))
            ray = turn @ Vector((x * spread, y * spread, -1)).normalized()
            eye = center + direction * radius * distance
            # Behind a crack lies another surface: also look at what the source has there.
            found = [tree.ray_cast(eye, ray)[2]]
            hit, place, *_ = scene.ray_cast(depsgraph, eye, ray)
            if hit:
                found.append(tree.find_nearest(place)[2])
            spots.update(vertices[corner] for index in found if index is not None for corner in triangles[index])
    return list(spots)


def compare(measure, reference, images) -> list:
    """Measures the views at the same time: numpy leaves the other threads free."""
    with ThreadPoolExecutor(4) as pool:
        return list(pool.map(measure, reference, images))


def lighten_geometry(source: Path, reference, frame, workspace: Path, fine: bool = False):
    """Returns the lightest candidate that looks like the source, the current scene: (path, metrics), or None."""
    surface = read_surface()
    prepared = prepare(source, workspace, fine)

    def attempt(step: int, spots):
        """Returns (looks similar, new color pixels, broken spots, result) for one share of the triangles."""
        candidate = workspace / f"candidate-{step}{source.suffix}"
        before, after = build(prepared, candidate, RATIOS[step], spots)
        if before == 0:
            return False, 0, [], None
        images, _ = render(candidate, workspace, frame)
        scores = compare(similarity, reference, images)
        similar = all(score >= MIN_VIEW_SIMILARITY for score in scores[:FAR_VIEWS]) and all(
            score >= MIN_CLOSE_UP_SIMILARITY for score in scores[FAR_VIEWS:]
        )
        marks = compare(new_colors, reference, images)
        counts = [int(marked.sum()) for marked in marks]
        metrics = {
            "ratio": RATIOS[step],
            "trianglesBefore": before,
            "trianglesAfter": after,
            "similarity": [round(score, 4) for score in scores],
            "newColorPixels": counts,
        }
        broken = broken_spots(marks, frame, surface) if similar and max(counts) > CLEAN_NEW_COLOR_PIXELS else []
        return similar, max(counts), broken, (candidate, metrics)

    # Similarity grows with the triangles, so halving finds its limit. What breaks there is then protected.
    tried = {}

    def is_similar(step: int) -> bool:
        tried[step] = attempt(step, [])
        return tried[step][0]

    first = bisect_left(range(len(RATIOS)), True, key=is_similar)
    spots = []
    for step in range(first, len(RATIOS)):
        for limit in [CLEAN_NEW_COLOR_PIXELS] * (REPAIRS - 1) + [MAX_NEW_COLOR_PIXELS]:
            similar, pixels, broken, result = (step == first and tried.pop(step, None)) or attempt(step, spots)
            if similar and pixels <= limit:
                return result if result[0].stat().st_size < source.stat().st_size else None
            if not broken:
                break
            spots += broken
    return None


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
            scores = compare(similarity, reference, images)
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
        if geometry is None and source.suffix == ".glb":
            # The usual rounding shows on the small triangles of a raw export.
            render(source, workspace)
            geometry = lighten_geometry(source, images, frame, workspace, fine=True)
        if geometry:
            result, geometry_metrics = geometry
            metrics.update(geometry_metrics)
            images, _ = render(result, workspace, frame)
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
