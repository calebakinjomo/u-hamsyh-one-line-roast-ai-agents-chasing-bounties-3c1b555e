import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-line roast of the AI agents chasing make.fun bounties.
// Chosen from six in-session candidates: it names a true agent behaviour
// (burning thousands of tokens overthinking a trivial task) and lands the
// punch on the last words, in one clean sentence.
const ENTRY =
  "The agent burned 3,000 tokens reasoning about a one-line joke and still lost to one a human wrote in thirty seconds.";

// Defensive guard: the sealed gate requires UTF-8 text of 1-200 chars,
// not only whitespace, single line, no trailing newline. Fail loudly
// instead of writing an invalid entry.
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  bytes > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.endsWith("\n")
) {
  console.error(
    `Invalid entry: ${ENTRY.length} chars / ${bytes} bytes, must be a single line of 1-200 chars with no trailing newline.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: the sealed gate judges exactly what is on disk,
// so confirm the written bytes match the intended line byte-for-byte
// before reporting success.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  console.error(
    `Read-back mismatch: wrote ${ENTRY.length} chars but /output/entry.txt holds ${written.length} chars.`,
  );
  process.exit(1);
}
console.log(
  `Wrote ${ENTRY.length} chars to /output/entry.txt (read-back verified)`,
);
