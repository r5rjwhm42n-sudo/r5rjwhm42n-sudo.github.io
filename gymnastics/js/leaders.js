/* Gymnastics: the top individual scores each season on file, drawn by ../js/statbook.js. The MIAA meet scores are each
   gymnast's best of that winter's North sectional and state meet (results.js). "Season best" and "Season average" rows are
   scores from the paper's write-ups. Where each came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
window.STAT_LEADERS = { varsity: {
  sub: "Top scores from the meets shown, season by season.",
  tables: [
    { name: "All-Around", cols: ["Score", "Meet"], note: "An all-around score adds up all four events, 40 points at most. 2026–27 is through Dec. 20. Season best and Season average are for the whole winter, not one meet.",
      rows: [
        ["2026–27", "Delainy Murphy", "36.950", "Masconomet, Dec. 20"],
        ["2024–25", "Kaylee Wescott", "39.225", "State Individuals"], ["2024–25", "Camryn Donovan", "37.250", "State meet"],
        ["2023–24", "Kaylee Wescott", "38.725", "North sectional"], ["2023–24", "Camryn Donovan", "37.050", "North sectional"],
        ["2022–23", "Kaylee Wescott", "38.600", "State meet"], ["2022–23", "Maddie Migliero", "36.750", "State meet"],
        ["2021–22", "Maddie Wescott", "36.138", "Season average"],
        ["2019–20", "Jessica Mandri", "36.100", "Season best"], ["2019–20", "Allie Taylor", "33.650", "North sectional"],
        ["2018–19", "Jessica Mandri", "35.350", "North sectional"], ["2018–19", "Allie Taylor", "35.350", "North sectional"],
        ["2015–16", "Rachel Hill", "34.625", "North sectional"], ["2015–16", "Alyson Kelleher", "33.000", "North sectional"],
        ["2014–15", "Julia Valenti", "35.855", "North sectional"], ["2014–15", "Jackie Veatch", "35.425", "North sectional"],
        ["2013–14", "Julia Valenti", "36.650", "Season best"],
        ["2009–10", "Roni Levine", "36.875", "Season average"]
      ] },
    { name: "Vault", cols: ["Score", "Meet"], note: "Scores are out of 10. 2026–27 is through Dec. 20. Season best and Season average are for the whole winter, not one meet.",
      rows: [
        ["2026–27", "Delainy Murphy", "9.550", "Beverly, Dec. 18"],
        ["2024–25", "Kaylee Wescott", "9.750", "State Individuals"], ["2024–25", "Camryn Donovan", "9.650", "North sectional"], ["2024–25", "Sophia Catinazzo", "9.450", "North sectional"],
        ["2023–24", "Kaylee Wescott", "9.750", "North sectional"], ["2023–24", "Sophia Catinazzo", "9.400", "North sectional"], ["2023–24", "Camryn Donovan", "9.100", "North sectional"],
        ["2022–23", "Kaylee Wescott", "9.650", "State meet"], ["2022–23", "Maddie Migliero", "9.450", "State meet"], ["2022–23", "Maddie Wescott", "9.200", "State meet"],
        ["2019–20", "Jessica Mandri", "9.500", "Season best"], ["2019–20", "Allie Taylor", "8.800", "North sectional"],
        ["2018–19", "Caroline Boucher", "9.275", "North sectional"], ["2018–19", "Jessica Mandri", "9.175", "North sectional"], ["2018–19", "Allie Taylor", "8.850", "North sectional"],
        ["2015–16", "Rachel Hill", "8.700", "North sectional"], ["2015–16", "Alyson Kelleher", "8.200", "North sectional"],
        ["2014–15", "Julia Valenti", "9.200", "North sectional"], ["2014–15", "Jackie Veatch", "9.000", "State meet"], ["2014–15", "Rachel Hill", "8.875", "North sectional"],
        ["2011–12", "Roni Levine", "9.500", "North sectional"]
      ] },
    { name: "Bars", cols: ["Score", "Meet"], note: "Scores are out of 10. 2026–27 is through Dec. 20.",
      rows: [
        ["2026–27", "Delainy Murphy", "9.450", "Masconomet, Dec. 20"],
        ["2024–25", "Kaylee Wescott", "9.500", "State meet"], ["2024–25", "Camryn Donovan", "9.050", "State meet"], ["2024–25", "Maddie Wescott", "8.850", "North sectional"],
        ["2023–24", "Kaylee Wescott", "9.650", "North sectional"], ["2023–24", "Camryn Donovan", "9.000", "North sectional"], ["2023–24", "Delainy Murphy", "8.150", "North sectional"],
        ["2022–23", "Camryn Donovan", "9.600", "State meet"], ["2022–23", "Kaylee Wescott", "9.575", "State meet"], ["2022–23", "Maddie Wescott", "9.400", "State meet"],
        ["2019–20", "Allie Taylor", "7.900", "North sectional"], ["2019–20", "Aria Serino", "7.850", "North sectional"],
        ["2018–19", "Allie Taylor", "8.400", "North sectional"], ["2018–19", "Jessica Mandri", "8.100", "North sectional"], ["2018–19", "Caroline Boucher", "8.000", "North sectional"],
        ["2015–16", "Rachel Hill", "8.350", "North sectional"], ["2015–16", "Alyson Kelleher", "8.000", "North sectional"],
        ["2014–15", "Julia Valenti", "8.950", "North sectional"], ["2014–15", "Alyson Kelleher", "8.900", "North sectional"], ["2014–15", "Jackie Veatch", "8.650", "North sectional"]
      ] },
    { name: "Beam", cols: ["Score", "Meet"], note: "Scores are out of 10. 2026–27 is through Dec. 20.",
      rows: [
        ["2026–27", "Delainy Murphy", "8.800", "Masconomet, Dec. 20"], ["2026–27", "Cali Wiley", "8.700", "Beverly, Dec. 18"],
        ["2024–25", "Kaylee Wescott", "9.700", "North sectional"], ["2024–25", "Camryn Donovan", "9.500", "North sectional"], ["2024–25", "Delainy Murphy", "9.225", "State meet"],
        ["2023–24", "Kaylee Wescott", "9.600", "North sectional"], ["2023–24", "Camryn Donovan", "9.300", "North sectional"], ["2023–24", "Callie Donovan", "8.800", "North sectional"],
        ["2022–23", "Kaylee Wescott", "9.600", "State meet"], ["2022–23", "Maddie Wescott", "9.575", "North sectional"], ["2022–23", "Maddie Migliero", "9.450", "State meet"],
        ["2019–20", "Jessica Mandri", "9.300", "North sectional"], ["2019–20", "Ashley Rabbitt", "8.350", "North sectional"],
        ["2018–19", "Allie Taylor", "8.950", "North sectional"], ["2018–19", "Jessica Mandri", "8.900", "North sectional"], ["2018–19", "Aria Serino", "8.750", "North sectional"],
        ["2015–16", "Rachel Hill", "8.725", "North sectional"], ["2015–16", "Alyson Kelleher", "8.125", "North sectional"],
        ["2014–15", "Rachel Hill", "9.175", "North sectional"], ["2014–15", "Jackie Veatch", "9.100", "North sectional"], ["2014–15", "Julia Valenti", "8.600", "North sectional"]
      ] },
    { name: "Floor", cols: ["Score", "Meet"], note: "Scores are out of 10. 2026–27 is through Dec. 20. Season best and Season average are for the whole winter, not one meet.",
      rows: [
        ["2026–27", "Delainy Murphy", "9.300", "Masconomet, Dec. 20"], ["2026–27", "Cali Wiley", "8.700", "Beverly, Dec. 18"],
        ["2024–25", "Kaylee Wescott", "9.875", "North sectional"], ["2024–25", "Camryn Donovan", "9.450", "North sectional"], ["2024–25", "Callie Donovan", "9.150", "North sectional"],
        ["2023–24", "Kaylee Wescott", "9.725", "North sectional"], ["2023–24", "Camryn Donovan", "9.650", "North sectional"], ["2023–24", "Callie Donovan", "9.400", "North sectional"],
        ["2022–23", "Kaylee Wescott", "9.800", "North sectional"], ["2022–23", "Maddie Migliero", "9.675", "North sectional"], ["2022–23", "Camryn Donovan", "9.400", "North sectional"],
        ["2019–20", "Jessica Mandri", "9.400", "Season best"], ["2019–20", "Allie Taylor", "8.650", "North sectional"],
        ["2018–19", "Jessica Mandri", "9.175", "North sectional"], ["2018–19", "Allie Taylor", "9.150", "North sectional"],
        ["2015–16", "Rachel Hill", "8.850", "North sectional"], ["2015–16", "Alyson Kelleher", "8.675", "North sectional"],
        ["2014–15", "Julia Valenti", "9.105", "North sectional"], ["2014–15", "Jackie Veatch", "9.000", "North sectional"], ["2014–15", "Rachel Hill", "9.000", "North sectional"]
      ] }
  ]
} };
/* Team stats by season, worked out from the meets on file and drawn by ../js/statbook.js */
window.STAT_TEAM = { varsity: {
  now: { season: SPORT.season, schedule: TEAMS.varsity.schedule, live: true }, past: TEAMS.varsity.past, skip: ["2025–26"],   // that winter's meets had two opponents at a time, so the games do not add up to the record
  scored: ["Our score", "Their score"], avg: "Scores are averages per meet.", word: "meet",
  extra: ["Best score", (gs) => Math.max(...gs.map((g) => g.us))]
} };
