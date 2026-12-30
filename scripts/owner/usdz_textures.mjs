#!/usr/bin/env node
/**
 * Re-encodes USDZ textures as JPEG for blender_usdz_lighten.py.
 *   node usdz_textures.mjs <jobs.json>
 * Jobs: [{ input, output, quality, role: "color" | "normal" | "data" }]
 * Prints the outputs written: textures that JPEG cannot hold (alpha, 16 bits)
 * or that would not get lighter are left out.
 */
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const written = [];
for (const { input, output, quality, role } of JSON.parse(readFileSync(process.argv[2], "utf8"))) {
  const source = readFileSync(input);
  const image = sharp(source);
  const [{ depth }, { isOpaque }] = [await image.metadata(), await image.stats()];
  if (depth !== "uchar" || !isOpaque) continue;
  const encoded = await image
    .removeAlpha()
    .jpeg({
      quality,
      mozjpeg: true,
      // Quick Look decodes baseline JPEG fastest.
      progressive: false,
      optimiseScans: false,
      // Normal and roughness values must not bleed between channels.
      chromaSubsampling: role === "color" && quality < 90 ? "4:2:0" : "4:4:4"
    })
    .toBuffer();
  if (encoded.length >= source.length) continue;
  writeFileSync(output, encoded);
  written.push(output);
}
process.stdout.write(JSON.stringify(written));
