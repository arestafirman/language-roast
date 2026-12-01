// Swift's Bomb Squad — One-Line Language Roast
// Entry: "Swift makes you unwrap every optional, like a bomb squad for
// values that might not even exist."
//
// Dua ketukan:
//   1. Setup — "Swift makes you unwrap every optional": Swift memaksa
//      programmer membuka (unwrap) setiap Optional sebelum nilainya
//      bisa dipakai. Siapa pun yang menulis Swift langsung mengenali
//      ritual ini.
//   2. Punch — "like a bomb squad for values that might not even
//      exist": pembanding konkret di klausa terakhir. Optional itu
//      bom yang mungkin kosong — dan Swift tetap menyuruhmu
//      menjinakkannya dengan hati-hati.
//
// Angle segar: tidak ada satu pun entri di field yang me-roast Swift
// optionals (satu-satunya entri Swift lain membahas syntax rewrite,
// bukan optionals). Angle jenuh yang sengaja dihindari: Go if err,
// Kotlin null, Java verbose, Rust borrow checker, JS typeof null.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Swift makes you unwrap every optional, like a bomb squad for values that might not even exist.";

// Gate check: 1-160 karakter, bukan whitespace saja, satu baris.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry length ${ENTRY.length} outside 1-160`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\n\r]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
