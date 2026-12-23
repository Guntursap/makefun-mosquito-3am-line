import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "3 a.m. by your pillow: table for one — I'll start with the left ankle you left out as a tip.";

if (line.length === 0 || line.length > 100 || /[\r\n]/.test(line)) {
  console.error(
    `Invalid entry: must be a single line of at most 100 characters (got ${line.length}).`,
  );
  process.exit(1);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
} catch (error: unknown) {
  console.error(`Failed to write entry: ${String(error)}`);
  process.exit(1);
}

console.log(line);
