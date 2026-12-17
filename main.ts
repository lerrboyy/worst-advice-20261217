// One Line: The Worst Advice You Ever Actually Followed
// Writes the single confession line to the output entry file.

import {
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const LINE =
  "'Buy land, they're not making more,' Grandpa said, so I bought one square foot in Scotland and now pay $47 a year as Lord of a puddle.";

// The gate: UTF-8 text of 1 to 140 characters, not only white space.
// The brief adds: one line only, no second line.
function validateLine(line: string): void {
  const characters = [...line].length;
  if (characters < 1 || characters > 140) {
    throw new Error(`line must be 1-140 characters, got ${characters}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("line must not carry leading or trailing space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  validateLine(LINE);
  const directory = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(directory, { recursive: true });
  // Clear only the contents: the output directory itself may be a
  // grader mount point, so it is never removed.
  for (const entry of readdirSync(directory)) {
    rmSync(join(directory, entry), { recursive: true, force: true });
  }
  const entryPath = join(directory, "entry.txt");
  writeFileSync(entryPath, LINE, "utf8");
  // Read back and confirm the bytes on disk are exactly the line,
  // so a partial or transformed write fails loudly instead of
  // quietly entering something else.
  const written = readFileSync(entryPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the confession line");
  }
  validateLine(written);
}

main();
