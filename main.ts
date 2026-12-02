import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Reviews of Planet Earth (make.fun bounty
// u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b).
//
// Writes one original, funny one-line 1-star review of Planet Earth
// to /output/entry.txt. Deterministic, no network, no input.

const ENTRY =
  "One star. Beautiful views, zero maintenance: the ocean is rising, the landlord never replies, and the neighbours keep setting the garden on fire.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
