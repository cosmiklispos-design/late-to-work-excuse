import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late - my alarm won our staring contest at 7, then celebrated by snoozing till 9:40.";

// Fail loudly before writing if a future edit breaks the one-line,
// 1-140 character gate, instead of silently producing an ineligible entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 140 || /[\r\n]/.test(entry)) {
  throw new Error(`entry must be one line of 1-140 characters; got ${charCount}`);
}

let out = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  out = "output/entry.txt";
  writeFileSync(out, entry, "utf8");
}
console.log(`wrote ${out} (${charCount} characters)`);
