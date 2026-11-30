import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "By midnight I'd taught the codebase to fail consistently; that's called reproducibility, technically.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
