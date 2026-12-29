/* Wrestling: past season records, drawn by ../js/statbook.js.
   Where each number came from: tools/source-notes.md (Dec. 28, 2026, season leaders). */
window.STAT_LEADERS = {
  sub: "Top individual records, season by season.",
  tables: [
    { name: "Season Records", cols: [["W–L", "Wins and losses"], ["Win %", "Winning percentage"]],
      note: "The 2020–21 season was shortened, and the 2019–20 records run through the All-State meet. Max Leete wrestled for Danvers as an eighth grader in 2016–17.",
      rows: [
        ["2020–21", "Max Leete", "8–0"],
        ["2019–20", "Max Leete", "52–0"], ["2019–20", "Russ Canova", "50–2"],
        ["2017–18", "Max Leete", "52–3"], ["2017–18", "Colby Holland", "36–5"],
        ["2016–17", "Quintin Holland", "41–7"], ["2016–17", "Max Leete", "40–12"],
        ["2015–16", "Colby Holland", "40–8"], ["2015–16", "Quintin Holland", "30–11"]
      ].map(([y, n, r]) => { const [w, l] = r.split("–").map(Number); return [y, n, r, w === w + l ? "1.000" : (w / (w + l)).toFixed(3).slice(1)]; }) }
  ]
};
