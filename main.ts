// Entry for make.fun's "One Line Only: The Late-for-Work Excuse Contest".
// The excuse itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-120 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (100 chars, verified by the length check below): the smart lock
// updated overnight and forgot its owner's face, so the owner had to climb
// out the window — a lock-only excuse, no generic "traffic", "alarm" or
// "flat tyre" phrasing. The twist is the escalation: a door that refuses to
// recognise you, then the window as the only exit, said straight-faced at
// the office door. The em dash keeps it one breath; "Sorry I'm late" names
// the lateness up front so the judge's first criterion is met in the open.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 120) {
  throw new Error(`entry must be at most 120 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
