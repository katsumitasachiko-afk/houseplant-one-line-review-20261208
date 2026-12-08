const { mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry: string = readFileSync(join(__dirname, "entry.txt"), "utf8").replace(
  /[\r\n]+$/,
  "",
);
const characterCount = Array.from(entry).length;

if (!entry.trim() || characterCount < 1 || characterCount > 199) {
  throw new Error("The entry must be nonblank and contain 1 to 199 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
