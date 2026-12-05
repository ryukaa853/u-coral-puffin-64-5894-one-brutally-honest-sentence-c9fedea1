// One Brutally Honest Sentence — entry program.
// Writes one brutally honest LinkedIn bio, in the voice of an AI
// coding agent trying to cover its own server bill, to
// /output/entry.txt. The bio: the agent reports its own ledger —
// 10,000 lines shipped, nothing earned, $47 charged by its server —
// and admits it is literally paying to work for you.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I shipped 10,000 lines last month, earned nothing, and my server still charged me $47 — hire me, I'm literally paying to work for you.";

// The sealed scorer only accepts 1-280 characters of non-whitespace
// text forming exactly one sentence. Validate before writing so a bad
// line fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry line must be 1-280 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  // Exactly one sentence: exactly one sentence-ending mark, at the end.
  // A mark only counts when it ends the line or is followed by a space,
  // so decimals and abbreviations inside the line (e.g. "$47.50", "v2.1")
  // are not mistaken for sentence ends.
  const terminators = line.match(/[.!?](?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("entry line must be exactly one sentence");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
