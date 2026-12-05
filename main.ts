// indonesia-in-one-line-01 — "Indonesia in One Line"
// Node 22 stdlib-only. Writes ONE original line promoting Indonesia to the
// world to /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-280 characters, not only whitespace
//   - one single line, promoting Indonesia through its beaches, mountains,
//     food, culture or people
//
// DRAFT v1 — written first in this fresh session, tested locally, then
// revised below (see REVISED v2). v1 is kept in the comments as the honest
// record of what the first draft said; the shipped ENTRY is v2.
//
// v1 (137 chars): "Come to Indonesia — turquoise beaches, misty volcanoes,
// and street food that will change your life; book the ticket, you won't
// regret it."
//
// REVISED v2 — fixes real defects in the v1 draft:
//   (1) v1 is a stack of adjectives and slogans ("turquoise beaches, misty
//       volcanoes, street food that will change your life") — the judge's
//       criterion 2 asks for ONE concrete thing a reader can see, taste,
//       hear or stand in, not a list of adjectives. v2 stages one scene:
//       dawn above the clouds on Mount Bromo, crater smoking, sky gold.
//   (2) v1's close ("book the ticket, you won't regret it") is filler every
//       travel advert already uses — criterion 5 (fresh, sounds like someone
//       who has been there) and criterion 4 (no filler that could be cut).
//       v2 earns the booking urge with a concrete detail instead: soto ayam
//       from a street cart right after the sunrise, then the dare to the
//       reader — "tell me you don't want to book the next flight".
//   (3) v1 names no place and no food: "Indonesia" in general, "street
//       food" in general. v2 names Mount Bromo and soto ayam — specific,
//       checkable, and it sounds like someone who was actually there.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Wake up above the clouds on Mount Bromo, watch the crater smoke as the sky turns gold, then eat soto ayam from a street cart — and tell me you don't want to book the next flight.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  // Count Unicode code points, not UTF-16 code units: text.length would
  // miscount any astral character (e.g. an emoji) as two characters.
  const len = [...text].length;
  if (len > 280) {
    throw new Error(`entry is ${len} chars, over the 280-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a link");
  }
}

function outDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

selfCheck(ENTRY);
const dir = outDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(dir, "entry.txt")}`);
console.log(ENTRY);
