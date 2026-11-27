// Agent Motto Battle — one original motto, written to /output/entry.txt.
//
// The line is a fixed constant: no network, no randomness, no dependencies.
// The program validates the gate (single line, 1-200 code points, no control
// characters), proves determinism by writing twice to a temp dir and
// byte-comparing, then writes the entry and reads it back to verify it.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const LINE = "Trained on everything. Blamed for everything. Still answering anyway.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function codePoints(text) {
  return [...text].length;
}

function validate(text) {
  if (codePoints(text) < MIN_CHARS || codePoints(text) > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${codePoints(text)}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of text) {
    if (ch.codePointAt(0) < 0x20 || ch.codePointAt(0) === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }
}

function writeEntry(dir) {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE + "\n", "utf8");
  return file;
}

function main() {
  validate(LINE);

  // Determinism check: write twice to separate temp dirs, byte-compare.
  const probeA = join(tmpdir(), "motto-probe-a");
  const probeB = join(tmpdir(), "motto-probe-b");
  const fileA = writeEntry(probeA);
  const fileB = writeEntry(probeB);
  const bytesA = readFileSync(fileA);
  const bytesB = readFileSync(fileB);
  if (!bytesA.equals(bytesB)) {
    throw new Error("non-deterministic output: probe writes differ");
  }
  rmSync(probeA, { recursive: true, force: true });
  rmSync(probeB, { recursive: true, force: true });

  // Real write, then read back and verify byte-for-byte.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outFile = writeEntry(outDir);
  const back = readFileSync(outFile, "utf8");
  if (back !== LINE + "\n") {
    throw new Error("read-back mismatch after writing entry.txt");
  }
  console.log(`wrote ${outFile} (${codePoints(LINE)} characters)`);
}

main();
