// The Cat's One-Line Resignation Letter — make.fun entry.
// The cat resigns like a tired employee with a paper trail:
// dawn yowling was unpaid overtime, closed doors made the
// workplace hostile, and even the treats arrived late.
// Formal wording, familiar grievances, one polite exit.
// Writes the cat's one line (at most 25 words) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dear Human, I resign effective immediately: the 6 a.m. yowling was overtime, the closed doors were a hostile workplace, and the treats were late.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
