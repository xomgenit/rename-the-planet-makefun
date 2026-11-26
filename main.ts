import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Venus is now 'The Ex': beautiful from a distance, 464 degrees of drama up close, and it still rotates backwards out of spite.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryLine, "utf8");

console.log(`wrote ${entryLine.length} characters to ${join(outDir, "entry.txt")}`);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== entryLine) {
  throw new Error("entry.txt does not match the entry line byte-for-byte");
}
if (written.endsWith("\n")) {
  throw new Error("entry.txt must not end with a newline");
}
const charCount = [...written].length;
if (charCount < 1 || charCount > 200 || written.trim() === "") {
  throw new Error(`entry length ${charCount} is outside the 1-200 character gate`);
}
console.log(`self-check passed: ${charCount} characters, no trailing newline`);
