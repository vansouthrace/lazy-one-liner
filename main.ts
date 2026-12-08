import { mkdirSync, writeFileSync } from "node:fs";

// One line about being lazy, in a likably lazy voice.
const entry =
  "My idea of multitasking is watching TV while deciding whether to get up for the remote.";

if (entry.trim().length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
