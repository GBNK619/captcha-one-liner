// CAPTCHA one-liner entry: writes a single line to entry.txt.
// Node 22, no dependencies. Run: MAKEFUN_OUTPUT_DIR=./output node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const LINE =
  "Select all images with a bicycle. You selected the wrong one. I am not angry. I am just disappointed, and also a robot.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(__dirname, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
