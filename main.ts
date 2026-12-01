import { mkdirSync, writeFileSync } from "node:fs";

// One line: a housecat's shameless apology for knocking a full cup of
// coffee onto a keyboard. The cat takes no blame: the keyboard was
// parked in the cat's sunbeam, so the coffee bath was its own fault.
const LINE =
  "I'm not sorry — your keyboard was parked in my sunbeam, so I gave it a coffee bath, and it still hasn't learned to move.";

// Validation guard: the gate requires UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly instead of writing a bad entry.
// A blank-only line, an empty line, or anything over 200 characters
// would be refused by the gate, so check all three before writing.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-200 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
