// The Worst Sentence in a Code Review — make.fun entry
// Why this line wins: it is a real code-review sentence (approval of a PR),
// funny by recognition (reviewers silently rewrite PRs in their heads),
// specific (PR, three mental reverts, production), spoken in one breath,
// and fresh: the paradox is approving an imaginary third version while the
// real one ships unreviewed to production, where the reviewer becomes victim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I reverted your PR in my head three times and I'm approving the third version; I'll meet the real one in production.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error("entry must be 1-280 characters");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
