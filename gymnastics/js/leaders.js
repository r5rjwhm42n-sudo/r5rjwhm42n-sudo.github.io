/* Team stats by season, worked out from the meets on file and drawn by ../js/statbook.js */
window.STAT_TEAM = { varsity: {
  now: { season: SPORT.season, schedule: TEAMS.varsity.schedule, live: true }, past: TEAMS.varsity.past, skip: ["2025–26"],   // that winter's meets had two opponents at a time, so the games do not add up to the record
  scored: ["Our score", "Their score"], avg: "Scores are averages per meet.", word: "meet",
  extra: ["Best score", (gs) => Math.max(...gs.map((g) => g.us))]
} };
