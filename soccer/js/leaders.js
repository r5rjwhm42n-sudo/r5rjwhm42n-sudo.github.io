/* Soccer: past season leaders and biggest games, drawn by ../js/statbook.js. "" = not on file.
   Where each number came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
window.STAT_LEADERS = {
  girls: {
    sub: "Top scorers and goalkeepers, season by season.",
    tables: [
      { name: "Scoring", cols: [["G", "Goals"], ["A", "Assists"], ["Pts", "Points"]],
        note: "A goal and an assist each count one point. The 2022 numbers for Eliana Anderson and Olivia St. Pierre are through Nov. 7.",
        rows: [
          ["2024", "Georgia Prouty", 30, 14, 44],
          ["2023", "Georgia Prouty", 26, 26, 52], ["2023", "Olivia St. Pierre", 12, 20, 32],
          ["2022", "Georgia Prouty", 17, 10, 27], ["2022", "Eliana Anderson", 12, "", ""], ["2022", "Olivia St. Pierre", "", 13, ""],
          ["2021", "Arianna Bezanson", 22, "", ""], ["2021", "Georgia Prouty", 10, 13, 23], ["2021", "Eliana Anderson", 10, 7, 17], ["2021", "Reese Pszenny", 6, "", ""],
          ["2020", "Arianna Bezanson", 22, 6, 28],
          ["2019", "Arianna Bezanson", 20, "", ""], ["2019", "Abby Cash", "", 20, ""], ["2019", "Riley DiGilio", "", 17, ""],
          ["2018", "Arianna Bezanson", 22, "", ""],
          ["2017", "Hannah Lejeune", 29, "", ""],
          ["2009", "Corey Persson", 42, 13, 55], ["2009", "Brittany Russo", 38, 16, 54],
          ["1999", "Lindsay Williamson", 31, 11, 42]
        ] },
      { name: "Goalkeepers", cols: ["Shutouts"],
        rows: [["2024", "Maddie Dembowski", 5], ["2023", "Maddie Dembowski", 6], ["2022", "Emily Goddard", 8], ["2021", "Emily Goddard", 8], ["2020", "Holly DeAngelis", 5]] },
      { name: "Big Games", games: [
        ["Oct. 21, 2024", "Georgia Prouty", "4 goals and an assist, a hand in all 5", "Beat Andover 5–1"],
        ["Sept. 3, 2025", "Lila Doucette", "4 goals in the opener", "Beat Peabody 5–1"],
        ["Oct. 21, 2021", "Eliana Anderson", "3 goals and 5 points, a first varsity hat trick", "Beat Beverly 5–2"],
        ["Oct. 21, 2021", "Georgia Prouty", "3 assists as a freshman", "Beat Beverly 5–2"],
        ["Oct. 12, 2024", "Georgia Prouty", "3 goals to come back from 4–0 down", "Tied Lynnfield 4–4"],
        ["Nov. 8, 2024", "Georgia Prouty", "3 goals, a fifth hat trick of the season", "Beat Newburyport 3–1"],
        ["Sept. 6, 2024", "Georgia Prouty", "3 goals in the first half", "Beat Beverly 3–1"],
        ["Sept. 12, 2024", "Lila Doucette", "3 goals in the first half", "Beat Winthrop 9–0"],
        ["Sept. 28, 2022", "Georgia Prouty", "3 goals, one on a long solo run", "Beat Bishop Fenwick 4–0"],
        ["Sept. 14, 2026", "Mia St. Pierre", "3 goals", "Beat Winthrop 9–1"],
        ["Sept. 14, 2026", "Rylee Sullivan", "3 goals", "Beat Winthrop 9–1"],
        ["Oct. 18, 2025", "Rylee Sullivan", "3 goals, a first hat trick", "Tied Lynnfield 3–3"],
        ["Sept. 17, 2025", "Claudia Drakos", "3 goals", "Beat Winthrop 8–0"],
        ["Sept. 8, 2025", "Lila Doucette", "3 goals", "Beat Gloucester 8–0"]
      ] }
    ]
  },
  boys: {
    sub: "Top season totals and the biggest games.",
    tables: [
      { name: "Scoring", cols: [["G", "Goals"], ["A", "Assists"], ["Pts", "Points"]],
        note: "A goal and an assist each count one point. Jay McPherson finished with 68 goals and 60 assists for a career.",
        rows: [["2021", "Chance Prouty", 8, "", ""], ["2017", "Jay McPherson", 20, 24, 44]] },
      { name: "Goalkeepers", cols: ["Shutouts"], rows: [["2021", "Sean Ouellette", 7]] },
      { name: "Big Games", games: [
        ["Sept. 17, 2025", "Luca Tirella", "4 goals", "Beat Winthrop 8–5"],
        ["Oct. 17, 2025", "Luca Tirella", "4 goals, 3 of them in the second half", "Beat Salem 6–1"],
        ["Sept. 17, 2025", "Connor DiTomaso", "3 assists", "Beat Winthrop 8–5"],
        ["Oct. 17, 2025", "Gianluca Locilento", "3 assists", "Beat Salem 6–1"]
      ] }
    ]
  }
};
/* 2021 and 2022 are left out: the games on file for those two falls are fewer than the teams played */
window.STAT_TEAM = Object.fromEntries(["girls", "boys"].map((k) => [k, {
  now: { season: "2026", schedule: TEAMS[k].schedule }, skip: ["2021", "2022"], scored: ["Goals for", "Goals against"], avg: "Goals for and against are averages per game.", years: TEAMS[k].seasons,
  extra: ["Shutouts", (gs) => gs.filter((g) => g.them === 0).length]
}]));
