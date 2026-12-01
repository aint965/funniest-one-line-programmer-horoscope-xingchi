import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Programmer Horoscope — make.fun
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
// Writes exactly one horoscope line to /output/entry.txt, deterministically.

const LINE =
  "The stars say your demo will work flawlessly in standup — until the moment you share your screen.";

// The grader runs this with /output mounted; MAKEFUN_OUTPUT_DIR exists only
// so the entry can be verified locally against a temp directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
