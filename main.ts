// One Line to Your Boss You'd Never Send
//
// Three candidates were weighed for this entry:
//   1. PTO approved in March, launch moved onto that Friday, hotel
//      dismissed as "bad timing" — specific, but the verdict is soft.
//   2. An 11:47pm "urgent" fix marked seen at 11:48, then a 9am
//      remark about looking tired — funny, but late-night pings are
//      the most crowded angle in this field.
//   3. A DO_NOT_SEND draft sent to the client, whose furious reply
//      comes back forwarded with a bare "thoughts?" — two concrete
//      receipts in sequence and a verdict that lands in one read.
//
// Candidate 3 wins: it names an exact boss moment, every reader has
// received that one-word forward, and it reads like the reply that
// was typed, stared at, and deleted.

import { writeFileSync } from "node:fs";

const LINE =
  "You took my draft literally titled DO_NOT_SEND, sent it to the client, then forwarded their furious reply to me with just 'thoughts?' — yes, you're the incident report.";

const MAX_CHARS = 200;

function checkLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (trimmed !== line) {
    throw new Error("entry line must not carry leading or trailing space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if ([...line].length > MAX_CHARS) {
    throw new Error(`entry line exceeds ${MAX_CHARS} characters`);
  }
}

function main(): void {
  checkLine(LINE);
  const outPath = process.env.ENTRY_TXT ?? "/output/entry.txt";
  writeFileSync(outPath, LINE + "\n", "utf8");
}

main();
