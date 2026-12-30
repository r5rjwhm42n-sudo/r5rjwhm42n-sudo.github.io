/* Hockey: past season leaders and biggest games, drawn by ../js/statbook.js. "" = not on file.
   Where each number came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
window.STAT_LEADERS = {
  boys: {
    sub: "Top scorers and goalies, season by season.",
    tables: [
      { name: "Skaters", cols: [["G", "Goals"], ["A", "Assists"], ["Pts", "Points"]],
        note: "2025–26 is the regular season, and 2022–23 is through Feb. 22. (D) marks a defenseman.",
        rows: [
          ["2025–26", "Cooper Dunham", 21, 16, 37], ["2025–26", "Owen Swanton", 9, 12, 21], ["2025–26", "Drew Godfried (D)", 3, 17, 20], ["2025–26", "Thomas Fish", 4, 9, 13],
          ["2023–24", "Mike DeLisio", 14, 20, 34], ["2023–24", "Cooper Dunham", "", "", 27], ["2023–24", "Josh Henry (D)", 6, 14, 20], ["2023–24", "Ty Langlais (D)", 6, 10, 16],
          ["2022–23", "Ty Langlais (D)", 10, 5, 15], ["2022–23", "Josh Henry (D)", 3, 10, 13], ["2022–23", "Nick Robinson", 11, "", ""],
          ["2021–22", "Jimmy Thibodeau", 22, 16, 38], ["2021–22", "Connor Horn (D)", 7, 9, 16], ["2021–22", "Trevor McNeill", 15, "", ""], ["2021–22", "Brady Plaza (D)", 7, 5, 12],
          ["2019–20", "Brett Baldassare", 20, 19, 39], ["2019–20", "Calvin Mansfield", 19, 19, 38], ["2019–20", "Cam DiMeglio (D)", 1, 5, 6],
          ["2018–19", "Jared Mscisz", 15, 15, 30], ["2018–19", "Jack Thibodeau", "", "", 21], ["2018–19", "Cody Plaza (D)", 2, 10, 12],
          ["2017–18", "Conor Purtell", 20, 31, 51],
          ["2016–17", "Tommy Mento", 30, "", ""],
          ["2011–12", "Joe Strangie", 21, 21, 42],
          ["2000–01", "Kyle McCullough", 37, 27, 64], ["2000–01", "Bryan Duggan", "", 43, ""],
          ["1995–96", "Chris McNeill", 42, 34, 76], ["1995–96", "Jeff McGonagle", 24, 47, 71],
          ["1993–94", "Bobby Caron", 29, 33, 62],
          ["1990–91", "Steve Baldassare", 31, "", ""], ["1990–91", "Brian Thibodeau", "", 35, ""],
          ["1981–82", "Chris Hillick", 40, 29, 69]
        ] },
      { name: "Goalies", cols: ["Record", ["GAA", "Goals against average"], ["Sv%", "Save percentage"], ["SO", "Shutouts"]],
        note: "2022–23 is through Feb. 22.",
        rows: [
          ["2025–26", "Evan Morey", "8 wins", "2.45", ".90", 2],
          ["2022–23", "Braedyn Oteri", "5–9–3", "3.51", "", ""],
          ["2021–22", "Brayden Holt", "11 wins", "2.32", ".892", 4],
          ["2019–20", "Adam Bridgeo", "9–8–2", "2.55", "", 3],
          ["2018–19", "Adam Bridgeo", "9–7–1", "1.99", "", 1], ["2018–19", "Rob Prentiss", "3–1–1", "1.08", "", 2]
        ] },
      { name: "Big Games", games: [
        ["Jan. 4, 2023", "Nick Robinson", "4 goals, 2 of them short-handed, and an assist", "Beat Peabody 8–1"],
        ["Feb. 25, 2026", "Cooper Dunham", "3 goals and an assist to pass 100 career points", "Beat Westfield 4–1, state tournament"],
        ["Dec. 27, 2025", "Thomas Fish", "3 goals and an assist", "Beat Triton/Pentucket 9–0"],
        ["Feb. 4, 2017", "Tommy Mento", "3 goals and an assist", "Beat Peabody/Salem 7–2"],
        ["Feb. 18, 2019", "Rob Prentiss", "40 saves and the shutout", "Beat Masconomet 2–0, ending its 17-game winning streak"],
        ["March 1, 2019", "Rob Prentiss", "32 saves and the shutout", "Beat Marblehead 3–0, state tournament"],
        ["Feb. 25, 2026", "Evan Morey", "34 saves", "Beat Westfield 4–1, state tournament"],
        ["Feb. 28, 2026", "Evan Morey", "34 saves", "Lost to Shawsheen Tech 4–0, state tournament"],
        ["Dec. 18, 2024", "Cody Standring", "32 saves", "Lost to Amesbury 1–0"],
        ["Feb. 10, 2024", "Braedyn Oteri", "31 saves", "Tied Marblehead 3–3"],
        ["Jan. 3, 2026", "Cooper Dunham", "3 goals", "Tied Beverly 4–4"],
        ["Jan. 18, 2025", "Josh Henry", "3 goals in a row", "Tied Peabody 5–5"],
        ["Jan. 11, 2025", "Seamus Cary", "3 goals, a first hat trick", "Beat Beverly 5–2"],
        ["Feb. 3, 2024", "Ty Langlais", "3 goals from the blue line", "Beat Everett/Revere 11–3"],
        ["Jan. 3, 2024", "Mike DeLisio", "3 goals, one on a penalty shot", "Beat Peabody 6–0"],
        ["Jan. 22, 2020", "Brett Baldassare", "3 goals", "Beat Winthrop 4–2"]
      ] }
    ]
  },
  girls: {
    sub: "Top scorers and goalies, season by season.",
    tables: [
      { name: "Skaters", cols: [["G", "Goals"], ["A", "Assists"], ["Pts", "Points"]],
        note: "2025–26 is through Feb. 19 for Meredith Johnston, and 2024–25 is the regular season. (D) marks a defenseman.",
        rows: [
          ["2025–26", "Meredith Johnston", 23, 18, 41],
          ["2024–25", "Asuka Keough", "", "", 27],
          ["2022–23", "Halle Greenleaf", 15, 7, 22], ["2022–23", "Clara Cary", 13, 9, 22],
          ["2021–22", "Halle Greenleaf", 21, 13, 34], ["2021–22", "Jamie Dupont", 15, 18, 33], ["2021–22", "Kayleigh Crowell", 15, 9, 24], ["2021–22", "Shea Nemeskal", 8, 12, 20], ["2021–22", "Bradie Arnold", 7, 9, 16], ["2021–22", "Sadie Papamechail (D)", 4, 5, 9],
          ["2019–20", "Jamie Dupont", 10, 8, 18], ["2019–20", "Cayla Greenleaf (D)", 4, 4, 8],
          ["2016–17", "McKinley Karpa", 35, 38, 73], ["2016–17", "Izzy Primack", 34, 39, 73], ["2016–17", "Brittany Foster", 20, 30, 50],
          ["2015–16", "Izzy Primack", "", "", 32], ["2015–16", "McKinley Karpa", 24, "", ""],
          ["2014–15", "Caitlin McBride (D)", 10, 23, 33], ["2014–15", "Anna O'Neill", "", 25, ""],
          ["2013–14", "Nicole Woods", "", "", 70], ["2013–14", "Kristen McCarthy", "", 41, ""],
          ["2012–13", "Nicole Woods", "", "", 46], ["2012–13", "Caitlin McBride (D)", 6, 27, 33]
        ] },
      { name: "Goalies", cols: ["Wins", ["GAA", "Goals against average"], ["Sv%", "Save percentage"], "Saves", ["SO", "Shutouts"]],
        rows: [["2022–23", "Megan McGinnity", 9, "2.21", ".914", 405, ""], ["2021–22", "Megan McGinnity", 7, "3.40", ".847", 344, 1], ["2021–22", "Jamie Dupont", 2, "1.61", ".919", 57, 1]] },
      { name: "Big Games", games: [
        ["Jan. 31, 2026", "Meredith Johnston", "4 goals", "Beat Marblehead 6–2"],
        ["Feb. 11, 2026", "Asuka Keough", "3 goals and 2 assists to clinch the league title", "Beat Winthrop 7–1"],
        ["Jan. 22, 2026", "Avery LeBlanc", "4 assists", "Beat Andover 5–2"],
        ["Jan. 22, 2026", "Asuka Keough", "2 goals and 2 assists", "Beat Andover 5–2"],
        ["Feb. 8, 2025", "Ashley Freitas", "A goal and 3 assists", "Beat Newburyport 5–3"],
        ["Feb. 3, 2026", "Meredith Johnston", "3 goals, a third straight game with a hat trick", "Beat Stoneham/Wilmington 6–1"],
        ["Jan. 28, 2026", "Meredith Johnston", "3 goals in the first period", "Beat Medford/Malden 6–0"],
        ["Feb. 1, 2025", "Bradie Arnold", "3 goals", "Beat Marblehead 9–3"],
        ["Feb. 1, 2025", "Meredith Johnston", "3 goals", "Beat Marblehead 9–3"],
        ["Jan. 8, 2025", "Meredith Johnston", "3 goals", "Beat Medford/Malden 3–0"],
        ["Feb. 10, 2024", "Meredith Johnston", "3 goals, 2 of them in the third period", "Beat Masconomet 3–1"],
        ["Jan. 7, 2024", "Clara Cary", "3 goals, all on the power play", "Beat Masconomet 4–1"],
        ["Jan. 7, 2024", "Halle Greenleaf", "A goal and 2 assists", "Beat Masconomet 4–1"]
      ] }
    ]
  }
};
window.STAT_TEAM = Object.fromEntries(["boys", "girls"].map((k) => [k, {
  now: { season: SPORT.season, schedule: TEAMS[k].schedule, live: true }, past: TEAMS[k].past, scored: ["Goals for", "Goals against"], avg: "Goals for and against are averages per game.",
  extra: ["Shutouts", (gs) => gs.filter((g) => g.them === 0).length]
}]));
