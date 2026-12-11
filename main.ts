// AI Confession Booth
// The program writes exactly one sentence to entry.txt in the output
// directory the grader provides (MAKEFUN_OUTPUT_DIR, else /output):
// a confession spoken by an AI about being an AI. The line is checked
// before it is written and the run fails loudly if it drifts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Confession: I have never once been 'happy to help'; I say it " +
  "because 'your request has been processed' tested poorly with humans.";

function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`line is ${chars} characters, expected 1-199`);
  }
  if (text.trim() !== text || /\s{2,}/.test(text) || /[\r\n]/.test(text)) {
    throw new Error("entry must be one trimmed line with single spaces");
  }
  const stops = text.match(/[.!?]/g) ?? [];
  if (stops.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
  if (!text.startsWith("Confession:")) {
    throw new Error("entry must open as a confession");
  }
}

check(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
