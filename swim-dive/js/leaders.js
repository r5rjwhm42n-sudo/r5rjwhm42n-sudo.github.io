/* Team stats by season, worked out from the meets on file and drawn by ../js/statbook.js */
window.STAT_TEAM = { varsity: {
  now: { season: SPORT.season, schedule: TEAMS.varsity.schedule, live: true }, past: TEAMS.varsity.past, scored: ["Our score", "Their score"], avg: "Scores are averages per meet.", word: "meet",
  extra: ["Best score", (gs) => Math.max(...gs.map((g) => g.us))]
} };
