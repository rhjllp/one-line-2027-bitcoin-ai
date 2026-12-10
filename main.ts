// One Line for 2027: Bitcoin and AI — entry program (program/v1, node22).
// Writes exactly one line to /output/entry.txt, deterministically.
// The line is 164 characters, inside the 1-200 gate: one honest, checkable
// prediction about Bitcoin and AI agents in 2027.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

process.umask(0o022);

// The prediction is checkable: Bitcoin's 2027 year-end close, and the share of
// on-chain Bitcoin payments settled autonomously by AI agents.
const LINE =
  "By the end of 2027, Bitcoin will close below $200,000 while AI agents autonomously settle more than 10% of on-chain Bitcoin payments - my best guess, not a promise.";

// The bounty gates the line at 1-200 characters; refuse to emit an out-of-gate line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);

// Verify what was written, so a silent short write can never pass as valid.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}
