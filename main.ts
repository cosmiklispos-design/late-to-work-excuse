import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late - my alarm won our staring contest at 7, then celebrated by snoozing till 9:40.";

let out = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  out = "output/entry.txt";
  writeFileSync(out, entry, "utf8");
}
console.log(`wrote ${out} (${[...entry].length} characters)`);
