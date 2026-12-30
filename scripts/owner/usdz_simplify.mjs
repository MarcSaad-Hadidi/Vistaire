#!/usr/bin/env node
/**
 * Simplifies one mesh for blender_usdz_lighten.py (a ratio of 1 keeps every triangle).
 *   node usdz_simplify.mjs <prefix> <ratio>
 * Reads <prefix>.p (positions), <prefix>.a (u, v, nx, ny, nz), <prefix>.l (1 for a
 * vertex to keep) and <prefix>.i (indices). Updates the positions and attributes of the kept vertices, then writes
 * the kept indices to <prefix>.o, in an order that USD compresses well.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";

const [prefix, ratio] = process.argv.slice(2);
const read = (extension, TypedArray) => {
  const bytes = readFileSync(`${prefix}.${extension}`);
  return new TypedArray(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
};

await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready]);
let indices = read("i", Uint32Array);
if (Number(ratio) < 1) {
  const positions = read("p", Float32Array);
  const attributes = read("a", Float32Array);
  // Moving the kept vertices to their best place, and letting open borders
  // collapse, keeps far more of the look for the same number of triangles.
  const [count] = MeshoptSimplifier.simplifyWithUpdate(
    indices,
    positions,
    3,
    attributes,
    5,
    [1, 1, 0.5, 0.5, 0.5],
    read("l", Uint8Array),
    Math.floor((indices.length * Number(ratio)) / 3) * 3,
    1
  );
  indices = indices.slice(0, count);
  for (let i = 2; i < attributes.length; i += 5) {
    const length = Math.hypot(attributes[i], attributes[i + 1], attributes[i + 2]) || 1;
    for (let axis = 0; axis < 3; axis += 1) attributes[i + axis] /= length;
  }
  writeFileSync(`${prefix}.p`, positions);
  writeFileSync(`${prefix}.a`, attributes);
}
// reorderMesh sorts the triangles in place and renumbers the vertices: undo the renumbering.
const [remap] = MeshoptEncoder.reorderMesh(indices, true, true);
const original = new Uint32Array(remap.length);
remap.forEach((renumbered, vertex) => {
  if (renumbered !== 0xffffffff) original[renumbered] = vertex;
});
writeFileSync(`${prefix}.o`, indices.map((vertex) => original[vertex]));
