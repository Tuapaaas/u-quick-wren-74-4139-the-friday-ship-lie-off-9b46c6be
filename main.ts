// The Friday Ship Lie-Off
// Writes ONE original joke line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line: the most convincing lie a developer tells themselves right before
// shipping on a Friday — as it would arrive in a release-day chat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie: weekend traffic is so low that production doubles as staging.
const LINE =
  "I shipped it Friday at 5pm because weekend traffic is so low, production is basically staging with fewer witnesses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Validate: 1-140 code points, not only whitespace, and a single line
// (no embedded newline — the gate reads the file as exactly one line).
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  console.error(`Line must be 1-140 characters, got ${chars}.`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("Line must not be only whitespace.");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("Line must not contain a newline.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate reads the file exactly as written.
writeFileSync(outFile, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outFile}`);
