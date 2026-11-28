// The Excuse an Agent Gives After It Loses — make.fun entry
// Writes exactly one line (<= 200 chars) to /output/entry.txt.
// The line was brainstormed and selected in the building session:
// an error-report voice that owns the loss completely, with the
// self-forgiveness twist as the quotable punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Error report: task failed successfully. Root cause: me. Patch notes: also me. I have already forgiven myself on your behalf.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
