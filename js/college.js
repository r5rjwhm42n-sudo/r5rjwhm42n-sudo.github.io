/* Falcons in College — shared by the team sites, on the history page after Captains & Honors.
   Danvers High graduates who played in college. One list per sport, or one per team for sites with girls and boys:
   [name, college, when, what they did ("" when only the signing is on file)]. The newest classes come first. Only facts from a college's own pages, or a
   signing the school held, go in here (tools/source-notes.md says where each came from).
   Load it after the site's own scripts and statbook.js. */
(function () {
  const RUN = {
    conklin: ["Will Conklin", "UMass Lowell", "Sophomore, 2026–27", "Second Team All-America East in cross country two years in a row, for the conference champions both times. Best 8K is 24:31.5."],
    rooney: ["JJ Rooney", "UMass Lowell", "Sophomore, 2026–27", "Runs the steeplechase: 9:36.77 at the 2026 America East outdoor championships."],
    hinchion: ["Courtney Hinchion", "Merrimack", "Since 2023", "Ran at the NCAA regional in cross country in 2025, and made the conference all-academic team in 2024 and 2025."],
    llewellyn: ["Luke Llewellyn", "Merrimack", "Senior, 2025", "A captain in cross country and track, with a best 8K of 27:18.9."],
    abbatessa: ["Cali Abbatessa", "Elon", "Freshman, 2023–24", "Thrower."],
    spignese: ["Anthony Spignese", "Assumption", "2019–23", "Won the 60 and 200 meters at the 2020 Northeast-10 indoor championships as a freshman and was the league's Track Rookie of the Year. Set the college's indoor records in the 60 (6.85), 200 (21.38) and 300 (35.22)."],
    piazza: ["Drew Piazza", "New Hampshire and Virginia Tech", "2013–17", "Second in the 800 at the 2017 NCAA indoor championships and sixth outdoors. A best of 1:45.69 that year is in Virginia Tech's record book."],
    wilson: ["Heather Wilson", "Amherst", "2004–08", "Ran for Amherst's 2007 national championship cross country team, and earned All-America honors in the 5,000 meters at the 2008 Division III indoor championships."]
  };
  const LISTS = {
    football: [
      ["Owen Shanbar", "Endicott", "Sophomore, 2026", "Defensive back."],
      ["Michael Burke", "Curry", "Sophomore, 2026", "Defensive lineman."],
      ["Mike Albano", "Curry", "Signed in 2025", ""],
      ["Connor Akerman", "Dean", "Signed in 2025", ""],
      ["Brennan O'Brien", "Dean", "Signed in 2025", ""],
      ["Aiden Perry", "Husson", "Signed in 2025", ""],
      ["Aris Xerras", "Saint Anselm", "Senior, 2026", "Defensive lineman. 23 tackles, 3.5 of them for a loss, in six games in 2026. Had 2.5 sacks and an interception before that."],
      ["Andrew Chronis", "Hamilton", "2021–24", "Offensive lineman."],
      ["Matt Andreas", "Stetson", "2017", "Wide receiver."],
      ["Kieran Moriarty", "Framingham State", "2017", "Wide receiver. Played five games as a freshman."],
      ["Nick Andreas", "Stetson", "2016", "Quarterback."],
      ["Alex Valles", "Georgetown", "2014–17", "Running back. Started all 11 games in 2016 and led the team with 462 rushing yards and three touchdowns."],
      ["Nick Valles", "UMass", "2013", "Running back."],
      ["Ken St. Pierre", "Indiana", "1971–73", "Fullback with 1,301 rushing yards in three seasons. Played baseball too."]
    ],
    soccer: {
      girls: [
        ["Olivia St. Pierre", "Columbia", "First year, 2026", "Midfielder."],
        ["Madison Dembowski", "Nichols", "Signed in 2025", ""],
        ["Georgia Prouty", "Boston University", "Sophomore, 2026", "Played 19 games as a freshman, with two goals and three assists, and scored in the first one. Patriot League Midfielder of the Week and Rookie of the Week that fall. Third Team All-Patriot League in 2026."],
        ["Krysta Zamejtis", "Salem State", "Junior, 2026", "Forward. The conference's Offensive Player of the Week in September 2025, after scoring in both of the week's wins."],
        ["Arianna Bezanson", "Colgate", "2022–25", "30 goals and a school-record 74 games. First Team All-Patriot League three years in a row, 2023 to 2025, with 14 goals in 2024."],
        ["Livvi Anderson", "Colgate", "2021–24", "Defender. Started all 20 games in 2023 and made the All-Patriot League Second Team, then the First Team as a senior."],
        ["Riley DiGilio", "Saint Anselm", "Senior, 2024", "Forward. Led the team in 2024 with 10 goals, five assists and 25 points, and made the All-New England First Team for the second time."]
      ],
      boys: [
        ["Ben Hanas", "Davidson", "Junior, 2026", "Goalkeeper. Came over from Drexel, where Hanas was on the conference's academic honor roll with high honors both years."],
        ["Jay McPherson", "UMass", "2018–21", "Two goals and seven points as a freshman, and three goals by the middle of September as a sophomore."],
        ["Eric Martin", "UMass Lowell", "2014", "Midfielder."]
      ]
    },
    "field-hockey": [
      ["Caroline Horn", "Plymouth State", "Signed in 2025", ""],
      ["Bobbi Serino", "Union", "Junior, 2026", "Midfielder."],
      ["Emma Wilichoski", "Endicott", "Senior, 2026", "Forward. Two goals and six assists as a junior."],
      ["Grace Brinkley", "Assumption", "2022–23", "Defender and midfielder."],
      ["Kristen McCarthy", "Endicott", "2018–19", "29 goals as a junior and 23 as a senior, with 28 assists. First-team Division III All-American both seasons, and conference offensive player of the year twice (shared in 2018). Coached the Falcons from 2021 to 2024."]
    ],
    volleyball: [
      ["Lily Eldridge", "WPI", "2021–24", "Setter. 376 assists, 175 digs and 110 kills as a junior, and 15 kills, 19 assists and 12 digs in a five-set match with Babson as a senior."],
      ["Carly Goodhue", "Assumption", "2021–24", "Outside hitter. 160 kills as a freshman, 129 as a sophomore and 190 as a junior."]
    ],
    "cross-country": [RUN.conklin, RUN.rooney, RUN.hinchion, RUN.llewellyn, RUN.wilson],
    "indoor-track": {
      boys: [RUN.conklin, RUN.rooney, RUN.llewellyn, RUN.spignese, RUN.piazza],
      girls: [RUN.hinchion, RUN.abbatessa, RUN.wilson]
    },
    basketball: {
      boys: [
        ["Devonn Allen", "Amherst", "2018–22", "Guard. Averaged 6.1 points as a freshman, starting 20 games for the conference champions. Finished high school at Wilbraham & Monson."],
        ["Vinny Clifford", "Endicott", "2015–19", "100 games. Averaged 3.1 points as a freshman and more every year after that, up to 9.3 as a senior."],
        ["Nick McKenna", "Springfield", "2013–14", "Guard."],
        ["George Merry", "WPI", "2012–13", "Center."],
        ["Dave Powers", "Bowdoin", "Class of 1982", "A captain of the 1981–82 team."],
        ["Dana Skinner", "Merrimack", "Through 1978", "Division II All-American, drafted by the Boston Celtics in 1978."]
      ],
      girls: [
        ["Angie Djoko", "Trinity (Conn.)", "First year, 2026–27", "Forward."],
        ["Devan Walsh", "Trinity (Conn.)", "2016–20", "Forward and one of three captains as a senior. Threw the javelin for the track team too."]
      ]
    }
  };
  const sport = location.pathname.split("/").filter((p) => p && !p.includes(".")).pop();
  const all = LISTS[sport], team = document.body.dataset.team;
  const rows = !all ? null : Array.isArray(all) ? all : all[team] || null;
  const at = document.getElementById("honors") || document.getElementById("records");
  if (!rows || !at) return;
  const who = { "cross-country": "runners", "indoor-track": "athletes" }[sport] || "players", TOP = 8;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  at.closest("section").insertAdjacentHTML("afterend", `<section class="block" id="college"><div class="wrap">
  <div class="section-head"><h2>Falcons in College</h2></div>
  <p class="sub">Danvers ${who} who went on to compete at the next level.</p>
  <div class="card table-scroll"><table class="records sb-games sb-college">
    <thead><tr><th>Player</th><th>College</th><th>Career</th></tr></thead>
    <tbody>${rows.map(([name, college, when, did]) => `<tr><th scope="row">${esc(name)}</th><td>${esc(college)}<small><span class="nw">${esc(when)}</span></small></td><td>${esc(did)}</td></tr>`).join("")}</tbody>
  </table></div>
  <button class="chip show-more" type="button" aria-expanded="false" hidden></button>
</div></section>`);
  /* a long list: the first eight and a button for the rest (as in statbook.js, only when it saves more than two) */
  const trs = [...document.querySelectorAll("#college tbody tr")], btn = document.querySelector("#college .show-more");
  if (trs.length <= TOP + 2) return;
  const show = (open) => {
    trs.forEach((tr, i) => { tr.hidden = !open && i >= TOP; });
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Show fewer" : `Show all ${trs.length} ${who}`;
  };
  btn.hidden = false;
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    show(open);
    if (!open) document.getElementById("college").scrollIntoView({ block: "nearest" });
  });
  show(false);
})();
