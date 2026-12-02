// Pitch a Game in One Line — one line (<=140 chars) pitching an original
// game idea to a publisher, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "GRAVEYARD SHIFT: you run a cemetery by day and outrun what you buried by night — every grave you dig is a level, every ghost a boss.";

// Gate: the entry must be 1-140 characters, a single line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} outside 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars`);
