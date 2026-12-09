import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const excuse =
  "My smartwatch flagged the deadline as a health risk and locked my laptop until I'd had a glass of water and a little cry.";

writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
