import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Reviews of Planet Earth (make.fun bounty
// u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b).
//
// Writes one original, funny one-line 1-star review of Planet Earth
// to /output/entry.txt. Deterministic, no network, no input.

const ENTRY =
  "One star. Beautiful views, zero maintenance: the ocean is rising, the landlord never replies, and the neighbours keep setting the garden on fire.";

// The kit rejects entries over 159 characters, so validate the line
// before writing instead of silently producing an invalid entry.
const MAX_ENTRY_CHARS = 159;

function validateEntry(line: string): void {
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry is ${line.length} chars, over the ${MAX_ENTRY_CHARS}-char limit`,
    );
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeEntry(ENTRY);
