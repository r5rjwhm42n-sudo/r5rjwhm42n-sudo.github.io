/* Field hockey: past season leaders and biggest games, drawn by ../js/statbook.js. "" = not on file.
   Where each number came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
window.STAT_LEADERS = {
  sub: "Top scorers and goalkeepers, season by season.",
  tables: [
    { name: "Scoring", cols: [["G", "Goals"], ["A", "Assists"], ["Pts", "Points"]],
      note: "A goal and an assist each count one point. 2023 is through Nov. 1.",
      rows: [
        ["2025", "Kyla Moroney", 8, 6, 14],
        ["2023", "Bobbi Serino", 16, 5, 21], ["2023", "Gabby Griffin-Fetsch", 10, 7, 17],
        ["2022", "Katherine Purcell", 12, 8, 20], ["2022", "Emma Wilichoski", 11, 6, 17], ["2022", "Bobbi Serino", 10, "", ""],
        ["2021", "Grace Brinkley", 10, 11, 21], ["2021", "Katherine Purcell", 3, 12, 15], ["2021", "Bobbi Serino", 8, "", ""], ["2021", "Emma Wilichoski", 7, "", ""],
        ["2019", "Emma Thibodeau", 19, 12, 31],
        ["2018", "Emma Thibodeau", 10, "", ""], ["2018", "Bella Silva", 4, 7, 11],
        ["2016", "Rhianna Leslie", 5, 6, 11],
        ["2004", "Jacki Lapointe", 28, "", ""],
        ["1981", "Nancy Skarmeas", 26, 13, 39],
        ["1980", "Laurie Griffin", 23, "", ""]
      ] },
    { name: "Goalkeepers", cols: ["Saves", ["GAA", "Goals against average"], "Shutouts"],
      rows: [
        ["2025", "Molly Verhoosky", 104, "", ""],
        ["2024", "Grace McLaughlin", 124, "", ""],
        ["2023", "Megan McGinnity", 117, "", 10],
        ["2022", "Megan McGinnity", 65, "0.73", ""], ["2022", "Grace McLaughlin", 8, "0.10", 4],
        ["2021", "Megan McGinnity", 114, "0.53", 12]
      ] },
    { name: "Big Games", games: [
      ["Sept. 15, 2026", "Zoie Abell", "4 goals, tying the team record", "Beat Peabody 8–3"],
      ["Sept. 15, 2026", "Addie Moore", "4 assists", "Beat Peabody 8–3"],
      ["Oct. 13, 2026", "Kyla Moroney", "3 goals and an assist", "Beat Malden Catholic 5–1"],
      ["Oct. 13, 2026", "Zoie Abell", "2 goals and 2 assists", "Beat Malden Catholic 5–1"],
      ["Sept. 8, 2026", "Kyla Moroney", "3 goals and an assist, in on all 4", "Beat Hamilton-Wenham 4–3"],
      ["Oct. 20, 2026", "Zoie Abell", "3 goals", "Beat Saugus 6–2"],
      ["Oct. 20, 2026", "Kyla Moroney", "2 goals and 2 assists", "Beat Saugus 6–2"],
      ["Sept. 16, 2025", "Kyla Moroney", "3 goals, a first varsity hat trick", "Beat Saugus 4–0"],
      ["Sept. 18, 2025", "Kyla Moroney", "3 goals, a second hat trick in three days", "Beat Peabody 6–1"],
      ["Sept. 13, 2022", "Bobbi Serino", "3 goals, one on a penalty stroke", "Beat Marblehead 4–0"],
      ["Nov. 8, 2021", "Bobbi Serino", "3 goals off corners, in the state tournament", "Beat Dartmouth 4–2"],
      ["Nov. 11, 2021", "Megan McGinnity", "24 saves in the state quarterfinals", "Lost to Westwood 2–1, double overtime"],
      ["Sept. 17, 2024", "Grace McLaughlin", "17 saves", "Lost to Beverly 7–1"],
      ["Sept. 9, 2024", "Grace McLaughlin", "16 saves, one on a penalty stroke", "Lost to Manchester Essex 4–0"],
      ["Sept. 10, 2024", "Grace McLaughlin", "11 saves and the shutout", "Tied Peabody 0–0"]
    ] }
  ]
};
/* 2021 and 2022 are left out: the games on file for those two falls are fewer than the team played */
window.STAT_TEAM = {
  now: { season: "2026", schedule: SCHEDULE }, skip: ["2021", "2022"], scored: ["Goals for", "Goals against"], avg: "Goals for and against are averages per game.", years: SEASONS,
  extra: ["Shutouts", (gs) => gs.filter((g) => g.them === 0).length]
};
