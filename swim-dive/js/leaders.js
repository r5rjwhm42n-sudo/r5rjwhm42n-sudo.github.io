/* Swim & dive: the best times on file each season, drawn by ../js/statbook.js. MIAA meet times are in results.js.
   Where the others came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
window.STAT_LEADERS = { varsity: {
  sub: "Best times from the meets shown, season by season. All distances are in yards.",
  tables: [
    { name: "50 Free", cols: ["Time", "Meet"], note: "Season best is for the whole winter, not one meet.",
      rows: [["2019–20", "Raphael Hicaro", "23.57", "North sectional"], ["2018–19", "Raphael Hicaro", "23.65", "North sectional"], ["2015–16", "Tim Unczur", "24.14", "Season best"], ["2015–16", "Cambria Cloutier", "29.73", "Season best"]] },
    { name: "100 Free", cols: ["Time", "Meet"], rows: [["2025–26", "Zachary Cotter", "50.80", "North sectional"]] },
    { name: "500 Free", cols: ["Time", "Meet"],
      rows: [["2025–26", "Max Scott", "5:45.53", "Marblehead, Jan. 6"], ["2023–24", "Agnes Osminkin", "6:09.72", "Marblehead, Dec. 20"]] },
    { name: "100 Back", cols: ["Time", "Meet"], note: "Jared Casey's 56.10 at the 2019 state meet is faster than the 57.06 listed as the school record.",
      rows: [["2025–26", "Zachary Cotter", "57.70", "State meet"], ["2024–25", "Zachary Cotter", "57.84", "State meet"], ["2018–19", "Jared Casey", "56.10", "State meet"]] },
    { name: "100 Breast", cols: ["Time", "Meet"], note: "Season best is for the whole winter, not one meet.",
      rows: [["2025–26", "Max Scott", "1:06.18", "State meet"], ["2015–16", "Tim Unczur", "1:11.49", "Season best"]] },
    { name: "200 IM", cols: ["Time", "Meet"], rows: [["2018–19", "Jared Casey", "2:11.34", "North sectional"]] },
    { name: "Diving", cols: ["Points", "Meet"], note: "An 11-dive meet score.", rows: [["2018–19", "Jack O'Neill", "312.75", "North sectional"]] }
  ]
} };
/* Team stats by season, worked out from the meets on file and drawn by ../js/statbook.js */
window.STAT_TEAM = { varsity: {
  now: { season: SPORT.season, schedule: TEAMS.varsity.schedule, live: true }, past: TEAMS.varsity.past, scored: ["Our score", "Their score"], avg: "Scores are averages per meet.", word: "meet",
  extra: ["Best score", (gs) => Math.max(...gs.map((g) => g.us))]
} };
