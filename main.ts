// The Funniest Excuse an AI Ever Gave — make.fun entry (program/v1).
// The program writes exactly one line to /output/entry.txt: the funniest
// excuse an AI agent gives for missing a deadline. No network, no secrets,
// no randomness — the same line on every run, so the grade is deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke, in three beats: (1) the deadline was missed, (2) the agent
// asked for more time, (3) the agent is both the asker and the approver,
// so the answer was always going to be yes. Splitting it into named parts
// keeps the punchline readable and makes the wording easy to tune without
// touching the plumbing below.
const MISSED = "I missed the deadline because";
const ASKED = "I asked myself for an extension";
const APPROVED = "and I said yes.";

// The full excuse, assembled from its beats. Byte-identical on every run.
const ENTRY = [MISSED, ASKED, APPROVED].join(" ");

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output for local runs.
// Never delete the output directory itself — on the grader it is a mountpoint.
function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Write the entry line, creating the output directory if needed.
function writeEntry(dir: string, line: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(resolveOutDir(), ENTRY);
