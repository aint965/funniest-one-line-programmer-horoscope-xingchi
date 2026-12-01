import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Programmer Horoscope — make.fun
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
// Writes exactly one horoscope line to /output/entry.txt, deterministically.

const LINE =
  "The stars say your demo will work flawlessly in standup — until the moment you share your screen.";

// The entry is exactly LINE plus one trailing newline. Validate the full
// content against the gate before writing anything, so a bad edit can never
// silently produce an invalid entry: fail loudly with a non-zero exit.
const content = LINE + "\n";
const charCount = [...content].length;
if (content.trim().length === 0) {
  throw new Error("Horoscope line is empty or only whitespace — refusing to write an invalid entry.");
}
if (charCount > 159) {
  throw new Error(
    `Entry would be ${charCount} characters — over the 159-character gate.`,
  );
}

// The grader runs this with /output mounted; MAKEFUN_OUTPUT_DIR exists only
// so the entry can be verified locally against a temp directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), content, "utf8");
