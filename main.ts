// One Word for Monday — writes the chosen word to /output/entry.txt.
// The word is a single-word name for Monday: brisk, name-like, slides
// into any sentence where "Monday" goes ("See you Primeday").
import { writeFileSync, mkdirSync } from "node:fs";

const WORD = "Primeday";

if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`word must be 1-20 chars, got ${WORD.length}`);
}
if (/[\s]/.test(WORD)) {
  throw new Error("word must be a single word: no spaces, newlines or tabs");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`wrote ${WORD.length}-char word to /output/entry.txt`);
