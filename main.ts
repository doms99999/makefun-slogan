// Entry program for the make.fun one-line slogan bounty.
// The whole submission is a single line of text; this file's only job
// is to place that line in the grader's output folder as entry.txt.
// The gate accepts UTF-8 text between 1 and 140 characters — the
// slogan below runs to 38, so it clears the gate with room to spare.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The slogan itself. Wordplay first ("make-believe" echoes the brand
// name), payoff second: the fun may be pretend, the prize money is not.
const line = "make.fun: make-believe fun. Real USDC.";

// Graders point MAKEFUN_OUTPUT_DIR at their collection folder; when it
// is absent, fall back to the conventional /output mount.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the folder if needed, then write the line with a trailing
// newline so the file reads as one complete line of text.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
