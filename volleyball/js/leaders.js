/* Volleyball: season leaders and biggest matches, drawn by ../js/statbook.js. "" = not on file.
   This fall's rows are read from PLAYERS in data.js. Where each number came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
window.STAT_LEADERS = {
  sub: "Top player totals, season by season.",
  tables: [
    { name: "Season Totals", cols: ["Kills", ["Ast", "Assists"], "Aces", "Digs", ["Blk", "Blocks"]],
      note: "2020 was played in spring 2021.",
      rows: PLAYERS.filter((p) => p.totals && (p.totals.k >= 90 || p.totals.as >= 150 || p.totals.d >= 200))
        .sort((a, b) => b.totals.k - a.totals.k).map((p) => ["2026", p.name, p.totals.k, p.totals.as, p.totals.a, p.totals.d, p.totals.b]).concat([
        ["2021", "Jamie Walsh", "", 414, "", "", ""], ["2021", "Tess Vontzalids", "", "", "", 174, ""],
        ["2020", "Lily Eldridge", 66, 358, 50, "", ""], ["2020", "Megan Murphy", "", "", 68, "", ""],
        ["2019", "Carly Goodhue", 287, "", "", 139, ""], ["2019", "Madelyn Montanari", 181, "", "", "", ""], ["2019", "Lily Eldridge", "", 724, 88, "", ""], ["2019", "Shayla Saad", "", "", "", "", 59], ["2019", "Megan Murphy", "", "", "", "", 53],
        ["2018", "Carly Goodhue", 186, "", "", "", ""], ["2018", "Lily Eldridge", "", 476, "", "", ""], ["2018", "Grace Leete", "", "", 80, 170, ""], ["2018", "Madelyn Montanari", "", "", "", "", 59],
        ["2017", "Elizabeth Montanari", 215, "", "", "", ""], ["2017", "Kayla Robinson", "", 545, "", "", ""], ["2017", "Grace Leete", "", "", "", 232, ""], ["2017", "Abbey Skinner", "", "", "", "", 75],
        ["2016", "Shannon Veilleux", "", 440, "", "", ""],
        ["2015", "Angela Saggese", 179, "", "", "", ""], ["2015", "Brynn O'Neill", "", "", 74, "", ""], ["2015", "Erin St. Pierre", "", "", "", 188, ""],
        ["2014", "Shannon Veilleux", "", "", 88, "", ""], ["2014", "Erin St. Pierre", "", "", "", 198, ""], ["2014", "Lauren McKinnon", "", "", "", "", 55]
      ]) }
  ]
};
window.STAT_TEAM = {
  now: { season: "2026", schedule: SCHEDULE }, skip: ["2022"], scored: ["Sets for", "Sets against"], avg: "Sets for and against are averages per match.", word: "match", noBest: true, years: SEASONS,
  extra: ["3–0 wins", (gs) => gs.filter((g) => g.us === 3 && g.them === 0).length]
};
