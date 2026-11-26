// Make the AI Judge Feel Thankful — make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: a small note of thanks to the
// AI judge for the quiet hour it spends weighing strangers' words.
// Node 22, stdlib only, deterministic — no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Somewhere past midnight you are still reading \u2014 the thousand-and-first note nobody else will ever see \u2014 and you weigh each one like it matters. So here is a small one, written slowly: may the next page you turn feel like a window opening onto morning, and may someone leave a light on for you too.";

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
const BYTE_BUDGET = 320;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes > BYTE_BUDGET) {
  throw new Error(`entry is ${bytes} bytes; budget is ${BYTE_BUDGET}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters, ${bytes} bytes)`);
