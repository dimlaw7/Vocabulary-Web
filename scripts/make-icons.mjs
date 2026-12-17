import sharp from "sharp";
import { mkdir } from "node:fs/promises";

await mkdir("public/icons", { recursive: true });

for (const size of [192, 512]) {
  // Keep the leaf inside the central 60% so "maskable" cropping is safe
  const inner = Math.round(size * 0.6);

  const leaf = await sharp("public/icon-leaf.png")
    .resize(inner, inner, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  await sharp({
    create: { width: size, height: size, channels: 4, background: "#eefbf5" },
  })
    .composite([{ input: leaf, gravity: "center" }])
    .png()
    .toFile(`public/icons/icon-${size}.png`);

  console.log(`Wrote public/icons/icon-${size}.png`);
}
