/* Golf: season leaders and tournament scores, drawn by ../js/statbook.js. "" = not on file.
   Where each number came from: tools/source-notes.md (Dec. 28, 2026, season leaders). The tournament scores are the MIAA's
   official results (miaa.net), 2019 to 2025; there was no state tournament in 2020. */
window.STAT_LEADERS = {
  sub: "Regular-season records and 18-hole tournament scores, season by season.",
  tables: [
    { name: "Regular Season", cols: [["Avg", "Average score for nine holes"], "Record"],
      rows: [["2023", "Bobby Fish", "38", "10–0–2"], ["2023", "Bryce Clark", "39", "11–4"], ["2020", "Mike Papamechail", "37.75", ""], ["2019", "Mike Papamechail", "41", "12–5–1"], ["2019", "Andrew Metivier", "", "11–4–3"]] },
    { name: "North Sectional", cols: ["Score", "To par", "Place"], note: "One round of 18 holes. T means tied. As a team Danvers was 8th in 2023 (331), 7th in 2022 (334) and 8th in 2019 (335).",
      rows: [["2025", "Thomas Surrette", "103", "+32", "86th"], ["2024", "Bryce Clark", "78", "+8", "5th"],
        ["2023", "Bobby Fish", "75", "+3", "T-4th"], ["2023", "Bryce Clark", "82", "+10", "T-30th"], ["2023", "Nick Figueiredo", "87", "+15", "T-50th"], ["2023", "Brendan Glowik", "87", "+15", "T-50th"], ["2023", "Connor Harvey", "104", "+32", "77th"], ["2023", "Thomas Fish", "105", "+33", "78th"],
        ["2022", "Trevor McNeill", "82", "+12", "T-27th"], ["2022", "Braden Coyne", "83", "+13", "T-31st"], ["2022", "Bryce Clark", "84", "+14", "T-34th"], ["2022", "Bobby Fish", "85", "+15", "T-43rd"], ["2022", "Brendan Glowik", "87", "+17", "T-51st"], ["2022", "Connor Harvey", "101", "+31", "78th"],
        ["2021", "Bobby Fish", "86", "+16", "T-32nd"],
        ["2019", "Mike Papamechail", "76", "+4", "T-6th"], ["2019", "Calvin Mansfield", "84", "+12", "T-34th"], ["2019", "Christian Harvey", "87", "+15", "T-49th"], ["2019", "Andrew Metivier", "88", "+16", "T-55th"], ["2019", "Tyler Sullivan", "88", "+16", "T-55th"], ["2019", "John Curran", "93", "+21", "T-81st"]] },
    { name: "State Final", cols: ["Score", "To par", "Place"], note: "One round of 18 holes. T means tied.",
      rows: [["2024", "Bryce Clark", "86", "+14", "T-68th"], ["2023", "Bobby Fish", "78", "+8", "T-11th"], ["2019", "Mike Papamechail", "79", "+8", "T-17th"]] }
  ]
};
