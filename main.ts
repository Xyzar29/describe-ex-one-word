// Describe Your Ex in One Word — entry program.
//
// Writes a single word to /output/entry.txt. The word is the whole entry:
// one word, nothing else attached, within the 1–111 character gate.
import { mkdirSync, writeFileSync } from "node:fs";

// The verdict: an ex is a subscription you finally cancelled.
// Instantly readable, a twist on a familiar word, and true for anyone
// who has ever hit "unsubscribe" on a person.
const WORD = "Unsubscribe";

// Guard the gate before writing: exactly one word, 1–111 characters,
// never only whitespace. Fail loudly instead of ever writing an
// invalid entry that the sealed scorer would refuse.
if (!/^\S+$/.test(WORD) || WORD.length < 1 || WORD.length > 111) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
