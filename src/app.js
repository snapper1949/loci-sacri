import { places, kindLabels, certaintyLabels } from "./data.js";
import { photoFor, referencesFor, commonsPhoto as commonsCredit } from "./sources.js";
import { sections as placeSections } from "./sections.js";
import { churchesIn, churchById, wikipediaSummary, wikiUrl } from "./churches.js";
import { trip } from "./trip.js";
import { historyEras, historyEvents } from "./history.js";
import { significanceTiers, significanceForPlace } from "./significance.js";
import { saints } from "./saints.js";
import { inDepth } from "./indepth.js";
import { tripVisit } from "./trip-visit.js";
import { tripMass } from "./trip-mass.js";
import { travelGuides } from "./travel-guides.js?v=65";
import { catholicFirst, catholicRank, placeCatholicRefs, historyCatholicRefs } from "./catholic-refs.js";

const app = document.querySelector("#app");
const listEl = document.querySelector("#list");
const detailEl = document.querySelector("#detail");
const toolsEl = document.querySelector("#tools");
const countEl = document.querySelector("#count");
const searchEl = document.querySelector("#search");
const regionEl = document.querySelector("#region");
const keyToggle = document.querySelector("#key-toggle");
const keyBody = document.querySelector("#key-body");
const resetBtn = document.querySelector("#reset-view");
const tripEl = document.querySelector("#trip");
const histEl = document.querySelector("#history");
const saintsEl = document.querySelector("#saints");

const state = {
  query: "",
  kind: "all",
  region: "all",
  selectedId: null,
  mode: "places",
  leg: null,
  saintId: null,
};

const byId = new Map(places.map((place) => [place.id, place]));

function fold(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

function haystack(place) {
  return fold(
    [
      place.name,
      place.italianName,
      place.city,
      place.region,
      place.country,
      place.relic,
      place.summary,
      place.where,
      place.saints.join(" "),
      (place.aliases || []).join(" "),
    ].join(" ")
  );
}

const indexed = places.map((place) => ({ place, text: haystack(place) }));

function filtered() {
  const query = fold(state.query.trim());
  return indexed
    .filter(({ place, text }) => {
      if (state.mode === "trip" && !tripPlan.ids.has(place.id)) return false;
      if (state.mode === "history" && !historyIds.has(place.id)) return false;
      if (state.mode === "saints" && !saintScope().has(place.id)) return false;
      if (state.kind !== "all" && !place.kinds.includes(state.kind)) return false;
      if (state.region !== "all" && place.region !== state.region) return false;
      if (query && !text.includes(query)) return false;
      return true;
    })
    .map(({ place }) => place);
}

function fillRegions() {
  const regions = [...new Set(places.map((place) => place.region))].sort((a, b) =>
    a.localeCompare(b)
  );
  regionEl.innerHTML = "";
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = "All regions";
  regionEl.append(all);
  for (const region of regions) {
    const option = document.createElement("option");
    option.value = region;
    option.textContent = region;
    regionEl.append(option);
  }
}

function renderList() {
  const query = fold(state.query.trim());
  const cityName = query
    ? places.find((place) => fold(place.city) === query)?.city
    : null;
  const items = filtered().filter((place) => !cityName || fold(place.city) === query);
  const kindLabel = state.kind === "all" ? "" : kindLabels[state.kind];
  const regionLabel = state.region === "all" ? "" : state.region;
  const bits = [`${items.length} ${items.length === 1 ? "place" : "places"}`];
  if (kindLabel) bits.push(kindLabel);
  if (regionLabel) bits.push(regionLabel);
  countEl.textContent = bits.join(" · ");

  listEl.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.innerHTML = "";
    const text = document.createElement("p");
    text.textContent = "Nothing in the guide matches that. Try a saint, a city, or clear the search.";
    const clear = document.createElement("button");
    clear.type = "button";
    clear.textContent = "Clear filters";
    clear.addEventListener("click", () => {
      state.query = "";
      state.kind = "all";
      state.region = "all";
      searchEl.value = "";
      regionEl.value = "all";
      document.querySelectorAll(".filters button").forEach((button) => {
        button.setAttribute("aria-pressed", button.dataset.kind === "all" ? "true" : "false");
      });
      renderList();
      syncMarkers();
    });
    empty.append(text, clear);
    listEl.append(empty);
    return;
  }

  if (cityName) {
    const heading = document.createElement("div");
    heading.className = "city-result-heading";
    heading.setAttribute("role", "heading");
    heading.setAttribute("aria-level", "2");
    const title = document.createElement("span");
    title.className = "city-result-title";
    title.textContent = cityName;
    const count = document.createElement("span");
    count.className = "city-result-count";
    count.textContent = `${items.length} ${items.length === 1 ? "location" : "locations"}`;
    heading.append(title, count);
    listEl.append(heading);
  }

  for (const place of items) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.id = place.id;
    card.setAttribute("role", "listitem");
    if (place.id === state.selectedId) card.setAttribute("aria-current", "true");

    const kicker = document.createElement("span");
    kicker.className = "kicker";
    kicker.textContent = `${place.city} · ${place.region}`;

    const title = document.createElement("span");
    title.className = "card-title";
    title.textContent = place.name;

    const summary = document.createElement("span");
    summary.className = "card-summary";
    summary.textContent = place.summary;

    const tags = document.createElement("span");
    tags.className = "tags";
    const significance = significanceForPlace(place.id, historyIds);
    const significanceTag = document.createElement("span");
    significanceTag.className = `tag significance-tag significance-${significance.id}`;
    significanceTag.textContent = significance.label;
    tags.append(significanceTag);
    for (const kind of place.kinds) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = kindLabels[kind];
      tags.append(tag);
    }

    card.append(kicker, title, summary, tags);
    card.addEventListener("click", () => selectPlace(place.id, { fromList: true }));
    listEl.append(card);
  }
}

function externalLink(text, href) {
  const a = document.createElement("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = text;
  return a;
}

function photoFigure(place) {
  return figureFor(photoFor(place.id), place.name);
}

function figureFor(photo, alt, extraClass = "", label = "Photo") {
  if (!photo) return null;
  const figure = document.createElement("figure");
  figure.className = extraClass ? `photo ${extraClass}` : "photo";
  const frame = document.createElement("div");
  frame.className = "photo-frame";
  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = alt;
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => {
    frame.replaceChildren(externalLink("View the image on Wikimedia Commons", photo.page));
    frame.classList.add("is-missing");
  });
  frame.append(img);
  const caption = document.createElement("figcaption");
  caption.append(
    document.createTextNode(`${label}: `),
    externalLink(photo.by, photo.page),
    document.createTextNode(" · "),
    externalLink(photo.license, photo.licenseUrl),
    document.createTextNode(" · Wikimedia Commons")
  );
  figure.append(frame, caption);
  return figure;
}

/** A references list with Catholic sources first, under two small headings. */
function refLists(refs) {
  const sorted = catholicFirst(refs);
  const groups = [
    ["Official Catholic Church sources", sorted.filter((r) => catholicRank(r) < 2)],
    ["Catholic reference works and publications", sorted.filter((r) => catholicRank(r) === 2)],
    ["Wikipedia", sorted.filter((r) => catholicRank(r) === 3)],
    ["Other sources", sorted.filter((r) => catholicRank(r) === 4)],
  ];
  const nodes = [];
  for (const [name, list] of groups) {
    if (!list.length) continue;
    const h = document.createElement("h4");
    h.className = "refs-group";
    h.textContent = name;
    const ol = document.createElement("ol");
    for (const [label, href] of list) {
      const li = document.createElement("li");
      li.append(externalLink(label, href));
      ol.append(li);
    }
    nodes.push(h, ol);
  }
  return nodes;
}

function referencesSection(place) {
  const refs = referencesFor(place.id);
  if (!refs.length) return null;
  const section = document.createElement("section");
  section.className = "refs";
  const heading = document.createElement("h3");
  heading.textContent = "References";
  const note = document.createElement("p");
  note.textContent = "Check the shrine’s own site before a visit. Hours and access change.";
  section.append(heading, ...refLists(refs), note);
  return section;
}

function visitRow(label, text) {
  const row = document.createElement("div");
  row.className = "visit-row";
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = text;
  row.append(dt, dd);
  return row;
}

function visitSources(refs) {
  if (!refs?.length) return null;
  const box = document.createElement("div");
  box.className = "visit-refs refs";
  box.append(...refLists(refs));
  return box;
}

function visitInfoSection(place) {
  const info = tripVisit.places[place.id];
  if (!info) return null;
  const dl = document.createElement("dl");
  dl.className = "visit-info";
  if (info.entry) dl.append(visitRow("Entry", info.entry));
  if (info.book) dl.append(visitRow("Tickets and booking", info.book));
  const van = [tripVisit.vanZones[info.van], info.vanNote].filter(Boolean).join(" ");
  if (van) dl.append(visitRow("Arriving by van", van));
  const note = document.createElement("p");
  note.className = "visit-checked";
  note.textContent = `Checked ${tripVisit.checked}. Prices, hours and traffic rules change, so confirm before you go.`;
  const section = pageSection("visitinfo", "Visiting info", [], dl, true);
  section.append(note);
  const src = visitSources(info.refs);
  if (src) section.append(src);
  return section;
}

function massTimesBlock(place) {
  const info = tripMass.places[place.id];
  if (!info) return null;
  const box = document.createElement("div");
  box.className = "mass-times";
  const h = document.createElement("h4");
  h.textContent = "Mass times";
  box.append(h);
  const dl = document.createElement("dl");
  dl.className = "visit-info";
  if (info.none) dl.append(visitRow("Mass", info.none));
  if (info.wk) dl.append(visitRow("Weekdays", info.wk));
  if (info.sat) dl.append(visitRow("Saturday", info.sat));
  if (info.sun) dl.append(visitRow("Sundays and holy days", info.sun));
  if (info.note) dl.append(visitRow("Note", info.note));
  if (info.ask) dl.append(visitRow("Schedule", info.ask));
  box.append(dl);
  const note = document.createElement("p");
  note.className = "visit-checked";
  note.textContent = `Checked ${tripMass.checked}. Around Christmas, New Year and Epiphany timetables change; churches post holiday times at the door.`;
  box.append(note);
  const src = visitSources(info.src);
  if (src) box.append(src);
  return box;
}

function visitPilgrimSection(place, paragraphs) {
  const mass = massTimesBlock(place);
  const section = pageSection("visit", "Visiting as a pilgrim", paragraphs, paragraphs?.length ? null : mass);
  if (section && mass && paragraphs?.length) section.append(mass);
  return section;
}

function travelGuideBox(id) {
  const guide = travelGuides[id];
  if (!guide) return null;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "deep-btn trip-guide-btn";
  const t = document.createElement("span");
  t.textContent = guide.button;
  const sub = document.createElement("small");
  sub.textContent = `${guide.title}, by ${guide.by}`;
  btn.append(t, sub);
  btn.addEventListener("click", () => openDeep(`guide-${id}`));
  return btn;
}

/** A travel guide shaped like an In depth page. */
function guidePage(key) {
  const guide = travelGuides[key];
  if (!guide) return null;
  const slug = (t) => t.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const chapters = [];
  for (const section of guide.sections) {
    section.items.forEach((item, i) => {
      const title = item.title || section.heading;
      const ch = { id: slug(title), kicker: section.heading, title, paras: item.paras, facts: item.facts };
      if (item.photo) ch.photo = item.photo;
      if (i === 0 && section.items.length > 1) ch.part = { title: section.heading, intro: section.intro };
      else if (i === 0 && section.intro) ch.paras = [section.intro, ...item.paras];
      chapters.push(ch);
    });
  }
  return {
    id: `guide-${key}`, guide: true, name: guide.title, subtitle: `By ${guide.by}`, eyebrow: guide.button,
    close: `Close ${guide.button}`, intro: guide.intro, chapters, refs: guide.refs, refsNote: guide.refsNote,
  };
}

function deepPage(id) {
  if (id.startsWith("guide-")) return guidePage(id.slice(6));
  const page = inDepth[id];
  const place = byId.get(id);
  if (!page || !place) return null;
  return { ...page, name: place.name, subtitle: place.italianName, eyebrow: "In depth", close: "Close in depth" };
}

const deepHash = (id) => (id.startsWith("guide-") ? `#${id}` : `#indepth-${id}`);

function cityVisitBox(id) {
  const info = tripVisit.cities[id];
  if (!info) return null;
  const box = document.createElement("details");
  box.className = "trip-van";
  const summary = document.createElement("summary");
  summary.textContent = info.title || "Arriving by van";
  box.append(summary);
  for (const text of info.paras) {
    const p = document.createElement("p");
    p.textContent = text;
    box.append(p);
  }
  const src = visitSources(info.refs);
  if (src) box.append(src);
  return box;
}

function pageSection(key, heading, paragraphs, lead, open = false) {
  if (!paragraphs?.length && !lead) return null;
  const section = document.createElement("details");
  section.className = `section section-${key}`;
  section.open = open;
  const summary = document.createElement("summary");
  const h = document.createElement("h3");
  h.textContent = heading;
  summary.append(h);
  section.append(summary);
  if (lead) section.append(lead);
  for (const text of paragraphs || []) {
    const p = document.createElement("p");
    p.textContent = text;
    section.append(p);
  }
  return section;
}

function sectionToggle(blocks) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "section-toggle";
  const sync = () => {
    const allOpen = blocks.every((b) => b.open);
    button.textContent = allOpen ? "Close all sections" : "Open all sections";
    button.setAttribute("aria-expanded", String(allOpen));
  };
  button.addEventListener("click", () => {
    const openAll = !blocks.every((b) => b.open);
    for (const b of blocks) b.open = openAll;
    sync();
  });
  for (const b of blocks) b.addEventListener("toggle", sync);
  sync();
  return button;
}

function renderDetail(place) {
  detailEl.replaceChildren();
  const back = document.createElement("button");
  back.type = "button";
  back.className = "back";
  back.textContent = backLabel();
  back.addEventListener("click", () => clearSelection());

  const title = document.createElement("h2");
  title.textContent = place.name;

  const italian = document.createElement("p");
  italian.className = "italian";
  italian.textContent = place.italianName;

  const meta = document.createElement("div");
  meta.className = "meta";
  const where = document.createElement("span");
  where.textContent = `${place.city} · ${place.region}`;
  const era = document.createElement("span");
  era.textContent = place.era;
  const badge = document.createElement("span");
  badge.className = `badge ${place.certainty}`;
  badge.textContent = certaintyLabels[place.certainty];
  const significance = significanceForPlace(place.id, historyIds);
  const significanceBadge = document.createElement("span");
  significanceBadge.className = `badge significance-${significance.id}`;
  significanceBadge.textContent = `${significance.label} significance`;
  meta.append(where, era, badge, significanceBadge);

  const callout = document.createElement("div");
  callout.className = "callout";
  const label = document.createElement("span");
  label.textContent = "Venerated here";
  const relic = document.createElement("p");
  relic.textContent = place.relic;
  callout.append(label, relic);

  const sec = placeSections[place.id] || { overview: [place.summary], history: place.account || [] };
  const blocks = [
    pageSection("overview", "Overview", sec.overview, null, true),
    visitInfoSection(place),
    pageSection("history", "History", sec.history),
    pageSection("relics", "Relics, remains and tombs", sec.relics, callout),
    pageSection("art", "Art", sec.art),
    visitPilgrimSection(place, sec.visit),
    pageSection("where", "Finding it", [sec.where || place.where]),
  ].filter(Boolean);
  blocks.at(-1).classList.add("where");
  let saintRow = null;
  const linkedSaints = saintsForPlace(place);
  if (linkedSaints.length) {
    const row = (saintRow = document.createElement("p"));
    row.className = "saint-links";
    row.append(linkedSaints.length === 1 ? "Saint’s page: " : "Saints’ pages: ");
    linkedSaints.forEach((saint, i) => {
      const a = document.createElement("a");
      a.href = `#saint-${saint.id}`;
      a.textContent = saint.name;
      if (i) row.append(i === linkedSaints.length - 1 ? " and " : ", ");
      row.append(a);
    });
  }
  const toggle = sectionToggle(blocks);

  const photo = photoFigure(place);
  const refs = referencesSection(place);

  let deepBtn = null;
  if (inDepth[place.id]) {
    deepBtn = document.createElement("button");
    deepBtn.type = "button";
    deepBtn.className = "deep-btn";
    deepBtn.innerHTML = "<span>In depth</span><small>A full tour of every part of the site</small>";
    deepBtn.addEventListener("click", () => openDeep(place.id));
  }

  const timeline = timelineSection(place);
  detailEl.append(back, ...(photo ? [photo] : []), title, italian, meta, ...(deepBtn ? [deepBtn] : []), ...(saintRow ? [saintRow] : []), toggle, ...blocks, ...(timeline ? [timeline] : []), ...(refs ? [refs] : []));
  detailEl.hidden = false;
  listEl.hidden = true;
  toolsEl.hidden = true;
  tripEl.hidden = true;
  histEl.hidden = true;
  saintsEl.hidden = true;
  detailEl.scrollTop = 0;
  document.title = `${place.name} — Loci Sacri`;
}

function timelineSection(place) {
  const events = historyEvents.filter((event) => event.places.includes(place.id));
  if (!events.length) return null;
  const section = document.createElement("section");
  section.className = "place-timeline";
  const heading = document.createElement("h3");
  heading.textContent = "Church History timeline";
  const intro = document.createElement("p");
  intro.textContent = "Moments in the Church’s history connected to this place.";
  section.append(heading, intro);
  for (const event of events) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "place-timeline-event";
    const year = document.createElement("span");
    year.className = "timeline-event-year";
    year.textContent = event.label;
    const title = document.createElement("span");
    title.className = "timeline-event-title";
    title.textContent = event.title;
    button.append(year, title);
    button.addEventListener("click", () => openEvent(event.id));
    section.append(button);
  }
  return section;
}

function clearSelection({ updateHash = true } = {}) {
  if (state.mode === "saints" && state.saintId && (state.selectedId || state.churchId)) {
    state.selectedId = null;
    state.churchId = null;
    syncChurchHighlight();
    openSaint(state.saintId, { updateHash });
    return;
  }
  state.selectedId = null;
  state.churchId = null;
  syncChurchHighlight();
  detailEl.hidden = true;
  detailEl.replaceChildren();
  showModePanels();
  document.title = modeTitle();
  const wanted = modeHash(state.mode);
  if (updateHash && location.hash !== wanted) {
    history.pushState(null, "", location.pathname + location.search + wanted);
  }
  if (window.matchMedia("(max-width: 860px)").matches) {
    setMobileView("places");
  }
  renderList();
  syncMarkers();
}

function selectPlace(id, { fromList = false, fly = true } = {}) {
  const place = byId.get(id);
  if (!place) return;
  state.selectedId = id;
  state.churchId = null;
  syncChurchHighlight();
  renderDetail(place);
  renderList();
  const url = new URL(location.href);
  url.hash = id;
  if (location.hash !== `#${id}`) history.pushState(null, "", url);
  const mapVisible = map.getSize().x > 40;
  syncMarkers({ fly: fly && mapVisible });
  if (window.matchMedia("(max-width: 860px)").matches) {
    setMobileView("detail");
  } else if (fromList) {
    detailEl.querySelector(".back")?.focus();
  }
}

function setMobileView(view) {
  const hadSize = map.getSize().x > 40;
  app.classList.remove("view-places", "view-map", "view-detail");
  app.classList.add(`view-${view}`);
  document.querySelectorAll(".dock button").forEach((button) => {
    const pressed =
      button.dataset.view === "map" ? view === "map" : view !== "map";
    button.setAttribute("aria-pressed", pressed ? "true" : "false");
  });
  if (view === "map") {
    requestAnimationFrame(() => {
      map.invalidateSize();
      if (!hadSize && !state.selectedId) showItaly();
      if (!hadSize && state.selectedId) {
        const place = byId.get(state.selectedId);
        map.setView([place.lat, place.lng], 14);
      }
    });
  }
}

const map = L.map("map", {
  zoomControl: false,
  attributionControl: false,
  minZoom: 5,
  maxZoom: 16,
});

L.control.zoom({ position: "bottomright" }).addTo(map);
L.control
  .attribution({ position: "bottomleft", prefix: false })
  .addAttribution('Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ')
  .addTo(map);

const TILE_URL = (shade, kind) =>
  `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_${shade}_Gray_${kind}/MapServer/tile/{z}/{y}/{x}`;
const isDark = () => document.documentElement.dataset.theme === "dark";
const esriBase = L.tileLayer(
  TILE_URL(isDark() ? "Dark" : "Light", "Base"),
  { maxZoom: 16, maxNativeZoom: 16 }
);
const esriLabels = L.tileLayer(
  TILE_URL(isDark() ? "Dark" : "Light", "Reference"),
  { maxZoom: 16, maxNativeZoom: 16, pane: "shadowPane" }
);
const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 });

let fellBack = false;
esriBase.on("tileerror", () => {
  if (fellBack) return;
  fellBack = true;
  map.removeLayer(esriBase);
  map.removeLayer(esriLabels);
  osm.addTo(map);
});
esriBase.addTo(map);
esriLabels.addTo(map);

function routeColor() {
  return isDark() ? "#d4af37" : "#7a1f2b";
}

const themeBtn = document.querySelector("#theme-toggle");
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 14.5A8.5 8.5 0 0 1 9.5 3a.5.5 0 0 0-.6-.6A9.5 9.5 0 1 0 21.6 15.1a.5.5 0 0 0-.6-.6z"/></svg>';
const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>';
function paintThemeButton() {
  const dark = isDark();
  themeBtn.innerHTML = `${dark ? SUN : MOON}<span>${dark ? "Light" : "Dark"}</span>`;
  themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
function applyTheme(theme, { save = true } = {}) {
  document.documentElement.dataset.theme = theme;
  if (save) {
    try { localStorage.setItem("theme", theme); } catch {}
  }
  const shade = theme === "dark" ? "Dark" : "Light";
  if (!fellBack) {
    esriBase.setUrl(TILE_URL(shade, "Base"));
    esriLabels.setUrl(TILE_URL(shade, "Reference"));
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#1c1917" : "#4a1522");
  if (typeof legLines !== "undefined") legLines.forEach((line) => line.setStyle({ color: routeColor() }));
  paintThemeButton();
}
themeBtn.addEventListener("click", () => applyTheme(isDark() ? "light" : "dark"));
paintThemeButton();
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  if (!saved) applyTheme(event.matches ? "dark" : "light", { save: false });
});

const cluster = L.markerClusterGroup({
  showCoverageOnHover: false,
  maxClusterRadius: 46,
  spiderfyOnMaxZoom: true,
  iconCreateFunction(group) {
    return L.divIcon({
      html: `<span class="cluster-pin">${group.getChildCount()}</span>`,
      className: "cluster-shell",
      iconSize: [38, 38],
      iconAnchor: [19, 19],
    });
  },
});
map.addLayer(cluster);

const markers = new Map();

function pinIcon(active) {
  return L.divIcon({
    className: "pin-shell",
    html: `<span class="pin-dot${active ? " is-active" : ""}"></span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function italyBounds() {
  return L.latLngBounds(places.map((place) => [place.lat, place.lng])).pad(0.18);
}

function showItaly() {
  map.invalidateSize();
  map.fitBounds(italyBounds(), { padding: [28, 28], animate: !reduceMotion() });
}

function frameResults() {
  const items = filtered();
  if (!items.length) return;
  const unfiltered =
    state.kind === "all" && state.region === "all" && !state.query.trim();
  if (unfiltered) {
    showItaly();
    return;
  }
  if (items.length === 1) {
    const place = items[0];
    if (reduceMotion()) map.setView([place.lat, place.lng], 12);
    else map.flyTo([place.lat, place.lng], 12, { duration: 0.7 });
    return;
  }
  map.fitBounds(L.latLngBounds(items.map((place) => [place.lat, place.lng])).pad(0.3), {
    padding: [40, 40],
    maxZoom: 11,
    animate: !reduceMotion(),
  });
}

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function syncMarkers({ fly = false } = {}) {
  const visible = new Set(filtered().map((place) => place.id));
  cluster.clearLayers();
  for (const place of places) {
    if (!visible.has(place.id)) continue;
    let marker = markers.get(place.id);
    const active = place.id === state.selectedId;
    if (!marker) {
      marker = L.marker([place.lat, place.lng], { icon: pinIcon(active), title: place.name });
      marker.bindTooltip(place.name, { direction: "top", offset: [0, -8] });
      marker.on("click", () => selectPlace(place.id));
      markers.set(place.id, marker);
    } else {
      marker.setIcon(pinIcon(active));
    }
    cluster.addLayer(marker);
  }
  if (state.selectedId && visible.has(state.selectedId) && fly) {
    const place = byId.get(state.selectedId);
    const zoom = place.region === "Lazio" || place.city === "Venice" ? 15 : 13;
    if (reduceMotion()) map.setView([place.lat, place.lng], zoom);
    else map.flyTo([place.lat, place.lng], zoom, { duration: 0.8 });
  }
}

/* ---------- Every church in Italy (from Wikidata), shown when zoomed in ---------- */

const CHURCH_ZOOM = 13;
const churchRenderer = L.canvas({ padding: 0.3 });
const churchLayer = L.layerGroup().addTo(map);
const churchMarkers = new Map();
const churchData = new Map();
let churchRun = 0;
let churchTimer = null;

const ChurchHint = L.Control.extend({
  options: { position: "topleft" },
  onAdd() {
    const el = L.DomUtil.create("div", "church-hint");
    L.DomEvent.disableClickPropagation(el);
    return el;
  },
});
const churchHint = new ChurchHint().addTo(map);

function setChurchHint(text) {
  const el = churchHint.getContainer();
  el.textContent = text;
  el.hidden = !text;
}

function churchIdFromHash(hash) {
  const match = /^church-(Q\d+)$/.exec(hash || "");
  return match ? match[1] : null;
}

/** Skip Wikidata churches that sit on top of one of the guide's own places. */
function nearCuratedPlace(church) {
  const here = L.latLng(church.lat, church.lng);
  for (const place of places) {
    if (Math.abs(place.lat - church.lat) > 0.002 || Math.abs(place.lng - church.lng) > 0.003) continue;
    if (here.distanceTo([place.lat, place.lng]) < 60) return true;
  }
  return false;
}

function churchStyle(active) {
  return active
    ? { radius: 8, color: "#4a1522", weight: 2, fillColor: "#c6a56a", fillOpacity: 1 }
    : { radius: 5, color: "#fbf8f3", weight: 1.5, fillColor: "#2f4a40", fillOpacity: 0.9 };
}

function syncChurchHighlight() {
  for (const [qid, marker] of churchMarkers) marker.setStyle(churchStyle(qid === state.churchId));
}

async function refreshChurches() {
  const run = ++churchRun;
  if (map.getZoom() < CHURCH_ZOOM) {
    churchLayer.clearLayers();
    churchMarkers.clear();
    setChurchHint("Zoom in to see every church");
    return;
  }
  setChurchHint("Loading churches…");
  let churches;
  try {
    churches = await churchesIn(map.getBounds().pad(0.2));
  } catch {
    if (run === churchRun) setChurchHint("Churches could not load. Check your connection.");
    return;
  }
  if (run !== churchRun) return;
  const keep = new Set();
  for (const church of churches) {
    if (nearCuratedPlace(church)) continue;
    keep.add(church.q);
    churchData.set(church.q, church);
    if (churchMarkers.has(church.q)) continue;
    const marker = L.circleMarker([church.lat, church.lng], {
      ...churchStyle(church.q === state.churchId),
      renderer: churchRenderer,
    });
    marker.bindTooltip(church.name, { direction: "top", offset: [0, -6] });
    marker.on("click", () => openChurch(church));
    churchMarkers.set(church.q, marker);
    churchLayer.addLayer(marker);
  }
  for (const [qid, marker] of churchMarkers) {
    if (keep.has(qid) || qid === state.churchId) continue;
    churchLayer.removeLayer(marker);
    churchMarkers.delete(qid);
  }
  setChurchHint(`${keep.size.toLocaleString()} churches in view`);
}

function queueChurches() {
  clearTimeout(churchTimer);
  churchTimer = setTimeout(refreshChurches, 250);
}
map.on("moveend", queueChurches);

function commonsPhoto(file) {
  if (!file) return null;
  return {
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=960`,
    page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
  };
}

function churchPhoto(church) {
  const photo = commonsPhoto(church.img);
  if (!photo) return null;
  const figure = document.createElement("figure");
  figure.className = "photo";
  const frame = document.createElement("div");
  frame.className = "photo-frame";
  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = church.name;
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => {
    frame.replaceChildren(externalLink("View the photo on Wikimedia Commons", photo.page));
    frame.classList.add("is-missing");
  });
  frame.append(img);
  const caption = document.createElement("figcaption");
  caption.append(
    document.createTextNode("Photo: Wikimedia Commons · "),
    externalLink("author and license", photo.page)
  );
  figure.append(frame, caption);
  return figure;
}

function churchFacts(church) {
  const rows = [
    ["Built", church.y ? (church.y < 0 ? `${-church.y} BC` : String(church.y)) : ""],
    ["Dedicated to", church.de],
    ["Style", church.st],
    ["Architect", church.ar],
    ["Heritage status", church.he],
  ].filter(([, value]) => value);
  if (!rows.length) return null;
  const list = document.createElement("dl");
  list.className = "facts";
  for (const [label, value] of rows) {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    list.append(dt, dd);
  }
  return list;
}

function churchReferences(church) {
  const refs = [];
  if (church.site) refs.push(["Official website", church.site]);
  if (church.we) refs.push([`Wikipedia (English): ${church.we}`, wikiUrl("en", church.we)]);
  if (church.wi) refs.push([`Wikipedia (Italian): ${church.wi}`, wikiUrl("it", church.wi)]);
  refs.push([`Wikidata: ${church.q}`, `https://www.wikidata.org/wiki/${church.q}`]);
  const section = document.createElement("section");
  section.className = "refs";
  const heading = document.createElement("h3");
  heading.textContent = "References";
  const list = document.createElement("ol");
  for (const [label, href] of refs) {
    const item = document.createElement("li");
    item.append(externalLink(label, href));
    list.append(item);
  }
  const note = document.createElement("p");
  note.textContent =
    "Facts on this page come from Wikidata and Wikipedia, which volunteers edit. Check Mass times and opening hours with the parish before a visit.";
  section.append(heading, list, note);
  return section;
}

async function renderChurch(church) {
  detailEl.replaceChildren();
  const back = document.createElement("button");
  back.type = "button";
  back.className = "back";
  back.textContent = backLabel();
  back.addEventListener("click", () => clearSelection());

  const title = document.createElement("h2");
  title.textContent = church.name;

  const meta = document.createElement("div");
  meta.className = "meta";
  if (church.town) {
    const where = document.createElement("span");
    where.textContent = church.town;
    meta.append(where);
  }
  const badge = document.createElement("span");
  badge.className = "badge church";
  badge.textContent = "Church";
  meta.append(badge);

  const facts = churchFacts(church);

  const about = document.createElement("div");
  about.className = "account";
  const hasArticle = church.we || church.wi;
  const loading = document.createElement("p");
  loading.className = "muted";
  loading.textContent = hasArticle ? "Loading the Wikipedia summary…" : "";
  if (hasArticle) about.append(loading);

  const photo = churchPhoto(church);
  detailEl.append(back, ...(photo ? [photo] : []), title, meta, ...(facts ? [facts] : []), about, churchReferences(church));
  detailEl.hidden = false;
  listEl.hidden = true;
  toolsEl.hidden = true;
  tripEl.hidden = true;
  histEl.hidden = true;
  detailEl.scrollTop = 0;
  document.title = `${church.name} — Loci Sacri`;

  if (!hasArticle) {
    const none = document.createElement("p");
    none.className = "muted";
    none.textContent =
      "No encyclopedia article describes this church yet, so the guide shows only the facts recorded on Wikidata.";
    about.append(none);
    return;
  }
  const summary = await wikipediaSummary(church);
  if (state.churchId !== church.q) return;
  about.replaceChildren();
  if (!summary) {
    loading.textContent = "The Wikipedia summary could not load. The article is linked below.";
    about.append(loading);
    return;
  }
  const label = document.createElement("span");
  label.className = "source-label";
  label.textContent = `From Wikipedia (${summary.lang === "en" ? "English" : "Italian"})`;
  const text = document.createElement("p");
  text.textContent = summary.text;
  const credit = document.createElement("p");
  credit.className = "muted";
  credit.append(
    document.createTextNode("Text under "),
    externalLink("CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"),
    document.createTextNode(". "),
    externalLink("Read the full article", summary.url || wikiUrl(summary.lang, summary.lang === "en" ? church.we : church.wi))
  );
  about.append(label, text, credit);
}

function openChurch(church, { fly = false } = {}) {
  state.selectedId = null;
  state.churchId = church.q;
  churchData.set(church.q, church);
  renderList();
  syncMarkers();
  syncChurchHighlight();
  const hash = `#church-${church.q}`;
  if (location.hash !== hash) history.pushState(null, "", hash);
  renderChurch(church);
  if (fly) map.setView([church.lat, church.lng], 16);
  if (window.matchMedia("(max-width: 860px)").matches) setMobileView("detail");
}

async function openChurchById(qid) {
  const church = churchData.get(qid) || (await churchById(qid));
  if (church) openChurch(church, { fly: true });
}

/* ---------- Our trip: main stops, driving legs, and places along the way ---------- */

const ROUTE_CORRIDOR_KM = 20;

function kmBetween(a, b) {
  const rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(b[0] - a[0]);
  const dLng = rad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

// Distance from a point to a path (km), and how far along the path the closest point is (km).
function nearPath(point, path) {
  const kx = 111.32 * Math.cos((point[0] * Math.PI) / 180);
  const ky = 110.57;
  let best = Infinity;
  let along = 0;
  let run = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    const ax = (a[1] - point[1]) * kx;
    const ay = (a[0] - point[0]) * ky;
    const dx = (b[1] - a[1]) * kx;
    const dy = (b[0] - a[0]) * ky;
    const len2 = dx * dx + dy * dy || 1e-9;
    const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2));
    const d = Math.hypot(ax + t * dx, ay + t * dy);
    const seg = kmBetween(a, b);
    if (d < best) {
      best = d;
      along = run + t * seg;
    }
    run += seg;
  }
  return { off: best, along };
}

const tripPlan = (() => {
  const cityOf = new Map();
  const cityPlaces = trip.stops.map(() => []);
  for (const place of places) {
    trip.stops.forEach((stop, i) => {
      if (cityOf.has(place.id)) return;
      if (kmBetween([stop.lat, stop.lng], [place.lat, place.lng]) <= stop.radius) {
        cityOf.set(place.id, i);
        cityPlaces[i].push(place);
      }
    });
  }
  const dayTripPlaces = trip.stops.map((stop) => (stop.dayTrips || []).map(() => []));
  for (const place of places) {
    if (cityOf.has(place.id)) continue;
    trip.stops.forEach((stop, i) => {
      (stop.dayTrips || []).forEach((day, j) => {
        if (cityOf.has(place.id)) return;
        if (kmBetween([day.lat, day.lng], [place.lat, place.lng]) <= day.radius) {
          cityOf.set(place.id, `${i}-${j}`);
          dayTripPlaces[i][j].push(place);
        }
      });
    });
  }
  const legPlaces = trip.legs.map(() => []);
  for (const place of places) {
    if (cityOf.has(place.id)) continue;
    let bestLeg = -1;
    let best = null;
    trip.legs.forEach((leg, i) => {
      const hit = nearPath([place.lat, place.lng], leg.path);
      if (hit.off <= ROUTE_CORRIDOR_KM && (!best || hit.off < best.off)) {
        best = hit;
        bestLeg = i;
      }
    });
    if (bestLeg >= 0) legPlaces[bestLeg].push({ place, off: best.off, along: best.along });
  }
  legPlaces.forEach((list) => list.sort((a, b) => a.along - b.along));
  const ids = new Set([...cityOf.keys(), ...legPlaces.flat().map((x) => x.place.id)]);
  return { cityPlaces, dayTripPlaces, legPlaces, ids };
})();

const tripLayer = L.layerGroup();
const legLines = trip.legs.map((leg, i) =>
  L.polyline(leg.path, { color: routeColor(), weight: 4, opacity: 0.75, lineJoin: "round", interactive: true })
    .bindTooltip(`${leg.from} to ${leg.to}`, { sticky: true })
    .on("click", () => focusLeg(i))
);
legLines.forEach((line) => tripLayer.addLayer(line));
trip.stops.forEach((stop, i) => {
  const marker = L.marker([stop.lat, stop.lng], {
    icon: L.divIcon({
      className: "trip-stop-shell",
      html: `<span class="trip-stop">${i + 1}</span>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    }),
    title: stop.name,
    zIndexOffset: 1000,
  });
  marker.bindTooltip(`${i + 1}. ${stop.name}`, { direction: "top", offset: [0, -12] });
  marker.on("click", () => focusStop(i));
  tripLayer.addLayer(marker);
  (stop.dayTrips || []).forEach((day) => {
    const dot = L.marker([day.lat, day.lng], {
      icon: L.divIcon({ className: "trip-stop-shell", html: '<span class="trip-stop is-minor"></span>', iconSize: [16, 16], iconAnchor: [8, 8] }),
      title: day.name,
      zIndexOffset: 900,
    });
    dot.bindTooltip(`${day.name} · day trip from ${stop.name}`, { direction: "top", offset: [0, -8] });
    dot.on("click", () => focusPoint(day.lat, day.lng));
    tripLayer.addLayer(dot);
  });
});

function driveTime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = Math.round((minutes % 60) / 5) * 5;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

function tripCard(place, note) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card trip-card";
  card.dataset.id = place.id;
  const kicker = document.createElement("span");
  kicker.className = "kicker";
  kicker.textContent = note ? `${place.city} · ${note}` : place.city;
  const title = document.createElement("span");
  title.className = "card-title";
  title.textContent = place.name;
  const summary = document.createElement("span");
  summary.className = "card-summary";
  summary.textContent = place.summary;
  card.append(kicker, title, summary);
  card.addEventListener("click", () => selectPlace(place.id, { fromList: true }));
  return card;
}

function offRoadNote(off) {
  if (off < 3) return "on the way";
  return `${Math.round(off)} km from the road`;
}

function renderTrip() {
  tripEl.replaceChildren();
  const head = document.createElement("div");
  head.className = "trip-head";
  const h = document.createElement("h2");
  h.textContent = trip.title;
  const total = trip.legs.reduce((sum, leg) => sum + leg.km, 0);
  const minutes = trip.legs.reduce((sum, leg) => sum + leg.minutes, 0);
  const sub = document.createElement("p");
  const days = trip.stops.reduce((sum, stop) => sum + (stop.dayTrips || []).length, 0);
  sub.textContent = `${trip.stops.length} stops from Rome to Lucca, about ${total.toLocaleString("en-US")} km and ${driveTime(minutes)} of driving in all, with holy places to stop at along each road. Plus ${days} day trips from the stops.`;
  const controls = document.createElement("div");
  controls.className = "trip-controls";
  const collapseAll = document.createElement("button");
  collapseAll.type = "button";
  collapseAll.textContent = "Collapse all";
  collapseAll.addEventListener("click", () => setTripStopsCollapsed(true));
  const expandAll = document.createElement("button");
  expandAll.type = "button";
  expandAll.textContent = "Expand all";
  expandAll.addEventListener("click", () => setTripStopsCollapsed(false));
  const all = document.createElement("button");
  all.type = "button";
  all.className = "trip-all";
  all.textContent = "Show the whole route";
  all.addEventListener("click", () => focusTrip());
  controls.append(collapseAll, expandAll, all);
  head.append(h, sub, controls);
  tripEl.append(head);

  trip.stops.forEach((stop, i) => {
    const city = document.createElement("section");
    city.className = "trip-city";
    const title = document.createElement("button");
    title.type = "button";
    title.className = "trip-city-title";
    title.setAttribute("aria-expanded", "false");
    const content = document.createElement("div");
    content.className = "trip-city-content";
    content.hidden = true;
    content.id = `trip-stop-content-${stop.id}`;
    title.setAttribute("aria-controls", content.id);
    title.innerHTML = `<span class="trip-num">${i + 1}</span>`;
    const name = document.createElement("span");
    name.textContent = stop.name;
    title.append(name);
    title.addEventListener("click", () => {
      const expanded = title.getAttribute("aria-expanded") === "true";
      title.setAttribute("aria-expanded", String(!expanded));
      content.hidden = expanded;
    });
    city.append(title, content);

    const note = document.createElement("p");
    note.className = "trip-note";
    note.textContent = stop.note;
    content.append(note);
    const vanBox = cityVisitBox(stop.id);
    if (vanBox) content.append(vanBox);
    const guideBox = travelGuideBox(stop.id);
    if (guideBox) content.append(guideBox);
    const here = tripPlan.cityPlaces[i];
    if (here.length) {
      const box = document.createElement("details");
      box.className = "trip-places";
      const summary = document.createElement("summary");
      summary.textContent = `${here.length} ${here.length === 1 ? "place" : "places"} in ${stop.name}`;
      box.append(summary);
      for (const place of here) box.append(tripCard(place));
      content.append(box);
    }
    const dayTrips = stop.dayTrips || [];
    if (dayTrips.length) {
      const label = document.createElement("p");
      label.className = "trip-along";
      label.textContent = dayTrips.length === 1 ? "Day trip" : "Day trips";
      content.append(label);
      dayTrips.forEach((day, j) => {
        const box = document.createElement("section");
        box.className = "trip-day";
        const dayTitle = document.createElement("button");
        dayTitle.type = "button";
        dayTitle.className = "trip-day-title";
        dayTitle.textContent = day.name;
        dayTitle.addEventListener("click", () => focusPoint(day.lat, day.lng));
        const facts = document.createElement("p");
        facts.className = "trip-leg-facts";
        facts.textContent = `From ${stop.name} · about ${day.km} km, ${driveTime(day.minutes)} each way`;
        const dayNote = document.createElement("p");
        dayNote.className = "trip-note";
        dayNote.textContent = day.note;
        box.append(dayTitle, facts, dayNote);
        const dayVan = cityVisitBox(day.id);
        if (dayVan) box.append(dayVan);
        const there = tripPlan.dayTripPlaces[i][j];
        if (there.length) {
          const list = document.createElement("details");
          list.className = "trip-places";
          const summary = document.createElement("summary");
          summary.textContent = `${there.length} ${there.length === 1 ? "place" : "places"} in ${day.name}`;
          list.append(summary);
          for (const place of there) list.append(tripCard(place));
          box.append(list);
        }
        content.append(box);
      });
    }
    tripEl.append(city);

    const leg = trip.legs[i];
    if (!leg) return;
    const block = document.createElement("section");
    block.className = "trip-leg";
    if (state.leg === i) block.classList.add("is-active");
    const legTitle = document.createElement("button");
    legTitle.type = "button";
    legTitle.className = "trip-leg-title";
    legTitle.textContent = `${leg.from} to ${leg.to}`;
    legTitle.addEventListener("click", () => focusLeg(i));
    const facts = document.createElement("p");
    facts.className = "trip-leg-facts";
    facts.textContent = `About ${leg.km} km · ${driveTime(leg.minutes)} without stops`;
    const via = document.createElement("p");
    via.className = "trip-note";
    via.textContent = leg.via;
    block.append(legTitle, facts, via);
    const along = tripPlan.legPlaces[i];
    if (along.length) {
      const label = document.createElement("p");
      label.className = "trip-along";
      label.textContent = along.length === 1 ? "1 place along the way" : `${along.length} places along the way`;
      block.append(label);
      for (const { place, off } of along) block.append(tripCard(place, offRoadNote(off)));
    } else {
      const none = document.createElement("p");
      none.className = "trip-note";
      none.textContent = "No major shrines right on this road. Zoom in on the map to see every church along it.";
      block.append(none);
    }
    content.append(block);
  });
}

function setTripStopsCollapsed(collapsed) {
  tripEl.querySelectorAll(".trip-city").forEach((city) => {
    const title = city.querySelector(".trip-city-title");
    const content = city.querySelector(".trip-city-content");
    title.setAttribute("aria-expanded", String(!collapsed));
    content.hidden = collapsed;
  });
}
function highlightLeg() {
  legLines.forEach((line, i) => {
    const on = state.leg === null || state.leg === i;
    line.setStyle({ weight: state.leg === i ? 6 : 4, opacity: on ? 0.85 : 0.35 });
  });
  tripEl.querySelectorAll(".trip-leg").forEach((el, i) => el.classList.toggle("is-active", state.leg === i));
}

function showOnMapIfMobile() {
  if (window.matchMedia("(max-width: 860px)").matches) setMobileView("map");
}

function focusTrip() {
  state.leg = null;
  highlightLeg();
  showOnMapIfMobile();
  map.invalidateSize();
  map.fitBounds(L.featureGroup(legLines).getBounds(), { padding: [30, 30], animate: !reduceMotion() });
}

function focusLeg(i) {
  state.leg = i;
  highlightLeg();
  showOnMapIfMobile();
  map.invalidateSize();
  map.fitBounds(legLines[i].getBounds(), { padding: [40, 40], animate: !reduceMotion() });
}

function focusPoint(lat, lng) {
  showOnMapIfMobile();
  map.invalidateSize();
  if (reduceMotion()) map.setView([lat, lng], 13);
  else map.flyTo([lat, lng], 13, { duration: 0.8 });
}

function focusStop(i) {
  focusPoint(trip.stops[i].lat, trip.stops[i].lng);
}


/* History: major moments of Catholic history in Italy */
const MODE_HASH = { places: "", trip: "#trip", history: "#history", saints: "#saints" };
function modeHash(mode) {
  if (mode === "saints" && state.saintId) return `#saint-${state.saintId}`;
  return MODE_HASH[mode] ?? "";
}
function modeTitle() {
  if (state.mode === "trip") return "Our trip — Loci Sacri";
  if (state.mode === "history") return "History — Loci Sacri";
  if (state.mode === "saints") return "Saints — Loci Sacri";
  return "Loci Sacri — Relics and church history of Italy";
}
function backLabel() {
  if (state.mode === "trip") return "Back to the trip";
  if (state.mode === "history") return "Back to history";
  if (state.mode === "saints") return state.saintId ? `Back to ${saintById.get(state.saintId).name}` : "Back to saints";
  return "All places";
}

function eventPoint(event) {
  if (typeof event.lat === "number") return [event.lat, event.lng];
  const place = byId.get(event.places[0]);
  return [place.lat, place.lng];
}

const historyIds = new Set(historyEvents.flatMap((event) => event.places).filter((id) => byId.has(id)));
const significanceForEvent = (event) =>
  event.places
    .map((id) => significanceForPlace(id, historyIds))
    .sort((a, b) => a.rank - b.rank)[0] || significanceTiers.local;
const historyLayer = L.layerGroup();
const historyMarkers = new Map();
historyEvents.forEach((event) => {
  const marker = L.marker(eventPoint(event), {
    icon: L.divIcon({
      className: "hist-pin-shell",
      html: `<span class="hist-pin">${String(Math.floor(event.year))}</span>`,
      iconSize: [44, 22],
      iconAnchor: [22, 11],
    }),
    title: event.title,
    zIndexOffset: 1000,
  });
  marker.bindTooltip(`${event.label} · ${event.title}`, { direction: "top", offset: [0, -10] });
  marker.on("click", () => openEvent(event.id, { fly: false }));
  historyMarkers.set(event.id, marker);
  historyLayer.addLayer(marker);
});

function renderHistory() {
  histEl.replaceChildren();
  const head = document.createElement("div");
  head.className = "trip-head";
  const h = document.createElement("h2");
  h.textContent = "History";
  const sub = document.createElement("p");
  sub.textContent = `${historyEvents.length} moments in the story of the Church in Italy, from the martyrdom of Peter to the election of Leo XIV, including the Crusades and the battles Italy remembers. Tap one to see it on the map.`;
  head.append(h, sub);
  const tierKey = document.createElement("p");
  tierKey.className = "significance-key";
  tierKey.textContent = significanceTiers.order.map((id) => significanceTiers[id].keyText).join(" · ");
  head.append(tierKey);
  histEl.append(head);
  for (const [key, name, span] of historyEras) {
    const events = historyEvents.filter((event) => event.era === key);
    if (!events.length) continue;
    const era = document.createElement("section");
    era.className = "hist-era";
    const title = document.createElement("h3");
    title.textContent = name;
    const when = document.createElement("p");
    when.className = "hist-span";
    when.textContent = span;
    era.append(title, when);
    for (const event of events) era.append(historyCard(event));
    histEl.append(era);
  }
}

function historyCard(event) {
  const box = document.createElement("details");
  box.className = "hist-event";
  box.id = `ev-${event.id}`;
  const summary = document.createElement("summary");
  const year = document.createElement("span");
  year.className = "hist-year";
  year.textContent = event.label;
  const text = document.createElement("span");
  text.className = "hist-head";
  const title = document.createElement("span");
  title.className = "hist-title";
  title.textContent = event.title;
  const where = document.createElement("span");
  where.className = "hist-where";
  where.textContent = event.where;
  text.append(title, where);
  summary.append(year, text);
  box.append(summary);

  const body = document.createElement("div");
  body.className = "hist-body";
  const p = document.createElement("p");
  p.textContent = event.text;
  body.append(p);
  const eventTier = significanceForEvent(event);
  const tierNote = document.createElement("p");
  tierNote.className = `hist-significance significance-${eventTier.id}`;
  tierNote.textContent = `${eventTier.label} significance · ${eventTier.description}`;
  body.append(tierNote);
  if (event.certainty === "tradition") {
    const tag = document.createElement("p");
    tag.className = "hist-note";
    tag.textContent = "Parts of this story rest on tradition rather than on records from the time.";
    body.append(tag);
  }
  const linked = event.places.map((id) => byId.get(id)).filter(Boolean);
  if (linked.length) {
    const label = document.createElement("p");
    label.className = "trip-along";
    label.textContent = linked.length === 1 ? "Visit" : "Visit these places";
    body.append(label);
    for (const place of linked) body.append(tripCard(place));
  }
  const eventRefs = catholicFirst([...(event.refs || []), ...(historyCatholicRefs[event.id] || [])]);
  if (eventRefs.length) {
    const refs = document.createElement("p");
    refs.className = "hist-refs";
    refs.append("Sources: ");
    eventRefs.forEach(([name, url], i) => {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = name.replace(/^Wikipedia: /, "");
      if (i) refs.append(" · ");
      refs.append(a);
    });
    if (eventRefs.some(([name]) => name.startsWith("Wikipedia"))) refs.append(" (Wikipedia)");
    body.append(refs);
  }
  box.append(body);
  box.addEventListener("toggle", () => {
    if (box.open) {
      highlightEvent(event.id);
      if (!box.dataset.quiet) focusEvent(event);
      delete box.dataset.quiet;
    }
  });
  return box;
}

function highlightEvent(id) {
  historyMarkers.forEach((marker, key) => {
    const el = marker.getElement()?.querySelector(".hist-pin");
    if (el) el.classList.toggle("is-active", key === id);
    marker.setZIndexOffset(key === id ? 2000 : 1000);
  });
}

function focusEvent(event) {
  const point = eventPoint(event);
  showOnMapIfMobile();
  map.invalidateSize();
  if (reduceMotion()) map.setView(point, 12);
  else map.flyTo(point, 12, { duration: 0.8 });
}

function openEvent(id, { fly = true } = {}) {
  if (state.mode !== "history") setMode("history");
  const box = histEl.querySelector(`#ev-${CSS.escape(id)}`);
  if (!box) return;
  if (window.matchMedia("(max-width: 860px)").matches) setMobileView("places");
  if (!fly) box.dataset.quiet = "1";
  if (box.open) highlightEvent(id);
  box.open = true;
  box.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" });
}

/* ---------- Saints ---------- */

const saintById = new Map(saints.map((saint) => [saint.id, saint]));
const saintPlaceIds = new Map(
  saints.map((saint) => [
    saint.id,
    places
      .filter((place) => (place.saints || []).some((name) => saint.match.includes(name)))
      .filter((place) => !(saint.exclude || []).includes(place.id))
      .map((place) => place.id),
  ]),
);
const allSaintPlaces = new Set([...saintPlaceIds.values()].flat());

function saintScope() {
  return state.saintId ? new Set(saintPlaceIds.get(state.saintId)) : allSaintPlaces;
}

function saintsForPlace(place) {
  return saints.filter((saint) => saintPlaceIds.get(saint.id).includes(place.id));
}

function sortName(saint) {
  return fold(saint.name.replace(/^(St\.|Sts\.|The|Blessed)\s+/, ""));
}

function renderSaints() {
  saintsEl.replaceChildren();
  const head = document.createElement("div");
  head.className = "trip-head";
  const h = document.createElement("h2");
  h.textContent = "Saints";
  const sub = document.createElement("p");
  sub.textContent = `${saints.length} saints whose tombs, relics, or shrines are in this guide. Each page tells the saint’s story and where to find them in Italy.`;
  const searchLabel = document.createElement("label");
  searchLabel.className = "search saint-search";
  const searchHint = document.createElement("span");
  searchHint.className = "sr-only";
  searchHint.textContent = "Search saints";
  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "Search a saint";
  search.autocomplete = "off";
  search.setAttribute("aria-label", "Search saints");
  searchLabel.append(searchHint, search);
  head.append(h, sub, searchLabel);
  const list = document.createElement("div");
  list.className = "saint-list";
  list.setAttribute("role", "list");
  const cards = [...saints]
    .sort((a, b) => (b.id === "mary") - (a.id === "mary") || sortName(a).localeCompare(sortName(b)))
    .map((saint) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card saint-card";
      card.setAttribute("role", "listitem");
      const kicker = document.createElement("span");
      kicker.className = "kicker";
      kicker.textContent = [saint.dates, saint.feast && `Feast ${saint.feast}`].filter(Boolean).join(" · ");
      const title = document.createElement("span");
      title.className = "card-title";
      title.textContent = saint.name;
      const summary = document.createElement("span");
      summary.className = "card-summary";
      summary.textContent = saint.title;
      const thumb = commonsCredit(saint.photo, 160);
      if (thumb) {
        const img = document.createElement("img");
        img.className = "saint-thumb";
        img.src = thumb.src;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => {
          img.remove();
          card.classList.remove("has-thumb");
        });
        const text = document.createElement("span");
        text.className = "saint-card-text";
        text.append(kicker, title, summary);
        card.classList.add("has-thumb");
        card.append(img, text);
      } else {
        card.append(kicker, title, summary);
      }
      card.addEventListener("click", () => openSaint(saint.id, { fromList: true }));
      card.dataset.text = fold([saint.name, saint.italian, saint.title, ...saint.match].join(" "));
      return card;
    });
  list.append(...cards);
  const none = document.createElement("p");
  none.className = "saint-none";
  none.textContent = "No saint matches that name.";
  none.hidden = true;
  search.addEventListener("input", () => {
    const q = fold(search.value.trim());
    let shown = 0;
    for (const card of cards) {
      const hit = !q || card.dataset.text.includes(q);
      card.hidden = !hit;
      if (hit) shown++;
    }
    none.hidden = shown > 0;
  });
  saintsEl.append(head, list, none);
}

function renderSaintPost(saint) {
  detailEl.replaceChildren();
  const back = document.createElement("button");
  back.type = "button";
  back.className = "back";
  back.textContent = "All saints";
  back.addEventListener("click", closeSaint);

  const title = document.createElement("h2");
  title.textContent = saint.name;
  const italian = document.createElement("p");
  italian.className = "italian";
  italian.textContent = saint.italian || "";

  const meta = document.createElement("div");
  meta.className = "meta";
  for (const bit of [saint.dates, saint.feast && `Feast day ${saint.feast}`, saint.title]) {
    if (!bit) continue;
    const span = document.createElement("span");
    span.textContent = bit;
    meta.append(span);
  }

  const linked = saintPlaceIds.get(saint.id).map((id) => byId.get(id));
  const cards = document.createElement("div");
  cards.className = "saint-places";
  if (linked.length) {
    const label = document.createElement("p");
    label.className = "trip-along";
    label.textContent = linked.length === 1 ? "In this guide" : `In this guide · ${linked.length} places`;
    cards.append(label);
    for (const place of linked) cards.append(tripCard(place));
  }

  const blocks = [
    pageSection("history", "History", saint.history, null, true),
    pageSection("location", "Location", saint.location, null, true),
  ].filter(Boolean);
  blocks.at(-1).append(cards);
  const toggle = sectionToggle(blocks);

  const nodes = [back, title];
  if (saint.italian) nodes.push(italian);
  nodes.push(meta);
  const figure = figureFor(commonsCredit(saint.photo), saint.name, "portrait", "Image");
  if (figure) nodes.push(figure);
  nodes.push(toggle, ...blocks);
  if (saint.refs?.length) {
    const section = document.createElement("section");
    section.className = "refs";
    const heading = document.createElement("h3");
    heading.textContent = "References";
    section.append(heading, ...refLists(saint.refs));
    nodes.push(section);
  }
  detailEl.append(...nodes);
  detailEl.hidden = false;
  listEl.hidden = true;
  toolsEl.hidden = true;
  tripEl.hidden = true;
  histEl.hidden = true;
  saintsEl.hidden = true;
  detailEl.scrollTop = 0;
  document.title = `${saint.name} — Loci Sacri`;
}

function frameSaint(saint) {
  const pts = saintPlaceIds.get(saint.id).map((id) => byId.get(id)).map((p) => [p.lat, p.lng]);
  if (!pts.length || map.getSize().x < 40) return;
  if (pts.length === 1) {
    if (reduceMotion()) map.setView(pts[0], 13);
    else map.flyTo(pts[0], 13, { duration: 0.8 });
  } else {
    map.fitBounds(L.latLngBounds(pts), { padding: [40, 40], maxZoom: 13, animate: !reduceMotion() });
  }
}

function openSaint(id, { updateHash = true, fromList = false } = {}) {
  const saint = saintById.get(id);
  if (!saint) return;
  if (state.mode !== "saints") setMode("saints", { updateHash: false });
  state.saintId = id;
  state.selectedId = null;
  state.churchId = null;
  renderSaintPost(saint);
  const wanted = `#saint-${id}`;
  if (updateHash && location.hash !== wanted) history.pushState(null, "", location.pathname + location.search + wanted);
  syncMarkers();
  frameSaint(saint);
  if (window.matchMedia("(max-width: 860px)").matches) setMobileView("detail");
  else if (fromList) detailEl.querySelector(".back")?.focus();
}

function closeSaint() {
  state.saintId = null;
  clearSelection();
  frameResults();
}

function showModePanels() {
  const placesMode = state.mode === "places";
  listEl.hidden = !placesMode;
  toolsEl.hidden = !placesMode;
  tripEl.hidden = state.mode !== "trip";
  histEl.hidden = state.mode !== "history";
  saintsEl.hidden = state.mode !== "saints";
}

function setMode(mode, { updateHash = true } = {}) {
  if (mode === state.mode && !state.selectedId && !state.churchId && !state.saintId) return;
  if (state.saintId) {
    state.saintId = null;
    if (!state.selectedId && !state.churchId) {
      detailEl.hidden = true;
      detailEl.replaceChildren();
    }
  }
  state.mode = mode;
  document.querySelectorAll(".modes button").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.mode === mode ? "true" : "false");
  });
  app.classList.toggle("mode-trip", mode === "trip");
  app.classList.toggle("mode-history", mode === "history");
  app.classList.toggle("mode-saints", mode === "saints");
  if (mode === "saints" && !saintsEl.childElementCount) renderSaints();
  if (mode === "trip") {
    if (!tripEl.childElementCount) renderTrip();
    setTripStopsCollapsed(true);
    tripEl.querySelectorAll("details").forEach((section) => { section.open = false; });
    tripLayer.addTo(map);
  } else {
    map.removeLayer(tripLayer);
    state.leg = null;
  }
  if (mode === "history") {
    if (!histEl.childElementCount) renderHistory();
    historyLayer.addTo(map);
  } else {
    map.removeLayer(historyLayer);
  }
  if (state.selectedId || state.churchId) clearSelection({ updateHash });
  else {
    showModePanels();
    if (updateHash) {
      const wanted = modeHash(mode);
      if (location.hash !== wanted) history.pushState(null, "", location.pathname + location.search + wanted);
    }
    document.title = modeTitle();
    renderList();
    syncMarkers();
  }
  if (window.matchMedia("(max-width: 860px)").matches) setMobileView("places");
  if (mode === "trip") {
    highlightLeg();
    map.fitBounds(L.featureGroup(legLines).getBounds(), { padding: [30, 30], animate: !reduceMotion() });
  } else if (mode === "history") {
    map.fitBounds(L.latLngBounds(historyEvents.map(eventPoint)), { padding: [40, 40], animate: !reduceMotion() });
  } else if (mode === "saints") {
    frameResults();
  } else {
    showItaly();
  }
}

document.querySelectorAll(".modes button").forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

fillRegions();
renderList();
syncMarkers();
showItaly();
refreshChurches();

document.querySelectorAll(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    state.kind = button.dataset.kind;
    document.querySelectorAll(".filters button").forEach((other) => {
      other.setAttribute("aria-pressed", other === button ? "true" : "false");
    });
    if (state.selectedId) clearSelection();
    else {
      renderList();
      syncMarkers();
    }
    frameResults();
  });
});

searchEl.addEventListener("input", () => {
  state.query = searchEl.value;
  if (state.selectedId) {
    state.selectedId = null;
    detailEl.hidden = true;
    listEl.hidden = false;
    toolsEl.hidden = false;
    if (location.hash) history.pushState(null, "", location.pathname + location.search);
  }
  renderList();
  syncMarkers();
  frameResults();
});

regionEl.addEventListener("change", () => {
  state.region = regionEl.value;
  if (state.selectedId) clearSelection();
  else {
    renderList();
    syncMarkers();
  }
  frameResults();
});

keyToggle.addEventListener("click", () => {
  const open = keyBody.hidden;
  keyBody.hidden = !open;
  keyToggle.setAttribute("aria-expanded", open ? "true" : "false");
});

resetBtn.addEventListener("click", showItaly);

document.querySelectorAll(".dock button").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.view === "map") setMobileView("map");
    else setMobileView(state.selectedId ? "detail" : "places");
  });
});

/* ---------- In depth ---------- */
const deepEl = document.getElementById("deep");
let deepId = null;
let deepMap = null;

function galleryImageFit(width, height, requested) {
  if (requested === "contain" || requested === "cover") return requested;
  if (!width || !height) return "contain";
  const ratio = width / height;
  const frameRatio = 3 / 2;
  const croppedFraction = 1 - Math.min(ratio, frameRatio) / Math.max(ratio, frameRatio);
  return croppedFraction > 0.15 ? "contain" : "cover";
}

function renderDeep(id) {
  const page = deepPage(id);
  deepEl.replaceChildren();
  const bar = document.createElement("div");
  bar.className = "deep-bar";
  const back = document.createElement("button");
  back.type = "button";
  back.className = "deep-back";
  back.textContent = page.close;
  back.addEventListener("click", () => closeDeep());
  const barTitle = document.createElement("span");
  barTitle.className = "deep-bar-title";
  barTitle.textContent = page.name;
  bar.append(back, barTitle);

  const wrap = document.createElement("div");
  wrap.className = "deep-wrap";
  const toc = document.createElement("nav");
  toc.className = "deep-toc";
  toc.setAttribute("aria-label", "Parts of this page");
  const tocLabel = document.createElement("p");
  tocLabel.className = "deep-toc-label";
  tocLabel.textContent = "Contents";
  const tocList = document.createElement("ol");
  toc.append(tocLabel, tocList);

  // No orphans: keep "St." with its name and the last two words together.
  const noOrphan = (t) => t.replace(/\bSt\. /g, "St.\u00a0").replace(/ (\S+)$/, "\u00a0$1");
  const body = document.createElement("div");
  body.className = "deep-body";
  const head = document.createElement("header");
  head.className = "deep-head";
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = page.eyebrow;
  const h = document.createElement("h2");
  h.textContent = noOrphan(page.name);
  const it = document.createElement("p");
  it.className = "italian";
  it.textContent = page.subtitle;
  const intro = document.createElement("p");
  intro.className = "deep-intro";
  intro.textContent = page.intro;
  head.append(eyebrow, h, it, intro);
  body.append(head);

  // Site plan: satellite map with a numbered pin for each stop on the walk.
  if (deepMap) { deepMap.remove(); deepMap = null; }
  const numberOf = new Map(page.chapters.map((ch, i) => [ch.id, String(i + 1).padStart(2, "0")]));
  const pins = new Map();
  if (page.plan && window.L) {
    const planSec = document.createElement("section");
    planSec.className = "deep-plan";
    planSec.id = "deep-plan";
    const ph = document.createElement("h3");
    ph.textContent = "Site Plan";
    const pnote = document.createElement("p");
    pnote.className = "deep-plan-note";
    pnote.textContent = `Tap a number to go to that stop. ${page.plan.note || ""}`.trim();
    const mapDiv = document.createElement("div");
    mapDiv.className = "deep-plan-map";
    planSec.append(ph, pnote, mapDiv);
    body.append(planSec);
    deepMap = L.map(mapDiv, { scrollWheelZoom: false, zoomControl: true, attributionControl: true, zoomSnap: 0.25 })
      .setView([41.9022, 12.454], 17);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 20, maxNativeZoom: 19,
      attribution: "Imagery © Esri, Maxar, Earthstar Geographics",
    }).addTo(deepMap);
    const bounds = [];
    for (const ch of page.chapters) {
      if (!ch.plan) continue;
      const n = numberOf.get(ch.id);
      const marker = L.marker(ch.plan, {
        icon: L.divIcon({ className: "deep-pin", html: `<span>${Number(n)}</span>`, iconSize: [22, 22], iconAnchor: [11, 11] }),
        title: `${Number(n)}. ${ch.title}`,
        keyboard: true,
      }).addTo(deepMap);
      marker.bindTooltip(`${Number(n)}. ${ch.title}`, { direction: "top", offset: [0, -12] });
      marker.on("click", () => body.querySelector(`#deep-${ch.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
      pins.set(ch.id, marker);
      if (!page.plan.fitExclude?.includes(ch.id)) bounds.push(ch.plan);
    }
    deepMap.walkBounds = bounds;
  }

  const label = (text) => {
    const el = document.createElement("p");
    el.className = "deep-label";
    el.textContent = text;
    return el;
  };

  page.chapters.forEach((ch, i) => {
    if (ch.part) {
      const pli = document.createElement("li");
      pli.className = "deep-toc-part";
      pli.textContent = ch.part.title;
      tocList.append(pli);
      const part = document.createElement("header");
      part.className = "deep-part";
      const pt = document.createElement("h3");
      pt.textContent = noOrphan(ch.part.title);
      part.append(pt);
      if (ch.part.intro) {
        const pi = document.createElement("p");
        pi.textContent = ch.part.intro;
        part.append(pi);
      }
      body.append(part);
    }
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = deepHash(id);
    const tocText = document.createElement("span");
    tocText.textContent = noOrphan(ch.title);
    a.append(tocText);
    a.dataset.ch = ch.id;
    a.addEventListener("click", (event) => {
      event.preventDefault();
      body.querySelector(`#deep-${ch.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    li.append(a);
    tocList.append(li);

    const art = document.createElement("article");
    art.className = "deep-ch";
    art.id = `deep-${ch.id}`;
    const k = document.createElement("p");
    k.className = "deep-kicker";
    k.textContent = `${String(i + 1).padStart(2, "0")} · ${ch.kicker}`;
    const t = document.createElement("h3");
    t.textContent = noOrphan(ch.title);
    art.append(k, t);
    const chapterPhotos = ch.photos || (ch.photo ? [ch.photo] : []);
    if (chapterPhotos.length) {
      const gallery = document.createElement("div");
      gallery.className = page.guide ? "deep-gallery" : "deep-gallery deep-location-gallery";
      gallery.setAttribute("aria-label", `Photos for ${ch.title}`);
      const frame = document.createElement("div");
      frame.className = "deep-gallery-frame";
      let photoIndex = 0;
      const paintPhoto = () => {
        const [file, by, license, caption, framing = {}] = chapterPhotos[photoIndex];
        const fig = figureFor(commonsCredit([file, by, license], 1400), caption || ch.title, "deep-photo");
        if (fig) {
          const img = fig.querySelector("img");
          if (img) {
            img.style.setProperty("--deep-photo-position", framing.position || "center top");
            img.style.setProperty("--deep-photo-mobile-position", framing.mobilePosition || framing.position || "center top");
            const applyFraming = () => {
              const desktopFit = galleryImageFit(img.naturalWidth, img.naturalHeight, framing.fit || (page.guide ? "cover" : null));
              const mobileFit = galleryImageFit(img.naturalWidth, img.naturalHeight, framing.mobileFit || framing.fit || (page.guide ? "cover" : null));
              img.style.setProperty("--deep-photo-fit", desktopFit);
              img.style.setProperty("--deep-photo-mobile-fit", mobileFit);
              fig.classList.toggle("deep-photo-matted", desktopFit === "contain");
              fig.classList.toggle("deep-photo-mobile-matted", mobileFit === "contain");
            };
            img.addEventListener("load", applyFraming, { once: true });
            applyFraming();
          }
        }
        if (fig && caption) fig.querySelector("figcaption").prepend(document.createTextNode(`${caption}. `));
        frame.replaceChildren(...(fig ? [fig] : []));
        gallery.setAttribute("aria-label", `Photo ${photoIndex + 1} of ${chapterPhotos.length} for ${ch.title}`);
        count.textContent = `${photoIndex + 1} / ${chapterPhotos.length}`;
      };
      const controls = document.createElement("div");
      controls.className = "deep-gallery-controls";
      const previous = document.createElement("button");
      previous.type = "button";
      previous.className = "deep-gallery-arrow";
      previous.textContent = "Previous photo";
      previous.setAttribute("aria-label", `Previous photo in ${ch.title}`);
      const count = document.createElement("span");
      count.className = "deep-gallery-count";
      count.setAttribute("aria-live", "polite");
      const next = document.createElement("button");
      next.type = "button";
      next.className = "deep-gallery-arrow";
      next.textContent = "Next photo";
      next.setAttribute("aria-label", `Next photo in ${ch.title}`);
      const show = (step) => {
        photoIndex = (photoIndex + step + chapterPhotos.length) % chapterPhotos.length;
        paintPhoto();
      };
      previous.addEventListener("click", () => show(-1));
      next.addEventListener("click", () => show(1));
      let touchX = null;
      frame.addEventListener("touchstart", (event) => { touchX = event.changedTouches[0]?.clientX ?? null; }, { passive: true });
      frame.addEventListener("touchend", (event) => {
        if (touchX === null) return;
        const delta = event.changedTouches[0].clientX - touchX;
        if (Math.abs(delta) > 45) show(delta < 0 ? 1 : -1);
        touchX = null;
      }, { passive: true });
      controls.append(previous, count, next);
      gallery.append(frame, controls);
      paintPhoto();
      art.append(gallery);
    }
    if (ch.where) {
      const w = document.createElement("div");
      w.className = "deep-where";
      const wp = document.createElement("p");
      wp.textContent = ch.where;
      w.append(label("Where You Are"), wp);
      if (pins.has(ch.id)) {
        const show = document.createElement("button");
        show.type = "button";
        show.className = "deep-show-plan";
        show.textContent = "Show on the plan";
        show.addEventListener("click", () => {
          body.querySelector("#deep-plan")?.scrollIntoView({ behavior: "smooth", block: "start" });
          deepMap.setView(ch.plan, 19);
          pins.get(ch.id).openTooltip();
        });
        w.append(show);
      }
      art.append(w);
    }
    if (ch.see) {
      const sp = document.createElement("p");
      sp.className = "deep-see";
      sp.textContent = ch.see;
      art.append(label("What You See"), sp);
    }
    if (ch.look?.length) {
      const ul = document.createElement("ul");
      ul.className = "deep-look";
      for (const item of ch.look) {
        const li2 = document.createElement("li");
        li2.textContent = item;
        ul.append(li2);
      }
      art.append(label("Look For"), ul);
    }
    const text = document.createElement("div");
    text.className = "deep-text";
    for (const p of ch.paras) {
      const para = document.createElement("p");
      para.textContent = p;
      text.append(para);
    }
    if (ch.where) art.append(label("The Story"));
    art.append(text);
    if (ch.facts?.length) {
      const dl = document.createElement("dl");
      dl.className = "deep-facts";
      for (const [label, value] of ch.facts) {
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.dataset.label = label;
        dd.textContent = value;
        dl.append(dt, dd);
      }
      art.append(dl);
    }
    if (ch.pray) {
      const box = document.createElement("aside");
      box.className = "deep-pray";
      box.append(label("Pray Here"));
      if (ch.pray.note) {
        const pn = document.createElement("p");
        pn.className = "deep-pray-note";
        pn.textContent = ch.pray.note;
        box.append(pn);
      }
      const bq = document.createElement("blockquote");
      for (const line of ch.pray.lines) {
        const lp = document.createElement("p");
        lp.textContent = line;
        bq.append(lp);
      }
      box.append(bq);
      const src = document.createElement("p");
      src.className = "deep-pray-src";
      src.append(document.createTextNode(ch.pray.title));
      if (ch.pray.src) {
        src.append(document.createTextNode(" · "));
        src.append(externalLink(ch.pray.src[0], ch.pray.src[1]));
      }
      box.append(src);
      art.append(box);
    }
    if (ch.tips) {
      const tp = document.createElement("p");
      tp.className = "deep-tips";
      tp.textContent = ch.tips;
      art.append(label("Practical"), tp);
    }
    body.append(art);
  });

  if (page.refs?.length) {
    const refs = document.createElement("section");
    refs.className = "refs deep-refs";
    const rh = document.createElement("h3");
    rh.textContent = "Sources";
    const note = document.createElement("p");
    note.textContent = page.refsNote || "Hours and access change, above all around papal celebrations. Check the official site before a visit.";
    refs.append(rh, ...refLists([...page.refs, ...(placeCatholicRefs[page.id] || [])]), note);
    body.append(refs);
  }

  wrap.append(toc, body);
  deepEl.append(bar, wrap);

  const links = [...tocList.querySelectorAll("a")];
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const cid = entry.target.id.replace("deep-", "");
        links.forEach((a) => a.classList.toggle("is-current", a.dataset.ch === cid));
      }
    },
    { root: deepEl, rootMargin: "-20% 0px -70% 0px" }
  );
  body.querySelectorAll(".deep-ch").forEach((el) => spy.observe(el));
}

function openDeep(id, { updateHash = true } = {}) {
  const page = deepPage(id);
  if (!page) return;
  if (page.guide) {
    if (state.mode !== "trip" || state.selectedId) setMode("trip", { updateHash: false });
  } else if (state.selectedId !== id) selectPlace(id, { fly: false });
  if (!updateHash) history.replaceState(null, "", deepHash(id));
  deepId = id;
  renderDeep(id);
  deepEl.hidden = false;
  deepEl.scrollTop = 0;
  app.classList.add("deep-open");
  requestAnimationFrame(() => {
    if (!deepMap) return;
    deepMap.invalidateSize();
    if (deepMap.walkBounds?.length) deepMap.fitBounds(deepMap.walkBounds, { padding: [48, 48], maxZoom: 19 });
  });
  document.title = page.guide ? `${page.eyebrow}: ${page.name} — Loci Sacri` : `${page.name} in depth — Loci Sacri`;
  if (updateHash && location.hash !== deepHash(id)) history.pushState(null, "", deepHash(id));
}

function closeDeep({ updateHash = true } = {}) {
  if (!deepId) return;
  const id = deepId;
  deepId = null;
  deepEl.hidden = true;
  if (deepMap) { deepMap.remove(); deepMap = null; }
  deepEl.replaceChildren();
  app.classList.remove("deep-open");
  if (byId.has(id)) document.title = `${byId.get(id).name} — Loci Sacri`;
  else document.title = "Loci Sacri";
  if (updateHash) history.pushState(null, "", id.startsWith("guide-") ? "#trip" : `#${id}`);
  requestAnimationFrame(() => map.invalidateSize());
}

window.addEventListener("hashchange", () => {
  const id = decodeURIComponent(location.hash.replace("#", ""));
  if (id.startsWith("indepth-") && inDepth[id.slice(8)]) {
    if (deepId !== id.slice(8)) openDeep(id.slice(8), { updateHash: false });
    return;
  }
  if (id.startsWith("guide-") && travelGuides[id.slice(6)]) {
    if (deepId !== id) openDeep(id, { updateHash: false });
    return;
  }
  if (deepId) closeDeep({ updateHash: false });
  if (id === "saints") {
    if (state.mode !== "saints" || state.selectedId || state.churchId || state.saintId) setMode("saints", { updateHash: false });
    return;
  }
  if (id.startsWith("saint-") && saintById.has(id.slice(6))) {
    if (id.slice(6) !== state.saintId || state.selectedId) openSaint(id.slice(6), { updateHash: false });
    return;
  }
  if (id === "trip" || id === "history") {
    if (state.mode !== id || state.selectedId || state.churchId) setMode(id, { updateHash: false });
    return;
  }
  if (!id) {
    if (state.mode !== "places") setMode("places", { updateHash: false });
    else if (state.selectedId || state.churchId) clearSelection({ updateHash: false });
    return;
  }
  if (byId.has(id) && id !== state.selectedId) selectPlace(id);
  const qid = churchIdFromHash(id);
  if (qid && qid !== state.churchId) openChurchById(qid);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (deepId) closeDeep();
  else if (state.selectedId || state.churchId) clearSelection();
  else if (state.saintId) closeSaint();
});

const initial = decodeURIComponent(location.hash.replace("#", ""));
if (initial === "trip" || initial === "history" || initial === "saints") setMode(initial, { updateHash: false });
else if (initial.startsWith("saint-") && saintById.has(initial.slice(6))) openSaint(initial.slice(6), { updateHash: false });
else if (byId.has(initial)) selectPlace(initial, { fly: true });
else if (initial.startsWith("indepth-") && inDepth[initial.slice(8)]) openDeep(initial.slice(8), { updateHash: false });
else if (initial.startsWith("guide-") && travelGuides[initial.slice(6)]) openDeep(initial, { updateHash: false });
else if (churchIdFromHash(initial)) openChurchById(churchIdFromHash(initial));

window.addEventListener("resize", () => map.invalidateSize());
