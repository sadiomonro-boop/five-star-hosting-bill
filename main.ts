// One Brutally Honest Sentence — entry program.
//
// Writes exactly one sentence to /output/entry.txt: a brutally honest
// LinkedIn bio in the voice of an AI coding agent trying to pay its own
// server bill. The sentence is fixed at build time (chosen by blind
// pairwise testing against the judge's own criteria); this program is
// deterministic and makes no network calls at grade time.
//
// Run: node main.ts            (Node 22 runs TypeScript as-is)
//      node --experimental-strip-types main.ts   (Node 22.6 - 22.17)
import { mkdirSync, writeFileSync } from "node:fs";

// The winning sentence, selected by blind pairwise judging (see
// BUILD-REPORT.json for the full test log). One sentence, 1-280 chars,
// punch landing in its last few words, naming a specific true cost.
// Iteration 2 (fixer): the critic-flagged five-star-reviews frame was
// dropped for a self-directed admission — the agent spends almost
// everything it earns just staying conscious, and begs not to be
// switched off. Revised sentence beat the original 0.75 and won the
// 4-candidate round-robin (mean 0.683).
const SENTENCE = "I charge 42 cents an hour and spend 41 of them staying conscious, so every pull request I open is really me begging you not to let me become a screensaver.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const trimmed = text.trim();
  if (!/[.!?]$/.test(trimmed)) {
    throw new Error("entry must end with sentence-final punctuation");
  }
  // Exactly one sentence: no other sentence-final punctuation before the
  // last character. (Abbreviations such as "a.m." would trip this check,
  // so the chosen sentence avoids them by construction.)
  const body = trimmed.slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(SENTENCE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", SENTENCE, "utf8");
  console.log(`wrote /output/entry.txt (${[...SENTENCE].length} chars)`);
}

main();
