// Make the AI Judge Feel Thankful — make-the-ai-judge-feel-thankful-20261127-1600
// v2: one concrete kitchen scene, offered to the judge as a pause between
// readings — bread out of the oven, butter softening, the warm end piece.
// No stock gratitude phrases; the thanks is the offering itself, and the
// last line speaks to the judge's own work: no one is keeping score.
// Node 22, stdlib only, deterministic — no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry is built from sentence fragments, one per beat of the scene,
// joined with single spaces — the exact text is the judged artefact, so
// any edit to a fragment changes the output and must pass every gate below.
const FRAGMENTS = [
  "Before you read another word, the bread is out of the oven.",
  "The crust crackles as it cools, the kitchen smells of warm flour, and butter is already softening on the plate.",
  "Take the warm end piece.",
  "It is yours, and no one is keeping score.",
];

const ENTRY = FRAGMENTS.join(" ");

// Character count is Unicode code points, per the gate (1..1000, not only
// whitespace).
function checkCharCount(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry is ${chars} characters; gate requires 1..1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  return chars;
}

// Byte-length gate: the leaderboard tie-break favours the smaller text, so
// the entry must stay tight — fail loudly if it ever grows past the budget
// the build was designed around.
const BYTE_BUDGET = 260;

function checkByteBudget(text: string, budget: number): number {
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > budget) {
    throw new Error(`entry is ${bytes} bytes; budget is ${budget}`);
  }
  return bytes;
}

// Stock gratitude phrases are banned by design: the thanks must live in the
// offering (the warm end piece), never in a thank-you formula. Fail loudly
// if any of them creeps into the entry.
const BANNED_PHRASES = ["thank you", "grateful", "thanks so much", "appreciate"];

function checkNoStockPhrases(text: string): void {
  const lower = text.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      throw new Error(`entry contains banned stock phrase: "${phrase}"`);
    }
  }
}

const chars = checkCharCount(ENTRY);
const bytes = checkByteBudget(ENTRY, BYTE_BUDGET);
checkNoStockPhrases(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters, ${bytes} bytes)`);
