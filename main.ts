// Cat Hotel Review: One Line, No Mercy — make.fun bounty entry.
//
// The entry is one line of at most 159 characters: the funniest review a
// cat would leave for the human who feeds it, written as if rating a
// hotel. This program writes that line to /output/entry.txt, where a
// sealed scorer checks it is 1-159 characters of UTF-8 text and a judge
// model compares it pairwise against the other entries, picking the review
// that is funnier, fresher and truer to a cat's voice.
//
// The line itself: one star — the bed was a laundry pile, room service
// arrived late, and the concierge kept calling the guest "kitty" like a
// tourist.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review. One line, no trailing newline in the file.
const REVIEW =
  "One star: the bed was a laundry pile, room service arrived late, and the concierge kept calling me 'kitty' like a tourist.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the review is one line, so it must hold no newline —
// a hotel review that wraps is a novel, and the cat does not write novels.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 159) {
    throw new Error(`Review must be 1-159 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Review must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(REVIEW);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW, "utf8");
  console.log(`Wrote ${[...REVIEW].length} characters to ${OUTPUT_PATH}`);
}

main();
