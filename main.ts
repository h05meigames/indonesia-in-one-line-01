// indonesia-in-one-line-01 — final v2
// One line about Indonesia, produced by this program and checked against
// the competition gate (UTF-8, 1-280 characters, exactly one line).
//
// Revision v1 -> v2, and why it matters:
// - v1 stacked scenery adjectives ("turquoise beaches, misty volcanoes,
//   street food that will change your life") — a slogan pile, the exact
//   thing the judging criteria punish. v2 shows ONE concrete morning:
//   dawn above the clouds on Mount Bromo, the crater smoking, the sky
//   turning gold.
// - v1 closed with generic travel-ad filler ("book the ticket, you won't
//   regret it"). v2 earns its call to book through a concrete detail —
//   soto ayam from a street cart — then turns the invitation into a
//   challenge: "tell me you don't want to book the next flight".
// - v1 named no place and no dish ("Indonesia", "street food"). v2 names
//   Mount Bromo and soto ayam — specific, checkable, sounding like someone
//   who has actually been there.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Wake up above the clouds on Mount Bromo, watch the crater smoke as the sky turns gold, then eat soto ayam from a street cart — and tell me you don't want to book the next flight.";

function outDir() {
  // The gate reads /output/entry.txt, so write to the absolute path.
  return "/output";
}

function main() {
  const dir = outDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");

  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} chars, outside the 1-280 gate`);
  }
  if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  if (ENTRY.includes("http://") || ENTRY.includes("https://")) {
    throw new Error("entry must not contain a link");
  }
  console.log(`wrote ${chars} chars to ${target}`);
}

main();
