// One Line, No Deadline Met — make.fun entry.
// Writes a single-line joke excusing a missed deadline to /output/entry.txt.
// Deterministic: the same line, byte for byte, on every run, from any directory.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I outsourced the deadline to my future self, and he's been ignoring my emails ever since.";

// The gate wants 1-200 characters of UTF-8 text, a single line, nothing else.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry line fails the 1-200 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
