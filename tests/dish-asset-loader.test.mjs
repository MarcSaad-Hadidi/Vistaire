import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

const DIRECT = "https://3d.vistaire.ca/restaurants/r/models/web/";
let requests;
let loader;
let instance = 0;

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
const names = () => requests.map((request) => request.url.replace(DIRECT, ""));
const asset = (name) => ({ href: `/api/${name}`, directUrl: `${DIRECT}${name}` });

function answer(url, { ok = true, size = 1_000 } = {}) {
  const request = requests.find((entry) => entry.url === url && !entry.done);
  assert.ok(request, `no pending request for ${url}`);
  request.done = true;
  if (ok) request.resolve({ ok: true, blob: async () => ({ size }) });
  else request.reject(new Error("offline"));
  return settle().then(settle);
}

beforeEach(async () => {
  requests = [];
  globalThis.fetch = (url, init) =>
    new Promise((resolve, reject) => requests.push({ url, init, resolve, reject }));
  loader = await import(`../components/dish/dishAssetLoader.ts?${(instance += 1)}`);
});

test("warms visible dishes, then the next ones, one low-priority Cloudflare download at a time", async () => {
  loader.warmDishAssets([asset("a"), asset("b")], [asset("c")]);
  assert.deepEqual(names(), ["a"]);
  assert.equal(requests[0].init.priority, "low");
  await answer(`${DIRECT}a`);
  await answer(`${DIRECT}b`);
  assert.deepEqual(names(), ["a", "b", "c"]);
  await answer(`${DIRECT}c`);

  // Coming back to a dish, or hesitating between two, downloads nothing again.
  loader.warmDishAssets([asset("b")], [asset("a")]);
  await loader.loadDishAsset(asset("a"));
  assert.equal(requests.length, 3);
});

test("an opened dish starts at once, and warming waits for it", async () => {
  loader.warmDishAssets([asset("a"), asset("b")], []);
  const opened = loader.loadDishAsset(asset("z"));
  assert.deepEqual(names(), ["a", "z"]);
  assert.equal(requests[1].init.priority, "high");
  await answer(`${DIRECT}a`);
  assert.deepEqual(names(), ["a", "z"]);
  await answer(`${DIRECT}z`);
  await opened;
  assert.deepEqual(names(), ["a", "z", "b"]);
});

test("only an opened dish falls back to the site route when Cloudflare fails", async () => {
  loader.warmDishAssets([asset("a")], []);
  const opened = loader.loadDishAsset(asset("a"));
  await answer(`${DIRECT}a`, { ok: false });
  await answer(`${DIRECT}a`, { ok: false });
  await new Promise((resolve) => setTimeout(resolve, 700));
  await answer("/api/a");
  assert.equal((await opened).size, 1_000);

  loader.warmDishAssets([asset("b")], []);
  await answer(`${DIRECT}b`, { ok: false });
  await new Promise((resolve) => setTimeout(resolve, 700));
  assert.equal(names().includes("/api/b"), false);
});

test("the look-ahead stops at its data limit but visible dishes still load", async () => {
  loader.warmDishAssets([asset("a")], [asset("b")]);
  await answer(`${DIRECT}a`, { size: 30_000_000 });
  assert.deepEqual(names(), ["a"]);
  loader.warmDishAssets([asset("b")], []);
  assert.deepEqual(names(), ["a", "b"]);
});
