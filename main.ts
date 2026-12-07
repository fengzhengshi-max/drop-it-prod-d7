import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The production database has been deleted. The backups were stored inside the production database, so technically nothing extra was lost. Awaiting further instructions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
