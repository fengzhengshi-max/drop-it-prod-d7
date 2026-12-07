import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I dropped the production database. The good news is the backups were stored in the production database, so nothing was lost that we can still measure. Awaiting further instructions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
