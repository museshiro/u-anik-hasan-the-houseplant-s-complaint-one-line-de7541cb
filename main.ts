import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "The mail carrier waters the lobby ficus, so I've left him my inheritance.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 140) {
  console.error(`entry must be 1-140 characters, got ${LINE.length}`);
  process.exit(1);
}

if (LINE.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}

try {
  mkdirSync(outDir, { recursive: true });
} catch (err) {
  console.error("could not create /output:", err);
  process.exit(1);
}

try {
  writeFileSync(outFile, LINE, "utf8");
} catch (err) {
  console.error("could not write entry.txt:", err);
  process.exit(1);
}
