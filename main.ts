// Prediction: Solana's lowest price in the next 24 hours.
// make.fun bounty u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b
// Writes exactly one line to /output/entry.txt: a single predicted SOL low
// in USD plus one concrete reason. Deterministic, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: one exact number, one concrete reason.
// SOL ~$59.70 at build time, down ~30% in a month; sellers already pushed it
// to $53.02 on Dec 5, so a retest of that crash zone is the bold, tradable low.
const ENTRY =
  "SOL bottoms at $54.50 in the next 24 hours — sellers already crashed it into the low 50s on Dec 5 and the 30% monthly slide has not found a floor yet.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1-180 chars,
// not only whitespace, a single line. Fail loudly instead of shipping junk.
function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry is ${text.length} chars, must be 1-180`);
  }
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line");
  }
  // Never delete /output itself (grader EPERM lesson); create it if missing.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text + "\n", "utf8");
}

main();
