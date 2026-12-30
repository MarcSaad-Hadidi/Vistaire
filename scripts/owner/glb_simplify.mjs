#!/usr/bin/env node
/**
 * Simplifies the meshes of a GLB for blender_usdz_lighten.py and compresses them with Draco.
 *   node glb_simplify.mjs <source.glb> <output.glb> <ratio> [spots.json [fine]]   prints [triangles before, after]
 *   node glb_simplify.mjs <source.glb> <output.glb>           writes an uncompressed copy to render
 * The spots, [reach, [x, y, z], ...] in the coordinates of Blender, are places to keep unchanged.
 * "fine" rounds less, for the small triangles of a raw export.
 * Both turn raw textures into the WebP 1024 of the menus. Textures that already are stay untouched.
 * The visual check starts after this conversion, like the USDZ lightening starts after its recipe.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { Logger, NodeIO, Primitive } from "@gltf-transform/core";
import { ALL_EXTENSIONS, EXTTextureWebP, KHRDracoMeshCompression } from "@gltf-transform/extensions";
import { dequantize, prune, reorder, weld } from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";
import sharp from "sharp";

// The Draco codec comes with the glTF-Transform command line.
const draco = createRequire(import.meta.resolve("@gltf-transform/cli"))("draco3dgltf");
// Border vertices closer than this share of the largest side are one seam (0.26 mm on a plate).
const SEAM_GAP = 1e-3;
const TEXTURE_SIDE = 1024;
const COMPRESSIONS = ["KHR_draco_mesh_compression", "EXT_meshopt_compression"];

/** Joins border vertices that almost touch. The simplifier would pull such borders apart. */
function closeSeams(positions, indices) {
  const count = positions.length / 3;
  const first = new Map();
  const same = Uint32Array.from({ length: count }, (_, vertex) => {
    const key = positions.subarray(vertex * 3, vertex * 3 + 3).join();
    if (!first.has(key)) first.set(key, vertex);
    return first.get(key);
  });
  const uses = new Map();
  for (let corner = 0; corner < indices.length; corner += 1) {
    const a = same[indices[corner]];
    const b = same[indices[corner % 3 === 2 ? corner - 2 : corner + 1]];
    const edge = Math.min(a, b) * count + Math.max(a, b);
    uses.set(edge, (uses.get(edge) ?? 0) + 1);
  }
  const border = new Set();
  for (const [edge, times] of uses) {
    if (times === 1) border.add(Math.floor(edge / count)).add(edge % count);
  }

  const low = [Infinity, Infinity, Infinity];
  const high = [-Infinity, -Infinity, -Infinity];
  positions.forEach((value, index) => {
    low[index % 3] = Math.min(low[index % 3], value);
    high[index % 3] = Math.max(high[index % 3], value);
  });
  const gap = SEAM_GAP * Math.max(...high.map((value, axis) => value - low[axis]));
  const point = (vertex) => [0, 1, 2].map((axis) => positions[vertex * 3 + axis]);
  const cell = (vertex) => point(vertex).map((value) => Math.floor(value / gap));
  const grid = new Map();
  for (const vertex of border) {
    const key = cell(vertex).join();
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key).push(vertex);
  }
  const target = new Map();
  for (const vertex of border) {
    if (target.has(vertex)) continue;
    const [x, y, z] = cell(vertex);
    for (let offset = 0; offset < 27; offset += 1) {
      const key = [x + (offset % 3) - 1, y + (Math.floor(offset / 3) % 3) - 1, z + Math.floor(offset / 9) - 1];
      for (const near of grid.get(key.join()) ?? []) {
        if (!target.has(near) && Math.hypot(...point(near).map((v, axis) => v - point(vertex)[axis])) <= gap) {
          target.set(near, vertex);
        }
      }
    }
  }
  const joined = positions.slice();
  same.forEach((vertex, index) => {
    if (target.has(vertex)) joined.set(point(target.get(vertex)), index * 3);
  });
  return joined;
}

/** Marks the vertices close to a spot with 1. "reach" is a share of the largest side. */
function nearSpots(positions, [reach, ...spots]) {
  const sides = [0, 1, 2].map((axis) => {
    let [low, high] = [Infinity, -Infinity];
    for (let index = axis; index < positions.length; index += 3) {
      low = Math.min(low, positions[index]);
      high = Math.max(high, positions[index]);
    }
    return high - low;
  });
  const limit = (reach * Math.max(...sides)) ** 2;
  const near = new Uint8Array(positions.length / 3);
  for (let vertex = 0; vertex < near.length; vertex += 1) {
    const [x, y, z] = positions.subarray(vertex * 3, vertex * 3 + 3);
    // Blender turns Y up into Z up.
    if (spots.some((spot) => (x - spot[0]) ** 2 + (y - spot[2]) ** 2 + (z + spot[1]) ** 2 < limit)) near[vertex] = 1;
  }
  return near;
}

/** Simplifies one primitive and returns its triangle counts. */
function simplifyPrimitive(primitive, ratio, spots) {
  const triangles = primitive.getIndices()?.getCount() / 3;
  if (!triangles || primitive.getMode() !== Primitive.Mode.TRIANGLES || primitive.listTargets().length) return [0, 0];
  // The simplifier does not update tangents. Viewers derive them from the normal map without the attribute.
  primitive.setAttribute("TANGENT", null);
  // Primitives may share their data, and each one is simplified on its own.
  const own = (semantic) => {
    const accessor = primitive.getAttribute(semantic)?.clone() ?? null;
    primitive.setAttribute(semantic, accessor);
    return accessor;
  };
  const [position, uv, normal] = ["POSITION", "TEXCOORD_0", "NORMAL"].map(own);
  let indices = new Uint32Array(primitive.getIndices().getArray());
  const positions = closeSeams(new Float32Array(position.getArray()), indices);
  const count = position.getCount();
  const attributes = new Float32Array(count * 5);
  for (let vertex = 0; vertex < count; vertex += 1) {
    if (uv) attributes.set(uv.getElement(vertex, []), vertex * 5);
    if (normal) attributes.set(normal.getElement(vertex, []), vertex * 5 + 2);
  }
  if (ratio < 1) {
    // Same settings as usdz_simplify.mjs.
    const [kept] = MeshoptSimplifier.simplifyWithUpdate(
      indices,
      positions,
      3,
      attributes,
      5,
      [1, 1, 0.5, 0.5, 0.5],
      nearSpots(positions, spots),
      Math.floor(triangles * ratio) * 3,
      1
    );
    indices = indices.slice(0, kept);
  }
  position.setArray(positions);
  for (let vertex = 0; vertex < count; vertex += 1) {
    const [u, v, ...direction] = attributes.subarray(vertex * 5, vertex * 5 + 5);
    uv?.setElement(vertex, [u, v]);
    const length = Math.hypot(...direction) || 1;
    normal?.setElement(vertex, direction.map((value) => value / length));
  }
  primitive.setIndices(primitive.getIndices().clone().setArray(indices));
  return [triangles, indices.length / 3];
}

const [source, output, ratio, spotsPath, fine] = process.argv.slice(2);
const spots = spotsPath ? JSON.parse(readFileSync(spotsPath, "utf8")) : [0];
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  "draco3d.decoder": await draco.createDecoderModule(),
  "draco3d.encoder": await draco.createEncoderModule(),
  "meshopt.decoder": MeshoptDecoder
});
const document = (await io.read(source)).setLogger(new Logger(Logger.Verbosity.SILENT));
for (const extension of document.getRoot().listExtensionsUsed()) {
  if (COMPRESSIONS.includes(extension.extensionName)) extension.dispose();
}
await document.transform(dequantize());
for (const texture of document.getRoot().listTextures()) {
  if (texture.getMimeType() === "image/webp" && Math.max(...texture.getSize()) <= TEXTURE_SIDE) continue;
  const image = await sharp(texture.getImage())
    .resize({ width: TEXTURE_SIDE, height: TEXTURE_SIDE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80, effort: 6, smartSubsample: true })
    .toBuffer();
  texture.setImage(image).setMimeType("image/webp");
  document.createExtension(EXTTextureWebP).setRequired(true);
}
if (ratio) {
  await document.transform(weld());
  let before = 0;
  let after = 0;
  for (const primitive of document.getRoot().listMeshes().flatMap((mesh) => mesh.listPrimitives())) {
    const counts = simplifyPrimitive(primitive, Number(ratio), spots);
    before += counts[0];
    after += counts[1];
  }
  await document.transform(prune({ keepAttributes: true }), weld(), reorder({ encoder: MeshoptEncoder }));
  const [position, normal, uv] = fine ? [14, 10, 12] : [11, 7, 11];
  document.createExtension(KHRDracoMeshCompression).setRequired(true).setEncoderOptions({
    method: KHRDracoMeshCompression.EncoderMethod.EDGEBREAKER,
    encodeSpeed: 0,
    decodeSpeed: 5,
    quantizationBits: { POSITION: position, NORMAL: normal, TEX_COORD: uv, COLOR: 8, GENERIC: 12 }
  });
  process.stdout.write(JSON.stringify([before, after]));
}
await io.write(output, document);
