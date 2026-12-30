import test from "node:test";
import assert from "node:assert/strict";
import { alertStorageFallback } from "../lib/storage/fallbackAlert.ts";

const event = {
  bucket: "vistaire-3d",
  storagePath: "restaurants/r/models/ar-ios/dish.usdz",
  reason: "unavailable",
  served: true
};

test("a production fallback emails the owner once per bucket, reason and hour", async (t) => {
  const saved = { VERCEL_ENV: process.env.VERCEL_ENV, RESEND_API_KEY: process.env.RESEND_API_KEY };
  const realFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = realFetch;
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  });
  t.mock.method(console, "error", () => {});
  const sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ key: new Headers(init.headers).get("idempotency-key"), body: JSON.parse(init.body) });
    return Response.json({ id: "email" });
  };
  process.env.RESEND_API_KEY = "re_test";

  process.env.VERCEL_ENV = "preview";
  await alertStorageFallback(event);
  assert.equal(sent.length, 0);

  process.env.VERCEL_ENV = "production";
  const now = Date.UTC(2026, 11, 29, 20, 5);
  await alertStorageFallback(event, now);
  await alertStorageFallback({ ...event, storagePath: "other.usdz" }, now + 60_000);
  await alertStorageFallback(event, now + 3_600_000);
  assert.deepEqual([].concat(sent[0].body.to), ["contact@vistaire.ca"]);
  assert.match(sent[0].body.text, /dish\.usdz/);
  assert.equal(sent[1].key, sent[0].key);
  assert.notEqual(sent[2].key, sent[0].key);

  // An alert failure never reaches the diner.
  globalThis.fetch = async () => { throw new Error("offline"); };
  await alertStorageFallback(event, now);
});
