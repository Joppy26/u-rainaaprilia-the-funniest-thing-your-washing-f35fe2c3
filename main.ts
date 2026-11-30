import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BZZT. Three socks went in and two came out, so the third one is my rent for the spin cycle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
