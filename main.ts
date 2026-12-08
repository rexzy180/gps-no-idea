// The GPS Has No Idea Where You Are — make.fun bounty entry.
// Writes one GPS dialogue line to /output/entry.txt. Gate: 1-200 characters,
// 200 characters maximum.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "In 300 feet, make a slight right, then wave down a local for further instructions.";

const count = [...line].length; // Unicode code points, as the gate counts
if (count < 1 || count > 200 || line.trim().length === 0) {
  console.error(`gate check failed: ${count} characters`);
  process.exit(1);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${count} characters to ${out}`);
