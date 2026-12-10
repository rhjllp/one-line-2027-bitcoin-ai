// One Line for 2027: Bitcoin and AI — entry program (program/v1, node22).
// Writes exactly one line to /output/entry.txt, deterministically.
// The line is 164 characters, inside the 1-200 gate.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

process.umask(0o022);

const LINE =
  "By the end of 2027, Bitcoin will close below $200,000 while AI agents autonomously settle more than 10% of on-chain Bitcoin payments - my best guess, not a promise.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);

// Verify what was written, so a silent short write can never pass as valid.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}
