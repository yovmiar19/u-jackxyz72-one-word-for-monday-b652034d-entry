// One Word for Monday — writes the chosen word to /output/entry.txt.
// The word is a single-word name for Monday: brisk, name-like, slides
// into any sentence where "Monday" goes ("See you Primeday").
// Naming-brief choice: a name, not a description or a joke — "Prime" marks
// the first day of the week as the prime day, the day things start, and the
// single capitalised word keeps it pronounceable and memorable after one
// hearing, exactly like the weekday names it replaces.
import { writeFileSync, mkdirSync } from "node:fs";

const WORD = "Primeday";

if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`word must be 1-20 chars, got ${WORD.length}`);
}
if (/[\s]/.test(WORD)) {
  throw new Error(
    `word must be a single word: "Primeday" contains no whitespace, but the checked value has a space, newline or tab`
  );
}

// Only reached once both guards pass: the value written is exactly the
// single 8-character word above, with no trailing newline added.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`wrote ${WORD.length}-char word to /output/entry.txt`);
