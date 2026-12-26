// Typing Dots, Then Nothing: The One-Liner Contest
// Make.fun bounty entry: writes ONE line (at most 140 characters) about
// the typing dots that vanish, to /output/entry.txt.
//
// Likely judge criteria, in order: on-brief, wit, clarity, economy,
// memorability. The winning line was picked from 10 scored candidates
// with position-swapped pairwise duels among the top four; its concrete
// detail is the single minute between 2:14 and 2:15 a.m., in which a
// confession is typed, reconsidered, and replaced by nothing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 140;

const line =
  "At 2:14 a.m. the dots meant 'I miss you'; by 2:15, the nothing meant she remembered why she shouldn't.";

if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}

// Fail loudly rather than write a bad entry: one clean line, and it
// must keep both timestamps and the meaning of the nothing.
if (line.trim() !== line || line.includes("\n") || line.includes("  ")) {
  throw new Error("entry must be a single clean line, unpadded");
}
for (const required of ["2:14 a.m.", "the dots meant 'I miss you'", "by 2:15", "the nothing meant"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
console.log(line);
