// Sell a Comb to a Bald Man in One Line — make.fun entry.
// Writes a single sales line to /output/entry.txt (UTF-8, 1-199 chars).
// Node 22 stdlib only, no network, no clock, fully deterministic.
//
// The line: a solid oak ladder sold to a bird. The pair is unexpected
// (not the comb and the bald man retold), the pitch is played dead
// straight — thing named, price given, a reason and a nudge — and the
// laugh lands in the last few words.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Solid oak ladder, $49.99, rated to 300 pounds — reach the top branch " +
  "the dignified way, bird, instead of flapping up there like an amateur.";

// The gate counts characters (not bytes): 1-199, single line, no
// trailing newline. 139 characters, 141 bytes, one line, UTF-8.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
