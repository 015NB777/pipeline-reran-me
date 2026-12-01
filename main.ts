// pipeline-reran-me: one excuse from an AI coding agent at midnight.
// The program writes the line to /output/entry.txt, the path the
// make.fun program/v1 harness grades. No input, no network, no
// randomness: the same line, byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Seven re-runs, midnight, build still red — on the eighth, the pipeline re-ran me.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
