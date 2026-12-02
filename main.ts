// Sell Sunscreen to a Vampire — make.fun entry
// u-azazex-sell-sunscreen-to-a-vampire-77171bae
//
// The program writes one line to /output/entry.txt: a pitch that sells
// sunscreen to a vampire. The line is a fixed constant — fully
// deterministic, no randomness, no clock, no network, no input besides
// the output directory. It self-checks the competition gate (UTF-8 text,
// 1 to 199 characters, a single non-blank line) and fails loudly instead
// of shipping an invalid artifact.
//
// The pitch: a vampire who has survived stakes, silver and six centuries
// is still ended by one sunbeam — so SPF 100 is framed as the one
// immortality upgrade he never bought, daylight included.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "You've survived stakes, silver, and six centuries, vampire — don't let one sunbeam be what finally gets you. SPF 100: immortality, now with daylight included.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits, named so the rule is visible at the top of the file.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

// Gate check, kept apart from the write so the rule reads on its own:
// the line must be 1-199 characters, non-blank, and a single line.
function checkGate(line: string): number {
  const n = [...line].length;
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim() === "" || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single non-blank line");
  }
  return n;
}

const chars = checkGate(PITCH);

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (158, gate is 1-199).
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
// Read back and confirm the file holds exactly the checked line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== PITCH) {
  throw new Error("entry.txt does not match the checked line");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
