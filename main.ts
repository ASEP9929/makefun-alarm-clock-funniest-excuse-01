import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I rang at 7, but your pillow took out a restraining order, so I kept my distance.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
