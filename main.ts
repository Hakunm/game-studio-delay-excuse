import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "We've made the difficult decision to delay launch again because our dynamic weather engine put the tutorial island under a hurricane warning and the quest-giver evacuated to Act III.";

const trimmed = ENTRY_LINE.trim();
if (trimmed.length < 1 || trimmed.length > 200 || trimmed.includes("\n")) {
  throw new Error(`Invalid entry length or format: ${trimmed.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
