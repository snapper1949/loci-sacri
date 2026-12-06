#!/usr/bin/env node
/**
 * Downloads every Catholic church in Italy, San Marino and the Vatican from Wikidata and writes one file per
 * 1° by 1° box to data/churches/<south>_<west>.json. The app loads these files first, so the store apps work
 * offline and do not depend on Wikidata's public query service.
 *
 * Run from the project folder (needs Node 18 or newer and an internet connection):
 *   node scripts/build-churches.mjs
 *
 * It takes about ten minutes. Run it again before each release to pick up new Wikidata edits.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { boxQuery, rowToRecord } from "../src/churches.js";

const SPARQL = "https://query.wikidata.org/sparql";
const OUT = new URL("../data/churches/", import.meta.url);
const HEADERS = {
  Accept: "application/sparql-results+json",
  "User-Agent": "LociSacri-church-builder/1.0 (static map of Italian churches)",
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchBox(s, w) {
  const url = `${SPARQL}?format=json&query=${encodeURIComponent(boxQuery(s, w, s + 1, w + 1))}`;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const response = await fetch(url, { headers: HEADERS });
    if (response.ok) return (await response.json()).results.bindings;
    if (attempt === 4) throw new Error(`box ${s},${w}: Wikidata answered ${response.status}`);
    await sleep(attempt * 5000);
  }
}

await mkdir(OUT, { recursive: true });
let total = 0;
const seen = new Set();
for (let s = 35; s <= 46; s++) {
  for (let w = 6; w <= 18; w++) {
    const rows = await fetchBox(s, w);
    const records = rows
      .map(rowToRecord)
      .filter((r) => r && r[3] && !seen.has(r[0]))
      .sort((a, b) => a[0].localeCompare(b[0]));
    records.forEach((r) => seen.add(r[0]));
    if (records.length) {
      await writeFile(new URL(`${s}_${w}.json`, OUT), JSON.stringify(records));
      total += records.length;
      console.log(`${s}_${w}: ${records.length} churches`);
    }
    await sleep(500);
  }
}
console.log(`Done: ${total} churches in ${OUT.pathname}`);
