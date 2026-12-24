/* =====================================================================
   DANVERS FALCONS BASKETBALL — SITE DATA (boys and girls)
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   No visible text says where information came from: no "per the Salem
   News", "according to MaxPreps" or "(X's schedule)" in summaries,
   notes or captions. Sources go only in a game's sources array.
   Anything set to null (or left as an empty list) is simply left off
   the site until it is known.

   A GAME on a team's schedule:
     id, date ("2026-12-11T19:00", Eastern time), opponent, mascot,
     home (true/false), league (true = NEC game), site,
     scrimmage: true   not counted in the record
     result: "W" / "L" (null until it's played), us, them
     line:   { us: [12, 15, 9, 18], them: [10, 11, 14, 16] }   points by quarter
     stats:  { "Player Name": { pts: 18, reb: 7, ast: 3, stl: 2, blk: 1, tpm: 2 }, ... }   adds up into the roster;
             a player who played and didn't score is listed with {}
     box:    { "Player Name": [FG made, FG tried, 3PT made, 3PT tried, FT made, FT tried, offensive rebounds, defensive rebounds,
             turnovers, fouls, deflections], ... }   the full box score, for the same players as stats (null = not listed).
             It has to agree with stats and, added up over the games, with the season sheet.
     boxNote: a line under the box score
     summary: a short recap    notes: ["bullet", ...]
     sources: [{ label, url }]    replay: a full-game video link
     watch: the game's own stream page (an NFHS Network event, a Hudl broadcast) · watchNote: a line under
            its Watch button. It shows as Live stream before and Replay after; replay: (replayBy:) overrides.
     spotlight: { kicker, blurb, oppRecord } leads the home page and the hub banner for the week before
     tickets: { label, note, url } for a game sold online (the host school's GoFan event)

   A TEAM's videos (Media, Game Film; each played game's replay is added on its own):
     videos: [{ title, sub, season (the winter, as 2025–26), len: "Replay" or "Highlights", url, by }]

   A PLAYER on a roster: { name, num, pos: ["G"], grade: "Sr.", captain: true }
     last: { rows: [[label, text], ...] }   last winter's numbers, under this winter's on the player's card
   A TEAM's sheet: the season stat sheet (shooting, rebounds, turnovers), as of its through: date

   PAST SEASONS list each game as
     [date, home (1/0), opponent, type, result, us, them, note]
   Sources: the school's record books and team pages, and the schedules
   and scores on High School on SI (https://www.si.com/high-school/stats/massachusetts/).
   ===================================================================== */

const SPORT = {
  key: "basketball", name: "Basketball", season: "2026–27",
  game: "game", games: "games", players: "players", start: "Tip-off",
  scoreWord: "Points", lineTitle: "Score by Quarter", periods: ["1st", "2nd", "3rd", "4th"], boxTitle: "Box Score",
  stats: [["pts", "Points", "point"], ["reb", "Rebounds", "rebound"], ["ast", "Assists", "assist"], ["stl", "Steals", "steal"], ["blk", "Blocks", "block"], ["tpm", "3-pointers", "3-pointer", "3-pt"]],
  groups: { Guards: ["PG", "SG", "G"], Forwards: ["SF", "PF", "F"], Centers: ["C"] },
  ties: false, spanYears: true, leaderCount: 6
};

const SCHOOL = {
  school: "Danvers High School", name: "Danvers Falcons", location: "Danvers, MA",
  conference: "Northeastern Conference", athletics: "https://www.danversfalconsathletics.com/"
};

const TEAMS = {
  /* ================================ BOYS ================================ */
  boys: {
    label: "Boys Basketball",
    short: "Boys",
    headCoach: "Jabari Clarke",
    heroTitle: "Two straight wins after a 39–31 win at Winthrop",
    preview: "Tryouts began Monday, Nov. 30. After scrimmages against Mystic Valley on Dec. 7 and at Lynn Tech on Dec. 9, the season opened at Salem Academy's Zach Markowitz Memorial Tournament with losses to Marblehead (58–36) and the host Navigators (53–49). The Falcons got their first win, 50–45 at Essex Tech on Dec. 16, then won 39–31 at Winthrop on Dec. 18 to reach 2–2. Next is Excel Academy on Monday, Dec. 28 at Gloucester High's field house. Jabari Clarke is in his fourth season as coach; Danvers went 9–11 last winter.",
    stripTile: ["State titles", 3, "2012 · 2013 · 2015"],
    scheduleNote: "Dates, times and gyms can change.",
    links: {
      school: "https://danverspublicschools.org/dhs/athletics/boys-basketball/",
      schedule: "https://www.arbiterlive.com/Teams?entityId=5538",
      recordBook: "https://docs.google.com/spreadsheets/d/1qf7e1RGZkG9hAWzIqTPi8bHVbajBI5YpY_EwnUyab4w/edit?gid=1756060361#gid=1756060361",
      watch: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma/basketball/boys/varsity",
      hudl: "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/310298/boys-varsity-basketball"
    },
    staff: [["Head coach", "Jabari Clarke", "Fourth season"], ["Assistant coach", "Jared McCarron"], ["JV coach", "Jani Mired"], ["Freshman coach", "Peter Spiros"]],
    about: [
      "Danvers boys basketball has won seven Northeastern Conference titles and three state championships. All three state titles came in a four-year run under coach John Walsh: Division 3 in 2012 and 2013, then Division 2 in 2015, when the Falcons went 27–0.",
      "The Falcons play their home games in the Danvers High School Field House and face Northeastern Conference rivals Beverly, Peabody, Marblehead, Masconomet, Gloucester, Salem, Saugus, Swampscott and Winthrop."
    ],
    statsNote: "One point in the Dec. 16 win at Essex Tech isn't credited to a player.",
    rosterNote: "The 2026–27 roster will be posted after tryouts, which began Monday, Nov. 30.",
    schedule: [
      {
        id: 1,
        date: "2026-12-07T16:15",
        opponent: "Mystic Valley",
        home: true,
        league: false,
        scrimmage: true,
        site: "Danvers High School Field House, Danvers",
        result: null,
        name: "Scrimmage: Mystic Valley",
        notes: ["A preseason scrimmage in the Danvers High field house, a week into practice", "Not counted in the record"]
      },
      { id: 21, date: "2026-12-09T18:30", opponent: "Lynn Tech", home: false, league: false, scrimmage: true, site: "Lynn Tech, Lynn", result: null,
        name: "Scrimmage at Lynn Tech", notes: ["A second preseason scrimmage, two days before the opener", "Not counted in the record"] },
      { id: 2, date: "2026-12-11T17:00", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, tag: "Markowitz Memorial", site: "Salem Academy Charter School (Read Gymnasium), Salem", result: "L", us: 36, them: 58,
        summary: "Danvers opened the season with a 58–36 Northeastern Conference loss to Marblehead in the semifinals of the Zach Markowitz Memorial Tournament at Salem Academy's Read Gymnasium. Cole Andrews led the Falcons with 11 points and six rebounds, and Matthew McCrea added 8 points and three steals.",
        stats: { "Cole Andrews": { pts: 11, reb: 6, ast: 1, stl: 1, tpm: 3 }, "Matthew McCrea": { pts: 8, ast: 4, stl: 3 }, "Reece Leshin": { pts: 6, reb: 4, blk: 1 }, "Maher Bourote": { pts: 5, reb: 9, ast: 1 }, "Andrew Dos Santos": { pts: 3, reb: 4, tpm: 1 }, "Camden Sillars": { pts: 3, reb: 3, ast: 2, tpm: 1 }, "Miguelangel Mendez Moreno": { stl: 1, blk: 2 }, "Darrian Harris": { reb: 3, ast: 1 }, "Jordan Fernandez": {} },
        box: { "Andrew Dos Santos": [1, 4, 1, 3, 0, 0, 0, 4, 5, 1, 0], "Matthew McCrea": [3, 10, 0, 3, 2, 2, 0, 0, 3, 2, 1], "Jordan Fernandez": [0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0], "Cole Andrews": [4, 11, 3, 6, 0, 0, 1, 5, 1, 0, 4], "Miguelangel Mendez Moreno": [0, 3, 0, 0, 0, 0, 0, 0, 0, 1, 0], "Camden Sillars": [1, 6, 1, 6, 0, 0, 2, 1, 2, 0, 0], "Reece Leshin": [3, 7, 0, 1, 0, 0, 2, 2, 2, 2, 2], "Maher Bourote": [2, 7, 0, 0, 1, 2, 1, 8, 0, 3, 1], "Darrian Harris": [0, 3, 0, 0, 0, 0, 1, 2, 0, 0, 0] },
        notes: ["A semifinal of the fifth annual Zach Markowitz Memorial Tournament, hosted by Salem Academy; it also counts as a Northeastern Conference game", "Marblehead won the tournament the next day, beating Bishop Fenwick 57–39 in the final"],
        sources: [{ label: "Box score (MaxPreps)", url: "https://www.maxpreps.com/ma/basketball/game/danvers-vs-marblehead/12-11-2026/?c=714d6fd4-af9a-471d-a247-6bb8fcf9df69&tab=Stats" },
          { label: "Roundup (The Daily Item)", url: "https://itemlive.com/2026/12/11/roundup-clutch-moments-help-saugus-earn-win/" },
          { label: "Marblehead Current", url: "https://marbleheadcurrent.org/2026/12/15/mhs-basketball-magicians-secure-salem-academys-zach-markowitz-memorial-tournament-title-to-begin-new-season/" },
          { label: "MaxPreps recap (team stats)", url: "https://www.maxpreps.com/news/pKP-shqf1kS8uDAUHt28NA/basketball-recap-tough-loss-for-danvers.htm" }] },
      { id: 22, date: "2026-12-12T11:00", opponent: "Salem Academy", mascot: "Navigators", home: false, league: false, tournament: true, tag: "Markowitz Memorial", site: "Salem Academy Charter School (Read Gymnasium), Salem", result: "L", us: 49, them: 53,
        summary: "Host Salem Academy beat the Falcons 53–49 on the second day of the Zach Markowitz Memorial Tournament, a day after Danvers lost to Marblehead. Cole Andrews led the Falcons with 14 points and six rebounds, freshman Camden Sillars added 12, and Danvers grabbed 12 offensive rebounds.",
        stats: { "Cole Andrews": { pts: 14, reb: 6, ast: 3, stl: 2, tpm: 4 }, "Camden Sillars": { pts: 12, ast: 1, stl: 1, tpm: 4 }, "Matthew McCrea": { pts: 6, reb: 9, ast: 6, stl: 1, tpm: 2 }, "Miguelangel Mendez Moreno": { pts: 6, reb: 4, ast: 1, stl: 2 }, "Maher Bourote": { pts: 6, reb: 8, ast: 2, stl: 1 }, "Max Burke": { pts: 3, reb: 2, tpm: 1 }, "Darrian Harris": { pts: 2, reb: 2, stl: 1 }, "Andrew Dos Santos": { reb: 1, ast: 2, blk: 1 }, "Reece Leshin": { reb: 2, ast: 1, stl: 1 } },
        box: { "Andrew Dos Santos": [0, 10, 0, 7, 0, 0, 0, 1, 0, 3, 1], "Matthew McCrea": [2, 9, 2, 8, 0, 0, 3, 6, 3, 3, 0], "Cole Andrews": [5, 11, 4, 10, 0, 0, 2, 4, 1, 1, 0], "Max Burke": [1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1], "Miguelangel Mendez Moreno": [2, 10, 0, 5, 2, 2, 1, 3, 4, 5, 2], "Camden Sillars": [4, 9, 4, 9, 0, 0, 0, 0, 0, 1, 0], "Reece Leshin": [0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1], "Maher Bourote": [2, 4, 0, 1, 2, 3, 4, 4, 2, 2, 0], "Darrian Harris": [1, 2, 0, 1, 0, 0, 0, 2, 0, 1, 1] },
        sources: [{ label: "Box score (MaxPreps)", url: "https://www.maxpreps.com/ma/basketball/game/danvers-vs-salem-academy-charter/12-12-2026/?c=08afbe87-bb3c-459b-ad97-556b93bd26c1&tab=Stats" },
          { label: "MaxPreps recap (team stats)", url: "https://www.maxpreps.com/news/8_sOzemdf0GRRTeA13G3Dw/basketball-recap-danvers-comes-up-short-against-salem-academy-charter.htm" }],
        notes: ["The second day of the Zach Markowitz Memorial Tournament at Salem Academy, after the Dec. 11 semifinal with Marblehead", "Matthew McCrea was named to the All-Tournament team"] },
      { id: 3, date: "2026-12-16T18:30", opponent: "Essex Tech", mascot: "Hawks", home: false, league: false, site: "Essex Tech, Hathorne", result: "W", us: 50, them: 45,
        stats: { "Miguelangel Mendez Moreno": { pts: 17, reb: 7, ast: 2, stl: 2, blk: 1 }, "Reece Leshin": { pts: 8, reb: 7, ast: 1, stl: 1, blk: 1 }, "Matthew McCrea": { pts: 6, reb: 2, ast: 5, stl: 1 }, "Maher Bourote": { pts: 6, reb: 4, ast: 1, blk: 1 }, "Andrew Dos Santos": { pts: 5, reb: 6, ast: 3, stl: 4, tpm: 1 }, "Cole Andrews": { pts: 4, reb: 1, ast: 2, stl: 2, tpm: 1 }, "Camden Sillars": { pts: 3, reb: 1, tpm: 1 }, "Darrian Harris": { stl: 2 }, "Max Burke": { reb: 1 }, "Adrian Shehu": {} },
        boxNote: "One of Danvers' 50 points isn't credited to a player.",
        box: { "Andrew Dos Santos": [2, 7, 1, 4, 0, 0, 2, 4, 2, 3, 1], "Matthew McCrea": [1, 4, 0, 1, 4, 6, 0, 2, 3, 3, 1], "Cole Andrews": [1, 5, 1, 3, 1, 2, 1, 0, 1, 1, 3], "Max Burke": [0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 1], "Miguelangel Mendez Moreno": [7, 19, 0, 3, 3, 6, 1, 6, 4, 2, 0], "Adrian Shehu": [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1], "Camden Sillars": [1, 2, 1, 2, 0, 0, 1, 0, 0, 1, 0], "Reece Leshin": [3, 5, 0, 0, 2, 4, 2, 5, 0, 1, 0], "Maher Bourote": [2, 9, 0, 1, 2, 6, 0, 4, 0, 5, 1], "Darrian Harris": [0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 1] },
        summary: "Danvers earned its first win of the season, beating crosstown Essex Tech 50–45 in Hathorne. Miguelangel Mendez Moreno led the Falcons with 17 points and 7 rebounds, Reece Leshin added 8 points and 7 rebounds, and Andrew Dos Santos had 4 steals.",
        sources: [{ label: "Box score (MaxPreps)", url: "https://www.maxpreps.com/ma/basketball/game/danvers-vs-essex-north-shore-agric-and-tech-school-hathorne/12-16-2026/?c=0ec05dc1-d839-45da-b7cf-0ae9aca7c2ff&tab=Stats" }] },
      { id: 4, tickets: { label: "Buy tickets", note: "Winthrop sells tickets online on GoFan.", url: "https://gofan.co/event/7146891?schoolId=MA14553" }, date: "2026-12-18T18:30", opponent: "Winthrop", mascot: "Vikings", home: false, league: true, site: "Winthrop High School, Winthrop", result: "W", us: 39, them: 31,
        stats: { "Cole Andrews": { pts: 12, reb: 3, tpm: 2 }, "Maher Bourote": { pts: 6, reb: 7, stl: 3 }, "Matthew McCrea": { pts: 5, reb: 3, ast: 4, stl: 3, tpm: 1 }, "Miguelangel Mendez Moreno": { pts: 5, reb: 8 }, "Reece Leshin": { pts: 4, reb: 3, ast: 1, stl: 1 }, "Camden Sillars": { pts: 3, stl: 1, tpm: 1 }, "Andrew Dos Santos": { pts: 2, reb: 3, ast: 1 }, "Max Burke": { pts: 2, ast: 2, stl: 2 }, "Adrian Shehu": {} },
        box: { "Andrew Dos Santos": [0, 5, 0, 3, 2, 2, 2, 1, 5, 1, 4], "Matthew McCrea": [2, 8, 1, 3, 0, 0, 0, 3, 3, 0, 3], "Cole Andrews": [5, 10, 2, 6, 0, 0, 0, 3, 2, 3, 1], "Max Burke": [1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 5], "Miguelangel Mendez Moreno": [0, 6, 0, 1, 5, 7, 1, 7, 3, 1, 1], "Adrian Shehu": [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0], "Camden Sillars": [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1], "Reece Leshin": [2, 5, 0, 0, 0, 0, 3, 0, 2, 2, 0], "Maher Bourote": [2, 6, 0, 0, 2, 4, 2, 5, 0, 3, 2] },
        summary: "Danvers beat Winthrop 39–31, its second straight win. Cole Andrews led the Falcons with 12 points and two 3-pointers, Maher Bourote had 6 points, 7 rebounds and 3 steals, Miguelangel Mendez Moreno pulled down 8 rebounds, and Matthew McCrea added 4 assists and 3 steals.",
        notes: [],
        sources: [{ label: "Box score (MaxPreps)", url: "https://www.maxpreps.com/ma/basketball/game/danvers-vs-winthrop/12-18-2026/?c=52cdb6e6-d31e-4ab7-a1fb-73af2e3d94d1&tab=Stats" }] },
      { id: 5, date: "2026-12-28T16:30", opponent: "Excel Academy", home: false, league: false, site: "Gloucester High School Field House, Gloucester", result: null, neutral: true, tag: "Holiday tournament",
        notes: ["Opening round of the holiday tournament at Gloucester High; host Gloucester plays Salem Academy at 6 p.m."] },
      {
        id: 6,
        date: "2026-12-29T16:30",
        opponent: "Opponent to be announced",
        home: false,
        league: false,
        site: "Gloucester High School Field House, Gloucester",
        result: null,
        name: "Game at Gloucester: opponent to be announced",
        notes: ["Scheduled for Tuesday, Dec. 29 at Gloucester High School's field house, with the opponent to be announced", "Day 2 of the holiday tournament: the day before, Danvers plays Excel Academy and Gloucester plays Salem Academy at the same gym"],
        neutral: true, tag: "Holiday tournament"
      },
      { id: 7, date: "2027-01-04T19:00", opponent: "Masconomet", mascot: "Chieftains", home: false, league: true, site: "Masconomet Regional High School, Boxford", result: null },
      { id: 8, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, spotlight: { kicker: "Home opener", blurb: "The Falcons' first regular-season game at Danvers High this winter, a Northeastern Conference rematch of the Dec. 11 opener with Marblehead." }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gamd8bba79071", date: "2027-01-07T19:00", opponent: "Marblehead", mascot: "Magicians", home: true, league: true, site: "Danvers High School Gym, Danvers", result: null },
      { id: 9, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gama398c40a0c", watchNote: "The stream opens a few minutes before the start.", date: "2027-01-10T13:00", opponent: "Salem Academy", mascot: "Navigators", home: true, league: false, site: "Danvers High School Gym, Danvers", result: null,
        notes: ["Opponent changed from Peabody to Salem Academy", "A rematch of the Dec. 12 game at Salem Academy's tournament"] },
      { id: 10, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam1e02327c87", date: "2027-01-12T19:00", opponent: "Salem", mascot: "Witches", home: true, league: true, site: "Danvers High School Gym, Danvers", result: null },
      { id: 11, tickets: { label: "Buy tickets", note: "Beverly sells tickets online on GoFan.", url: "https://gofan.co/event/7099368?schoolId=MA14553" }, date: "2027-01-15T19:00", opponent: "Beverly", mascot: "Panthers", home: false, league: true, site: "Beverly High School, Beverly", result: null },
      { id: 12, date: "2027-01-19T19:00", opponent: "Peabody", mascot: "Tanners", home: false, league: true, site: "Peabody Veterans Memorial High School, Peabody", result: null },
      { id: 13, watch: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/game45df6f7eb", date: "2027-01-22T18:30", opponent: "Gloucester", mascot: "Fishermen", home: false, league: true, site: "Gloucester High School, Gloucester", result: null },
      { id: 14, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam5630f50cc9", date: "2027-01-29T19:00", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: "Danvers High School Field House, Danvers", result: null },
      { id: 15, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gamdd9c55c97d", date: "2027-02-02T19:00", opponent: "Saugus", mascot: "Sachems", home: true, league: true, site: "Danvers High School Gym, Danvers", result: null },
      { id: 16, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, date: "2027-02-04T19:00", opponent: "Bishop Fenwick", mascot: "Crusaders", home: true, league: false, site: "Danvers High School Field House, Danvers", result: null },
      { id: 17, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, spotlight: { kicker: "Beverly at Danvers", blurb: "Neighboring Beverly comes to the Danvers High gym for the second meeting of the winter; the first is Jan. 15 at Beverly." }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gamc39c2dd047", date: "2027-02-08T19:00", opponent: "Beverly", mascot: "Panthers", home: true, league: true, site: "Danvers High School Gym, Danvers", result: null },
      { id: 18, tickets: { label: "Buy tickets", note: "Swampscott sells tickets online on GoFan: $7 for adults, $5 for students and seniors.", url: "https://gofan.co/event/7168154?schoolId=MA14553" }, date: "2027-02-11T19:00", opponent: "Swampscott", mascot: "Big Blue", home: false, league: true, site: "Swampscott High School, Swampscott", result: null },
      { id: 19, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam59535d0d8f", watchNote: "The stream opens a few minutes before the start.", date: "2027-02-14T10:00", opponent: "Peabody", mascot: "Tanners", home: true, league: false, site: "Danvers High School Field House, Danvers", result: null,
        notes: ["Opponent changed from Salem Academy, which has its own home game that afternoon. Check before you go.", "Non-league; the conference game with Peabody is Jan. 19 at Peabody"] },
      { id: 20, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam11ab4d6927", date: "2027-02-16T19:00", opponent: "Wakefield", mascot: "Warriors", home: true, league: false, site: "Danvers High School Field House, Danvers", result: null }
    ],
    /* season stat sheet, one row a player: games, field goals made and tried, 3-pointers made and tried,
       free throws made and tried, offensive and defensive rebounds, assists, steals, blocks, turnovers.
       Replace the rows and through: together after a game. */
    sheet: { through: "2026-12-18", games: 4, rows: {
      "Andrew Dos Santos": [4, 3, 26, 2, 17, 2, 2, 4, 10, 6, 4, 1, 12],
      "Matthew McCrea": [4, 8, 31, 3, 15, 6, 8, 3, 11, 19, 8, 0, 12],
      "Jordan Fernandez": [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      "Cole Andrews": [4, 15, 37, 10, 25, 1, 2, 4, 12, 6, 5, 0, 5],
      "Max Burke": [3, 2, 3, 1, 1, 0, 0, 1, 2, 2, 2, 0, 2],
      "Miguelangel Mendez Moreno": [4, 9, 38, 0, 9, 10, 15, 3, 16, 3, 5, 3, 11],
      "Adrian Shehu": [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      "Camden Sillars": [4, 7, 18, 7, 18, 0, 0, 3, 1, 3, 2, 0, 2],
      "Reece Leshin": [4, 8, 18, 0, 1, 2, 4, 8, 8, 3, 3, 2, 4],
      "Maher Bourote": [4, 8, 26, 0, 2, 7, 15, 7, 21, 4, 4, 1, 2],
      "Darrian Harris": [3, 1, 5, 0, 1, 0, 0, 1, 4, 1, 3, 0, 2]
    } },
    players: [
      { name: "Andrew Dos Santos", num: 1, pos: ["SG", "SF"], grade: "Sr.", captain: false, last: { rows: [["13 games", "1.2 points, 0.8 rebounds a game"], ["Totals", "15 points, 10 rebounds, 2 assists, 2 steals, 1 block"], ["Shooting", "6–20 FG · 1–7 3PT · 2–6 FT"]] } },
      { name: "Matthew McCrea", num: 2, pos: ["PG"], grade: "Jr.", captain: false, last: { rows: [["19 games", "2.1 points, 1.9 rebounds a game"], ["Totals", "39 points, 36 rebounds, 28 assists, 8 steals"], ["Shooting", "14–47 FG · 7–28 3PT · 4–7 FT"]] } },
      { name: "Jordan Fernandez", num: 3, pos: ["G"], grade: "Sr.", captain: false },
      { name: "Cole Andrews", num: 4, pos: ["SG"], grade: "Sr.", captain: false, last: { rows: [["16 games", "0.9 points, 1.4 rebounds a game"], ["Totals", "15 points, 22 rebounds, 4 assists, 1 steal, 1 block"], ["Shooting", "6–24 FG · 1–11 3PT · 2–4 FT"]] } },
      { name: "Max Burke", num: 10, pos: ["G"], grade: "So.", captain: false },
      { name: "Miguelangel Mendez Moreno", num: 11, pos: ["SF", "PF"], grade: "Jr.", captain: false, last: { rows: [["13 games", "2.8 points, 1.5 rebounds a game"], ["Totals", "37 points, 19 rebounds, 11 assists, 3 steals, 4 blocks"], ["Shooting", "15–37 FG · 1–6 3PT · 6–8 FT"]] } },
      { name: "Adrian Shehu", num: 12, pos: ["G"], grade: "So.", captain: false },
      { name: "Camden Sillars", num: 15, pos: ["G", "F"], grade: "Fr.", captain: false },
      { name: "Reece Leshin", num: 20, pos: ["SF"], grade: "So.", captain: false, last: { rows: [["3 games", "0.7 points, 1.3 rebounds a game"], ["Totals", "2 points, 4 rebounds, 2 blocks"], ["Shooting", "1–3 FG · 0–1 3PT"]] } },
      { name: "Maher Bourote", num: 21, pos: [], grade: "Jr.", captain: false, last: { rows: [["18 games", "3.2 points, 2.1 rebounds a game"], ["Totals", "57 points, 38 rebounds, 4 assists, 6 steals, 1 block"], ["Shooting", "26–62 FG · 0–3 3PT · 5–10 FT"]] } },
      { name: "Elliot Esslinger", num: 23, pos: ["G", "F"], grade: "Sr.", captain: false },
      { name: "Darrian Harris", num: 24, pos: ["F", "G"], grade: "Jr.", captain: false }
    ],
    past: [
      {
        season: "2025–26",
        record: "9–11",
        coach: "Jabari Clarke",
        finish: "4th in Lynch",
        captains: "Connor DiTomaso, Luca Tirella, Kyle Sillars",
        photo: { src: "../images/teams/boys-basketball.jpg", caption: "The 2025–26 Danvers boys basketball team. Photo: Danvers High School Athletics" },
        allStars: "Kyle Sillars, Luca Tirella",
        games: [
          ["2025-12-12", 0, "Marblehead", "NEC", "L", 51, 58, ""],
          ["2025-12-13", 1, "Bishop Fenwick", "Non-league", "L", 51, 63, "", "Rocco Cerrutti led the Shamrocks (1-1) to a non-league road win with 17 points. Damon Mataragas, Dean Cocchiola, and Jake Bellancini all added 11 points."],
          ["2025-12-17", 0, "Wakefield", "Non-league", "W", 63, 49, ""],
          ["2025-12-19", 1, "Winthrop", "NEC", "W", 60, 56, "", "Senior Kyle Sillars scored 23 points to power the Falcons (2-2) to the Northeastern Conference triumph. Connor DiTomaso added 13 points and Randall Martin played solid defense and scored 11."],
          [
            "2025-12-29",
            0,
            "Gloucester",
            "NEC",
            "W",
            72,
            70,
            "",
            "Luca Tirella (19 points, 13 rebounds, 3 assists) notched a double-double and Kyle Sillars (19 points, 6 assists, 4 rebounds) played a solid all-around game for the visiting Falcons (3-2) in a Northeastern Lynch win."
          ],
          ["2025-12-30", 1, "Salem Academy", "Non-league", "W", 58, 30, "", "The Falcons (4-2) captured the Gloucester Holiday Tournament thanks to the efforts of MVP Kyle Sillars, who finished with 19 points, 6 steals, and 5 assists."],
          [
            "2026-01-05",
            1,
            "Beverly",
            "NEC",
            "L",
            36,
            80,
            "",
            "Jacob Klass scored a team-high 19 points, finishing 12 shy of 1,000 for his career. Danny Pierce added 14 points for the fifth-ranked Panthers (5-1) in a dominant Northeastern road win. Klass's next attempt at the scoring milestone is at home on Friday night against Salem."
          ],
          ["2026-01-08", 0, "Masconomet", "NEC", "L", 43, 81, ""],
          [
            "2026-01-13",
            0,
            "Salem",
            "NEC",
            "L",
            48,
            76,
            "",
            "The Witches (6-1) picked up a Northeastern win thanks to Elian Rodriguez (22 points, 8 assists, 6 rebounds), Cleto Deng (17 points, 10 rebounds), and Nathaniel Lane (15 points, 9 assists, 7 rebounds)."
          ],
          [
            "2026-01-16",
            1,
            "Peabody",
            "NEC",
            "W",
            66,
            62,
            "",
            "Senior Connor DiTomaso drilled a late 3-pointer to seal a Northeastern Lynch victory for the Falcons (5-5), their first win over Peabody (2-8) in over five years. Luca Tirella (20 points, 15 rebounds) and Kyle Sillars (23 points, 8 rebounds) were dominant."
          ],
          ["2026-01-20", 1, "Marblehead", "NEC", "L", 56, 71, "", "Sophomore Miguel Mendez scored 13 off the bench, and seniors Luca Tirella and Bubba Martin had 10 apiece as Danvers fell to 5–6."],
          [
            "2026-01-23",
            1,
            "Gloucester",
            "NEC",
            "W",
            70,
            47,
            "",
            "Luca Tirella (16 points, 10 rebounds, 2 blocks) and Kyle Sillars (15 points 4 rebounds, 4 assists) led the way for the Falcons (6-6) as they soared to a Northeastern Lynch home win. Connor DiTomaso added 10 points with 5 assists and 3 rebounds."
          ],
          ["2026-01-26", 1, "Bishop Fenwick", "Non-league", null, null, null, "Cancelled"],
          [
            "2026-01-30",
            0,
            "Beverly",
            "NEC",
            "L",
            52,
            89,
            "",
            "Jacob Klass led all scorers with 25 points, Eli Landman scored 19, and Jack Ulirch (13 points) and Ben Doughty (12 points) reached double figures for the No. 13 Panthers (11-3, 8-2) in Northeastern Conference crossover action."
          ],
          [
            "2026-02-02",
            0,
            "Saugus",
            "NEC",
            "L",
            57,
            60,
            "",
            "Kam Conroy (9 points) drilled a go-ahead 3-point with eight seconds left to lift the host Sachems (6-7) to the Northeastern Conference win. Huey Jasama tossed in 17 points, Ryan Dupuy added 15, and Ryan Shea had 11."
          ],
          ["2026-02-04", 1, "Essex Tech", "Non-league", "W", 65, 52, ""],
          ["2026-02-06", 1, "Masconomet", "NEC", "L", 43, 87, ""],
          ["2026-02-09", 0, "Peabody", "NEC", "L", 44, 62, "", "Mark Mendonca was a factor on both ends of the court, finishing with 22 points, 5 assists, 4 rebounds, and 5 steals for the host Tanners (6-13) in the Northeastern triumph."],
          [
            "2026-02-12",
            1,
            "Swampscott",
            "NEC",
            "L",
            60,
            76,
            "",
            "Connor Chiarello led the way for the Big Blue (14-4, 10-3) with 25 points, 5 boards, and 6 assists in a Northeastern Conference victory. Teddy O'Neill's 22 points and five assists and Cole Manning's 9 points off the bench were also crucial."
          ],
          ["2026-02-15", 1, "Salem Academy", "Non-league", "W", 57, 48, ""],
          ["2026-02-17", 1, "Bishop Fenwick", "Non-league", "W", 64, 63, ""]
        ],
        note: "Open a game to read its story.",
        keyPlayers: [
          {
            name: "Kyle Sillars",
            grade: "Sr.",
            note: "Captain, NEC All-Star and MVP of the Gloucester Holiday Tournament."
          },
          { name: "Luca Tirella", note: "Captain and NEC All-Star, with double-doubles in three straight wins." },
          { name: "Connor DiTomaso", grade: "Sr.", note: "Captain. His late 3-pointer sealed the 66–62 win over Peabody." },
          { name: "Randall Martin", note: "11 points and strong defense in the 60–56 win over Winthrop." }
        ],
        awards: "Salem News all-star: Kyle Sillars"
      },
      {
        season: "2024–25",
        record: "7–13",
        coach: "Jabari Clarke",
        finish: "5th in Lynch",
        captains: "Kevin Ahearn, Zach Calabro, Connor DiTomaso",
        games: [
          ["2024-12-13", 1, "Marblehead", "NEC", "L", 47, 54, ""],
          ["2024-12-14", 0, "Salem Academy", "Non-league", "W", 82, 24, ""],
          [
            "2024-12-18",
            0,
            "Bishop Fenwick",
            "Non-league",
            "W",
            78,
            61,
            "",
            "Kyle Sillars put up 18 points, 8 rebounds, and 6 assists, Kevin Ahearn contributed 18 points and 6 rebounds, and Zach Calabro added 15 points and 4 assists, powering the Falcons (1-1) to a non-league triumph."
          ],
          ["2024-12-20", 0, "Winthrop", "NEC", "W", 58, 51, "", "Zachary Calabro scored 15 points and Kevin Ahearn tacked on another 10 to help seal a close Northeastern League win for the Falcons (2-1)."],
          [
            "2024-12-23",
            0,
            "Somerville",
            "Non-league",
            "W",
            60,
            48,
            "",
            "Kyle Sillars, Zach Calabro, and Luca Tirella each scored 11 points and Kevin Ahearn added 10, lifting the Falcons (3-1) to a non-league win. Edward Nyasembi had a game-high 17 points for Prospect Hill."
          ],
          ["2024-12-27", 1, "Salem Academy", "Non-league", "W", 52, 40, ""],
          ["2024-12-28", 0, "Gloucester", "Tournament", "L", 53, 67, ""],
          [
            "2025-01-03",
            0,
            "Beverly",
            "NEC",
            "L",
            65,
            79,
            "",
            "Jacob Klass dropped 26 points, Isaac Saas posted 14 points and 16 rebounds, and freshman Connie Panda netted a career-high 12 points with five rebounds to lift the Panthers (6-2) in a Northeastern Conference victory."
          ],
          [
            "2025-01-06",
            1,
            "Masconomet",
            "NEC",
            "L",
            63,
            85,
            "",
            "Junior point guard Jimmy Farrell fired in a career-high 31 points and junior forward Jamason Vella turned in a 22-point, 10-rebound double-double for the Chieftains (6-1, 3-0) in a Northeastern Conference win over the Falcons (5-3, 1-3)."
          ],
          ["2025-01-09", 1, "Salem", "NEC", "L", 54, 65, ""],
          ["2025-01-14", 0, "Peabody", "NEC", "L", 47, 59, "", "Jariel Tolentino had a team-high 26 points, 4 rebounds, and 3 assists for the Tanners (7-3) who notched their seventh straight victory in the Northeastern home win following an 0-3 start."],
          ["2025-01-17", 0, "Marblehead", "NEC", "L", 57, 68, ""],
          ["2025-01-21", 0, "Gloucester", "NEC", "L", 47, 53, ""],
          [
            "2025-01-28",
            1,
            "Beverly",
            "NEC",
            "L",
            63,
            90,
            "",
            "Andrew Braganca posted a triple double with 19 points, 11 rebounds, 11 steals, and five assists, and Jacob Klass scored 13 of his 20 points in the first half the pace the Panthers (10-5) in NEC action."
          ],
          ["2025-01-30", 1, "Saugus", "NEC", "W", 86, 59, ""],
          [
            "2025-02-04",
            0,
            "Masconomet",
            "NEC",
            "L",
            46,
            92,
            "",
            "Devin O'Brien had a season-high 22 points (including four 3-pointers), scoring 19 in the first half, to go along with 8 rebounds. Thomas Denton and Jimmy Farrell each had 16 points for the Chieftains (15-1) in a blowout Northeastern home win."
          ],
          ["2025-02-07", 1, "Peabody", "NEC", "L", 59, 71, "", "Jariel Tolentino scored 27 points and came up with four steals to help the Tanners (9-10) notch the Northeastern Conference win on the road. Jimmy Festa had a 15-point, 11-rebound double-double."],
          [
            "2025-02-11",
            0,
            "Swampscott",
            "NEC",
            "L",
            55,
            68,
            "",
            "Junior guard Connor Chiarello broke the 1,000-point career barrier while leading the Big Blue (10-7, 8-3) to a Northeastern Conference win. Teddy O'Neill contributed with 21 points, and Noah Baskin netted 6 points off the bench."
          ],
          ["2025-02-14", 1, "Bishop Fenwick", "Non-league", "L", 55, 58, "", "Damon Mataragas led the Crusaders (7-10) with 18 points as they picked up a non-league road win. Nate Alder and Vincent Finocchio netted 11 each."],
          ["2025-02-16", 1, "Salem Academy", "Non-league", "W", 64, 45, ""]
        ],
        note: "Open a game to read its story.",
        keyPlayers: [
          { name: "Kevin Ahearn", note: "Captain. 18 points and 6 rebounds in the opener at Bishop Fenwick." },
          { name: "Zach Calabro", note: "Captain. 15 points in each of the wins at Bishop Fenwick and at Winthrop." },
          { name: "Kyle Sillars", grade: "Jr.", note: "18 points, 8 rebounds and 6 assists at Bishop Fenwick." }
        ]
      },
      {
        season: "2023–24",
        record: "8–12",
        coach: "Jabari Clarke",
        finish: "3rd in Dunn",
        captains: "Logan Meteivier, Luke Meteivier, and Michal Kazprzak",
        note: "The season record was 8–12; one game's score isn't available.",
        games: [
          ["2023-12-08", 0, "Salem Academy", "Non-league", "L", 53, 54, ""],
          ["2023-12-08", 0, "Salem", "NEC", "L", 53, 54, ""],
          ["2023-12-09", 0, "Winthrop", "NEC", "W", 62, 39, ""],
          ["2023-12-12", 0, "Gloucester", "NEC", "W", 57, 46, ""],
          ["2023-12-20", 1, "Prospect Hill", "Non-league", "W", 74, 42, ""],
          ["2023-12-28", 0, "Gloucester", "NEC", "L", 42, 45, ""],
          ["2024-01-02", 0, "Beverly", "NEC", "L", 47, 76, ""],
          ["2024-01-05", 1, "Swampscott", "NEC", "L", 47, 67, ""],
          ["2024-01-08", 0, "Winthrop", "NEC", "L", 67, 68, ""],
          ["2024-01-11", 1, "Salem", "NEC", "L", 55, 67, ""],
          ["2024-01-16", 1, "Saugus", "NEC", "W", 57, 50, ""],
          ["2024-01-19", 1, "Gloucester", "NEC", "W", 55, 42, ""],
          ["2024-01-22", 0, "Peabody", "NEC", "L", 44, 71, ""],
          ["2024-01-24", 1, "Bishop Fenwick", "Non-league", "L", 52, 69, ""],
          ["2024-01-30", 0, "Swampscott", "NEC", "L", 56, 70, ""],
          ["2024-02-02", 1, "Marblehead", "NEC", "L", 52, 72, ""],
          ["2024-02-06", 1, "Winthrop", "NEC", "W", 49, 42, ""],
          ["2024-02-08", 0, "Saugus", "NEC", "W", 75, 62, ""],
          ["2024-02-12", 0, "Bishop Fenwick", "Non-league", "L", 74, 79, ""],
          ["2024-02-14", 0, "Masconomet", "NEC", "L", 58, 71, ""],
          ["2024-02-18", 1, "Essex Tech", "Non-league", "W", 68, 48, ""]
        ]
      }
    ],
    historyIntro: "Seven conference titles, three state championships and a 27–0 season. The seasons and players behind Danvers boys basketball.",
    banners: [{ year: 2015, label: "Division 2 State Champions" }, { year: 2013, label: "Division 3 State Champions" }, { year: 2012, label: "Division 3 State Champions" }],
    necTitles: [1964, 1975, 2012, 2013, 2014, 2015, 2016],
    historyNote: "",
    historyTile: ["Perfect season", "27–0", "2015 · Division 2 state champions"],
    seasons: [
      [2026, 9, 11, 0, "Jabari Clarke", "4th in Lynch", ""],
      [2025, 7, 13, 0, "Jabari Clarke", "5th in Lynch", ""],
      [2024, 8, 12, 0, "Jabari Clarke", "3rd in Dunn", ""],
      [2023, 5, 15, 0, "Chris Timson", "", ""],
      [2022, 2, 18, 0, "Chris Timson", "5th", ""],
      [2021, 5, 10, 0, "Chris Timson", "", ""],
      [2020, 5, 15, 0, "Chris Timson", "", ""],
      [2019, 10, 11, 0, "Chris Timson", "3rd", "Division 2 North first round as the No. 12 seed: lost 67–58 to No. 5 Gloucester"],
      [2018, 2, 18, 0, "Chris Timson", "", ""],
      [2017, 3, 17, 0, "Jahron Giddings", "", ""],
      [2016, 16, 4, 0, "John Walsh", "NEC Champs", "Division 2 North quarterfinals as the No. 4 seed: beat No. 13 Melrose 49–40, lost 74–62 to No. 12 Brighton"],
      [2015, 27, 0, 0, "John Walsh", "NEC Champs", "MIAA Division 2 state champions as the North's No. 1 seed: beat No. 17 Wakefield 69–52, No. 9 Latin Academy 64–48, No. 4 Brighton 65–58 and No. 2 Arlington 50–47 for the North title, then Bishop Feehan 51–40 at TD Garden and Marlborough 52–49 in the final"],
      [2014, 19, 3, 0, "John Walsh", "NEC Champs", "Division 2 North finalists as the No. 2 seed: beat No. 15 Marblehead 67–49, No. 10 North Andover 56–45 and No. 6 Belmont 62–59, lost 61–50 to No. 1 New Mission"],
      [2013, 21, 2, 0, "John Walsh", "NEC Champs", "MIAA Division 3 state champions as the North's No. 2 seed: beat No. 15 Greater Lawrence 78–41, No. 7 Minuteman 81–42, No. 3 Whittier 69–51 and No. 4 Wayland 57–52 for the North title, then Martha's Vineyard 50–47 at TD Garden and Smith Academy 66–50 in the final"],
      [2012, 21, 4, 0, "John Walsh", "NEC Champs", "MIAA Division 3 state champions as the North's No. 2 seed: beat No. 10 Stoneham 64–54, No. 7 Pentucket 65–45, No. 3 Wayland 70–67 and No. 8 Saugus 53–40 for the North title, then Wareham 68–45 at TD Garden and St. Joseph's Central 59–47 in the final"],
      [2011, 11, 9, 0, "John Walsh", "NEC Champs", "Division 3 North semifinals as the No. 7 seed: beat No. 10 Greater Lowell 62–47 and No. 2 Wayland 50–46, lost 52–35 to No. 3 Watertown"],
      [2010, 9, 10, 0, "Peter Sklars", "", ""],
      [2009, 2, 18, 0, "Peter Sklars", "", ""],
      [2008, 2, 18, 0, "Mark Malley", "", ""],
      [2007, 3, 17, 0, "Mark Malley", "", ""],
      [2006, 1, 19, 0, "Mark Malley", "", ""],
      [2005, 13, 8, 0, "Mark Malley", "", "Division 2 North first round as the No. 7 seed: lost 63–61 to No. 10 Masconomet"],
      [2004, 11, 11, 0, "Mark Malley", "12th", "Division 2 North quarterfinals as the No. 12 seed: beat No. 5 Reading 50–49, lost 57–52 to No. 4 Lynn Classical"],
      [2003, 12, 8, 0, "Mark Malley", "", "Division 2 North first round as the No. 13 seed: lost 65–45 to No. 4 Westford Academy"],
      [2002, 6, 14, 0, "Mark Malley", "", ""],
      [2001, null, null, null, "Mark Malley", "", ""],
      [2000, 1, 19, 0, "John Valve", "", ""],
      [1999, 1, 19, 0, "Mark Malley", "", ""],
      [1998, 13, 9, 0, "Pat Veilleux", "", "Division 2 North quarterfinals as the No. 8 seed: beat No. 9 Masconomet 56–52, lost 80–26 to No. 1 Charlestown"],
      [1997, 4, 16, 0, "Pat Veilleux", "", ""],
      [1996, 7, 13, 0, "Pat Veilleux", "", ""],
      [1995, null, null, null, "Pat Veilleux", "", ""],
      [1994, null, null, null, "Pat Veilleux", "", ""],
      [1993, null, null, null, "Pat Veilleux", "", ""],
      [1992, null, null, null, "Pat Veilleux", "", ""],
      [1991, null, null, null, "Pat Veilleux", "", ""],
      [1990, null, null, null, "Pat Veilleux", "", ""],
      [1983, 14, 6, 0, "Rich Butterworth", "2nd", ""],
      [1978, 5, 13, 0, "John McGrath", "", ""],
      [1975, 16, 6, 0, "John McGrath", "NEC Champs", ""],
      [1972, 8, 10, 0, "John McGrath", "", ""],
      [1970, 14, 2, 0, "John McGrath", "NEC Champs", "1st round loss"],
      [1967, 12, 8, 0, "John McGrath", "", ""],
      [1966, 14, 6, 0, "John McGrath", "", ""]
    ],
    honors: [
      { year: 2026, captains: "Connor DiTomaso, Luca Tirella, Kyle Sillars", allLeague: "", note: "Salem News all-star: Kyle Sillars" },
      { year: 2025, captains: "Kevin Ahearn, Zach Calabro, Connor DiTomaso", allLeague: "", note: "NEC Dunn Division All-Star: Kyle Sillars" },
      { year: 2024, captains: "Logan Meteivier, Luke Meteivier, and Michal Kazprzak", allLeague: "", note: "" },
      { year: 2019, captains: "", allLeague: "Justin DiTomaso", note: "Chris Timson: Salem News Coach of the Year" },
      { year: 2016, captains: "Devonn Allen, Tre Crittendon, Rashad Francois", allLeague: "Devonn Allen, Rashad Francois", note: "" },
      { year: 2015, captains: "Devonn Allen, Vinny Clifford, Devan Harris, Peter Merry", allLeague: "Peter Merry NEC Player of the Year, Vinny Clifford, Devan Harris", note: "John Walsh: Boston Globe Coach of the Year" },
      { year: 2014, captains: "Kieran Beck, Mark McCarthy, Peter Merry, Vinny Clifford", allLeague: "", note: "" },
      { year: 2013, captains: "Eric Martin, Nick McKenna, Nick Bates, Dan Connors", allLeague: "", note: "Eric Martin: NEC MVP and Boston Globe All-Scholastic. NEC all-stars: Nicholas Bates, Vincent Clifford, Dan Connors, Eric Martin, Nicholas McKenna" },
      { year: 2012, captains: "George Merry, Jon Amico, Eric Martin", allLeague: "", note: "George Merry: Boston Globe All-Scholastic (15.3 points, 11 rebounds and 8 blocks a game; 19.5 points a game in the tournament). John Walsh: Boston Globe Coach of the Year. NEC all-stars: Nick Bates, Eric Martin, Nick McKenna, George Merry" },
      { year: 2011, captains: "Cormick Powers, Sean Mahegan", allLeague: "", note: "" },
      { year: 2010, captains: "Mike Warren, Greg Ladd", allLeague: "Dan Skinner", note: "" },
      { year: 2009, captains: "Mike Warren, Kevin Coughlin", allLeague: "", note: "" },
      { year: 2008, captains: "Benjamin Wood, Christopher Perry", allLeague: "", note: "" },
      { year: 2007, captains: "Peter Spiros, Timothy Calabrese, Jordan Burke, Andrew Green", allLeague: "", note: "" },
      { year: 2006, captains: "Alex Perry, Mat Procopio", allLeague: "", note: "" },
      { year: 2005, captains: "J.B Macdonald, Dan Powers", allLeague: "Dan Powers, J.B Macdonald", note: "" },
      { year: 2003, captains: "Chris Small, Dan Aspesi", allLeague: "", note: "" },
      { year: 2002, captains: "Mike Carroll, Jon Peterson", allLeague: "", note: "" },
      { year: 2001, captains: "Jon Peterson, Adam Crawford, Mark Herzog", allLeague: "", note: "" },
      { year: 2000, captains: "Dan Kilbride", allLeague: "", note: "" },
      { year: 1999, captains: "Larry Conroy, Howard Winokur, Ryan Holt", allLeague: "", note: "" },
      { year: 1998, captains: "", allLeague: "Craig Dorion, Nick Williamson", note: "Pat Veilleux: NEC Coach of the Year" },
      { year: 1997, captains: "Dan Conroy", allLeague: "", note: "" },
      { year: 1996, captains: "Steve Crowe, Brendan Maloy, Ben Gamer", allLeague: "Steve Crowe", note: "" },
      { year: 1994, captains: "Mark Conroy", allLeague: "Mark Conroy", note: "" },
      { year: 1993, captains: "", allLeague: "Michael Moroney", note: "Captain Michael Moroney, also a Salem News all-star" },
      { year: 1978, captains: "Dave Powers", allLeague: "", note: "" },
      { year: 1975, captains: "ED Gieras", allLeague: "", note: "" },
      { year: 1966, captains: "", allLeague: "Len Elwin", note: "Len Elwin: the first Danvers player named to the Boston Record American's All-Scholastic team, averaging 19 points a game" },
      { year: 1970, captains: "Dennis Goode, Dana White, Eddie Weiner", allLeague: "", note: "" }
    ],
    legendsNote: "",
    legends: [
      {
        name: "Ed Gieras",
        role: "Class of 1975 · 1,024 points",
        bio: "The only 1,000-point scorer in program history. Gieras captained the 1975 team that went 16–6 and won the Northeastern Conference, and his 45-point game is still the school record.",
        tags: ["1,024 career points", "45 in a game", "1975 NEC champions"]
      },
      {
        name: "Peter Merry",
        role: "Class of 2015 · NEC Player of the Year",
        bio: "A two-year captain, Merry was the Northeastern Conference Player of the Year in 2015, when Danvers finished 27–0 and won the Division 2 state title.",
        tags: ["NEC Player of the Year", "Captain 2014, 2015", "27–0 state champions"]
      },
      {
        name: "John Walsh",
        role: "Head coach · 2011–2016",
        bio: "In six seasons Walsh's teams went 115–22, won six straight conference titles and brought home three state championships. He was the Boston Globe's Coach of the Year in 2015.",
        tags: ["3 state titles", "115–22", "Globe Coach of the Year"]
      }
    ],
    records: { Career: { Points: [["Ed Gieras", "1,024", "Class of 1975"]] }, "Single Game": { Points: [["Ed Gieras", "45", ""]] } },
    milestones: [
      { year: "1964", text: "First Northeastern Conference championship." },
      { year: "1966", text: "Len Elwin averages 19 points a game and becomes the first Danvers player named to the Boston Record American's All-Scholastic team." },
      { year: "1975", text: "Ed Gieras, the program's only 1,000-point scorer, captains the Falcons to a 16–6 season and the NEC title." },
      { year: "2011", text: "In John Walsh's first season the No. 7 Falcons upset No. 2 Wayland 50–46, on a late free throw from sophomore Eric Martin, and reach the Division 3 North semifinals. It was their first tournament trip since 2005." },
      { year: "2012", text: "First state championship: the Falcons go 21–4, the first 20-win season in program history, beat Wareham 68–45 at TD Garden and St. Joseph's Central 59–47 in Worcester. Nick McKenna scores 18 in the final, Dan Connors 17, and George Merry blocks six shots. Merry is a Boston Globe All-Scholastic and John Walsh the Globe's Coach of the Year." },
      { year: "2013", text: "Back-to-back. The Falcons win their first three North games by 18 points or more, then beat Wayland 57–52 for the North title at the Tsongas Center, Martha's Vineyard 50–47 at TD Garden and Smith Academy 66–50 in the final, with Nick McKenna scoring 20. Eric Martin, the NEC MVP, is a Boston Globe All-Scholastic." },
      { year: "2014", text: "Up in Division 2, the Falcons reach the North final at the Tsongas Center and fall to New Mission, 61–50. Devan Harris scores 25." },
      { year: "2015", text: "A perfect 27–0 and the Division 2 state championship: Arlington 50–47 for the North title, Bishop Feehan 51–40 at TD Garden and Marlborough 52–49 in the final. Peter Merry is the NEC Player of the Year and John Walsh the Globe's Coach of the Year." },
      { year: "2016", text: "A 16–4 season brings a fifth straight NEC championship on the school's list." },
      { year: "2023", text: "Jabari Clarke takes over as head coach for the 2023–24 season." }
    ],
    videos: [
      { title: "Danvers vs. Salem Academy", sub: "Gloucester Holiday Tournament · Dec. 30, 2025 · Win 58–30", season: "2025–26", len: "Replay", url: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gam160153fa58" },
      { title: "Danvers at Gloucester", sub: "Northeastern Conference · Dec. 29, 2025 · Win 72–70", season: "2025–26", len: "Replay", url: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gam823ec0393f" }
    ],
    follow: [
      { kind: "X", title: "@DanversHoops", text: "The official account of Danvers High School boys basketball on X.", url: "https://x.com/DanversHoops", go: "X" },
      { kind: "Schedule", title: "Official schedule", text: "Every level's games, times and changes on the school's ArbiterLive page.", url: "https://www.arbiterlive.com/Teams?entityId=5538", go: "ArbiterLive" },
      { kind: "Watch", title: "Live on the NFHS Network", text: "Home games in the Danvers High gym and field house stream live, as does the Jan. 22 game at Gloucester. A subscription is needed.", url: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma/basketball/boys/varsity", go: "NFHS Network" },
      { kind: "Video", title: "Hudl", text: "The team's Hudl page: livestreams, highlights and game film.", url: "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/310298/boys-varsity-basketball", go: "Hudl" },
      { kind: "School", title: "Team page", text: "Coaches, program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/boys-basketball/", go: "danverspublicschools.org" },
      {
        kind: "History",
        title: "Record book",
        text: "Season records, captains and all-league picks kept by the athletic department.",
        url: "https://docs.google.com/spreadsheets/d/1qf7e1RGZkG9hAWzIqTPi8bHVbajBI5YpY_EwnUyab4w/edit?gid=1756060361#gid=1756060361",
        go: "Record book"
      },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [],
    photos: [
      { src: "images/action/jump-ball.jpg", caption: "Going up for the jump ball", credit: "@danversfalconsathletics" },
      { src: "images/action/attacking-the-defense.jpg", caption: "Attacking off the dribble", credit: "@danversfalconsathletics" },
      { src: "images/action/guarding-the-ball.jpg", caption: "Locked in on defense", credit: "@danversfalconsathletics" },
      { src: "images/action/free-throw.jpg", caption: "At the free-throw line", credit: "@danversfalconsathletics" }
    ],
    division: "MIAA Division 2"
  },

  /* ================================ GIRLS ================================ */
  girls: {
    label: "Girls Basketball",
    short: "Girls",
    headCoach: "David Chisholm",
    heroTitle: "Falcons win home opener over Winthrop",
    preview: "The Falcons are 2–1 after a 52–34 win at Peabody on Dec. 11, a 48–46 loss at Melrose on Dec. 14 and a 59–26 win over Winthrop in the home opener on Dec. 18. Next is a holiday tournament at Danvers High on Dec. 28 and 29, starting with Hamilton-Wenham. Last winter Danvers won the Northeastern Conference and set a school record at 19–2.",
    stripTile: ["NEC titles", 5, "Latest in 2026"],
    scheduleNote: "Dates, times and gyms can change.",
    links: {
      school: "https://danverspublicschools.org/dhs/athletics/94341-2/",
      schedule: "https://www.arbiterlive.com/Teams?entityId=5538",
      recordBook: "https://docs.google.com/spreadsheets/d/1QoAjMBsgvHdUGnr3C75JJzgyqOdt6L9BBpcLU_QlNJs/edit?gid=1756060361#gid=1756060361",
      watch: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma/basketball/girls/varsity",
      hudl: "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/236438/girls-varsity-basketball"
    },
    staff: [["Head coach", "David Chisholm", "Fifth season · 2026 NEC Coach of the Year"], ["Assistant coaches", "Cheyenne Nessinger, Scott Shairs & Taylor Cross"], ["JV coach", "Patrick Ziemba"]],
    about: [
      "Danvers girls basketball is coming off the best season in program history: 19–2, a Northeastern Conference championship and the conference's Player of the Year in Angie Djoko, who finished her career with 1,001 points.",
      "The program has won five conference titles and has four 1,000-point scorers. One of the most anticipated games each winter is the rivalry game with Beverly, when family and friends pack the field house."
    ],
    statsNote: "",
    rosterNote: "The 2026–27 roster will be posted after tryouts, which began Monday, Nov. 30.",
    schedule: [
      { id: 1, date: "2026-12-07T18:00", opponent: "Somerville", mascot: "Highlanders", home: true, league: false, scrimmage: true, site: "Danvers High School, Danvers", result: null },
      { id: 2, date: "2026-12-11T19:00", opponent: "Peabody", mascot: "Tanners", home: false, league: true, site: "Peabody Veterans Memorial High School, Peabody", result: "W", us: 52, them: 34,
        stats: { "Annabel Boyd": { pts: 15, reb: 2, ast: 2, stl: 7, tpm: 5 }, "Stella Shairs": { pts: 11, reb: 3, ast: 2, tpm: 3 }, "Kyla Moroney": { pts: 8, reb: 7, ast: 1, stl: 1 }, "Kendall Murphy": { pts: 8, reb: 3, ast: 2, stl: 1, tpm: 1 }, "Sienna Lynch": { pts: 5, reb: 15, ast: 4, stl: 3, blk: 1 }, "Avery Baril": { pts: 3, reb: 3, ast: 3 }, "Raegan Cassidy": { pts: 2 }, "Sienna Goldberg": { reb: 1 } },
        box: { "Sienna Lynch": [1, 7, 0, 4, 3, 3, 5, 10, 0, 1, 1], "Avery Baril": [1, 8, 0, 2, 1, 2, 2, 1, 2, 5, 6], "Sienna Goldberg": [0, 5, 0, 0, 0, 0, 0, 1, 3, 3, 1], "Kyla Moroney": [3, 8, 0, 0, 2, 3, 2, 5, 3, 4, 1], "Stella Shairs": [4, 8, 3, 6, 0, 0, 1, 2, 2, 1, 1], "Kendall Murphy": [2, 6, 1, 4, 3, 4, 0, 3, 2, null, 1], "Raegan Cassidy": [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], "Annabel Boyd": [5, 11, 5, 7, 0, 0, 0, 2, 4, 1, 8] },
        summary: "The defending Northeastern Conference champions opened the season with a 52–34 league win at Peabody. Annabel Boyd led the Falcons with 15 points, five 3-pointers and 7 steals, Stella Shairs added 11 points, and Sienna Lynch pulled down 15 rebounds.",
        sources: [{ label: "Box score (MaxPreps)", url: "https://www.maxpreps.com/ma/basketball/girls/game/danvers-vs-peabody-veterans-memorial/12-11-2026/?c=0e2a1ed5-8647-4462-9bad-c10e08da1602&tab=Stats" },
          { label: "Peabody Weekly News roundup", url: "https://peabodyweeklynews.com/2026/12/15/roundup-nunes-in-no-time/" }] },
      { id: 3, date: "2026-12-14T18:00", opponent: "Melrose", mascot: "Red Hawks", home: false, league: false, site: "Melrose Middle School, Melrose", result: "L", us: 46, them: 48,
        summary: "Danvers lost a 48–46 non-league game at Melrose, its first loss of the season. Kendall Murphy led the Falcons with 11 points, Sienna Lynch had 10, Annabel Boyd had 9 points and 4 steals, and Kyla Moroney pulled down 9 rebounds.",
        stats: { "Kendall Murphy": { pts: 11, reb: 5, ast: 1, stl: 1 }, "Sienna Lynch": { pts: 10, reb: 4, ast: 1, stl: 1, tpm: 2 }, "Annabel Boyd": { pts: 9, reb: 3, ast: 2, stl: 4 }, "Avery Baril": { pts: 6, reb: 2, ast: 2, stl: 1 }, "Kyla Moroney": { pts: 6, reb: 9, ast: 2, stl: 2, blk: 1 }, "Stella Shairs": { pts: 4, reb: 2, ast: 1, blk: 1 }, "Sienna Goldberg": { reb: 2, stl: 1 } },
        box: { "Sienna Lynch": [3, 12, 2, 6, 2, 2, 1, 3, 1, 3, 4], "Avery Baril": [3, 10, 0, 1, 0, 0, 2, 0, 1, 0, 1], "Sienna Goldberg": [0, 1, 0, 0, 0, 0, 0, 2, 3, 1, 2], "Kyla Moroney": [3, 5, 0, 0, 0, 2, 3, 6, 3, 1, 2], "Stella Shairs": [1, 4, 0, 1, 2, 2, 0, 2, 3, 0, 1], "Kendall Murphy": [4, 8, 0, 1, 3, 4, 3, 2, 3, null, 2], "Annabel Boyd": [4, 10, 0, 3, 1, 3, 1, 2, 2, 0, 3] },
        sources: [{ label: "Box score (MaxPreps)", url: "https://www.maxpreps.com/ma/basketball/girls/game/danvers-vs-melrose-red-hawks/12-14-2026/?c=22869f35-40cc-4132-a2b1-f4ce187b5013&tab=Stats" },
          { label: "MaxPreps game report (team stats)", url: "https://www.maxpreps.com/news/bHd2ENiBo0OPNZrvWuFG8A/annabel-boyd-game-report-@-melrose.htm" }] },
      { id: 4, tickets: { label: "Buy tickets", note: "Danvers sells tickets on GoFan: $7 for adults, $5 for students and seniors.", url: "https://gofan.co/event/7166511?schoolId=MA14553" }, spotlight: { kicker: "Home opener", blurb: "The defending Northeastern Conference champions play their first regular-season home game since a 19–2 season, the best in program history." }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam45575bd1dc", watchNote: "The NFHS Network needs a subscription.", date: "2026-12-18T18:30", opponent: "Winthrop", mascot: "Vikings", home: true, league: true, site: "Danvers High School Gym, Danvers", result: "W", us: 59, them: 26,
        stats: { "Annabel Boyd": { pts: 17, reb: 1, ast: 1, stl: 5, blk: 1, tpm: 3 }, "Kendall Murphy": { pts: 13, reb: 4, ast: 4, stl: 6 }, "Kyla Moroney": { pts: 11, reb: 7, ast: 4, stl: 1 }, "Avery Baril": { pts: 8, reb: 3, ast: 3, stl: 6, blk: 1 }, "Sienna Lynch": { pts: 6, reb: 3, ast: 2, stl: 1 }, "Sienna Goldberg": { pts: 3, reb: 2, ast: 2, stl: 5 }, "Stella Shairs": { pts: 1, reb: 3, ast: 1, stl: 2 }, "Raegan Cassidy": { reb: 4, stl: 1 }, "Emma DeCristoforo": { reb: 1 }, "Courtney Godfried": { stl: 1 } },
        box: { "Sienna Lynch": [3, 7, 0, 1, 0, 1, 0, 3, 0, null, null], "Avery Baril": [4, 5, 0, 1, 0, 0, 1, 2, 6, null, null], "Courtney Godfried": [0, 0, 0, 0, 0, 2, 0, 0, 1, null, null], "Sienna Goldberg": [1, 2, 0, 0, 1, 2, 1, 1, 1, null, null], "Kyla Moroney": [4, 8, 0, 0, 3, 4, 5, 2, 1, null, null], "Stella Shairs": [0, 9, 0, 4, 1, 4, 0, 3, 4, null, null], "Kendall Murphy": [6, 11, 0, 2, 1, 2, 2, 2, 1, null, null], "Emma DeCristoforo": [0, 1, 0, 0, 0, 0, 1, 0, 0, null, null], "Raegan Cassidy": [0, 4, 0, 2, 0, 0, 1, 3, 0, null, null], "Annabel Boyd": [7, 14, 3, 8, 0, 0, 0, 1, 2, null, null] },
        summary: "The defending conference champions beat Winthrop 59–26 in their home opener, coming up with 28 steals. Annabel Boyd led the Falcons with 17 points, three 3-pointers and 5 steals, Kendall Murphy had 13 points and 6 steals, and Kyla Moroney added 11 points and 7 rebounds.",
        notes: [],
        sources: [{ label: "MaxPreps recap", url: "https://www.maxpreps.com/news/B_6UPWwUi0OGRnfojBmT6g/basketball-recap-danvers-skates-past-winthrop-with-ease--how-to-watch.htm" }] },
      { id: 5, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam80b8b571d4", date: "2026-12-28T17:00", opponent: "Hamilton-Wenham", mascot: "Generals", home: true, league: false, site: "Danvers High School Gym, Danvers", result: null, tag: "Holiday tournament",
        spotlight: { kicker: "Holiday tournament", blurb: "Danvers hosts a four-team tournament and opens with Hamilton-Wenham, which beat the Falcons 26–21 in the first round last December." },
        notes: ["Revere and Essex Tech play the other first-round game at 6:30 p.m.", "The second round is Tuesday, Dec. 29"],
        sources: [{ label: "The Advocate", url: "https://advocatenews.net/revere/sports/rhs-patriots-sports-roundup-boys-basketball-battles-somerville-to-the-wire-roach-continues-to-make-impact-on-ice" }] },
      {
        id: 6, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/game9cd295420",
        date: "2026-12-29T18:30",
        opponent: "Revere or Essex Tech",
        home: true,
        league: false,
        site: "Danvers High School, Danvers",
        result: null,
        name: "Holiday tournament: Revere or Essex Tech",
        tag: "Holiday tournament",
        notes: ["Day 2 of the holiday tournament at Danvers High", "The opponent depends on Monday's results"],
        sources: [{ label: "The Advocate", url: "https://advocatenews.net/revere/sports/rhs-patriots-sports-roundup-boys-basketball-battles-somerville-to-the-wire-roach-continues-to-make-impact-on-ice" }]
      },
      { id: 7, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/game6e0c9e927", date: "2027-01-04T18:30", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: "Danvers High School Field House, Danvers", result: null },
      { id: 8, date: "2027-01-07T18:00", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, site: "Marblehead High School, Marblehead", result: null },
      { id: 9, tickets: { label: "Buy tickets", note: "Wakefield sells tickets online on GoFan.", url: "https://gofan.co/event/7160985?schoolId=MA14553" }, date: "2027-01-11T18:30", opponent: "Wakefield", mascot: "Warriors", home: false, league: false, site: "Wakefield Memorial High School, Wakefield", result: null },
      { id: 10, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam37d0abff1f", date: "2027-01-13T18:30", opponent: "Melrose", mascot: "Red Hawks", home: true, league: false, site: "Danvers High School, Danvers", result: null },
      { id: 11, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam4847f06fe4", date: "2027-01-19T18:30", opponent: "Peabody", mascot: "Tanners", home: true, league: true, site: "Danvers High School, Danvers", result: null },
      { id: 12, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gamcf286c86ee", date: "2027-01-22T18:30", opponent: "Gloucester", mascot: "Fishermen", home: true, league: true, site: "Danvers High School Gym, Danvers", result: null },
      { id: 13, date: "2027-01-27T18:30", opponent: "Manchester Essex", mascot: "Hornets", home: false, league: false, site: "Manchester Essex Regional High School, Manchester", result: null },
      { id: 14, date: "2027-01-29T18:15", opponent: "Masconomet", mascot: "Chieftains", home: false, league: true, site: "Masconomet Regional High School, Boxford", result: null },
      { id: 15, tickets: { label: "Buy tickets", note: "Saugus sells tickets online on GoFan.", url: "https://gofan.co/event/7142631?schoolId=MA14553" }, date: "2027-02-02T18:00", opponent: "Saugus", mascot: "Sachems", home: false, league: true, site: "Saugus High School, Saugus", result: null },
      { id: 16, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gamb452f65312", watchNote: "The stream is listed for 6:30, an hour after the 5:30 start.", date: "2027-02-04T17:30", opponent: "Manchester Essex", mascot: "Hornets", home: true, league: false, site: "Danvers High School Field House, Danvers", result: null },
      { id: 17, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gamfdf1588de9", date: "2027-02-05T18:30", opponent: "Marblehead", mascot: "Magicians", home: true, league: true, site: "Danvers High School Gym, Danvers", result: null },
      { id: 18, tickets: { label: "Buy tickets", note: "Beverly sells tickets online on GoFan.", url: "https://gofan.co/event/7099382?schoolId=MA14553" }, date: "2027-02-08T19:00", opponent: "Beverly", mascot: "Panthers", home: false, league: true, site: "Beverly High School, Beverly", result: null },
      { id: 19, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam4bc419cbde", date: "2027-02-11T18:30", opponent: "Swampscott", mascot: "Big Blue", home: true, league: true, site: "Danvers High School Gym, Danvers", result: null },
      { id: 20, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gamd508dfe5d2", spotlight: { kicker: "Rivalry game", blurb: "Beverly at Danvers, one of the most anticipated games of the girls basketball winter." }, date: "2027-02-14T12:00", opponent: "Beverly", mascot: "Panthers", home: true, league: true, site: "Danvers High School Gym, Danvers", result: null },
      { id: 21, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, date: "2027-02-16T17:00", opponent: "Greater Lawrence Tech", mascot: "Reggies", home: true, league: false, site: "Danvers High School Field House, Danvers", result: null }
    ],
    /* season stat sheet, one row a player: games, field goals made and tried, 3-pointers made and tried,
       free throws made and tried, offensive and defensive rebounds, assists, steals, blocks, turnovers.
       Replace the rows and through: together after a game. */
    sheet: { through: "2026-12-18", games: 3, rows: {
      "Sienna Lynch": [3, 7, 26, 2, 11, 5, 6, 6, 16, 7, 5, 1, 1],
      "Avery Baril": [3, 8, 23, 0, 4, 1, 2, 5, 3, 8, 7, 1, 9],
      "Courtney Godfried": [2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1, 0, 1],
      "Sienna Goldberg": [3, 1, 8, 0, 0, 1, 2, 1, 4, 2, 6, 0, 7],
      "Kyla Moroney": [3, 10, 21, 0, 0, 5, 9, 10, 13, 7, 4, 1, 7],
      "Stella Shairs": [3, 5, 21, 3, 11, 3, 6, 1, 7, 4, 2, 1, 9],
      "Kendall Murphy": [3, 12, 25, 1, 7, 7, 10, 5, 7, 7, 8, 0, 6],
      "Emma DeCristoforo": [2, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      "Raegan Cassidy": [2, 1, 5, 0, 2, 0, 0, 1, 3, 0, 1, 0, 0],
      "Annabel Boyd": [3, 16, 35, 8, 18, 1, 3, 1, 5, 5, 16, 1, 8]
    } },
    players: [
      { name: "Sienna Lynch", num: 1, pos: ["PF", "PG"], grade: "Jr.", last: { rows: [["21 games", "5.6 points, 3.5 rebounds a game"], ["Totals", "117 points, 74 rebounds, 40 assists, 41 steals, 22 blocks"], ["Shooting", "42–131 FG · 11–47 3PT · 22–45 FT"]] } },
      { name: "Avery Baril", num: 2, pos: ["PG"], grade: "So.", last: { rows: [["15 games", "1.9 points, 0.5 rebounds a game"], ["Totals", "29 points, 7 rebounds, 5 assists, 6 steals, 1 block"], ["Shooting", "10–33 FG · 4–16 3PT · 5–10 FT"]] } },
      { name: "Courtney Godfried", num: 4, pos: ["PG"], grade: "So." },
      { name: "Sienna Goldberg", num: 5, pos: ["SG", "PF"], grade: "Sr.", last: { rows: [["18 games", "1.4 points, 0.8 rebounds a game"], ["Totals", "25 points, 15 rebounds, 14 assists, 17 steals"], ["Shooting", "10–34 FG · 2–7 3PT · 3–8 FT"]] } },
      { name: "Kyla Moroney", num: 10, pos: ["PF", "C"], grade: "Sr.", last: { rows: [["21 games", "2.8 points, 2.8 rebounds a game"], ["Totals", "58 points, 58 rebounds, 10 assists, 17 steals, 5 blocks"], ["Shooting", "22–66 FG · 1–5 3PT · 13–19 FT"]] } },
      { name: "Stella Shairs", num: 11, pos: ["SG", "PF"], grade: "So.", last: { rows: [["20 games", "2.5 points, 1.2 rebounds a game"], ["Totals", "50 points, 24 rebounds, 7 assists, 11 steals"], ["Shooting", "19–50 FG · 7–26 3PT · 5–9 FT"]] } },
      { name: "Kendall Murphy", num: 12, pos: ["SG", "PF"], grade: "Sr.", last: { rows: [["21 games", "4.5 points, 2.6 rebounds a game"], ["Totals", "95 points, 55 rebounds, 40 assists, 24 steals, 2 blocks"], ["Shooting", "38–120 FG · 7–37 3PT · 12–23 FT"]] } },
      { name: "Emma DeCristoforo", num: 13, pos: ["PG"], grade: "Fr." },
      { name: "Raegan Cassidy", num: 15, pos: ["PF", "PG"], grade: "So." },
      { name: "Annabel Boyd", num: 20, pos: ["PG"], grade: "Sr.", last: { rows: [["20 games", "7.0 points, 2.0 rebounds a game"], ["Totals", "140 points, 40 rebounds, 43 assists, 51 steals, 2 blocks"], ["Shooting", "53–210 FG · 15–97 3PT · 19–34 FT"]] } },
      { name: "Rylee Sheppard", pos: ["Manager"], grade: "Sr." }
    ],
    past: [
      {
        season: "2025–26",
        record: "19–2",
        coach: "Dave Chisholm",
        finish: "NEC Champions",
        post: "Division 2 Round of 32 as the No. 21 seed: lost 51–48 at No. 12 Mansfield",
        captains: "Angie Djoko, Lila Flynn, Kayda Brown",
        photo: { src: "../images/teams/girls-basketball.jpg", caption: "The 2025–26 Danvers girls basketball team. Photo: Danvers High School Athletics" },
        allStars: "Kayda Brown, Annabel Boyd, Sienna Lynch",
        awards: "Angie Djoko, NEC Player of the Year and Boston Globe All-Scholastic · Dave Chisholm, NEC Coach of the Year · 19–2 is the school record",
        games: [
          ["2025-12-12", 1, "Marblehead", "NEC", "W", 54, 25, "", "Captain Kayda Brown nailed three 3-pointers in an 11-point performance as the Falcons (1-0) soared to a Northeastern home win. Angie Djoko added 8 points, 6 rebounds and 3 steals."],
          [
            "2025-12-18",
            0,
            "Manchester Essex",
            "Non-league",
            "W",
            61,
            44,
            "",
            "Anchoring the paint with 17 rebounds and 15 points, Angie Djoko powered the visiting Falcons (2-0) to a non-league victory. Sienna Lynch had a strong game in the backcourt, scoring 14 points and getting her teammates involved with 4 assists."
          ],
          [
            "2025-12-19",
            0,
            "Winthrop",
            "NEC",
            "W",
            65,
            23,
            "",
            "A balanced attack led by captains Angie Djoko (13 points, 10 rebounds, 6 steals) and Kayda Brown (6 points, 6 rebounds, 3 assists) earned the visiting Falcons (3-0) a Northeastern win. Annabel Boyd (9 points, 4 assists), Avery Baril (9 points), Kendall Murphy (9 points), and Stella Shairs (8 points) were among 11 Winthrop scorers."
          ],
          ["2025-12-29", 1, "Hamilton-Wenham", "Non-league", "L", 21, 26, "", "In the first round of the first Danvers Holiday Tournament, Hamilton-Wenham's box-and-one held the Falcons to four second-half points. Annabel Boyd and Angie Djoko had six points each."],
          ["2025-12-30", 1, "Essex Tech", "Non-league", "W", 38, 33, "", "The Falcons won the consolation game of the first Danvers Holiday Tournament."],
          [
            "2026-01-05",
            0,
            "Beverly",
            "NEC",
            "W",
            59,
            46,
            "",
            "Angie Djoko amassed 10 of her 14 points in the second half, adding 10 rebounds and three steals for the visiting Falcons (4-1, 2-0) in a Northeastern Conference triumph over the Panthers (0-6, 0-2)."
          ],
          [
            "2026-01-08",
            1,
            "Masconomet",
            "NEC",
            "W",
            58,
            29,
            "",
            "Senior Angie Djoko flirted with a triple-double, amassing a game-high 21 points, 20 rebounds, 8 steals, and 4 assists as the host Falcons (6-1) flew to a Northeastern victory. Annabel Boyd contributed with 13 points and five assists and Lila Flynn applied constant pressure on defense."
          ],
          ["2026-01-13", 1, "Salem", "NEC", "W", 59, 10, "", "Freshman Stella Shairs (16 points, 7 rebounds, 5 steals) showed her two-way ability with a dominant showing for the Falcons (7-1) in a Northeastern home win."],
          [
            "2026-01-16",
            0,
            "Peabody",
            "NEC",
            "W",
            57,
            52,
            "",
            "Angie Djoko notched a double-double (22 points, 20 rebounds, 5 steals) while Annabel Boyd (11 points, 5 assists, 9 rebounds) anchored the defense for the Falcons (8-1, 6-0). Kayda Brown (7 points, 5 rebounds) and Sienna Lynch (6 points, 4 rebounds, 4 assists) chipped in for the Northeastern Conference road win."
          ],
          [
            "2026-01-20",
            0,
            "Marblehead",
            "NEC",
            "W",
            47,
            29,
            "",
            "Angie Djoko logged a double-double with 20 points and 14 rebounds and Annabel Boyd (12 points, 4 assists, 4 steals) knocked down a pair of 3-pointers down the stretch to give the visiting Falcons (9-1) the Northeastern win."
          ],
          [
            "2026-01-21",
            1,
            "Manchester Essex",
            "Non-league",
            "W",
            54,
            45,
            "",
            "The Falcons (11-1) pulled away with tough second-half defense to earn their seventh-straight win in a non-league matchup. Angie Djoko (15 points, 14 rebounds), Kayda Brown (13 points, 6 boards), Annabel Boyd (9 points, 5 assists, 3 steals), Sienna Lynch (9 points, 6 rebounds), and Lila Flynn (6 points, 9 boards, 5 steals) all contributed."
          ],
          ["2026-01-23", 0, "Gloucester", "NEC", "W", 52, 38, "", "Another big second half kept Danvers unbeaten in the NEC at 11–1. Angie Djoko had 23 points and 9 rebounds, Annabel Boyd 12 points, and Sienna Lynch 8 points and 8 assists."],
          [
            "2026-01-28",
            1,
            "Revere",
            "Non-league",
            "W",
            46,
            25,
            "",
            "Kayda Brown (16 points, 6 rebounds) knocked down three 3-pointers for the Falcons (12-1) as they cruised to a non-league home win. Angie Djoko (9 points, 5 rebounds, 6 steals), Stella Shairs (7 points), and Kayla Moroney (5 points, 5 rebounds) contributed to the victory."
          ],
          ["2026-01-30", 1, "Revere", "Non-league", null, null, null, "Cancelled"],
          [
            "2026-02-02",
            1,
            "Saugus",
            "NEC",
            "W",
            47,
            19,
            "",
            "Angie Djoko posted yet another big game with 24 points, 14 rebounds, and 6 steals for the No. 17 Falcons (13-1) in the Northeastern Lynch home victory. The high-pressure Danvers defense held Saugus (4-10) to 6 second-half points, led by Sienna Lynch (three blocks), Lila Flynn (four steals), and Kendall Murphy (three steals)."
          ],
          [
            "2026-02-04",
            0,
            "Hamilton-Wenham",
            "Non-league",
            "W",
            38,
            35,
            "",
            "Angie Djoko (16 points, 15 rebounds, 7 steals) posted a double-double for the Falcons (14-1) to hold on for the non-league road win. Sienna Lynch (11 points, six rebounds) and Annabel Boyd (6 points, four assists) helped out."
          ],
          [
            "2026-02-06",
            0,
            "Masconomet",
            "NEC",
            "W",
            59,
            19,
            "",
            "Angie Djoko (21 points, 14 rebounds) and Annabel Boyd (12 points, 3 assists) powered the Falcons (15-1) to a 26-5 second-half run in a Northeastern Conference victory. Kendall Murphy posted 6 points, 7 rebounds, 6 assists, and 2 steals."
          ],
          [
            "2026-02-09",
            1,
            "Peabody",
            "NEC",
            "W",
            52,
            28,
            "",
            "Angie Djoko (27 points, 22 rebounds, 5 steals) dominated as the No. 15 Falcons (16-1) soared to a Northeastern Conference home victory to capture their first NEC title since 2019. Sienna Lynch (9 points, 3 assists, 3 steals) made a difference on the defensive end."
          ],
          [
            "2026-02-12",
            0,
            "Swampscott",
            "NEC",
            "W",
            37,
            31,
            "",
            "Angie Djoko (10 points, 12 rebounds) notched a double-double and Annabel Boyd added 10 points, 5 rebounds, and 5 assists for the visiting No. 15 Falcons (17-1, 12-0) in a Northeastern Lynch heavyweight fight."
          ],
          ["2026-02-15", 1, "Beverly", "NEC", "W", 39, 36, "", "Angie Djoko posted 18 points and 12 rebounds for the No. 15 Falcons (18-1, 13-0) in a Northeastern Conference win. Kayda Brown added 12 points."],
          [
            "2026-02-17",
            0,
            "Revere",
            "Non-league",
            "W",
            50,
            36,
            "",
            "The No. 17 Falcons (19-1, 13-0) closed out the best regular season in program history powered by a double-double from Angie Djoko (18 points, 12 rebounds). Sienna Lynch (10 points, 4 rebounds, 3 assists) and Annabel Boyd (6 points, 6 assists, 3 steals) chipped in."
          ],
          [
            "2026-02-27",
            0,
            "Mansfield",
            "MIAA tournament",
            "L",
            48,
            51,
            "",
            "Katelyn Troilo (25 points) had a 14-point fourth quarter, snagging a steal and free throw in the final seconds to lift the No. 12 Hornets (14-8) past No. 21 Danvers (19-2) and to a first-round home win."
          ]
        ],
        note: "Open a game to read its story.",
        keyPlayers: [
          {
            name: "Angie Djoko",
            grade: "Sr.",
            note: "NEC Player of the Year and the program's fourth 1,000-point scorer."
          },
          { name: "Annabel Boyd", grade: "Jr.", note: "NEC All-Star. 13 points and 5 assists against Masconomet." },
          { name: "Kayda Brown", note: "Captain and NEC All-Star. 16 points with three 3-pointers against Revere." },
          { name: "Sienna Lynch", note: "NEC All-Star. 14 points and 4 assists at Manchester Essex." },
          { name: "Lila Flynn", note: "Captain and a defensive spark: 5 steals and 9 rebounds against Manchester Essex." },
          { name: "Stella Shairs", grade: "Fr.", note: "16 points, 7 rebounds and 5 steals in the win over Salem." }
        ]
      },
      {
        season: "2024–25",
        record: "14–7",
        coach: "Dave Chisholm",
        finish: "3rd Lynch",
        post: "Division 2 preliminary round as the No. 33 seed: lost 53–38 at No. 32 Holliston",
        captains: "Kayda Brown, Angie Djoko, Gianna Ferrero, Maddie Shairs",
        allLeague: "Angie Djoko",
        games: [
          ["2024-12-13", 0, "Marblehead", "NEC", "L", 23, 28, ""],
          [
            "2024-12-18",
            0,
            "Ipswich",
            "Non-league",
            "W",
            36,
            11,
            "",
            "Kayda Brown led the team in scoring with 13 points and Jane Koulopoulos had six points as the Falcons (1-1) picked up a non-league win. Sienna Goldberg had five steals and four points in her first varsity game."
          ],
          [
            "2024-12-20",
            1,
            "Winthrop",
            "NEC",
            "W",
            41,
            40,
            "",
            "Sophomores Kyla Moroney (16 points, 8 rebounds, 2 steals), Annabel Boyd (7 points, 4 assists, 3 steals), and Kendall Murphy (7 points, 4 assists, 2 steals) helped the Falcons (2-1) outlast Winthrop (1-2) on the road."
          ],
          ["2024-12-23", 0, "Triton", "Non-league", "W", 45, 30, ""],
          ["2024-12-27", 1, "Hamilton-Wenham", "Non-league", "W", 47, 26, ""],
          ["2024-12-30", 1, "Manchester Essex", "Non-league", "W", 51, 40, ""],
          ["2025-01-03", 1, "Beverly", "NEC", null, null, null, "Cancelled"],
          ["2025-01-06", 0, "Masconomet", "NEC", "L", 24, 47, ""],
          ["2025-01-08", 0, "Hamilton-Wenham", "Non-league", "W", 39, 30, ""],
          ["2025-01-09", 0, "Salem", "NEC", "W", 60, 9, "", "Making her first varsity start, Gianna Ferraro led the Falcons (7-2) to a Northeastern win with 6 points, 6 rebounds, 4 assists, and 3 steals."],
          ["2025-01-14", 1, "Peabody", "NEC", "L", 34, 39, ""],
          ["2025-01-17", 1, "Marblehead", "NEC", "L", 30, 31, ""],
          ["2025-01-21", 1, "Gloucester", "NEC", "W", 46, 40, ""],
          ["2025-01-23", 1, "Ipswich", "Non-league", "W", 52, 11, ""],
          ["2025-01-28", 0, "Beverly", "NEC", "W", 59, 31, ""],
          ["2025-01-30", 0, "Saugus", "NEC", "L", 59, 72, "", "Junior Peyton DiBiasio scored 35 points and Ella Castle added a season-high 18 as the Sachems (10-5, 7-3) secured a Northeastern Lynch Division win."],
          ["2025-02-04", 1, "Masconomet", "NEC", "L", 39, 42, ""],
          ["2025-02-07", 0, "Peabody", "NEC", "W", 48, 47, ""],
          ["2025-02-11", 1, "Swampscott", "NEC", "W", 58, 34, ""],
          ["2025-02-14", 0, "Manchester Essex", "Non-league", "W", 33, 30, ""],
          ["2025-02-16", 1, "Beverly", "NEC", "W", 45, 20, ""],
          ["2025-02-25", 0, "Holliston", "MIAA tournament", "L", 38, 53, ""]
        ],
        note: "Open a game to read its story.",
        keyPlayers: [
          { name: "Angie Djoko", grade: "Jr.", note: "NEC All-Conference and a captain as a junior." },
          { name: "Kyla Moroney", grade: "So.", note: "16 points and 8 rebounds in the 41–40 win at Winthrop." },
          { name: "Kayda Brown", note: "Captain. Led the team with 13 points in the win at Ipswich." },
          { name: "Annabel Boyd and Kendall Murphy", grade: "So.", note: "7 points and 4 assists each in the one-point win at Winthrop." }
        ]
      },
      {
        season: "2023–24",
        record: "7–13",
        coach: "Dave Chisholm",
        finish: "3rd",
        captains: "Reese Holland, Aundrea Guadino, Molly Godfried",
        allLeague: "Angie Djoko",
        games: [
          ["2023-12-12", 1, "Gloucester", "NEC", "W", 40, 36, ""],
          ["2023-12-19", 1, "Marblehead", "NEC", "L", 32, 46, ""],
          ["2023-12-27", 1, "Melrose", "Tournament", "L", 27, 42, ""],
          ["2023-12-29", 0, "North Reading", "Non-league", "L", 24, 61, ""],
          ["2024-01-03", 1, "Manchester Essex", "Non-league", "L", 30, 36, ""],
          ["2024-01-05", 0, "Swampscott", "NEC", "W", 38, 27, ""],
          ["2024-01-08", 1, "Winthrop", "NEC", "W", 49, 45, ""],
          ["2024-01-10", 1, "Ipswich", "Non-league", "W", 47, 32, ""],
          ["2024-01-11", 0, "Salem", "NEC", "W", 58, 23, ""],
          ["2024-01-16", 0, "Saugus", "NEC", "L", 22, 51, ""],
          ["2024-01-19", 0, "Gloucester", "NEC", "W", 47, 46, ""],
          ["2024-01-22", 1, "Peabody", "NEC", "L", 37, 50, ""],
          ["2024-01-24", 0, "Ipswich", "Non-league", "W", 55, 44, ""],
          ["2024-01-30", 1, "Swampscott", "NEC", "L", 20, 37, ""],
          ["2024-02-02", 0, "Marblehead", "NEC", "L", 27, 39, ""],
          ["2024-02-06", 0, "Winthrop", "NEC", "L", 37, 59, ""],
          ["2024-02-08", 1, "Saugus", "NEC", "L", 40, 50, ""],
          ["2024-02-14", 1, "Masconomet", "NEC", "L", 51, 57, ""],
          ["2024-02-16", 0, "Manchester Essex", "Non-league", "L", 46, 49, ""],
          ["2024-02-18", 1, "Beverly", "NEC", "L", 40, 46, ""]
        ]
      }
    ],
    historyIntro: "Five conference titles, four 1,000-point scorers and a school-record 19–2 season in 2026. The seasons and players behind Danvers girls basketball.",
    banners: [],
    necTitles: [2010, 2011, 2018, 2019, 2026],
    historyNote: "",
    historyTile: ["1,000-point club", 4, "Sherry · Wright · Macdonald · Djoko"],
    seasons: [
      [2026, 19, 2, 0, "Dave Chisholm", "NEC Champions", "Division 2 Round of 32 as the No. 21 seed: lost 51–48 at No. 12 Mansfield"],
      [2025, 14, 7, 0, "Dave Chisholm", "3rd Lynch", "Division 2 preliminary round as the No. 33 seed: lost 53–38 at No. 32 Holliston"],
      [2024, 7, 13, 0, "Dave Chisholm", "3rd", ""],
      [2023, 5, 15, 0, "Dave Chisholm", "4th", ""],
      [2022, 6, 14, 0, "Pat Veilleux", "", ""],
      [2021, 7, 8, 0, "Pat Veilleux", "", ""],
      [2020, 11, 10, 0, "Pat Veilleux", "2nd", "Division 2 North first round as the No. 9 seed: lost 50–17 to No. 8 Tewksbury"],
      [2019, 13, 8, 0, "Pat Veilleux", "NEC Champions", "Division 2 North quarterfinals as the No. 6 seed: a first-round bye, then lost 54–35 to No. 3 Melrose"],
      [2018, 16, 6, 0, "Pat Veilleux", "NEC Champions", "Division 2 North quarterfinals as the No. 6 seed: beat No. 11 Somerville 54–36, lost 57–43 to No. 3 Melrose"],
      [2017, 10, 11, 0, "Pat Veilleux", "", "Division 2 North first round as the No. 12 seed: lost 64–41 to No. 5 Arlington Catholic"],
      [2016, 12, 8, 0, "Pat Veilleux", "", "Division 2 North quarterfinals as the No. 9 seed: beat No. 8 Chelsea 51–21, lost 52–33 to No. 1 Watertown"],
      [2015, 10, 11, 0, "Pat Veilleux", "", "Division 2 North first round as the No. 12 seed: lost 71–43 to No. 5 Belmont"],
      [2014, 11, 10, 0, "Pat Veilleux", "", "Division 2 North first round as the No. 11 seed: lost 46–33 to No. 6 Pentucket"],
      [2013, 12, 9, 0, "Pat Veilleux", "", "Division 2 North quarterfinals as the No. 5 seed: beat No. 12 Gloucester 50–42, lost 54–47 to No. 4 Wilmington"],
      [2012, 5, 15, 0, "Pat Veilleux", "", ""],
      [2011, 16, 6, 0, "Pat Veilleux", "NEC Champions", "Division 2 North first round as the No. 4 seed: lost 35–31 to No. 13 Salem"],
      [2010, 15, 7, 0, "Pat Veilleux", "NEC Champions", "Division 2 North quarterfinals as the No. 7 seed: beat No. 10 Lynn Classical 44–28, lost 50–37 to No. 2 Reading"],
      [2009, 11, 8, 0, "Pat Veilleux", "2nd", "Division 2 North first round as the No. 13 seed: lost 49–31 to No. 4 Reading"],
      [2008, 12, 9, 0, "Pat Veilleux", "3rd", "Division 2 North first round as the No. 13 seed: lost 52–45 to No. 4 Lincoln-Sudbury"],
      [2007, 11, 9, 0, "Pat Veilleux", "2nd", "Division 2 North first round as the No. 15 seed: lost 65–35 to No. 2 Masconomet"],
      [2006, 6, 14, 0, "Tiffany DeCoff", "", ""],
      [2005, 13, 8, 0, "Tiffany DeCoff", "", "Division 2 North first round as the No. 10 seed: lost 56–42 to No. 7 Reading"],
      [2004, 12, 9, 0, "Tiffany DeCoff", "", "Division 2 North second round as the No. 12 seed, after a bye: lost 38–27 to No. 5 North Andover"],
      [2003, 11, 9, 0, "Tiffany DeCoff", "", "Division 2 North as the No. 15 seed: beat No. 18 Lincoln-Sudbury 47–44 in the preliminary round, lost 59–30 to No. 2 Salem"],
      [2002, 14, 4, 0, "Paul Moran", "", "Division 2 North first round as the No. 9 seed: lost 49–48 to No. 10 Central Catholic"],
      [2001, 12, 7, 0, "Paul Moran", "", "Division 2 North first round as the No. 12 seed: lost 69–51 to No. 11 Hamilton-Wenham"],
      [2000, 18, 5, 0, "Paul Moran", "3rd", "Division 2 North semifinals as the No. 6 seed: beat No. 11 North Andover 56–45 and No. 14 Lynn Classical 63–47, lost 55–42 to No. 2 Concord-Carlisle"],
      [1999, 5, 13, 0, "Kevin McLaughlin", "", ""],
      [1998, 14, 5, 0, "Kevin McLaughlin", "", "Division 2 North first round as the No. 8 seed: lost 51–48 in overtime to No. 9 Bishop Fenwick"],
      [1997, 16, 6, 0, "Jen Mscisz", "", "Division 2 North quarterfinals as the No. 6 seed: beat No. 11 Gloucester 61–23, lost 63–48 to No. 3 Masconomet"],
      [1996, 12, 9, 0, "Jen Mscisz", "", "Division 2 North quarterfinals as the No. 11 seed: beat No. 6 Chelsea 45–28, lost 49–35 to No. 3 Concord-Carlisle"],
      [1995, 5, 14, 0, "Jen Mscisz", "", ""],
      [1994, 4, 15, 0, "Jen Mscisz", "", ""]
    ],
    honors: [
      { year: 2026, captains: "Angie Djoko, Lila Flynn, Kayda Brown", allLeague: "", note: "Angie Djoko: NEC Player of the Year and Boston Globe All-Scholastic; Dave Chisholm: NEC Coach of the Year" },
      { year: 2025, captains: "Kayda Brown, Angie Djoko, Gianna Ferrero, Maddie Shairs", allLeague: "Angie Djoko", note: "NEC Dunn Division All-Stars: Annabell Boyd, Kayda Brown" },
      { year: 2024, captains: "Reese Holland, Aundrea Guadino, Molly Godfried", allLeague: "Angie Djoko", note: "" },
      { year: 2023, captains: "Eliana Anderson, Kaylee Marsello, Emma McCullough", allLeague: "", note: "" },
      { year: 2022, captains: "Kristina Yebba, Gabby Chisolm", allLeague: "", note: "" },
      { year: 2021, captains: "Julia Vaillancourt, Gabby Chisolm", allLeague: "", note: "" },
      { year: 2020, captains: "Cheyenne Nessinger, Maddie Montanari", allLeague: "Cheyenne Nessinger", note: "" },
      { year: 2019, captains: "Hailey Chisholm, Ava Lanning", allLeague: "Autumn James", note: "Pat Veilleux: NEC Coach of the Year" },
      { year: 2018, captains: "Siobhan Moriarty, Sarah Unczur, Lilly Montanari", allLeague: "Sarah Unczur", note: "" },
      { year: 2017, captains: "Elena Clifford, Julia McNulty, Nicole White", allLeague: "Nicole White", note: "" },
      { year: 2016, captains: "Hannah Llewellyn, Devan Walsh", allLeague: "", note: "" },
      { year: 2014, captains: "Ashley Arnoldy, Emily McNulty, Allison Walsh, Delaney Zecha", allLeague: "", note: "" },
      { year: 2013, captains: "Kasey Sherry, Sarah Potter", allLeague: "", note: "NEC all-stars: Emily McNulty, Kasey Sherry" },
      { year: 2012, captains: "Katie McKenna", allLeague: "", note: "NEC all-star: Kasey Sherry" },
      { year: 2011, captains: "Kellie Macdonald, Allison Tivnan", allLeague: "Sarah Palazola, Kasey Sherry, Kellie Macdonald", note: "" },
      { year: 2010, captains: "Kellie Macdonald, Joanna Zecha", allLeague: "Joanna Zecha, Kellie Macdonald, Sarah Palazola", note: "" },
      { year: 2006, captains: "Becky Davison, Jes Hudon", allLeague: "", note: "" },
      { year: 2005, captains: "Katrina Crotts, Vicki Andruszkiewicz", allLeague: "", note: "" },
      { year: 2004, captains: "Amanda Chase, Missy Jackman", allLeague: "", note: "" },
      { year: 2003, captains: "Kelleen Forlizzi, Liz Fitzgerald", allLeague: "", note: "" },
      { year: 2002, captains: "Lindsay Frederick, Shannon Parker, Jeanne Powers, Melissa Simbliaris", allLeague: "", note: "" },
      { year: 2001, captains: "Sarah Cormier, Lindsay Frederick, Melissa Simbaliaris", allLeague: "Lindsay Frederick", note: "" },
      { year: 2000, captains: "Kim Kasprzyk, Jaime Morgan, Jen Scott", allLeague: "", note: "" }
    ],
    legendsNote: "The program's 1,000-point scorers.",
    legends: [
      { name: "Danielle Sherry", role: "Class of 2008 · 1,202 points", bio: "The program's all-time leading scorer. Sherry also holds the single-game record with 33 points.", tags: ["1,202 career points", "33 in a game"] },
      { name: "Lindsay Wright", role: "Class of 1998 · 1,059 points", bio: "Second on the all-time scoring list, Wright played on teams that reached the state tournament in three straight seasons from 1996 to 1998.", tags: ["1,059 career points"] },
      { name: "Kellie Macdonald", role: "Class of 2011 · 1,058 points", bio: "A two-year captain and an all-league pick in 2010 and 2011, when Danvers won back-to-back NEC championships.", tags: ["1,058 career points", "Two NEC titles"] },
      {
        name: "Angie Djoko",
        role: "Class of 2026 · 1,001 points",
        bio: "The 2026 Northeastern Conference Player of the Year and a three-time all-league pick. Djoko captained the 19–2 team and holds the single-game rebounding record with 26.",
        tags: ["1,001 career points", "NEC Player of the Year", "26 rebounds in a game"]
      }
    ],
    records: {
      Career: { Points: [["Danielle Sherry", "1,202", "Class of 2008"], ["Lindsay Wright", "1,059", "Class of 1998"], ["Kellie Macdonald", "1,058", "Class of 2011"], ["Angie Djoko", "1,001", "Class of 2026"]] },
      "Single Game": { Points: [["Danielle Sherry", "33", ""]], Rebounds: [["Angie Djoko", "26", ""]] }
    },
    milestones: [
      { year: "2000", text: "An 18–5 season and two state tournament wins before a loss in the Division 2 North quarterfinals." },
      { year: "2008", text: "Danielle Sherry graduates as the program's all-time leading scorer with 1,202 points." },
      { year: "2010", text: "First of back-to-back NEC championships under Pat Veilleux; the 2011 team goes 16–6." },
      { year: "2018", text: "A 16–6 season starts another pair of conference titles. Veilleux is the NEC Coach of the Year in 2019." },
      { year: "2026", text: "A school-record 19–2 season and the NEC title. Angie Djoko reaches 1,000 points and is the conference Player of the Year, and Dave Chisholm is Coach of the Year." }
    ],
    videos: [
      { title: "Danvers at Gloucester", sub: "Full game replay · Jan. 23, 2026 · Win 52–38", season: "2025–26", len: "Replay", url: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gambfcaed2f88" }
    ],
    follow: [
      { kind: "Watch", title: "Live on the NFHS Network", text: "Home games in the Danvers High gym and field house stream live. A subscription is needed.", url: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma/basketball/girls/varsity", go: "NFHS Network" },
      { kind: "Video", title: "Hudl", text: "The team's Hudl page: livestreams, highlights and game film.", url: "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/236438/girls-varsity-basketball", go: "Hudl" },
      { kind: "X", title: "@GBallDanvers", text: "Danvers girls basketball on X.", url: "https://x.com/GBallDanvers", go: "X" },
      { kind: "Instagram", title: "@danversgirlsbball", text: "Danvers girls basketball's own Instagram.", url: "https://www.instagram.com/danversgirlsbball/", go: "Instagram" },
      { kind: "Boosters", title: "Girls Basketball Boosters", text: "The Danvers Girls Basketball Boosters' website.", url: "https://www.danversgirlsbasketball.org/", go: "danversgirlsbasketball.org" },
      { kind: "Schedule", title: "Official schedule", text: "Every level's games, times and changes on the school's ArbiterLive page.", url: "https://www.arbiterlive.com/Teams?entityId=5538", go: "ArbiterLive" },
      { kind: "Watch", title: "Home games on NFHS Network", text: "Danvers High School streams home games on the NFHS Network.", url: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma", go: "NFHS Network" },
      { kind: "School", title: "Team page", text: "Coaches, program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/94341-2/", go: "danverspublicschools.org" },
      {
        kind: "History",
        title: "Record book",
        text: "Season records, captains and all-league picks kept by the athletic department.",
        url: "https://docs.google.com/spreadsheets/d/1QoAjMBsgvHdUGnr3C75JJzgyqOdt6L9BBpcLU_QlNJs/edit?gid=1756060361#gid=1756060361",
        go: "Record book"
      },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [
      {
        date: "2026",
        title: "Danvers star Djoko named NEC Player of the Year",
        blurb: "The Salem News on Angie Djoko's senior season and the conference's top award.",
        source: "Salem News",
        url: "https://www.salemnews.com/sports/danvers-star-djoko-named-nec-player-of-the-year/article_cbe94190-178b-4ec5-969d-576d0f0b71fc.html"
      }
    ],
    photos: [
      { src: "images/action/girls-on-the-break.jpg", caption: "Bringing the ball up the floor", credit: "@danversfalconsathletics" },
      { src: "images/action/girls-against-essex-tech.jpg", caption: "Working against Essex Tech's defense", credit: "@danversfalconsathletics" },
      { src: "images/action/girls-hands-up.jpg", caption: "Hands up on defense", credit: "@danversfalconsathletics" }
    ],
    returning: [
      { name: "Annabel Boyd", grade: "Sr.", note: "NEC All-Star last winter, and on the varsity since her sophomore year." },
      { name: "Kendall Murphy", grade: "Sr.", note: "6 points, 7 rebounds and 6 assists at Masconomet last winter." },
      { name: "Kyla Moroney", grade: "Sr.", note: "A 16-point, 8-rebound game at Winthrop as a sophomore." },
      { name: "Stella Shairs", grade: "So.", note: "16 points, 7 rebounds and 5 steals against Salem as a freshman." }
    ],
    division: "MIAA Division 2"
  }
};
