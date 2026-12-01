// Sell Ice to a Penguin in One Line
// Writes the champion one-line pitch to /output/entry.txt.
// The pitch was selected by an internal head-to-head tournament over a
// pool of 12 candidates, judged against the competition rubric in RULES.txt
// (on-subject, funniest, most convincing, most original, best use of the
// 199-character budget). The winner sells ownership, not cold: the penguin
// already stands on ice, but has never OWNED any of it.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Sir, you're standing on the stuff, but have you ever OWNED it? This cube comes with a deed. Your floe, your rules.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);
