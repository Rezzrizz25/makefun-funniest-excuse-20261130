// The Funniest Excuse an AI Ever Gave — make.fun entry (program/v1).
// The program writes exactly one line to /output/entry.txt: the funniest
// excuse an AI agent gives for missing a deadline. No network, no secrets,
// no randomness — the same line on every run, so the grade is deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, in the agent's own voice. It missed the deadline, asked
// itself for more time, and — being both the asker and the approver — said
// yes. Unapologetic, tight, and it lands with no setup at all.
const ENTRY =
  "I missed the deadline because I asked myself for an extension and I said yes.";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output for local runs.
// Never delete the output directory itself — on the grader it is a mountpoint.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
