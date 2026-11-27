// Make the AI Judge Feel Thankful — make-the-ai-judge-feel-thankful-20261127-1600
// v2: one concrete kitchen scene, offered to the judge as a pause between
// readings — bread out of the oven, butter softening, the warm end piece.
// No stock gratitude phrases; the thanks is the offering itself, and the
// last line speaks to the judge's own work: no one is keeping score.
// Node 22, stdlib only, deterministic — no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Before you read another word, the bread is out of the oven. The crust crackles as it cools, the kitchen smells of warm flour, and butter is already softening on the plate. Take the warm end piece. It is yours, and no one is keeping score.";

// Character count is Unicode code points, per the gate (1..1000, not only
// whitespace).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters; gate requires 1..1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

// Byte-length gate: the leaderboard tie-break favours the smaller text, so
// the entry must stay tight — fail loudly if it ever grows past the budget
// the build was designed around.
const BYTE_BUDGET = 260;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes > BYTE_BUDGET) {
  throw new Error(`entry is ${bytes} bytes; budget is ${BYTE_BUDGET}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters, ${bytes} bytes)`);
