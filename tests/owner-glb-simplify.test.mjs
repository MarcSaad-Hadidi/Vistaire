import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { Document, NodeIO } from "@gltf-transform/core";
import { EXTTextureWebP } from "@gltf-transform/extensions";
import sharp from "sharp";

// Two halves of a flat grid that share a border with a hairline gap, as Meshy exports them.
function tornGrid(size = 10) {
  const document = new Document();
  const buffer = document.createBuffer();
  const positions = [], normals = [], uvs = [], tangents = [], indices = [];
  for (const [start, shift] of [[0, 0], [size, 0.004]]) {
    const first = positions.length / 3;
    for (let x = 0; x <= size; x += 1) for (let z = 0; z <= 20; z += 1) {
      positions.push(start + x + (x === 0 ? shift : 0), 0, z);
      normals.push(0, 1, 0);
      uvs.push((start + x) / (2 * size), z / 20);
      tangents.push(1, 0, 0, 1);
    }
    for (let x = 0; x < size; x += 1) for (let z = 0; z < 20; z += 1) {
      const a = first + x * 21 + z;
      indices.push(a, a + 1, a + 21, a + 1, a + 22, a + 21);
    }
  }
  const accessor = (type, values) =>
    document.createAccessor().setType(type).setArray(new Float32Array(values)).setBuffer(buffer);
  const primitive = document.createPrimitive()
    .setAttribute("POSITION", accessor("VEC3", positions))
    .setAttribute("NORMAL", accessor("VEC3", normals))
    .setAttribute("TEXCOORD_0", accessor("VEC2", uvs))
    .setAttribute("TANGENT", accessor("VEC4", tangents))
    .setIndices(document.createAccessor().setType("SCALAR").setArray(new Uint32Array(indices)).setBuffer(buffer));
  document.createScene().addChild(document.createNode().setMesh(document.createMesh().addPrimitive(primitive)));
  return document;
}

test("GLB simplification gives raw textures the size and format of the menus, once", async (t) => {
  const folder = mkdtempSync(join(tmpdir(), "vistaire-glb-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const [source, once, twice] = ["source", "once", "twice"].map((name) => join(folder, `${name}.glb`));
  const io = new NodeIO().registerExtensions([EXTTextureWebP]);
  const document = tornGrid();
  const noise = { create: { width: 1536, height: 1536, channels: 3, background: "white", noise: { type: "gaussian", mean: 128, sigma: 20 } } };
  const texture = document.createTexture().setMimeType("image/png").setImage(await sharp(noise).png().toBuffer());
  document.getRoot().listMeshes()[0].listPrimitives()[0].setMaterial(document.createMaterial().setBaseColorTexture(texture));
  await io.write(source, document);

  const read = async (from, to) => {
    const result = spawnSync(process.execPath, ["scripts/owner/glb_simplify.mjs", from, to], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    return Buffer.from((await io.read(to)).getRoot().listTextures()[0].getImage());
  };
  const image = await read(source, once);
  const { format, width } = await sharp(image).metadata();
  assert.deepEqual([format, width], ["webp", 1024]);
  // A second encoding would only lose detail.
  assert.ok(image.equals(await read(once, twice)));
});

test("GLB simplification rounds more finely on request", async (t) => {
  const folder = mkdtempSync(join(tmpdir(), "vistaire-glb-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const [source, light, plain] = ["source", "light", "plain"].map((name) => join(folder, `${name}.glb`));
  const spots = join(folder, "spots.json");
  const io = new NodeIO();
  await io.write(source, tornGrid(200));
  await writeFile(spots, "[0]");
  for (const args of [[source, light, "1", spots, "fine"], [light, plain]]) {
    const result = spawnSync(process.execPath, ["scripts/owner/glb_simplify.mjs", ...args], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
  }
  // Every source point is a whole number on a side of 400: 11 bits move it by up to 0.1, 14 bits by 0.013.
  const x = (await io.read(plain)).getRoot().listMeshes()[0].listPrimitives()[0].getAttribute("POSITION").getArray();
  let moved = 0;
  for (let index = 0; index < x.length; index += 3) moved = Math.max(moved, Math.abs(x[index] - Math.round(x[index])));
  assert.ok(moved < 0.02, `moved by ${moved}`);
});

test("GLB simplification closes torn seams, drops stale tangents and writes Draco", async (t) => {
  const folder = mkdtempSync(join(tmpdir(), "vistaire-glb-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const [source, light, plain] = ["source", "light", "plain"].map((name) => join(folder, `${name}.glb`));
  const io = new NodeIO();
  await io.write(source, tornGrid());

  const run = (...args) => {
    const result = spawnSync(process.execPath, ["scripts/owner/glb_simplify.mjs", ...args], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  };
  const [before, after] = JSON.parse(run(source, light, "0.2"));
  assert.equal(before, 800);
  assert.ok(after > 0 && after <= 160, `${after} triangles`);
  await assert.rejects(io.read(light), /KHR_draco_mesh_compression/);

  // Without a ratio, the script writes the uncompressed copy that Blender renders.
  run(light, plain);
  const primitive = (await io.read(plain)).getRoot().listMeshes()[0].listPrimitives()[0];
  assert.deepEqual(primitive.listSemantics().sort(), ["NORMAL", "POSITION", "TEXCOORD_0"]);
  const position = primitive.getAttribute("POSITION");
  assert.ok(Math.abs(position.getMax([])[0] - 20) < 0.02 && Math.abs(position.getMin([])[0]) < 0.02);
  const middle = [];
  for (let index = 0; index < position.getCount(); index += 1) {
    const [x] = position.getElement(index, []);
    if (Math.abs(x - 10) < 0.02) middle.push(x);
  }
  assert.ok(new Set(middle).size <= 1, `seam still open: ${middle}`);
});
