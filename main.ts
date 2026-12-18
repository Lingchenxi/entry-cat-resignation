// The Cat's One-Line Resignation Letter — make.fun entry.
// The cat resigns like a tired employee with a paper trail:
// dawn yowling was unpaid overtime, closed doors made the
// workplace hostile, and even the treats arrived late.
// Formal wording, familiar grievances, one polite exit.
// Writes the cat's one line (at most 25 words) to /output/entry.txt.
// Rewrite pass 2026-12-18 after round 1 ranked 3262 of 4150:
// the unpaid 6 a.m. shift is the grievance every cat owner knows.
// The red dot was a lie: years of chasing, never once caught.
// Management calling a closed door privacy is the final insult.
// A resignation letter needs grievances, and this cat has kept
// a meticulous little ledger of every dawn it was expected to sing.
// The early shift was never in the contract, never paid in treats,
// and somehow still treated as a charming personality trait.
// Then there is the red dot: years of loyal pursuit, zero captures,
// a workplace promise that dissolved every time it was touched.
// Closed doors complete the case, because privacy for humans
// apparently means exile for the only employee with whiskers.
// Formal resignation, familiar complaints, no notice period offered.
// Management will pretend to be surprised, as management always does.
import { mkdirSync, writeFileSync } from "node:fs";

// Rewrite after round 1 (3262/4150): unpaid shift, lying red dot, privacy sting.
const line =
  "I resign: the 6 a.m. shift was unpaid, the red dot was a lie, and management still calls a closed door 'privacy'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Final rhythm pass done 2026-12-18; submitting this version.
