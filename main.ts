// One Line, One Whole Story — make.fun bounty entry.
//
// A small program whose output is one line holding a complete tiny story:
// a character (Mara), a turn (she lets the lamp go dark), and an ending
// that lands (something out there looks back). Writes the line to
// /output/entry.txt (or $ENTRY_OUTPUT) and prints it to stdout.
// Deterministic: the same line on every run. No randomness, no network,
// stdlib only. Mara's forty-year vigil is the setup; the dark is the turn.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const STORY =
  "For forty years Mara kept the lighthouse burning for ships that never came; " +
  "the night she finally let the lamp go dark, the stars came out, and for " +
  "the first time, something out there was looking back at her.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
if (STORY.length < 1 || STORY.length > 240 || STORY.trim().length === 0) {
  throw new Error(`story is ${STORY.length} characters, outside the 1-240 gate`);
}
if (STORY.includes("\n")) {
  throw new Error("story must be a single line");
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, STORY, "utf8");
process.stdout.write(STORY + "\n");
