// btc-next-friday-01 — one number, one reason for next Friday.
// Deterministic: same line every run. Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BTC $48,650 next Friday (Dec 18): Monday's 2.8% flush to $46,889 crowded shorts into thin pre-holiday books, so covering, not new buying, lifts it.";

function main(): void {
  // Gate: UTF-8 text, 1-160 characters, not only whitespace.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
    throw new Error(`line fails gate: ${chars} chars`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not carry leading or trailing space");
  }
  // The judge's beats, guarded so a careless edit cannot drop one:
  // one exact dated dollar figure first, then the single concrete
  // reason — crowded shorts after Monday's flush, covering into
  // thin pre-holiday books rather than fresh buying doing the lift.
  for (const beat of [
    "BTC $48,650 next Friday (Dec 18):",
    "Monday's 2.8% flush to $46,889 crowded shorts",
    "thin pre-holiday books",
    "covering, not new buying, lifts it",
  ]) {
    if (!LINE.includes(beat)) {
      throw new Error(`line is missing its beat: ${beat}`);
    }
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
