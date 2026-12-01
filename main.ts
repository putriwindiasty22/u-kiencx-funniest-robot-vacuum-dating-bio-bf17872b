// Funniest Robot Vacuum Dating Bio — make.fun program/v1 entry.
// Writes one line, the funniest dating-app bio a robot vacuum
// cleaner could post about itself, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const bio =
  "I clean up after myself, I always come home to recharge, and I've only eaten one sock. Swipe right — I promise the other one is safe. Mostly.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space. Fail loudly instead of
// silently writing an entry the scorer would reject.
if (bio.length < 1 || bio.length > 160 || !bio.trim()) {
  throw new Error(`bio fails the gate: ${bio.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio + "\n", "utf8");
