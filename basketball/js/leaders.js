/* Basketball: past season leaders and biggest games, drawn by ../js/statbook.js. "" = not on file.
   Where each number came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
window.STAT_LEADERS = {
  boys: {
    sub: "Top season averages and the biggest scoring games.",
    tables: [
      { name: "Season Averages", cols: [["Pts", "Points a game"], ["Reb", "Rebounds a game"], ["Ast", "Assists a game"], "Also"],
        note: "2022–23 is through January and 2012–13 through 16 games.",
        rows: [
          ["2025–26", "Kyle Sillars", "14.5", "5", "3.5", "34 threes"],
          ["2024–25", "Kevin Ahearn", "11.6", "", "3.8", ""], ["2024–25", "Kyle Sillars", "11.5", "6", "3.5", "27 threes"],
          ["2022–23", "Deryn Lanphere", "17.6", "10.1", "", ""],
          ["2021–22", "Aris Xerras", "", "7.5", "", ""], ["2021–22", "Quinton Shairs", "", "", "", "31 threes"],
          ["2020–21", "Jared Berry", "22.4", "7", "3", ""],
          ["2019–20", "Jared Berry", "16.7", "", "", ""], ["2019–20", "Max Beuvelet", "12.8", "11.4", "", ""],
          ["2018–19", "Justin DiTomaso", "15.5", "8.2", "2.5", ""],
          ["2014–15", "Devan Harris", "19.9", "10.3", "", ""],
          ["2013–14", "Devan Harris", "18.9", "10.4", "", ""],
          ["2012–13", "Eric Martin", "", "", "7.9", "4 steals a game"],
          ["2011–12", "George Merry", "15.3", "11", "", "8 blocks a game, 19.5 points in the tournament"],
          ["1965–66", "Len Elwin", "19", "", "", ""]
        ] },
      { name: "Big Games", games: [
        ["2010–11", "George Merry", "40 points and 24 rebounds", "Beat Revere 73–60"],
        ["Jan. 9, 2015", "Peter Merry", "36 points, 12 rebounds and 6 blocks", "Beat Lynn Classical 67–56"],
        ["March 5, 2014", "Devan Harris", "35 points and 20 rebounds", "Beat Belmont 62–59, state tournament"],
        ["Jan. 5, 2015", "Devan Harris", "35 points and 10 rebounds", "Beat Saugus 88–66"],
        ["Jan. 13, 2017", "Justin Roberto", "33 points and 6 threes", "Beat Saugus 62–47"],
        ["Feb. 15, 2016", "Rashad Francois", "31 points", "Beat Framingham 74–62"],
        ["Feb. 2, 2016", "Rashad Francois", "30 points, 20 of them in the first quarter", "Beat Lynn English 91–65"],
        ["Dec. 22, 2014", "Vinny Clifford", "29 points in three quarters", "Beat Gloucester 74–49"],
        ["Feb. 18, 2015", "Vinny Clifford", "28 points and 8 threes", "Beat Lynn English 79–78"],
        ["Jan. 10, 2017", "Justin Roberto", "28 points and 8 threes", "Lost to Winthrop 75–70"],
        ["Dec. 23, 2015", "Rashad Francois", "28 points and 5 threes", "Beat Lynn Classical 68–58"],
        ["Feb. 11, 2016", "Rashad Francois", "28 points", "Lost to Beverly 68–66"],
        ["Dec. 28, 2015", "Devonn Allen", "26 points", "Lost to Malden Catholic 61–60"],
        ["March 7, 2015", "Devan Harris", "26 points", "Beat Arlington 50–47, Division 2 North final"],
        ["Dec. 27, 2015", "Tre Crittendon", "25 points and 5 threes", "Beat Wakefield 64–60"],
        ["Feb. 27, 2013", "Nick McKenna", "24 points", "Beat Greater Lawrence 78–41, state tournament"],
        ["March 2012", "George Merry", "23 points, including all 9 in overtime", "Beat Wayland 70–67, state tournament"],
        ["Jan. 16, 2026", "Kyle Sillars", "23 points", "Beat Peabody 66–62"],
        ["Jan. 16, 2026", "Luca Tirella", "20 points and 15 rebounds", "Beat Peabody 66–62"]
      ] }
    ]
  },
  girls: {
    sub: "Top season averages and the biggest scoring games.",
    tables: [
      { name: "Season Averages", cols: [["Pts", "Points a game"], ["Reb", "Rebounds a game"], ["Ast", "Assists a game"], "Also"],
        note: "In 2021–22 Gabby Chisholm had 67 assists and 61 steals in all.",
        rows: [
          ["2025–26", "Angie Djoko", "16.8", "11.3", "", ""],
          ["2024–25", "Angie Djoko", "15.4", "11.2", "", ""], ["2024–25", "Annabel Boyd", "6.7", "", "4.2", ""],
          ["2021–22", "Kristina Yebba", "10.1", "", "", "20 threes"], ["2021–22", "Gabby Chisholm", "", "", "4.5", "4.1 steals a game"],
          ["2020–21", "Julia Vaillancourt", "9.1", "5.6", "", "136 points, 84 rebounds, 41 steals"],
          ["2019–20", "Cheyenne Nessinger", "", "", "", "304 points, 157 rebounds, 65 blocks"],
          ["2018–19", "Autumn James", "18.3", "10.0", "5.6", ""]
        ] },
      { name: "Big Games", games: [
        ["Class of 2008", "Danielle Sherry", "33 points", "The team's single-game record"],
        ["Jan. 30, 2025", "Angie Djoko", "29 points and 19 rebounds", "Lost to Saugus 72–59"],
        ["Feb. 9, 2026", "Angie Djoko", "27 points and 22 rebounds", "Beat Peabody 52–28"],
        ["Jan. 13, 2015", "Devan Walsh", "27 points", "Beat Beverly 48–44"],
        ["Jan. 28, 2025", "Angie Djoko", "26 points, 10 rebounds and 6 steals", "Beat Beverly 59–31"],
        ["Feb. 11, 2025", "Angie Djoko", "26 points", "Beat Swampscott 58–34"],
        ["Feb. 27, 2026", "Angie Djoko", "25 points and 12 rebounds", "Lost to Mansfield 51–48, state tournament"],
        ["Feb. 18, 2020", "Cheyenne Nessinger", "25 points and 12 rebounds", "Lost to Newburyport 48–37"],
        ["Feb. 2, 2026", "Angie Djoko", "24 points, 14 rebounds and 6 steals", "Beat Saugus 47–19"],
        ["Jan. 23, 2026", "Angie Djoko", "23 points and 9 rebounds", "Beat Gloucester 52–38"],
        ["Jan. 16, 2026", "Angie Djoko", "22 points and 20 rebounds", "Beat Peabody 57–52"],
        ["Dec. 22, 2016", "Sarah Unczur", "21 points, 10 rebounds and 3 blocks", "Beat Lynn Classical 59–55, overtime"],
        ["December 2014", "Elena Clifford", "20 points and 14 rebounds", "Against Saugus"],
        ["Jan. 4, 2022", "Gabby Chisholm", "14 points, 10 rebounds and 10 assists", "Lost to Peabody 57–53"]
      ] }
    ]
  }
};
window.STAT_TEAM = Object.fromEntries(["boys", "girls"].map((k) => [k, {
  now: { season: SPORT.season, schedule: TEAMS[k].schedule, live: true }, past: TEAMS[k].past, scored: ["Points for", "Points against"], avg: "Points for and against are averages per game.",
  extra: ["Within 5", (gs) => { const c = gs.filter((g) => Math.abs(g.us - g.them) <= 5), n = (r) => c.filter((g) => g.res === r).length; return `${n("W")}–${n("L")}`; }],
  note: "Within 5 is the record in games decided by five points or fewer."
}]));
