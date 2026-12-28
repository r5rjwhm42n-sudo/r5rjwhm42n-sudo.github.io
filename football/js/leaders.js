/* Football: past season leaders and biggest games, drawn by ../js/statbook.js. "" = not on file.
   This fall's rows are read from PLAYERS and PASSING in data.js, so they always match the Stats section.
   Where each number came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
(function () {
  const now = (p, k) => (p.stats || []).find(([n]) => n === k)?.[1] ?? "";
  const by = (k) => PLAYERS.filter((p) => now(p, k)).sort((a, b) => now(b, k) - now(a, k));
  const td = (p) => (now(p, "Rush TD") || 0) + (now(p, "Rec TD") || 0);
  window.STAT_LEADERS = {
    sub: "Top scorers, rushers, passers and receivers, season by season.",
    tables: [
      { name: "Scoring", cols: [["TD", "Touchdowns"], ["PAT", "Extra points"], ["FG", "Field goals"], ["2-pt", "Two-point conversions"], ["Pts", "Points"]],
        note: "2024 is through 10 of 11 games.",
        rows: [
          ["2025", "Zach Fultz", 17, "", "", "", 102], ["2025", "Jack Houston", 5, "", "", 1, 32], ["2025", "Kaio Borghardt", 5, "", "", "", 30], ["2025", "Colby Medeiros", "", 23, "", "", 23], ["2025", "Nate Wise", 3, "", "", "", 18],
          ["2024", "Owen Shanbar", 14, "", "", "", 84], ["2024", "Connor Akerman", "", 18, 1, "", 21], ["2024", "Mike Albano", 2, "", "", "", 12], ["2024", "Nate Wise", 2, "", "", "", 12],
          ["2023", "Owen Gasinowski", 18, "", "", 1, 110], ["2023", "Connor Akerman", "", 27, 2, "", 33], ["2023", "Travis Voisine", 4, "", "", 1, 26], ["2023", "Logan Metivier", 4, "", "", "", 24], ["2023", "Mike Kasprzyk", 4, "", "", "", 24],
          ["2022", "Owen Gasinowski", 17, "", "", "", 102], ["2022", "Travis Voisine", 6, "", "", 2, 40], ["2022", "Joe Baker", 5, "", "", "", 30], ["2022", "Aris Xerras", 4, "", "", "", 24], ["2022", "Aidan Smith", "", 23, "", "", 23],
          ["2021", "Owen Gasinowski", 8, "", "", "", 48], ["2021", "Colin Kelter", 7, "", "", "", 42], ["2021", "Aidan Smith", "", 21, 2, "", 27], ["2021", "Max Gasinowski", 4, "", "", "", 24], ["2021", "Dominic Baez", 3, "", "", "", 18], ["2021", "Steve Reardon", 2, "", "", 1, 14], ["2021", "Aris Xerras", 2, "", "", "", 12],
          ["2017", "Tahg Coakley", 10, "", "", "", 60]
        ] },
      { name: "Rushing", cols: [["Att", "Carries"], ["Yds", "Yards"], ["TD", "Touchdowns"]],
        note: "2026 is through Nov. 13. Owen Gasinowski's 2022 yards and Ezra Lombardi's 2019 line are through 10 games. 2020 was played in spring 2021.",
        rows: by("Rush Yds").map((p) => ["2026", p.name, now(p, "Carries"), now(p, "Rush Yds"), now(p, "Rush TD")]).filter((r) => r[3] >= 100).concat([
          ["2025", "Zach Fultz", 200, 1120, 16],
          ["2022", "Owen Gasinowski", "", 547, ""],
          ["2021", "Colin Kelter", "", 479, ""],
          ["2020", "Brad Wilichoski", 48, 210, 2],
          ["2019", "Rich Canova", "", 1325, 20], ["2019", "Ezra Lombardi", 63, 228, 5],
          ["2018", "Matt McCarthy", 227, 1330, 14], ["2018", "Brendan Treacy", 76, 370, 6],
          ["2017", "Matt McCarthy", 79, 457, 5], ["2017", "Tahg Coakley", 74, 377, 6],
          ["1969", "Ken St. Pierre", "", 1450, ""]
        ]) },
      { name: "Passing", cols: [["Comp", "Completions"], ["Att", "Attempts"], ["Yds", "Yards"], ["TD", "Touchdowns"], ["INT", "Interceptions"]],
        note: "2026 is through Nov. 13, and 2019 through 10 of 11 games. Justin Mullaney completed 54 percent in 2017, and the 1,279 yards were the second most in a Danvers season at the time. 2020 was played in spring 2021.",
        rows: PASSING.seasons.filter((s) => s.year === 2026 || s.year === 2025).map((s) => [String(s.year), PASSING.passer, s.comp, s.att, s.yds, s.td ?? "", s.int ?? ""]).concat([
          ["2020", "Travis Voisine", 24, 55, 267, 2, ""],
          ["2019", "Ezra Lombardi", 38, 71, 566, 5, 8], ["2019", "Darren McDermott", 12, 28, 146, 2, 1],
          ["2018", "Colton Fahey", 39, 64, 720, 7, 3], ["2018", "Patrick Aylmer", 16, 47, 278, "", ""],
          ["2017", "Justin Mullaney", "", "", 1279, 11, ""]
        ]) },
      { name: "Receiving", cols: [["Rec", "Catches"], ["Yds", "Yards"], ["TD", "Touchdowns"]],
        note: "2026 is through Nov. 13. The 2022 and 2019 lines are through 10 games. 2020 was played in spring 2021.",
        rows: by("Rec Yds").map((p) => ["2026", p.name, now(p, "Rec"), now(p, "Rec Yds"), now(p, "Rec TD")]).filter((r) => r[3] >= 50).concat([
          ["2022", "Owen Gasinowski", 33, 447, ""],
          ["2021", "Colin Kelter", "", 285, ""], ["2021", "Aris Xerras", 11, 273, 2],
          ["2020", "Colin Kelter", 20, 222, 1],
          ["2019", "Chase Eary", 14, 235, 1], ["2019", "Russ Canova", 14, 127, ""], ["2019", "Rich Canova", 7, 117, 3],
          ["2018", "Matt McCarthy", 29, 510, 6],
          ["2017", "Matt McCarthy", 16, 381, 2], ["2017", "Tahg Coakley", 24, 270, 2]
        ]) },
      { name: "Big Games", games: [
        ["Thanksgiving 2017", "Justin Mullaney", "419 passing yards, a school record, and 3 touchdowns on 26-of-41", "Lost to Gloucester"],
        ["2015 sectional final", "Danny Lynch", "241 rushing yards on 38 carries and both touchdowns", "Beat Marblehead 13–6"],
        ["Oct. 14, 2022", "Owen Gasinowski", "126 rushing yards, 103 receiving and 3 touchdowns", "Beat Swampscott 35–7"],
        ["Oct. 7, 2022", "Owen Gasinowski", "110 rushing yards, 93 receiving and 4 touchdowns", "Beat Beverly 47–0"],
        ["Nov. 15, 2024", "Owen Shanbar", "196 rushing yards", "Beat Pentucket 42–14"],
        ["Oct. 23, 2026", "Jack Houston", "187 yards of offense and 3 touchdowns", "Beat Salem 41–0"],
        ["Nov. 15, 2024", "Mike Albano", "186 rushing yards", "Beat Pentucket 42–14"],
        ["Oct. 16, 2026", "Zach Fultz", "179 rushing yards and 2 touchdowns on 15 carries", "Beat Masconomet 35–0"],
        ["Nov. 28, 2019", "Rich Canova", "175 rushing yards and 5 touchdowns", "Beat Gloucester 61–12"],
        ["2017", "Matt McCarthy", "173 rushing yards and 3 touchdowns", "Beat Beverly 24–21"],
        ["Oct. 31, 2025", "Zach Fultz", "165 rushing yards and 2 touchdowns", "Beat Marblehead 21–7"],
        ["Nov. 13, 2026", "Zach Fultz", "161 rushing yards and the winning touchdown catch with 38 seconds left", "Beat Tantasqua 40–35"],
        ["Oct. 24, 2025", "Zach Fultz", "157 rushing yards and 3 touchdowns", "Beat Peabody 32–15"],
        ["Oct. 4, 2024", "Owen Shanbar", "146 rushing yards, both touchdowns and a blocked extra point", "Beat Beverly 14–13"],
        ["Nov. 23, 2023", "Owen Gasinowski", "5 touchdowns", "Beat Gloucester 35–0"],
        ["Oct. 25, 2024", "Owen Shanbar", "4 touchdowns, the last a 99-yard kickoff return with 1:20 left", "Beat Peabody 27–22"],
        ["Sept. 26, 2025", "Zach Fultz", "4 touchdowns", "Beat Winthrop 27–13"]
      ] }
    ]
  };
  window.STAT_TEAM = {
    now: { season: "2026", schedule: SCHEDULE }, scored: ["Points for", "Points against"], avg: "Points for and against are averages per game.", years: SEASONS,
    extra: ["Shutouts", (gs) => gs.filter((g) => g.them === 0).length], note: "2020 was played in spring 2021."
  };
})();
