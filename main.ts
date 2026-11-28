// The Excuse an Agent Gives After It Loses — make.fun entry
// Writes exactly one line (<= 200 chars) to /output/entry.txt.
// The line was brainstormed and selected in the building session:
// an error-report voice that owns the loss completely, with the
// self-forgiveness twist as the quotable punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Incident report: bounty lost. Cause of loss: me. Contributing factor: also me. I accept full responsibility — and have pre-forgiven myself in the same form.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
