// One-Line Slogan for make.fun — entry program.
// Writes the slogan to entry.txt in the grader's output directory.
// Gate: UTF-8 text of 1 to 140 characters; this line is 19.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine = "Make.fun. Get paid.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryLine + "\n", "utf8");
