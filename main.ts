// Bitcoin Prediction Price Tomorrow — entry program.
//
// Writes one short piece of text: a specific Bitcoin price in US
// dollars for the close of the day after entries close, plus a
// sentence or two of reasoning behind that number. The forecast is
// grounded in the market as of December 4, 2026: Bitcoin capitulated
// to about $50,730 on the NSA quantum-encryption warning, RSI at 18,
// and bounced off its realized price near $52,860, with $55,500 as
// the first resistance. Node 22, no dependencies, no network; run
// it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "$55,400 at the close of December 6. Bitcoin capitulated to $50,730 on the NSA quantum warning, RSI at 18, and is bouncing off its $52,860 realized price. Fear caps the rebound below $55,500 resistance — a partial recovery, not a full reversal. Risk: ETF outflows accelerate.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
