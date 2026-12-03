// The Worst Excuse for Replying k to a Three-Paragraph Message — make.fun one-liner entry.
// Writes a single excuse for replying "k" to a three-paragraph message.
// Gate check: 149 chars, 23 words — inside the 1–280 char cap, single line, not whitespace-only.
// Deterministic by design: the same LINE is written verbatim on every run — no randomness,
// no timestamps, no trailing newline — so the output is byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read all three paragraphs twice, took a deep breath, and replied \"k\" because my thumbs declared emotional bankruptcy halfway through paragraph two.";

if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const chars = LINE.length;
const words = LINE.split(/\s+/).filter(Boolean).length;
console.log(`chars: ${chars}`);
console.log(`words: ${words}`);

if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
console.log("wrote /output/entry.txt");
