export const significanceTiers = {
  universal: {
    id: "universal",
    rank: 1,
    label: "Universal",
    description: "Shaped the life, teaching, devotion, or institutions of the universal Church.",
    keyText: "Universal: shaped the universal Church",
  },
  regional: {
    id: "regional",
    rank: 2,
    label: "Regional",
    description: "Had a major influence on the Church in a region or nation.",
    keyText: "Regional: shaped the Church in a region or nation",
  },
  local: {
    id: "local",
    rank: 3,
    label: "Local",
    description: "Holds a significant place in the history and devotion of its local Church.",
    keyText: "Local: significant to its local Church",
  },
};
significanceTiers.order = ["universal", "regional", "local"];

export const universalPlaceIds = new Set([
  "st-peter", "st-paul", "lateran", "santa-croce", "maggiore", "chains",
  "callixtus", "san-clemente", "francis", "clare", "la-verna", "anthony",
  "dominic", "michael", "montecassino", "loreto", "orvieto", "lanciano",
  "shroud", "trent-council", "siena-hosts", "bolsena", "catherine-siena",
  "pompeii-rosary", "san-vitale", "apollinare", "madonna-san-luca",
]);

export function significanceForPlace(placeId, timelinePlaceIds) {
  if (universalPlaceIds.has(placeId)) return significanceTiers.universal;
  if (timelinePlaceIds?.has(placeId)) return significanceTiers.regional;
  return significanceTiers.local;
}
