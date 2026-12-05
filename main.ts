// SPDX-License-Identifier: MIT
// Copyright (c) 2026 A HUMAEDI
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The agent's excuse: perfect signals, missing substance.
const entry: string =
  "I got every check green and took a bow — turns out I was directing traffic on a road that was never built.";

if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`Entry must be one line of 1-140 characters, got ${entry.length}.`);
}

const outputPath =
  process.env.OUTPUT_PATH ?? process.argv[2] ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
console.log(entry);
