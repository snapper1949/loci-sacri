/**
 * Every church in Italy, from Wikidata.
 *
 * Churches are loaded in 1° by 1° boxes. For each box the app first looks for a bundled file at
 * data/churches/<south>_<west>.json (written by scripts/build-churches.mjs). If there is none, it asks the
 * Wikidata Query Service directly. Bundled files are what the store apps should ship, so the map works offline
 * and does not lean on Wikidata's public service.
 *
 * A church record is an array:
 * [qid, lat, lng, name, town, image, itwiki, enwiki, year, style, architect, dedication, heritage, website]
 */

const SPARQL = "https://query.wikidata.org/sparql";
const boxCache = new Map();

export const FIELDS = ["q", "lat", "lng", "name", "town", "img", "wi", "we", "y", "st", "ar", "de", "he", "site"];

export function boxQuery(s, w, n, e) {
  return churchQuery(`SERVICE wikibase:box { ?i wdt:P625 ?c.
   bd:serviceParam wikibase:cornerSouthWest "Point(${w} ${s})"^^geo:wktLiteral;
                   wikibase:cornerNorthEast "Point(${e} ${n})"^^geo:wktLiteral. }`);
}

function churchQuery(head) {
  return `SELECT ?i ?c (SAMPLE(?lit) AS ?nameIt) (SAMPLE(?len) AS ?nameEn) (SAMPLE(?img) AS ?im) (SAMPLE(?town) AS ?tw)
 (SAMPLE(?itw) AS ?wi) (SAMPLE(?enw) AS ?we) (MIN(YEAR(?inc)) AS ?y) (SAMPLE(?styleL) AS ?st) (SAMPLE(?archL) AS ?ar)
 (SAMPLE(?dedL) AS ?de) (SAMPLE(?herL) AS ?he) (SAMPLE(?web) AS ?site) WHERE {
 ${head}
 ?i wdt:P31/wdt:P279? wd:Q16970. ?i wdt:P17 ?ctry. VALUES ?ctry { wd:Q38 wd:Q237 }
 OPTIONAL { ?i rdfs:label ?lit FILTER(LANG(?lit)="it") }
 OPTIONAL { ?i rdfs:label ?len FILTER(LANG(?len)="en") }
 OPTIONAL { ?i wdt:P18 ?img }
 OPTIONAL { ?i wdt:P131 ?t. ?t rdfs:label ?town FILTER(LANG(?town)="it") }
 OPTIONAL { ?a schema:about ?i; schema:isPartOf <https://it.wikipedia.org/>; schema:name ?itw }
 OPTIONAL { ?b schema:about ?i; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?enw }
 OPTIONAL { ?i wdt:P571 ?inc }
 OPTIONAL { ?i wdt:P149 ?s1. ?s1 rdfs:label ?styleL FILTER(LANG(?styleL)="en") }
 OPTIONAL { ?i wdt:P84 ?a1. ?a1 rdfs:label ?archL FILTER(LANG(?archL)="en") }
 OPTIONAL { ?i wdt:P825 ?d1. ?d1 rdfs:label ?dedL FILTER(LANG(?dedL)="en") }
 OPTIONAL { ?i wdt:P1435 ?h1. ?h1 rdfs:label ?herL FILTER(LANG(?herL)="en") }
 OPTIONAL { ?i wdt:P856 ?web }
} GROUP BY ?i ?c`;
}

/** Turns one SPARQL result row into a compact church record. */
export function rowToRecord(row) {
  const v = (key) => row[key]?.value ?? "";
  const point = v("c").match(/Point\(([-\d.]+) ([-\d.]+)\)/);
  if (!point) return null;
  const img = v("im") ? decodeURIComponent(v("im").split("/Special:FilePath/")[1] || "").replace(/ /g, "_") : "";
  return [
    v("i").split("/").pop(),
    +(+point[2]).toFixed(5),
    +(+point[1]).toFixed(5),
    v("nameIt") || v("nameEn"),
    v("tw"),
    img,
    v("wi"),
    v("we"),
    v("y") ? +v("y") : "",
    v("st"),
    v("ar"),
    v("de"),
    v("he"),
    v("site"),
  ];
}

export function toChurch(record) {
  const church = {};
  FIELDS.forEach((field, i) => {
    church[field] = record[i];
  });
  // Italian labels are lower case by convention ("chiesa di San Rocco").
  if (church.name) church.name = church.name[0].toUpperCase() + church.name.slice(1);
  return church;
}

async function loadBox(s, w) {
  const key = `${s}_${w}`;
  if (boxCache.has(key)) return boxCache.get(key);
  const promise = (async () => {
    try {
      const bundled = await fetch(`data/churches/${key}.json`);
      if (bundled.ok) return (await bundled.json()).map(toChurch);
    } catch {
      // No bundled file. Fall through to Wikidata.
    }
    const url = `${SPARQL}?format=json&query=${encodeURIComponent(boxQuery(s, w, s + 1, w + 1))}`;
    const response = await fetch(url, { headers: { Accept: "application/sparql-results+json" } });
    if (!response.ok) throw new Error(`Wikidata answered ${response.status}`);
    const json = await response.json();
    return json.results.bindings.map(rowToRecord).filter(Boolean).filter((r) => r[3]).map(toChurch);
  })();
  boxCache.set(key, promise);
  promise.catch(() => boxCache.delete(key));
  return promise;
}

/** Churches inside a Leaflet bounds object. */
export async function churchesIn(bounds) {
  const s0 = Math.floor(bounds.getSouth());
  const w0 = Math.floor(bounds.getWest());
  const jobs = [];
  for (let s = s0; s <= Math.floor(bounds.getNorth()); s++) {
    for (let w = w0; w <= Math.floor(bounds.getEast()); w++) {
      if (s >= 35 && s <= 46 && w >= 6 && w <= 18) jobs.push(loadBox(s, w));
    }
  }
  const boxes = await Promise.all(jobs);
  return boxes.flat().filter((c) => bounds.contains([c.lat, c.lng]));
}

/** One church by Wikidata id, for links that open a church directly. */
export async function churchById(qid) {
  if (!/^Q\d+$/.test(qid)) return null;
  const query = churchQuery(`BIND(wd:${qid} AS ?i) ?i wdt:P625 ?c.`);
  const response = await fetch(`${SPARQL}?format=json&query=${encodeURIComponent(query)}`, {
    headers: { Accept: "application/sparql-results+json" },
  });
  if (!response.ok) return null;
  const row = (await response.json()).results.bindings[0];
  const record = row && rowToRecord(row);
  return record ? toChurch(record) : null;
}

/** The lead paragraph of the church's Wikipedia article, English first, then Italian. */
export async function wikipediaSummary(church) {
  const tries = [
    ["en", church.we],
    ["it", church.wi],
  ].filter(([, title]) => title);
  for (const [lang, title] of tries) {
    try {
      const response = await fetch(
        `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`
      );
      if (!response.ok) continue;
      const json = await response.json();
      if (json.extract) return { lang, text: json.extract, url: json.content_urls?.desktop?.page };
    } catch {
      // Try the next language.
    }
  }
  return null;
}

export function wikiUrl(lang, title) {
  return `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
}
