/* Swim & dive: every Danvers swimmer at the MIAA North sectional and the Division 2 state meet, from the MIAA's official
   results (miaa.net). Loaded after archive.js. */
(function () {
  const R = {
    "2025–26": [
      { meet: "MIAA North sectional", date: "Feb. 8, 2026", team: "29th as a team, 3 points",
        rows: [["100 freestyle", "Zachary Cotter", "14th", "50.80"], ["100 backstroke", "Zachary Cotter", "17th", "58.20"], ["100 breaststroke", "Max Scott", "26th", "1:06.41"]] },
      { meet: "MIAA Division 2 state meet", date: "Feb. 15, 2026", team: "36th as a team, 6 points",
        rows: [["100 backstroke", "Zachary Cotter", "11th", "57.70"], ["100 freestyle", "Zachary Cotter", "17th", "51.13"], ["100 breaststroke", "Max Scott", "20th", "1:06.18"]] }
    ],
    "2024–25": [
      { meet: "MIAA North sectional", date: "Feb. 9, 2025", team: "",
        rows: [["100 backstroke", "Zachary Cotter", "23rd", "59.27"]] },
      { meet: "MIAA Division 2 state meet", date: "Feb. 16, 2025", team: "40th as a team, 1 point",
        rows: [["100 backstroke", "Zachary Cotter", "16th", "57.84"]] }
    ],
    "2019–20": [
      { meet: "MIAA North sectional", date: "Feb. 9, 2020", team: "",
        rows: [["50 freestyle", "Raphael Hicaro", "T-25th", "23.57"], ["200 freestyle relay", "Ethan Keyes, Nolan Hills, Spencer Keyes, Raphael Hicaro", "29th", "1:39.14"]] },
      { meet: "MIAA Division 2 state meet", date: "Feb. 16, 2020", team: "",
        rows: [["50 freestyle", "Raphael Hicaro", "33rd", "24.45"], ["200 freestyle relay", "Ethan Keyes, Nolan Hills, Spencer Keyes, Raphael Hicaro", "33rd", "1:39.62"]] }
    ],
    "2018–19": [
      { meet: "MIAA North sectional", date: "Feb. 9, 2019", team: "24th as a team, 8 points",
        rows: [["100 backstroke", "Jared Casey", "11th", "57.71"], ["Diving", "Jack O'Neill", "15th", "312.75"], ["200 medley relay", "Jared Casey, Jack O'Neill, Ethan McGrath, Raphael Hicaro", "23rd", "1:53.48"],
          ["50 freestyle", "Raphael Hicaro", "24th", "23.65"], ["200 individual medley", "Jared Casey", "30th", "2:11.34"]] },
      { meet: "MIAA Division 2 state meet", date: "February 2019", team: "30th as a team, 6 points",
        rows: [["100 backstroke", "Jared Casey", "13th", "56.10"], ["Diving", "Jack O'Neill", "15th", "297.35"], ["50 freestyle", "Raphael Hicaro", "17th", "23.71"],
          ["200 medley relay", "Jared Casey, Jack O'Neill, Raphael Hicaro and a teammate", "26th", "1:52.26"], ["200 individual medley", "Jared Casey", "27th", "2:12.17"]] }
    ]
  };
  const noMeets = "Meet scores for this season aren't on file.";
  TEAMS.varsity.past.push(
    { season: "2019–20", gamesNote: noMeets, tiles: [["50 freestyle", "23.57", "Raphael Hicaro, tied for 25th in the North"], ["200 freestyle relay", "1:39.14", "29th in the North"]] },
    { season: "2018–19", coach: "Meghan Beaulieu", gamesNote: noMeets, awards: "Jared Casey, NEC Male Swimmer of the Year · Jack O'Neill, NEC Male Diver of the Year · Meghan Beaulieu, NEC Coach of the Year · NEC All-Stars: Raphael Hicaro, Ethan McGrath",
      tiles: [["100 backstroke", "56.10", "Jared Casey, 13th at the state meet"], ["Diving", "312.75", "Jack O'Neill, 15th in the North"], ["North sectional", "24th", "8 points as a team"], ["State meet", "30th", "6 points as a team"]] });
  for (const p of TEAMS.varsity.past) if (R[p.season]) p.results = R[p.season];
})();
