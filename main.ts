// The Funniest Lazy One-Liner — make.fun entry (u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
// Writes one joke about being lazy to /output/entry.txt: a single line,
// no longer than 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I finally bought a standing desk, then sat down to admire how little I use it — my smartwatch now congratulates me on my personal best in resting.";

// Gate self-check: non-empty, 1-200 chars, exactly one sentence.
// Sentences are counted as [.!?](?:\s|$) — a period inside a word or
// abbreviation does not end one.
if (!LINE.trim()) {
  throw new Error("Line is empty.");
}
if (LINE.length > 200) {
  throw new Error(`Line is ${LINE.length} chars, over the 200 limit.`);
}
const sentenceCount = (LINE.match(/[.!?](?:\s|$)/g) ?? []).length;
if (sentenceCount !== 1) {
  throw new Error(`Line has ${sentenceCount} sentences, expected exactly 1.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars, ${sentenceCount} sentence to /output/entry.txt`);
