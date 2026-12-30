#!/usr/bin/env node
/**
 * Lightens a viewer GLB without a visible change. Local files only, nothing is uploaded.
 *   npm run owner:glb-optimize -- <source.glb> <output.glb>
 * Needs Blender: VISTAIRE_USDZ_BLENDER, or "blender" on the PATH.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [source, output] = process.argv.slice(2);
if (!source?.endsWith(".glb") || !output?.endsWith(".glb") || resolve(source) === resolve(output)) {
  console.error("Usage: npm run owner:glb-optimize -- <source.glb> <output.glb>");
  process.exit(1);
}
const folder = mkdtempSync(join(tmpdir(), "vistaire-glb-"));
try {
  const metrics = join(folder, "metrics.json");
  const script = fileURLToPath(new URL("blender_usdz_lighten.py", import.meta.url));
  const result = spawnSync(
    process.env.VISTAIRE_USDZ_BLENDER || "blender",
    ["--background", "--factory-startup", "--python-exit-code", "1", "--python", script, "--",
      "--input", resolve(source), "--output", resolve(output), "--metrics", metrics],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
  );
  if (result.error || result.status !== 0) {
    throw new Error(result.error?.message ?? (result.stderr || result.stdout).trim().split("\n").slice(-3).join("\n"));
  }
  console.log(readFileSync(metrics, "utf8"));
} catch (error) {
  console.error(`GLB lightening failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  rmSync(folder, { recursive: true, force: true });
}
