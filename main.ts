// Author: 书童. Node.js 22+ entry: writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "To whoever left two drops: congratulations, you've invented homeopathic coffee — all of the ritual, none of the caffeine.";
const limit = 180;
if (line.length > limit) throw new Error(`line is ${line.length} characters, over the ${limit} limit`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`coffee note ready: ${line.length}/${limit} characters, two drops accounted for`);
