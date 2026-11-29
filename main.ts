// The Daily Globe — Sunday 29 November 2026.
// Copies the pre-rendered entry.png beside this file to /output/entry.png.
// No network, no clock, no writes outside the output directory.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const here =
  import.meta.dirname || process.env.MAKEFUN_BOT_DIR || process.cwd();
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
const done = statSync(join(outDir, "entry.png"));
console.log(`wrote ${done.size} bytes to ${join(outDir, "entry.png")}`);
