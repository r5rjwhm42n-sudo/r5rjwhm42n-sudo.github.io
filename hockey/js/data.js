/* =====================================================================
   DANVERS FALCONS HOCKEY — SITE DATA
   boys, and the girls co-op team with Beverly and Ipswich
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   No visible text says where information came from: no "per the Salem
   News", "according to MaxPreps" or "(X's schedule)" in summaries,
   notes or captions. Sources go only in a game's sources array.
   Anything set to null (or left as an empty list) is simply left off
   the site until it is known.

   A GAME on a team's schedule:
     id, date ("2026-12-14T16:00", Eastern time), opponent, mascot,
     home (true/false), neutral: true, league (true = NEC game), site (the rink),
     tournament: true, tag: "Tournament name"    timeTbd: true (time not set)
     result: "W" / "L" / "T" (null until it's played), us, them
     line:   { us: [1, 2, 0], them: [0, 1, 1] }   goals by period (a 4th number = overtime)
     stats:  { "Player Name": { g: 2, a: 1 }, "Goalie Name": { sv: 27 } }   adds up into the roster
     goals:  [["1st", "4:40", "them", "Scorer", "Assist, Assist"], ...]   every goal in order ("us" or "them"), with the time into the period
     summary: a short recap    notes: ["bullet", ...]    sources: [{ label, url }]
     watch: the game's own stream page (an NFHS Network event, a Hudl broadcast) · watchNote: a line under
            its Watch button. It shows as Live stream before and Replay after; replay: (replayBy:) overrides.
     highlights: a short recap video of the game (Hudl); it gets its own button and a card on the media page
     spotlight: { kicker, blurb, oppRecord } leads the home page and the hub banner for the week before
     tickets: { label, note, url } for a game sold online (the host school's GoFan event)

   A TEAM's videos (Media, Game Film; each played game's replay is added on its own):
     videos: [{ title, sub, season (the winter, as 2025–26), len: "Replay" or "Highlights", url, by }]

   A PLAYER on a roster: { name, num, pos: ["F"], grade: "Sr.", captain: true }
   A team in its own league sets league: "Northeast Hockey League" and leagueShort: "NEHL";
   league: true then marks that league's games. rosterMore: a line under a roster that's still partial.

   PAST SEASONS list each game as
     [date, home (1/0), opponent, type, result, us, them, note]
   Sources: the school's record book and team pages, High School on SI
   (this winter's boys schedule) and MyHockeyLive (scores, rinks, girls schedule).
   ===================================================================== */

const SPORT = {
  key: "hockey", name: "Hockey", season: "2026–27",
  game: "game", games: "games", players: "players", start: "Puck Drop",
  scoreWord: "Goals", lineTitle: "Score by Period", periods: ["1st", "2nd", "3rd"], boxTitle: "Scoring",
  gamesBox: false,   // no lineups are posted, so a card doesn't count the games a player has been in
  stats: [["g", "Goals", "goal"], ["a", "Assists", "assist"], ["sv", "Saves", "save"]],
  groups: { Forwards: ["F", "C", "LW", "RW"], Defense: ["D"], Goalies: ["G"] },
  ties: true, spanYears: true
};

const SCHOOL = {
  school: "Danvers High School", name: "Danvers Falcons", location: "Danvers, MA",
  conference: "Northeastern Conference", athletics: "https://www.danversfalconsathletics.com/"
};

/* Hudl's short recap videos: add a video's id to the end */
const BOYS_REEL = "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/193846/boys-varsity-ice-hockey/watch?ot=TEAM&oi=193846&hr=";

/* DCAT (Danvers Community Access Television) full games on YouTube: free to watch */
const DCAT = "https://www.youtube.com/watch?v=";

const TEAMS = {
  /* ================================ BOYS ================================ */
  boys: {
    label: "Boys Hockey",
    short: "Boys",
    division: "MIAA Division 3",
    headCoach: "Bill Sheehan",
    heroTitle: "Falcons beat Swampscott 5–1",
    preview: "The Falcons are 2–4–1. They beat Swampscott 5–1 on Dec. 30, four days after shutting out Marblehead 3–0 for their first win to reach the Cape Ann Savings Bank Holiday Tournament final, where they lost to Gloucester 6–1. Next is a rematch with the Fishermen, a league game at Talbot Rink on Wednesday, Jan. 6 at 6 p.m. Last winter Danvers went 10–10–2, finished second in the conference and won a state tournament game at Westfield before falling in the Round of 16.",
    stripTile: ["State titles", 2, "1994 · 2001"],
    scheduleNote: "Dates, times and rinks can change.",
    links: {
      school: "https://danverspublicschools.org/dhs/athletics/boys-hockey/",
      schedule: "https://www.arbiterlive.com/Teams?entityId=5538",
      recordBook: "https://docs.google.com/spreadsheets/d/1vf0NtXTt-mCHhaf4qSfU9y2mp_HIP2uRHK4gkjEYRLA/edit?gid=1756060361#gid=1756060361",
      watch: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma/ice-hockey/boys/varsity"
    },
    staff: [["Head coach", "Bill Sheehan", "Third season"], ["Assistant coaches", "Matt Churchill & Trevor McNeill"], ["JV coach", "Shane Swanton"]],
    about: [
      "Danvers boys hockey has two state championships, in 1994 and 2001, and 11 Northeastern Conference titles. The Falcons play their home games at the Raymond J. Bourque Arena at Endicott College in Beverly.",
      "The Falcons skate in the Northeastern Conference against Gloucester, Marblehead, Masconomet, Saugus and Winthrop. The most anticipated games each winter are against rivals Beverly and Peabody.",
      "This winter's captains are seniors Hunter DeDominicis and Colby Medeiros, with seniors Keegan Crowley and Reardon Zaccaria as alternates.",
      "The JV team, coached by Shane Swanton, won two of its first three games: 2–1 at Winthrop and 1–0 over Essex Tech before a 1–0 loss to Winthrop.",
      "The Danvers Hockey Boosters support the program at danversfalconshockey.com."
    ],
    rosterNote: "The 2026–27 roster will be posted once the team is set.",
    schedule: [
      { id: 20, date: "2026-12-06T12:00", opponent: "Amherst-Pelham", home: false, league: false, scrimmage: true, site: "Mullins Center practice rink, Amherst", result: null,
        name: "Scrimmage at Amherst-Pelham", notes: ["Preseason, a week into practice", "Not counted in the record"] },
      { id: 21, date: "2026-12-07T19:15", opponent: "Bishop Fenwick", mascot: "Crusaders", home: false, league: false, scrimmage: true, site: "McVann-O'Keefe Skating Rink, Peabody", result: null,
        name: "Scrimmage at Bishop Fenwick", notes: ["Preseason, a week before the opener", "Not counted in the record"] },
      { id: 1, spotlight: { kicker: "Home opener", blurb: "Danvers opens its regular season at Bourque Arena after preseason scrimmages at Amherst-Pelham and Bishop Fenwick. Last winter the Falcons went 10–10–2 and won a state tournament game." }, date: "2026-12-14T19:30", opponent: "Somerville", mascot: "Highlanders", home: true, league: false, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: "T", us: 2, them: 2,
        summary: "Danvers opened its regular season with a 2–2 overtime tie against Somerville at Bourque Arena. Junior Connor Dembowski scored shorthanded in the third period, at the end of a five-minute major penalty kill.",
        stats: { "Connor Dembowski": { g: 1 } },
        sources: [{ label: "Salem News game story", url: "https://www.salemnews.com/sports/danvers-hockey-forced-to-settle-for-opening-night-tie-with-somerville/article_0fc0d051-8a7e-49ed-9f46-ea650f685d3c.html" }],
        watch: "https://www.youtube.com/watch?v=y8Sjg31ztoA", watchBy: "DCAT (YouTube)",
        replay: DCAT + "6r3XrxAjwyY", replayBy: "DCAT (YouTube)" },
      { id: 2, spotlight: { kicker: "Crosstown game", blurb: "After Monday's 2–2 overtime tie with Somerville, the Falcons look for their first win against Essex Tech, whose campus is also in Danvers." }, date: "2026-12-16T18:30", opponent: "Essex Tech", mascot: "Hawks", home: false, league: false, site: "Essex Sports Center, Middleton", result: "L", us: 0, them: 8,
        summary: "Essex Tech beat the Falcons 8–0 at the Essex Sports Center in Middleton, two days after Danvers opened with a 2–2 tie against Somerville. Braydon Connors had two goals and two assists for the Hawks, sophomore Marco Terranova scored his first varsity goal, and senior goalie Logan Prifti stopped all 12 Danvers shots for his first varsity shutout.",
        line: { us: [0, 0, 0], them: [3, 4, 1] },
        goals: [
          ["1st", "4:40", "them", "Ryan Wilson", "Chase Austin, Tyler McMahon"],
          ["1st", "9:25", "them", "Joe Dresser", "Braydon Connors"],
          ["1st", "13:49", "them", "Liam Foti", "Tyler McMahon"],
          ["2nd", "0:27", "them", "Braydon Connors", "Ryan Wilson"],
          ["2nd", "8:10", "them", "Chase Austin", "Tyler McMahon"],
          ["2nd", "12:17", "them", "Braydon Connors", "Ryan Wilson"],
          ["2nd", "13:42", "them", "Marco Terranova", "Andre Rosales, Griffin Weir"],
          ["3rd", "5:07", "them", "Chase Austin", "Braydon Connors"]
        ] },
      { id: 3, replay: "https://www.youtube.com/watch?v=6fCfau--x0c", replayBy: "Saugus TV (YouTube)", tickets: { label: "Buy tickets", note: "Saugus sells tickets online on GoFan.", url: "https://gofan.co/event/7142652?schoolId=MA14553" }, date: "2026-12-19T19:30", opponent: "Saugus", mascot: "Sachems", home: false, league: true, site: "Kasabuski Rink, Saugus", result: "L", us: 3, them: 5,
        line: { us: [2, 1, 0], them: [2, 1, 2] },
        summary: "Saugus beat the Falcons 5–3 in the Northeastern Conference opener at Kasabuski Rink. The game was tied 3–3 in the third period before Saugus scored twice, the last into an empty net. Artie O'Leary had two goals for the Sachems, and three others scored once each.",
        notes: [],
        sources: [{ label: "The Advocate", url: "https://advocatenews.net/saugus/sports/shs-sachems-sports-roundup-saugus-hockeys-revival-energizes-community-as-nataluccis-team-starts-2-1" }] },
      { id: 4, tickets: { label: "Buy tickets", note: "Danvers sells tickets on GoFan: $7 for adults, $5 for students and seniors.", url: "https://gofan.co/event/7166540?schoolId=MA14553" }, spotlight: { kicker: "Conference home opener", blurb: "The Falcons host Winthrop at Bourque Arena in their first Northeastern Conference home game, three days before the Cape Ann Savings Bank Holiday Tournament." }, date: "2026-12-23T15:30", opponent: "Winthrop", mascot: "Vikings", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: "L", us: 1, them: 3,
        line: { us: [1, 0, 0], them: [1, 2, 0] },
        summary: "Winthrop beat the Falcons 3–1 at Bourque Arena in Danvers' first conference home game of the season. Captain Colby Medeiros tied it 1–1 on the power play with one second left in the first period, set up by Reardon Zaccaria, but the Vikings scored twice in the second. Foster Bittner made 35 saves. Joe Pumphret had a goal and two assists for Winthrop.",
        stats: { "Colby Medeiros": { g: 1 }, "Reardon Zaccaria": { a: 1 }, "Foster Bittner": { sv: 35 } },
        sources: [{ label: "Salem News roundup", url: "https://www.cnhi.com/rss_feed/wednesdays-area-roundup-landman-leads-beverly-boys-hoop-to-first-win/" }, { label: "Boston Globe scoreboard", url: "https://www.bostonglobe.com/sports/high-schools/scoreboard/?sport=boys-hockey" }],
        watch: "https://www.youtube.com/watch?v=74L6dp8p-CA", watchBy: "DCAT (YouTube)",
        replay: DCAT + "Bqv8KMd5C3c", replayBy: "DCAT (YouTube)",
        watchNote: "The full game, free on YouTube." },
      {
        id: 5,
        date: "2026-12-26T15:00",
        opponent: "Marblehead",
        watch: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gam1540af331b",
        highlights: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YjMwODJhMTc1NmQyMTBiZTJhZTljNjg%3D",
        watchNote: "The full game. You need an NFHS Network subscription to watch.",
        mascot: "Magicians",
        home: false,
        league: false,
        tournament: true,
        site: "Dorothy Talbot Rink, Gloucester",
        result: "W",
        us: 3,
        them: 0,
        stats: { "Keegan Crowley": { g: 1 }, "Aiden Hockney": { g: 1 }, "Drew Carlson": { g: 1 }, "Austin Patuto": { a: 1 }, "Foster Bittner": { sv: 18 } },
        summary: "The Falcons got their first win of the season and reached the tournament final, shutting out Marblehead 3–0 at Talbot Rink. After a scoreless first period, Keegan Crowley and Aiden Hockney scored unassisted goals in the second, and Drew Carlson added the third. Foster Bittner made 18 saves for his first varsity shutout.",
        sources: [{ label: "Boston Globe roundup", url: "https://www.bostonglobe.com/2026/12/26/sports/pope-francis-bc-high-frates-classic-boys-hockey/" }, { label: "Danvers hockey on Instagram", url: "https://www.instagram.com/dhs_falconshockey/" }],
        neutral: true,
        tag: "Cape Ann Savings Bank Holiday Tournament",
        spotlight: { kicker: "Holiday tournament", blurb: "The Falcons and Marblehead meet in the first round at Talbot Rink in Gloucester. The winner plays for the title on Sunday, Dec. 27." },
        notes: ["Drew Carlson's goal was his first at the varsity level, assisted by Austin Patuto", "Semifinal of the Cape Ann Savings Bank Holiday Tournament", "The win put Danvers in the title game against host Gloucester"]
      },
      {
        id: 6,
        date: "2026-12-27T18:00",
        opponent: "Gloucester",
        watch: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gam8537e53136",
        watchNote: "The full game. You need an NFHS Network subscription to watch.",
        mascot: "Fishermen",
        home: false,
        league: false,
        site: "Dorothy Talbot Rink, Gloucester",
        result: "L", us: 1, them: 6,
        summary: "Gloucester beat the Falcons 6–1 in the tournament championship at Talbot Rink. Jackson Harnish scored twice for the Fishermen, and goalie Trey Marrone made 15 saves and was named tournament MVP. Danvers junior Aiden Hockney made the All-Tournament Team on defense, a day after scoring in the 3–0 semifinal win over Marblehead.",
        sources: [{ label: "Salem News game story", url: "https://www.salemnews.com/sports/falcons-fall-in-finale-of-cape-ann-savings-bank-hockey-tournament/article_8fd9e4ea-53af-489e-9b95-f25c6eb3de64.html" }, { label: "Salem News photos", url: "https://www.salemnews.com/sports/tourney-champs-fishermen-dominate-danvers-in-casb-finals-capture-first-trophy-in-three-years/article_487214c0-6c2d-5418-8f22-0a695b3658ee.html" }, { label: "All-Tournament Team", url: "https://goodmorninggloucester.com/2026/12/28/fishermen-win-cape-ann-savings-bank-holiday-hockey-tournament/" }],
        spotlight: { kicker: "Championship game", blurb: "Danvers and Gloucester play for the Cape Ann Savings Bank Holiday Tournament title at Talbot Rink." },
        tournament: true,
        tag: "Cape Ann Savings Bank Holiday Tournament",
        notes: ["Danvers beat Marblehead 3–0 in the semifinals", "Gloucester reached the final by beating Medfield 2–1 in overtime on a goal by Jackson Harnish", "Medfield beat Marblehead 1–0 in the consolation game"]
      },
      { id: 7, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.youtube.com/watch?v=Vf4iWIxrQUI", watchBy: "DCAT (YouTube)", watchNote: "The full game, free on YouTube.", date: "2026-12-30T12:00", opponent: "Swampscott", mascot: "Big Blue", home: true, league: false, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: "W", us: 5, them: 1,
        summary: "Danvers beat Swampscott 5–1 at Bourque Arena for its first home win of the season and its second win in three games. The five goals are the Falcons' most this season. Colby Medeiros and Austin Patuto each had a goal and an assist.",
        stats: { "Colby Medeiros": { g: 1, a: 1 }, "Austin Patuto": { g: 1, a: 1 } },
        sources: [{ label: "Boston Globe scoreboard", url: "https://www.bostonglobe.com/sports/high-schools/boys-hockey/scoreboard/?date=2026-12-30" }, { label: "ArbiterLive", url: "https://www.arbiterlive.com/Teams?entityId=5538" }, { label: "MyHockeyLive", url: "https://www.myhockeylive.com/miaa/schedules/4238-danvers" }] },
      { id: 8, watch: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gama949bc443e", date: "2027-01-06T18:00", opponent: "Gloucester", mascot: "Fishermen", home: false, league: true, site: "Dorothy Talbot Rink, Gloucester", result: null, notes: ["A rematch of the Cape Ann Savings Bank tournament final, which Gloucester won 6–1", "Gloucester was 3–2 after the final, with three straight wins: 7–3 over Woburn, 2–1 over Medfield in overtime and 6–1 over Danvers"] },
      {
        id: 9,
        date: "2027-01-09T12:00",
        opponent: "Newton North",
        mascot: "Tigers",
        home: false,
        league: false,
        tournament: true,
        site: "Walter Brown Arena, Boston University, Boston",
        result: null,
        neutral: true,
        tag: "Travis Roy Jr. Beanpot",
        notes: ["Danvers plays Newton North in the Travis Roy Jr. Beanpot at Boston University's Walter Brown Arena", "The tournament runs Jan. 9 and 10", "Newton North was 5–1 in December. After a 2–0 loss at Walpole, it beat North Reading (5–3), Brookline (5–2), Dedham (4–3), Newton South (7–3) and Watertown (1–0 in overtime)"]
      },
      { id: 10, tickets: { label: "Buy tickets", note: "Beverly sells tickets online on GoFan.", url: "https://gofan.co/event/7099349?schoolId=MA14553" }, date: "2027-01-13T19:00", opponent: "Beverly", mascot: "Panthers", home: false, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null, notes: ["Beverly was 2–4 in December, with wins over Melrose (2–0) and Newton South (3–2)", "Last winter the teams tied 4–4 and Beverly won 4–0"] },
      { id: 11, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, date: "2027-01-16T20:00", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null },
      { id: 12, tickets: { label: "Buy tickets", note: "Stoneham sells tickets online on GoFan.", url: "https://gofan.co/event/6997928?schoolId=MA14553" }, date: "2027-01-18T12:00", opponent: "Stoneham", mascot: "Spartans", home: false, league: false, site: "Stoneham Arena, Stoneham", result: null },
      { id: 13, tickets: { label: "Buy tickets", note: "Winthrop sells tickets online on GoFan.", url: "https://gofan.co/event/7147585?schoolId=MA14553" }, date: "2027-01-23T15:00", opponent: "Winthrop", mascot: "Vikings", home: false, league: true, site: "Larsen Rink, Winthrop", result: null },
      { id: 14, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, date: "2027-01-30T20:00", opponent: "Gloucester", mascot: "Fishermen", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null },
      { id: 15, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, date: "2027-02-06T18:00", opponent: "Beverly", mascot: "Panthers", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null },
      { id: 16, date: "2027-02-10T20:15", opponent: "Masconomet", mascot: "Chieftains", home: false, league: true, site: "Valley Forum, Haverhill", result: null },
      { id: 17, date: "2027-02-13T15:00", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, site: "Rockett Arena, Salem State University, Salem", result: null },
      {
        id: 18,
        date: "2027-02-15T15:00",
        opponent: "Triton",
        mascot: "Vikings",
        home: false,
        league: false,
        site: "Graf Rink, Newburyport",
        result: null,
        tournament: true,
        tag: "Newburyport Bank Classic",
        notes: ["First round of the Newburyport Bank Classic, against Triton at Graf Rink", "The championship or consolation game is the same day, time to be announced"]
      },
      {
        id: 19,
        date: "2027-02-15T18:00",
        opponent: "Opponent to be announced",
        home: false,
        league: false,
        timeTbd: true,
        site: "Graf Rink, Newburyport",
        result: null,
        name: "Newburyport Bank Classic: final round",
        tournament: true,
        neutral: true,
        tag: "Newburyport Bank Classic",
        notes: ["The championship or consolation game of the Newburyport Bank Classic, at Graf Rink", "Moved from Wednesday, Feb. 17 to Monday, Feb. 15; the opponent and time depend on the first-round result"]
      }
    ],
    players: [
      { name: "Foster Bittner", num: 1, pos: ["G"], grade: "Jr.", captain: false },
      { name: "Mason Cooper", num: 2, pos: [], grade: "Fr.", captain: false },
      { name: "Tyler Monteiro", num: 4, pos: [], grade: "Fr.", captain: false },
      { name: "Connor Dembowski", num: 6, pos: ["F"], grade: "Jr.", captain: false, last: { g: 3, a: 1, rows: [["Winthrop, Jan. 7", "Goal and assist · first varsity goal"], ["Peabody, Jan. 10", "2 goals"]] } },
      { name: "Brady Swanton", num: 7, pos: [], grade: "So.", captain: false, last: { g: 1, a: 0, rows: [["Triton/Pentucket, Feb. 16", "1 goal · first career goal"]] } },
      { name: "Keegan Crowley", num: 8, pos: [], grade: "Sr.", captain: false },
      { name: "Austin Patuto", num: 9, pos: [], grade: "Sr.", captain: false },
      { name: "Drew Carlson", num: 10, pos: [], grade: "Fr.", captain: false },
      { name: "Colby Medeiros", num: 11, pos: ["F"], grade: "Sr.", captain: true, last: { g: 1, a: 2, rows: [["Masconomet, Jan. 21", "1 goal · the game-winner"], ["Westfield, Feb. 25", "2 assists in the state tournament win"]] } },
      { name: "Douglas Kwiatek", num: 12, pos: [], grade: "Fr.", captain: false },
      { name: "Lucas Silva", num: 13, pos: [], grade: "So.", captain: false, last: { pts: 1, rows: [["Peabody, Feb. 5", "First career point"]] } },
      { name: "Aiden Hockney", num: 15, pos: ["D"], grade: "Jr.", captain: false, last: { g: 3, a: 2, rows: [["Triton/Pentucket, Dec. 27", "Goal and 2 assists"], ["Beverly, Jan. 3", "1 goal"], ["Winthrop, Jan. 7", "1 goal"]] } },
      { name: "Cooper Spencer", num: 16, pos: [], grade: "Fr.", captain: false },
      { name: "Hunter DeDominicis", num: 17, pos: [], grade: "Sr.", captain: true, last: { g: 1, a: 1, rows: [["Gloucester, Jan. 24", "1 assist"], ["Triton/Pentucket, Feb. 16", "1 goal · first career goal"]] } },
      { name: "Reardon Zaccaria", num: 18, pos: [], grade: "Sr.", captain: false, last: { g: 1, a: 0, rows: [["Peabody, Feb. 5", "1 goal · first career goal"]] } },
      { name: "Raymond McCarthy", num: 19, pos: [], grade: "So.", captain: false },
      { name: "Louis Picariello", num: 20, pos: [], grade: "Fr.", captain: false },
      { name: "Anthony Sheehan", num: 21, pos: [], grade: "So.", captain: false, last: { g: 3, a: 1, rows: [["Peabody, Feb. 5", "1 goal · first career goal"], ["Masconomet, Feb. 13", "1 goal"], ["Triton/Pentucket, Feb. 16", "Goal and assist"]] } },
      { name: "Joshua Despres", num: 22, pos: [], grade: "Jr.", captain: false },
      { name: "Reid Brotherton", num: 23, pos: [], grade: "Fr.", captain: false },
      { name: "Mason Allen", num: 29, pos: ["G"], grade: "Fr.", captain: false },
      { name: "Cody Standring", num: 30, pos: ["G"], grade: "Sr.", captain: false, last: { title: "2024–25", rows: [["Gloucester, Jan. 29, 2025", "19 saves"]] } }
    ],
    past: [
      {
        season: "2025–26",
        record: "10–10–2",
        coach: "Bill Sheehan",
        finish: "2nd",
        post: "Division 3 Round of 16 as the No. 21 seed: won 4–1 at No. 12 Westfield, then lost 4–0 at No. 5 Shawsheen Valley Tech",
        captains: "Drew Godfried and Thomas Fish",
        allLeague: "Drew Godfried and Cooper Dunham",
        photo: { src: "../images/teams/boys-hockey.jpg", caption: "The 2025–26 Danvers boys hockey team. Photo: Danvers High School Athletics" },
        allStars: "Owen Swanton, Evan Morey",
        awards: "Thomas Fish, MIAA Bruins Sportsmanship Award",
        games: [
          ["2025-12-13", 0, "Gloucester", "NEC", "W", 5, 2, "Dorothy Talbot Rink", "Danvers' first win over Gloucester since 2018, in front of nearly 1,600. Tied after two periods, the Falcons scored four times in the third: two from Cooper Dunham and one each from Gaven Cooper and Thomas Fish. Drew Godfried had the first goal, and Evan Morey made 22 saves in his first start."],
          [
            "2025-12-16",
            1,
            "Amesbury",
            "Non-league",
            "L",
            4,
            6,
            "Bourque Arena",
            "Grady Stickney had three goals and an assist for Amesbury."
          ],
          ["2025-12-18", 0, "Essex Tech", "Non-league", "L", 0, 5, "Essex Sports Center", "Ryan Wilson scored twice for Essex Tech, which put in three late goals. Evan Morey made 21 saves."],
          ["2025-12-23", 1, "Shawsheen Tech", "Non-league", "L", 1, 5, "Chelmsford Forum", "Josh Baker and Justin Thibert each scored twice for Shawsheen."],
          [
            "2025-12-27",
            1,
            "Triton/Pentucket",
            "Non-league",
            "W",
            9,
            0,
            "Chelmsford Forum",
            "Danvers won the consolation game of the Lions Tournament. Thomas Fish had a hat trick and an assist, and Evan Morey made 16 saves for the shutout."
          ],
          [
            "2025-12-31",
            0,
            "Wakefield",
            "Non-league",
            "L",
            0,
            4,
            "Stoneham Arena",
            "John Taylor had a goal and two assists for Wakefield."
          ],
          ["2026-01-03", 1, "Beverly", "NEC", "T", 4, 4, "Bourque Arena", "The annual J.J. Rosato Memorial Game. Cooper Dunham's hat trick put Danvers up 4–3 after two periods, but Beverly tied it 29 seconds into the third, and overtime was scoreless. Aiden Hockney also scored, and Evan Morey made 22 saves."],
          ["2026-01-07", 1, "Winthrop", "NEC", "W", 5, 1, "Bourque Arena", "Danvers beat the defending conference champions with three goals in the first period. Cooper Dunham had two goals and an assist, Connor Dembowski had a goal and an assist, his first varsity goal, and Owen Swanton and Aiden Hockney also scored. Evan Morey made 21 saves."],
          ["2026-01-10", 0, "Peabody", "NEC", "W", 5, 2, "McVann-O'Keefe Rink", "Connor Dembowski scored twice."],
          ["2026-01-17", 0, "Marblehead", "NEC", "L", 5, 6, "O'Keefe Center, Salem State", "Marblehead rallied for its first win of the season."],
          ["2026-01-19", 0, "Stoneham", "Non-league", "L", 1, 4, "Stoneham Arena", "Cosmo Ciccarello scored twice for Stoneham."],
          ["2026-01-21", 0, "Masconomet", "NEC", "W", 3, 1, "Valley Forum, Haverhill", "All the scoring came in the first period. Owen Swanton had a goal and an assist, Colby Medeiros scored the winner, and Gaven Cooper had the other. Evan Morey made 23 saves."],
          [
            "2026-01-24",
            1,
            "Gloucester",
            "NEC",
            "W",
            2,
            1,
            "Overtime · Bourque Arena",
            "Owen Swanton won it with 1:49 left in overtime. Cooper Dunham had the first goal, set up by Hunter DeDominicis."
          ],
          ["2026-01-28", 0, "Beverly", "NEC", "L", 0, 4, "Bourque Arena", "Beverly ended an 11-game winless streak against Danvers. Ty Chin-Aleong made 23 saves for the shutout, and Evan Morey made 25 for the Falcons."],
          ["2026-01-31", 0, "Winthrop", "NEC", "T", 1, 1, "Larsen Rink", "Evan Morey made 32 saves, one on a breakaway with 30 seconds left. Jake Langlais scored in the first period, set up by Cooper Dunham and Owen Swanton."],
          ["2026-02-05", 1, "Peabody", "NEC", "W", 6, 1, "Bourque Arena", "Three goals in about four minutes of the first period put Danvers in charge. Owen Swanton and Cooper Dunham each had a goal and two assists. Anthony Sheehan and Reardon Zaccaria scored their first career goals, and Lucas Silva had a first career point."],
          ["2026-02-10", 1, "Marblehead", "NEC", "L", 3, 4, "Bourque Arena"],
          ["2026-02-13", 1, "Masconomet", "NEC", "W", 3, 1, "Bourque Arena", "Senior Night. Cooper Dunham scored twice in the first seven minutes, and Anthony Sheehan had the other. Evan Morey came within a minute of a shutout and made 14 saves. Danvers finished 7–3–2 in the NEC."],
          ["2026-02-16", 0, "Triton/Pentucket", "Tournament", "W", 7, 0, "Newburyport Bank Classic · Graf Rink", "Danvers rolled into the Newburyport Bank Classic final. Gaven Cooper scored twice, Anthony Sheehan and Drew Godfried each had a goal and an assist, Jake Langlais scored, and Hunter DeDominicis and Brady Swanton had their first career goals. Evan Morey and Foster Bittner shared the shutout."],
          ["2026-02-18", 0, "Norwell", "Tournament", "L", 2, 3, "Newburyport Bank Classic championship · Graf Rink", "The Newburyport Bank Classic final. Cooper Dunham had a goal and an assist, and Aiden Hockney also scored, but Norwell won it on Jaxson Hoey's goal with six seconds left. Evan Morey made 22 saves."],
          ["2026-02-25", 0, "Westfield", "MIAA tournament", "W", 4, 1, "Round of 32 · Amelia Park Rink", "No. 21 Danvers upset No. 12 Westfield in the first round. Cooper Dunham had a hat trick and an assist to pass 100 career points, Owen Swanton scored, Colby Medeiros had two assists, and Evan Morey made 34 saves."],
          ["2026-02-28", 0, "Shawsheen Tech", "MIAA tournament", "L", 0, 4, "Round of 16 · Hallenborg Memorial Pavilion", "Four different players scored for fifth-seeded Shawsheen in the second round. Evan Morey made 34 saves."]
        ],
        note: "",
        keyPlayers: [
          { name: "Cooper Dunham", grade: "Sr.", note: "NEC All-Conference. 21 goals and 16 assists in the regular season, then a hat trick and an assist in the tournament win at Westfield to reach 101 career points." },
          { name: "Owen Swanton", grade: "Jr.", note: "NEC All-Star. 9 goals and 12 assists, with the overtime winner against Gloucester." },
          { name: "Evan Morey", note: "NEC All-Star in goal. 8 wins, a 2.45 goals-against average, a .90 save percentage and two shutouts, including a 16-save shutout of Triton." },
          { name: "Thomas Fish", note: "Captain and winner of the MIAA Bruins Sportsmanship Award. 4 goals and 9 assists." },
          { name: "Drew Godfried", note: "Captain and NEC All-Conference. 3 goals and 17 assists from the blue line." },
          { name: "Connor Dembowski", grade: "So.", note: "Scored his first varsity goal against Winthrop, then two at Peabody." }
        ]
      },
      {
        season: "2024–25",
        record: "8–12–2",
        coach: "Bill Sheehan",
        post: "Division 3 Round of 16 as the No. 16 seed: beat No. 17 Nashoba 4–3, lost 9–0 at No. 1 Nauset, the eventual state champion",
        captains: "Josh Henry and Seamus Cary",
        allLeague: "Josh Henry",
        games: [
          [
            "2024-12-14",
            1,
            "Gloucester",
            "NEC",
            "L",
            4,
            5,
            "Bourque Arena",
            "Danvers led by two going into the third, but Gloucester tied it and Kam Francis won it in overtime."
          ],
          [
            "2024-12-18",
            0,
            "Amesbury",
            "Non-league",
            "L",
            0,
            1,
            "Salem Ice Center",
            "Grady Stickney had the only goal. Cody Standring made 32 saves for Danvers, and Amesbury's Vincenzo Foster stopped all 34 shots."
          ],
          ["2024-12-23", 1, "Marblehead", "NEC", "L", 2, 3, "Overtime · Bourque Arena", "Danvers came back from two down on goals by Evan Petroccione and Cooper Dunham, and Seamus Cary was stopped on a penalty shot with under three minutes left. London McDonald won it 43 seconds into overtime. Cody Standring made 24 saves."],
          [
            "2024-12-26",
            0,
            "Chelmsford",
            "Tournament",
            "L",
            4,
            6,
            "Lions Cup · Chelmsford Forum",
            "Michael Spitz had four goals and an assist for Chelmsford in the first round of the Lions Cup."
          ],
          ["2024-12-28", 1, "Lowell Catholic", "Tournament", "T", 4, 4, "Lions Cup · Chelmsford Forum"],
          ["2024-12-30", 0, "Beverly", "NEC", "W", 3, 2, "Overtime · Bourque Arena", "The first win of the season. Captain Josh Henry won it 1:42 into overtime, after Cooper Dunham and Gaven Cooper scored 43 seconds apart in the second period. Freshman Foster Bittner got the win in his first start."],
          ["2025-01-01", 0, "Stoneham", "Non-league", "L", 1, 4, "Stoneham Arena", "Four different Stoneham players scored."],
          [
            "2025-01-11",
            0,
            "Beverly",
            "NEC",
            "W",
            5,
            2,
            "Bourque Arena",
            "Seamus Cary had his first hat trick, and Colby Medeiros scored twice."
          ],
          ["2025-01-15", 0, "Essex Tech", "Non-league", "L", 1, 3, "Essex Sports Center", "Brady Leonard had a hat trick for Essex Tech, with Jaydan Vargas assisting on all three."],
          ["2025-01-18", 0, "Peabody", "NEC", "T", 5, 5, "McVann-O'Keefe Rink", "Captain Josh Henry scored three in a row to put Danvers up 5–3 before Peabody came back late. Gaven Cooper and Colby Medeiros also scored, Owen Swanton and Cooper Dunham had three assists each, and Cody Standring made 29 saves."],
          [
            "2025-01-23",
            1,
            "Winthrop",
            "NEC",
            "L",
            1,
            3,
            "Bourque Arena",
            "Winthrop went ahead early in the third on a Nate Previte goal and added an empty-netter."
          ],
          ["2025-01-25", 1, "Masconomet", "NEC", "W", 6, 3, "Bourque Arena"],
          ["2025-01-29", 0, "Gloucester", "NEC", "L", 1, 3, "Dorothy Talbot Rink", "Cooper Dunham tipped in a Gaven Cooper shot on the power play for Danvers' goal. Trey Marrone made 30 saves for Gloucester, 14 of them in the third period, and Cody Standring made 19."],
          ["2025-02-01", 1, "Littleton/Bromfield", "Non-league", "W", 5, 3, "Bourque Arena"],
          ["2025-02-05", 0, "Bedford", "Non-league", "L", 1, 5, "Edge Sports Center", "Seamus Cary scored in the first period, and it was a one-goal game until Bedford's three goals in the third. Cody Standring made 27 saves."],
          [
            "2025-02-08",
            0,
            "Marblehead",
            "NEC",
            "L",
            0,
            5,
            "O'Keefe Center, Salem State",
            "London McDonald scored twice and Leo Burdge had the shutout for Marblehead."
          ],
          ["2025-02-12", 0, "Winthrop", "NEC", "W", 3, 2, "Larsen Rink", "Colby Medeiros scored all three goals in the first period, and freshman Foster Bittner made 18 saves."],
          ["2025-02-14", 1, "Amesbury", "Non-league", "L", 1, 4, "Bourque Arena", "Four different Amesbury players scored."],
          [
            "2025-02-17",
            0,
            "Haverhill",
            "Tournament",
            "W",
            4,
            0,
            "Newburyport Bank Classic · Graf Rink",
            "First round of the Newburyport Bank Classic. Cody Standring made 21 saves for the shutout, Josh Henry scored twice, and Jake Langlais and Gaven Cooper had one each."
          ],
          ["2025-02-19", 0, "Norwell", "Tournament", "W", 3, 0, "Newburyport Bank Classic championship · Graf Rink", "Cody Standring made 18 saves for a second straight shutout and was the tournament MVP as Danvers won the Fournier Division. Colby Medeiros scored the winner in the first period, and Cooper Dunham added two goals."],
          [
            "2025-02-27",
            1,
            "Nashoba",
            "MIAA tournament",
            "W",
            4,
            3,
            "Round of 32 · McVann-O'Keefe Rink",
            "A first-round state tournament win. Josh Henry, Cooper Dunham and Keegan Crowley scored in a row in the second period, and Seamus Cary added one in the third."
          ],
          [
            "2025-03-01",
            0,
            "Nauset",
            "MIAA tournament",
            "L",
            0,
            9,
            "Round of 16 · Charles Moore Arena",
            "Three players had hat tricks for top-seeded Nauset in the second round."
          ]
        ],
        note: "",
        keyPlayers: [
          { name: "Seamus Cary", note: "Captain. A hat trick in the 5–2 win at Beverly." },
          { name: "Josh Henry", note: "Captain, NEC All-Conference and a Salem News all-star." },
          { name: "Colby Medeiros", note: "A first-period hat trick in the 3–2 win at Winthrop." },
          { name: "Cody Standring", note: "MVP of the Newburyport Bank Classic, with shutouts of Haverhill (21 saves) and Norwell (18)." }
        ],
        awards: "Salem News all-stars: Cooper Dunham, Josh Henry"
      },
      {
        season: "2023–24",
        record: "11–7–3",
        coach: "Kevin Fessette",
        finish: "2nd",
        post: "Division 3 Round of 32 as the No. 13 seed: lost 3–0 to No. 20 West Springfield",
        captains: "Ty Langlais and Nick Robinson",
        note: "",
        allLeague: "Ty Langlais",
        keyPlayers: [
          { name: "Mike DeLisio", grade: "Sr.", note: "Team MVP. Led the Falcons with 14 goals and 20 assists." },
          { name: "Cooper Dunham", grade: "So.", note: "27 points as a sophomore." },
          { name: "Ty Langlais", grade: "Sr.", note: "Captain, a defenseman and NEC All-Conference. A hat trick against Everett/Revere." },
          { name: "Braedyn Oteri", grade: "Sr.", note: "In goal: 31 saves in the 3–3 tie at Marblehead and a shutout of Swampscott." }
        ],
        games: [
          ["2023-12-09", 0, "Littleton/Bromfield", "Non-league", "W", 5, 1, "O'Brien Arena", "Seamus Cary, Cooper Dunham, Josh Henry, Mike DeLisio and Nick Robinson scored in the opener, and Ty Langlais had two assists."],
          ["2023-12-13", 1, "Masconomet", "NEC", "W", 4, 2, "Bourque Arena", "Three goals in the third period won it for Danvers."],
          ["2023-12-16", 0, "Winthrop", "NEC", "L", 1, 7, "Larsen Rink"],
          ["2023-12-20", 1, "Lowell Catholic", "Non-league", "T", 4, 4, "Bourque Arena"],
          ["2023-12-27", 1, "Triton/Pentucket", "Non-league", "L", 1, 3, "Chelmsford Forum", "The first round of the Lions Cup in Chelmsford."],
          ["2023-12-29", 0, "Lowell Catholic", "Tournament", "T", 2, 2, "Lions Cup · Overtime · Chelmsford Forum", "The Lions Cup consolation game. Down two, Danvers scored twice in the third period, the second by captain Mike DeLisio with 13 seconds left. Ty Langlais had the other, and Braedyn Oteri made 22 saves."],
          ["2024-01-03", 1, "Peabody", "NEC", "W", 6, 0, "Bourque Arena", "Mike DeLisio had a hat trick, one on a penalty shot, Seamus Cary and Owen Swanton had two points each, and Cody Standring had a first career shutout."],
          ["2024-01-06", 0, "Everett/Revere", "Non-league", "W", 8, 1, "Allied Veterans Rink"],
          ["2024-01-10", 1, "Marblehead", "NEC", "W", 3, 0, "Bourque Arena"],
          ["2024-01-17", 0, "Essex Tech", "Non-league", "L", 1, 4, "Essex Sports Center", "Cooper Dunham gave Danvers an early lead on the power play, but Brady Leonard scored twice for Essex Tech. Braedyn Oteri made 23 saves."],
          ["2024-01-20", 0, "Gloucester", "NEC", "L", 1, 2, "Dorothy Talbot Rink"],
          ["2024-01-24", 0, "Masconomet", "NEC", "W", 6, 5, "Valley Forum, Haverhill"],
          ["2024-01-27", 1, "Swampscott", "NEC", "W", 6, 0, "Bourque Arena", "The annual J.J. Rosato Memorial Game. Nick Robinson scored twice, Mike DeLisio and Cooper Dunham each had a goal and an assist, and Thomas Fish and Liam Brooks also scored. Braedyn Oteri made 10 saves for the shutout."],
          ["2024-01-31", 1, "Winthrop", "NEC", "L", 1, 5, "Bourque Arena"],
          ["2024-02-03", 1, "Everett/Revere", "Non-league", "W", 11, 3, "Bourque Arena", "Defenseman Ty Langlais had a hat trick, and Liam Brooks had two goals and an assist. Josh Henry and Mike DeLisio each had a goal and two assists, and Jason Luti scored his first career goal."],
          ["2024-02-07", 0, "Beverly", "NEC", "W", 4, 1, "Bourque Arena"],
          ["2024-02-10", 0, "Marblehead", "NEC", "T", 3, 3, "Rockett Arena", "Owen Swanton, Nick Robinson and Mike DeLisio scored, but Marblehead tied it with 9.9 seconds left. Braedyn Oteri made 31 saves."],
          ["2024-02-14", 0, "Gloucester", "NEC", "L", 3, 5, "Dorothy Talbot Rink"],
          ["2024-02-19", 1, "Wakefield", "Non-league", "W", 5, 4, "Bourque Arena"],
          ["2024-02-21", 1, "Beverly", "NEC", "W", 5, 2, "Bourque Arena"],
          ["2024-02-29", 1, "West Springfield", "MIAA tournament", "L", 0, 3, "Round of 32 · Bourque Arena", "No. 13 Danvers outshot West Springfield 29–17 but couldn't beat goalie Troy Cashman. Braedyn Oteri made 16 saves."]
        ],
        awards: "Salem News all-stars: Mike DeLisio, Ty Langlais"
      }
    ],
    historyIntro: "Two state championships, 11 conference titles and a record book full of 100-point scorers. The seasons and players behind Danvers boys hockey.",
    banners: [{ year: 2001, label: "Division 2 State Champions" }, { year: 1994, label: "Division 2 State Champions" }],
    necTitles: [1981, 1990, 1991, 1992, 1993, 1994, 1996, 2002, 2012, 2017, 2018],
    historyNote: "The 1991 team was the first in NEC history to go 16–0–0 in the conference, and the 2003 semifinal went to overtime.",
    historyTile: ["100-point club", 17, "Newest: Cooper Dunham, 2026"],
    seasons: [
      [2026, 10, 10, 2, "Bill Sheehan", "2nd", "Division 3 Round of 16 as the No. 21 seed: beat No. 12 Westfield 4–1 at Westfield, lost 4–0 to No. 5 Shawsheen Valley Tech"],
      [2025, 8, 12, 2, "Bill Sheehan", "", "Division 3 Round of 16 as the No. 16 seed: beat No. 17 Nashoba 4–3, lost 9–0 at No. 1 Nauset, the eventual state champion"],
      [2024, 11, 7, 3, "Kevin Fessette", "2nd", "Division 3 Round of 32 as the No. 13 seed: lost 3–0 to No. 20 West Springfield"],
      [2023, 6, 12, 3, "Kevin Fessette", "", "Division 3 Round of 32 as the No. 23 seed: lost 3–2 to No. 10 Triton"],
      [2022, 9, 7, 4, "Kevin Fessette", "", "Division 3 quarterfinals as the No. 8 seed: beat No. 25 Southeastern 6–1 and No. 24 North Quincy 5–1, lost 4–3 in overtime to No. 1 Marlborough, the eventual state champion"],
      [2021, 6, 7, 0, "Andrew O'Neill, Steve Baldassare", "", ""],
      [2020, 9, 10, 2, "Steve Baldassare", "", "Division 2 North first round as the No. 15 seed: lost 5–3 to No. 2 Lincoln-Sudbury"],
      [2019, 12, 9, 2, "Steve Baldassare", "", "Division 2 North semifinals as the No. 14 seed: beat No. 3 Gloucester 6–5 (2OT) and Marblehead 3–0, lost 4–1 to Tewksbury"],
      [2018, 16, 5, 1, "Steve Baldassare", "NEC North Champs", "Division 2 North quarterfinals as the No. 1 seed: beat No. 16 North Reading 5–2, lost 5–2 to No. 8 North Andover"],
      [2017, 15, 4, 2, "Steve Baldassare", "NEC North Champs", "Division 2 North quarterfinals as the No. 3 seed: a first-round bye, then lost 4–0 to No. 11 Stoneham"],
      [2016, 7, 10, 3, "Steve Baldassare", "", ""],
      [2015, 11, 7, 4, "Kevin Brown", "", "Division 2 North first round as the No. 7 seed: lost 5–4 in overtime to No. 10 Peabody"],
      [2014, 11, 11, 1, "Kevin Brown", "", "Division 2 North quarterfinals as the No. 8 seed: beat No. 9 Amesbury 4–2, lost to No. 1 Beverly in a shootout (2–1)"],
      [2013, 13, 7, 4, "Kevin Brown", "", "Division 2 North finalists as the No. 8 seed: beat Somerville 9–1, No. 1 Beverly 4–3 and Concord-Carlisle 5–3, lost 7–2 to Wilmington"],
      [2012, 16, 6, 0, "Kevin Brown", "NEC North Champs", "Division 2 North quarterfinals as the No. 4 seed: beat No. 13 Methuen 4–2, lost 1–0 to No. 5 North Andover"],
      [2011, 10, 7, 5, "Kevin Brown", "", "Division 2 North as the No. 16 seed: beat No. 17 Lynnfield 2–1 in overtime in the preliminary round, lost 4–2 to No. 1 Wilmington"],
      [2010, 8, 9, 4, "Kevin Brown", "", "Division 2 North first round as the No. 14 seed: lost 3–1 to No. 3 Peabody"],
      [2009, 3, 17, 0, "Kevin Brown", "", ""],
      [2008, 13, 7, 2, "Kevin Brown", "", "Division 2 North quarterfinals as the No. 8 seed: beat No. 9 Bishop Fenwick 7–2, lost 2–1 to No. 1 Wilmington"],
      [2007, 9, 7, 5, "Kevin Brown", "", "Division 2 North first round as the No. 13 seed: lost 4–1 to No. 4 Gloucester"],
      [2006, 14, 7, 1, "Kevin Flynn", "2nd", "Division 2 North quarterfinals as the No. 9 seed: beat No. 8 Revere 5–2, lost 3–1 to No. 16 Watertown, which had upset No. 1 Triton"],
      [2005, 14, 8, 1, "Kevin Flynn", "", "Division 2 North finalists as the No. 9 seed: beat Gloucester 4–2, No. 1 St. Mary's 4–2 and Newburyport 6–2, lost 5–1 to Saugus"],
      [2004, 11, 7, 3, "Kevin Flynn", "", "Division 2 North first round as the No. 8 seed: lost 9–4 to No. 9 Peabody"],
      [2003, 16, 6, 0, "Kevin Flynn", "", "Division 2 North semifinals as the No. 6 seed: beat No. 11 Andover 5–4 and unbeaten No. 3 Pentucket (16–0–4) 4–2, lost 3–2 in overtime to No. 2 Saugus"],
      [2002, 20, 4, 0, "Kevin Flynn", "NEC Champs", "Division 2 North finalists as the No. 1 seed: beat Newburyport 4–0, Lynnfield 6–1 and Amesbury 4–0, lost 5–4 to St. Mary's of Lynn"],
      [2001, 18, 4, 3, "Kevin Flynn", "", "MIAA Division 2 state champions: beat Bishop Fenwick 4–3, Saugus 4–2, Wilmington 5–2 and Lynnfield 4–2 for the North title, then Boston Latin 4–3 at the FleetCenter"],
      [2000, 15, 7, 1, "Kevin Flynn", "", "Division 2 North semifinals as the No. 7 seed: beat No. 10 Methuen 5–3 and No. 2 Saugus 2–0, lost 3–2 to No. 6 St. Bernard's at Chelmsford Arena"],
      [1999, 12, 9, 1, "Kevin Flynn", "4th", "Division 2 North quarterfinals as the No. 9 seed: beat No. 8 North Andover 4–1, lost 4–2 to No. 1 Saugus"],
      [1998, 9, 7, 6, "Kevin Flynn", "4th", "Division 2 North quarterfinals as the No. 10 seed: beat No. 7 Wilmington 8–5, lost 10–5 to No. 2 Saugus"],
      [1997, 16, 4, 3, "Kevin Flynn", "2nd", "Division 2 North finalists as the No. 3 seed: beat No. 6 Masconomet 4–3 in overtime and No. 7 St. Bernard's 7–2, lost 6–3 to No. 4 Newburyport"],
      [1996, 19, 3, 1, "Kevin Flynn", "NEC Champs", "Division 2 state semifinals as the No. 1 seed: beat No. 17 Boston Latin 4–3 and No. 8 Gloucester 5–3, lost 4–1 to No. 5 Hingham"],
      [1995, 13, 6, 3, "Kevin Flynn", "2nd", "Division 2 second round as the No. 13 seed: beat No. 20 Pentucket 8–1, lost 6–4 to No. 4 Whitman-Hanson"],
      [1994, 20, 3, 1, "Kevin Flynn", "NEC Champs", "MIAA Division 2 state champions as the No. 4 seed: beat No. 13 Winthrop 4–2, No. 5 Amesbury 2–0, No. 9 Tewksbury 4–0 and No. 3 Taunton 5–4 in overtime in the state final"],
      [1993, 17, 1, 2, "Kevin Flynn", "NEC Champs", "Division 2 East first round as the No. 1 seed: lost 5–3 to No. 16 Marshfield"],
      [1992, 13, 4, 4, "Kevin Flynn", "NEC Champs", "Division 1 first round as the No. 7 seed: lost 5–2 to No. 10 Medford"],
      [1991, 17, 3, 1, "Kevin Flynn", "NEC Champs", "Division 1 first round as the No. 4 seed: lost 4–1 to No. 13 Don Bosco"],
      [1990, 13, 4, 3, "Kevin Flynn", "NEC Champs", "Division 1 first round as the No. 14 seed: lost 3–1 to No. 19 Framingham South"],
      [1989, 13, 4, 3, "Kevin Flynn", "2nd", "Division 1 first round as the No. 9 seed: lost 8–2 to No. 24 Malden Catholic"],
      [1988, 7, 7, 4, "Kevin Flynn", "6th", ""],
      [1987, 3, 14, 1, "Kevin Flynn", "9th", ""],
      [1986, 9, 7, 2, "John Gillis", "5th", ""],
      [1985, 11, 8, 0, "John Gillis", "4th", "Lost to Watertown in Div. 1 first round"],
      [1984, 13, 4, 4, "John Gillis", "2nd", "Lost to Watertown in Div. 1 first round"],
      [1983, 9, 10, 0, "John Gillis", "4th", ""],
      [1982, 16, 3, 3, "John Gillis", "2nd", "Lost to Arlington in Div. 1 second round"],
      [1981, 17, 5, 2, "John Gillis", "NEC Champs (13-3-2)", "Lost to Matignon in state semis Boston Garden"],
      [1980, 14, 6, 1, "John Gillis", "3rd NEC", "Lost in Div. 1 2nd round to Don Bosco"],
      [1979, 8, 9, 2, "John Gillis", "6th NEC", ""],
      [1978, 8, 6, 6, "John Gillis", "5th NEC", "Lost in Div. 1 first round to Acton-Boxboro"],
      [1977, 8, 9, 2, "John Gillis", "5th NEC", ""],
      [1976, 8, 8, 3, "John Gillis", "5th NEC", ""],
      [1975, 5, 12, 1, "John Hartnett", "8th NEC", ""],
      [1974, 3, 13, 3, "John Hartnett", "9th NEC", ""],
      [1973, 5, 15, 0, "John Hartnett", "", ""],
      [1972, 2, 16, 2, "", "", ""],
      [1971, null, null, null, "", "5th in North Shore League", ""],
      [1960, null, null, null, "", "", "Lost to Weymouth"],
      [1957, null, null, null, "", "", "Lost to Braintree"],
      [1955, null, null, null, "", "", "Lost to Boston Tech"],
      [1954, null, null, null, "", "", "Beat Malden Catholic; lost to Needham"],
      [1946, null, null, null, "Ray Funchion", "", ""]
    ],
    honors: [
      { year: 2026, captains: "Drew Godfried and Thomas Fish", allLeague: "Drew Godfried and Cooper Dunham", note: "NEC All-Stars: Evan Morey, Owen Swanton. Drew Godfried: Moynihan Lumber Student-Athlete of the Month for May" },
      { year: 2025, captains: "Josh Henry and Seamus Cary", allLeague: "Josh Henry", note: "Salem News all-stars: Cooper Dunham, Josh Henry" },
      { year: 2024, captains: "Ty Langlais and Nick Robinson", allLeague: "Ty Langlais", note: "NEC all-stars: Mike DeLisio, Josh Henry; Salem News all-stars: Mike DeLisio, Ty Langlais" },
      { year: 2023, captains: "Trevor McNeill and Bobby Joyce", allLeague: "Trevor McNeill", note: "NEC all-star: Ty Langlais; Salem News all-star: Trevor McNeill" },
      { year: 2022, captains: "Connor Horn, Aidan Lanphere", allLeague: "", note: "NEC all-star: Connor Horn (7 goals, 9 assists from defense)" },
      { year: 2021, captains: "Brian Taylor, Michael Papamechail", allLeague: "", note: "Andrew O'Neill, Steve Baldassare: 10 games" },
      { year: 2020, captains: "Calvin Mansfield, Tyler Puska, Cam DiMeglio", allLeague: "Cal Mansfield", note: "" },
      { year: 2019, captains: "Jared Mscisz, Jack Thibodeau", allLeague: "Jared Mscisz", note: "" },
      { year: 2018, captains: "Tommy Mento, Conor Purtell, Nic DiSciullo, Matt Taylor", allLeague: "Yegor Bublik, Matt Taylor, Conor Purtell", note: "Conor Purtell led the team with 20 goals and 31 assists for 51 points, and was a Moynihan Lumber Student-Athlete of the Month. Matt Taylor, a defenseman with 17 goals and 53 assists for a career, was later named to the Salem News all-decade team for the 2010s" },
      { year: 2017, captains: "", allLeague: "Matt Taylor", note: "" },
      { year: 2016, captains: "", allLeague: "Tom Mento, Matt Taylor, Rob Tibbetts", note: "" },
      { year: 2015, captains: "", allLeague: "Stephen Ganley", note: "" },
      { year: 2013, captains: "", allLeague: "", note: "NEC all-stars: Rob Buchanon, AJ Couto, Mike Discuillo, Adam Merry, Joe Strangie, Alex Taylor" },
      { year: 2012, captains: "", allLeague: "", note: "NEC all-stars: Peter Marshall, Joe Strangie" },
      { year: 1993, captains: "", allLeague: "David Finn", note: "" },
      { year: 1991, captains: "", allLeague: "Brian Thibodeau", note: "First NEC team to go 16-0-0. Captain Brian Thibodeau was the NEC MVP and led the league with 49 points (17 goals, 32 assists)" },
      { year: 1987, captains: "Mark Lombard, George Stamulis, Mike Thibodeau", allLeague: "", note: "" },
      { year: 1986, captains: "Mike Mscisz, John O'Neill", allLeague: "", note: "" },
      { year: 1985, captains: "Adam Belanger, Steve Horn, Jamie Whitmyer", allLeague: "", note: "" },
      { year: 1984, captains: "Duke St. Pierre, Ron Trentini", allLeague: "", note: "" },
      { year: 1983, captains: "Steve Charette, Scott Griffin", allLeague: "", note: "" },
      { year: 1982, captains: "Chris Hillick, Bob Russell", allLeague: "", note: "" },
      { year: 1981, captains: "Peter Marshall", allLeague: "", note: "" },
      { year: 1980, captains: "Mike Palmer, Bill Rossi", allLeague: "", note: "" },
      { year: 1979, captains: "Skip Day, Jack Purcell", allLeague: "", note: "" },
      { year: 1978, captains: "Gary Munzing, Ted St. Pierre, John Lawrence", allLeague: "", note: "" },
      { year: 1977, captains: "Doug Weymouth", allLeague: "", note: "" },
      { year: 1976, captains: "Mark Finnegan, Ted Kontos", allLeague: "", note: "" },
      { year: 1971, captains: "Loren Kelley (C) (senior) Gary Famigletti", allLeague: "", note: "" }
    ],
    legendsNote: "Record holders and championship builders.",
    legends: [
      {
        name: "Jeff McGonagle",
        role: "1993–96 · 169 points",
        bio: "The program's all-time leading scorer with 72 goals and 97 assists. His 47 assists in 1995–96 are still the single-season record, and he skated on the 1994 state championship team.",
        tags: ["1994 state champion", "Hall of Fame 2018"]
      },
      {
        name: "Chris McNeill",
        role: "1994–96 · 150 points",
        bio: "Holds the single-season records for goals (42) and points (76), both set in 1995–96, when Danvers went 19–3–1 and reached the state semifinals. Tied for the career goals record with 80.",
        tags: ["42 goals in a season", "76 points in a season", "80 career goals"]
      },
      { name: "Kyle McCullough", role: "1999–2002 · 151 points", bio: "Shares the career goals record with 80 and scored 37 in 2000–01, the winter Danvers won its second state title.", tags: ["80 career goals", "2001 state champion"] },
      {
        name: "Kevin Flynn",
        role: "Head coach · 1987–2006",
        bio: "Coached the Falcons for 20 seasons and to both of the program's state championships: a 5–4 overtime win over Taunton in 1994 and a 4–3 win over Boston Latin in 2001.",
        tags: ["2 state titles", "7 NEC titles", "20 seasons"]
      },
      {
        name: "Bryan Duggan",
        role: "1999–2002 · 142 points",
        bio: "Scored the goal that won the 2001 state championship, in the final minute against Boston Latin. Duggan's 43 assists that winter are second on the season list, and 97 for a career are tied for second with Jeff McGonagle.",
        tags: ["2001 title-winning goal", "Hall of Fame 2018"]
      },
      {
        name: "Brian Thibodeau",
        role: "1988–91 · 104 points",
        bio: "The Northeastern Conference MVP in 1991, leading the league with 17 goals and 32 assists as Danvers went 16–0 in the conference. Thibodeau finished with 50 goals and 54 assists.",
        tags: ["NEC MVP 1991", "Hall of Fame 2012"]
      },
      {
        name: "Tommy Mento",
        role: "2015–18 · 137 points",
        bio: "Finished with 79 career goals, one short of the program record, including 30 in 2016–17. A captain of the 2018 team that went 16–5–1 and won a second straight NEC North title.",
        tags: ["79 career goals", "Two NEC North titles"]
      },
      {
        name: "Steve Baldassare",
        role: "Player 1988–91 · Head coach 2016–2020",
        bio: "A 100-point scorer as a player, with 31 goals in 1990–91, Baldassare came back to coach the Falcons to NEC North championships in 2017 and 2018.",
        tags: ["101 career points", "Hall of Fame 2010"]
      }
    ],
    records: {
      "Single Season": {
        Goals: [["Chris McNeill", "42", "1995–96"], ["Chris Hillick", "40", "1981–82"], ["Kyle McCullough", "37", "2000–01"], ["Steve Baldassare", "31", "1990–91"], ["Tommy Mento", "30", "2016–17"]],
        Assists: [["Jeff McGonagle", "47", "1995–96"], ["Bryan Duggan", "43", "2000–01"], ["Brian Thibodeau", "35", "1990–91"], ["Bobby Caron", "33", "1993–94"]],
        Points: [
          ["Chris McNeill", "76", "42 goals, 34 assists · 1995–96"],
          ["Jeff McGonagle", "71", "24 goals, 47 assists · 1995–96"],
          ["Chris Hillick", "69", "40 goals, 29 assists · 1981–82"],
          ["Kyle McCullough", "64", "37 goals, 27 assists · 2000–01"],
          ["Bobby Caron", "62", "29 goals, 33 assists · 1993–94"]
        ]
      },
      Career: {
        Goals: [["Kyle McCullough", "80", "1999–2002"], ["Chris McNeill", "80", "1994–96"], ["Tommy Mento", "79", "2015–18"], ["Ryan Hayes", "77", "2000–03"], ["Jeff McGonagle", "72", "1993–96"]],
        Assists: [["Dustin Hayes", "101", "2003–06"], ["Jeff McGonagle", "97", "1993–96"], ["Bryan Duggan", "97", "1999–2002"], ["Ryan Hayes", "83", "2000–03"], ["Conor Purtell", "77", "2015–18"]],
        Points: [["Jeff McGonagle", "169", "1993–96"], ["Ryan Hayes", "160", "2000–03"], ["Kyle McCullough", "151", "1999–2002"], ["Chris McNeill", "150", "1994–96"], ["Dustin Hayes", "150", "2003–06"]],
        "Goalie Wins": [
          ["Scott Bevan", "37", "1999–2001 · 37–16–6 · 2.46 GAA · 8 shutouts"],
          ["Alex Taylor", "35", "2012–15 · 35–26–7 · 2.25 GAA · 9 shutouts"],
          ["CJ Sullivan", "34", "2001–03 · 34–10–0 · 2.02 GAA · 11 shutouts"],
          ["Yegor Bublik", "33", "2014–18 · 33–16–3 · 2.55 GAA · 4 shutouts"]
        ]
      },
      "100-Point Club": {
        "Career points": [["Jeff McGonagle", "169", "1993–96"], ["Ryan Hayes", "160", "2000–03"], ["Kyle McCullough", "151", "1999–2002"], ["Chris McNeill", "150", "1994–96"], ["Dustin Hayes", "150", "2003–06"], ["Bryan Duggan", "142", "1999–2002"]],
        "\u200b": [["Tommy Mento", "137", "2015–18"], ["Bob Caron", "124", "1991–93"], ["Gary Munzing", "123", "1976–78"], ["Sean McNeill", "121", "1990–94"], ["Conor Purtell", "119", "2015–18"], ["Joe Strangie", "114", "2010–13"]],
        "\u200b\u200b": [["John O'Neill", "107", "1984–86"], ["Brian Thibodeau", "104", "1988–91"], ["Duke St. Pierre", "102", "1981–84"], ["Cooper Dunham", "101", "2023–26"], ["Steve Baldassare", "101", "1988–91"]]
      }
    },
    milestones: [
      { year: "1981", text: "First Northeastern Conference championship. The Falcons go 17–5–2 and reach the state semifinals at Boston Garden." },
      { year: "1991", text: "The Falcons become the first NEC team to go 16–0–0 in the conference, the second of five straight league titles." },
      { year: "1994", text: "State champions. A 20–3–1 season ends with a 5–4 win over Taunton for the Division 2 title, on Bobby Caron's goal 4:12 into overtime." },
      { year: "1996", text: "A 19–3–1 team reaches the state semifinals. Chris McNeill sets the single-season marks of 42 goals and 76 points." },
      { year: "2001", text: "A second state title. Seeded fifth in Division 2 North, Danvers beats Bishop Fenwick, Saugus, top-seeded Wilmington and Lynnfield, then Boston Latin 4–3 at the FleetCenter on March 18 to finish 18–4–3. Bryan Duggan scores the winner in the final minute." },
      { year: "2018", text: "A 16–5–1 season brings a second straight NEC North championship." },
      { year: "2021", text: "Kevin Fessette's first two games behind the bench are shutouts: 5–0 over North Reading and 6–0 over Lowell at the Tsongas Center for the Cobblestone Cup. Freshman goalie Brayden Holt has both." },
      { year: "2022", text: "The Falcons reach the Division 3 quarterfinals and take top-seeded Marlborough, the eventual state champion, to overtime. In December they win a second straight Cobblestone Cup, in a shootout after a 1–1 tie, with 17 saves from Braedyn Oteri." },
      { year: "2026", text: "The Falcons win a state tournament game at Westfield and reach the Division 3 Round of 16. Cooper Dunham joins the 100-point club." }
    ],
    videos: [
      { title: "Danvers at Shawsheen Tech", sub: "Full game replay · MIAA tournament · Feb. 28, 2026 · Loss 0–4", season: "2025–26", len: "Replay", url: DCAT + "NLeEfsACR9c", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Masconomet", sub: "Full game replay · Feb. 13, 2026 · Win 3–1", season: "2025–26", len: "Replay", url: DCAT + "qfzPc_P0J8w", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Marblehead", sub: "Full game replay · Feb. 10, 2026 · Loss 3–4", season: "2025–26", len: "Replay", url: DCAT + "r9-5sgUkE9Q", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Marblehead", sub: "Feb. 10, 2026 · Loss 3–4", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OThlZjRkOWNiNDlmMzkxOGI2OTlmZGU%3D" },
      { title: "Danvers vs. Peabody", sub: "Full game replay · Feb. 5, 2026 · Win 6–1", season: "2025–26", len: "Replay", url: DCAT + "rrGDaKgqnZw", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Peabody", sub: "Feb. 5, 2026 · Win 6–1", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OThmMTkxNDhkMWVlMTBiM2FiMzhkZDA%3D" },
      { title: "Danvers at Beverly", sub: "Full game replay · Jan. 28, 2026 · Loss 0–4", season: "2025–26", len: "Replay", url: "https://www.youtube.com/watch?v=hYohNTNpn-I", by: "BevCam (YouTube)" },
      { title: "Danvers vs. Gloucester", sub: "Jan. 24, 2026 · Win 2–1", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTc5NmI2ZmI0NDhhOTRiM2E4MDQyMmE%3D" },
      { title: "Danvers at Masconomet", sub: "Jan. 21, 2026 · Win 3–1", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTcyZjE5YmY3MDZhM2JhNDhmMTlhZjM%3D" },
      { title: "Danvers at Peabody", sub: "Full game replay · Jan. 10, 2026 · Win 5–2", season: "2025–26", len: "Replay", url: DCAT + "SNz_ImoGjh4", by: "DCAT (YouTube)" },
      { title: "Danvers at Peabody", sub: "Jan. 10, 2026 · Win 5–2", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTcyNTUwNWY3MDZhM2JhNDhlZWMxMDg%3D" },
      { title: "Danvers vs. Winthrop", sub: "Full game replay · Jan. 7, 2026 · Win 5–1", season: "2025–26", len: "Replay", url: DCAT + "nfT-QAQQtOA", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Winthrop", sub: "Jan. 7, 2026 · Win 5–1", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTYxMTY4YTZkMWE5M2NlZjVkZDZjNDQ%3D" },
      { title: "Danvers vs. Beverly", sub: "Full game replay · Jan. 3, 2026 · Tie 4–4", season: "2025–26", len: "Replay", url: DCAT + "O6avgKtJ1jc", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Beverly", sub: "Jan. 3, 2026 · Tie 4–4", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTVkZmQwNGQxNWVmZmQ0MDEwODZlM2M%3D" },
      { title: "Danvers vs. Amesbury", sub: "Full game replay · Dec. 16, 2025 · Loss 4–6", season: "2025–26", len: "Replay", url: DCAT + "u-TCFrYQE3I", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Amesbury", sub: "Dec. 16, 2025 · Loss 4–6", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTVjZjgwOTFjMDAxNmEwYTYyNGUwYjI%3D" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Dec. 13, 2025 · Win 5–2", season: "2025–26", len: "Replay", url: "https://www.youtube.com/watch?v=82guSmSnyx4", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers and Burnt Hills", sub: "Dec. 6, 2025", season: "2025–26", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTM3YjJiNzliMWU2YzdjOTJhMDU4Y2Q%3D" },
      { title: "Danvers vs. Nashoba", sub: "Full game replay · MIAA tournament · Feb. 27, 2025 · Win 4–3", season: "2024–25", len: "Replay", url: DCAT + "wKyp9zIVfXo", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Amesbury", sub: "Full game replay · Feb. 14, 2025 · Loss 1–4", season: "2024–25", len: "Replay", url: DCAT + "2NZ98gE8BU8", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Littleton/Bromfield", sub: "Full game replay · Feb. 1, 2025 · Win 5–3", season: "2024–25", len: "Replay", url: DCAT + "beOH7OwovD0", by: "DCAT (YouTube)" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Jan. 29, 2025 · Loss 1–3", season: "2024–25", len: "Replay", url: "https://www.youtube.com/watch?v=I7CaDkdosz8", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers vs. Masconomet", sub: "Full game replay · Jan. 25, 2025 · Win 6–3", season: "2024–25", len: "Replay", url: DCAT + "LFPFiPmGKjI", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Masconomet", sub: "Jan. 25, 2025 · Win 6–3", season: "2024–25", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2Nzk4YWZiZDNjNWM3YzQ0Zjg3NWQ2ZTE%3D" },
      { title: "Danvers vs. Winthrop", sub: "Full game replay · Jan. 23, 2025 · Loss 1–3", season: "2024–25", len: "Replay", url: DCAT + "hWTo15r991Y", by: "DCAT (YouTube)" },
      { title: "Danvers at Peabody", sub: "Full game replay · Jan. 18, 2025 · Tie 5–5", season: "2024–25", len: "Replay", url: "https://www.youtube.com/watch?v=FeQ11GZnQ7A", by: "Swampscott Big Blue Athletics (YouTube)" },
      { title: "Danvers at Beverly", sub: "Full game replay · Jan. 11, 2025 · Win 5–2", season: "2024–25", len: "Replay", url: "https://www.youtube.com/watch?v=QjZwobtf0L0", by: "BevCam (YouTube)" },
      { title: "Danvers at Beverly", sub: "Full game replay · Dec. 30, 2024 · Win 3–2", season: "2024–25", len: "Replay", url: DCAT + "pBmmFb_5CMg", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Lowell Catholic", sub: "Dec. 28, 2024 · Tie 4–4", season: "2024–25", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzcxNGQ3ODc1N2ZmMjE3ZTQ5MzQyNzU%3D" },
      { title: "Danvers vs. Marblehead", sub: "Full game replay · Dec. 23, 2024 · Loss 2–3", season: "2024–25", len: "Replay", url: DCAT + "ULfLPjvQxsw", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Gloucester", sub: "Full game replay · Dec. 14, 2024 · Loss 4–5", season: "2024–25", len: "Replay", url: DCAT + "PkcuCKl79Kw", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Gloucester", sub: "Dec. 14, 2024 · Loss 4–5", season: "2024–25", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzYwMjYxNmYxMDI0ZTg5MzhiM2EyOTk%3D" },
      { title: "Danvers vs. West Springfield", sub: "Full game replay · MIAA tournament · Feb. 29, 2024 · Loss 0–3", season: "2023–24", len: "Replay", url: DCAT + "95xR0kXBVIs", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Beverly", sub: "Full game replay · Feb. 21, 2024 · Win 5–2", season: "2023–24", len: "Replay", url: DCAT + "iHfLwqNrKLQ", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Wakefield", sub: "Full game replay · Feb. 19, 2024 · Win 5–4", season: "2023–24", len: "Replay", url: DCAT + "zNv0h5saNyQ", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Wakefield", sub: "Feb. 19, 2024 · Win 5–4", season: "2023–24", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NWQ0Zjc2NzkwZjliYzBjY2MwYjNmMTY%3D" },
      { title: "Danvers at Marblehead", sub: "Feb. 10, 2024 · Tie 3–3", season: "2023–24", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NWM4ZGJhMjBjNTQxMjExMDBmMmVmNDg%3D" },
      { title: "Danvers at Beverly", sub: "Full game replay · Feb. 7, 2024 · Win 4–1", season: "2023–24", len: "Replay", url: "https://www.youtube.com/watch?v=iO662MdSuF0", by: "BevCam (YouTube)" },
      { title: "Danvers vs. Everett/Revere", sub: "Full game replay · Feb. 3, 2024 · Win 11–3", season: "2023–24", len: "Replay", url: DCAT + "NHOGTqkbYrY", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Winthrop", sub: "Full game replay · Jan. 31, 2024 · Loss 1–5", season: "2023–24", len: "Replay", url: DCAT + "FALOFguO7nQ", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Swampscott", sub: "Jan. 27, 2024 · Win 6–0", season: "2023–24", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NWI3ODZjMWMxMWIxYjA5ZjRiM2NhZTc%3D" },
      { title: "Danvers at Masconomet", sub: "Jan. 24, 2024 · Win 6–5", season: "2023–24", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NWI0ZjE5N2JlZTBmNDExOTBmNzU2ZDg%3D" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Jan. 20, 2024 · Loss 1–2", season: "2023–24", len: "Replay", url: "https://www.youtube.com/watch?v=nctBAYtIX10", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers vs. Marblehead", sub: "Full game replay · Jan. 10, 2024 · Win 3–0", season: "2023–24", len: "Replay", url: DCAT + "77ak9IY77a8", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Marblehead", sub: "Jan. 10, 2024 · Win 3–0", season: "2023–24", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NWExOTFmOWQ0NWZkMjE3OGM4NTYzZjE%3D" },
      { title: "Danvers vs. Peabody", sub: "Full game replay · Jan. 3, 2024 · Win 6–0", season: "2023–24", len: "Replay", url: DCAT + "iWeHA6Br7-g", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Lowell Catholic", sub: "Full game replay · Dec. 20, 2023 · Tie 4–4", season: "2023–24", len: "Replay", url: DCAT + "RsSAw0vwME8", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Lowell Catholic", sub: "Dec. 20, 2023 · Tie 4–4", season: "2023–24", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTg1NDNjMzJhYTdhYzA2ZDQyYTQ2MzU%3D" },
      { title: "Danvers vs. Masconomet", sub: "Full game replay · Dec. 13, 2023 · Win 4–2", season: "2023–24", len: "Replay", url: DCAT + "12zJsvknYuE", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Masconomet", sub: "Dec. 13, 2023 · Win 4–2", season: "2023–24", len: "Highlights", url: BOYS_REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTdiNjNiMzk2ODEyNjBhMTg2ZTc2NDk%3D" },
      { title: "Danvers at Swampscott", sub: "Full game replay · Feb. 22, 2023", season: "2022–23", len: "Replay", url: "https://www.youtube.com/watch?v=XnrKvmHOPsM", by: "Swampscott Big Blue Athletics (YouTube)" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Feb. 15, 2023", season: "2022–23", len: "Replay", url: "https://www.youtube.com/watch?v=58TwmEBNhjA", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers vs. Masconomet", sub: "Full game replay · Feb. 6, 2023", season: "2022–23", len: "Replay", url: DCAT + "zNhM0oG-X5k", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Northbridge", sub: "Full game replay · Feb. 4, 2023", season: "2022–23", len: "Replay", url: DCAT + "8VL-vZwOjkk", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Gloucester", sub: "Full game replay · Jan. 21, 2023", season: "2022–23", len: "Replay", url: DCAT + "Zbtfu84jJmQ", by: "DCAT (YouTube)" },
      { title: "Danvers at Beverly", sub: "Full game replay · Jan. 7, 2023", season: "2022–23", len: "Replay", url: "https://www.youtube.com/watch?v=sEXFeESR7nA", by: "BevCam (YouTube)" },
      { title: "Danvers vs. Peabody", sub: "Full game replay · Dec. 9, 2022", season: "2022–23", len: "Replay", url: DCAT + "aEj79laMRsI", by: "DCAT (YouTube)" },
      { title: "Danvers vs. North Quincy", sub: "Full game replay · March 8, 2022", season: "2021–22", len: "Replay", url: DCAT + "my_-E2fiT28", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Southeastern Regional", sub: "Full game replay · March 4, 2022", season: "2021–22", len: "Replay", url: DCAT + "aNXzc06ex3Q", by: "DCAT (YouTube)" },
      { title: "Danvers at Saugus", sub: "Full game replay · Feb. 19, 2022", season: "2021–22", len: "Replay", url: "https://www.youtube.com/watch?v=48lopgtRAjA", by: "Saugus TV (YouTube)" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Feb. 16, 2022", season: "2021–22", len: "Replay", url: "https://www.youtube.com/watch?v=635jjTvdP7s", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Jan. 22, 2022", season: "2021–22", len: "Replay", url: "https://www.youtube.com/watch?v=5e5cfVa0zj4", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers at Beverly", sub: "Full game replay · Dec. 22, 2021", season: "2021–22", len: "Replay", url: "https://www.youtube.com/watch?v=AucR6ddwlTU", by: "BevCam (YouTube)" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Feb. 21, 2021", season: "2020–21", len: "Replay", url: "https://www.youtube.com/watch?v=eHx6Y1ixmOw", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers vs. Marblehead", sub: "Full game replay · Feb. 18, 2021", season: "2020–21", len: "Replay", url: DCAT + "8y0YYeL2080", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Marblehead", sub: "Full game replay · Feb. 17, 2021", season: "2020–21", len: "Replay", url: DCAT + "g_SnlNk172Y", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Beverly", sub: "Full game replay · Feb. 13, 2021", season: "2020–21", len: "Replay", url: DCAT + "OwpcR1-t96Q", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Beverly", sub: "Full game replay · Feb. 12, 2021", season: "2020–21", len: "Replay", url: DCAT + "SllUGbwUF9s", by: "DCAT (YouTube)" },
      { title: "Danvers at Peabody", sub: "Full game replay · Feb. 5, 2021", season: "2020–21", len: "Replay", url: "https://www.youtube.com/watch?v=AsWF4eDxZ3Y", by: "Peabody TV (YouTube)" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Feb. 3, 2021", season: "2020–21", len: "Replay", url: "https://www.youtube.com/watch?v=shHwjHskgjw", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers vs. Lincoln-Sudbury", sub: "MIAA Division 2 North first round · Feb. 25, 2020 · Loss 5–3", season: "2019–20", len: "Replay", url: "https://www.nfhsnetwork.com/events/mhl/gamd406707000" },
      { title: "Danvers at Lynn Jets", sub: "Full game replay · Jan. 18, 2020", season: "2019–20", len: "Replay", url: "https://www.youtube.com/watch?v=zYO0Wss2K0U", by: "Lynn Educational Television (YouTube)" },
      { title: "Danvers at Gloucester", sub: "Full game replay · Jan. 15, 2020", season: "2019–20", len: "Replay", url: "https://www.youtube.com/watch?v=UPL96Oo_zFE", by: "Cape Ann LIVE! (YouTube)" },
      { title: "Danvers at Peabody", sub: "Full game replay · Jan. 16, 2019", season: "2018–19", len: "Replay", url: "https://www.youtube.com/watch?v=-KzWNWK18cQ", by: "Peabody TV (YouTube)" },
      { title: "Danvers vs. North Andover", sub: "MIAA Division 2 North quarterfinal · March 2, 2018 · Loss 5–2", season: "2017–18", len: "Replay", url: "https://www.nfhsnetwork.com/events/mhl/gam7b0ce9c2ab" },
      { title: "Danvers at Peabody", sub: "Full game replay · Dec. 16, 2017", season: "2017–18", len: "Replay", url: "https://www.youtube.com/watch?v=6XYkyM2dmcc", by: "Peabody TV (YouTube)" },
      { title: "Danvers at Peabody", sub: "Full game replay · Jan. 11, 2017", season: "2016–17", len: "Replay", url: "https://www.youtube.com/watch?v=hhQlTlTWSGs", by: "Peabody TV (YouTube)" },
      { title: "Danvers at Peabody", sub: "Full game replay · Jan. 27, 2016", season: "2015–16", len: "Replay", url: "https://www.youtube.com/watch?v=3UK5yV6IIk4", by: "Peabody TV (YouTube)" },
      { title: "Danvers at Peabody", sub: "Full game replay · Jan. 2, 2016", season: "2015–16", len: "Replay", url: "https://www.youtube.com/watch?v=Ae7f5TU6lZI", by: "Peabody TV (YouTube)" }
    ],
    follow: [
      { kind: "Video", title: "Free on Hudl", text: "The team's Hudl page, with short highlight videos from this winter and the last three. No subscription needed.", url: "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/193846/boys-varsity-ice-hockey", go: "Hudl" },
      { kind: "Watch", title: "NFHS Network", text: "Gloucester streams its Jan. 6 home game with Danvers live, and the Falcons' 2018 and 2020 playoff games are on demand. A subscription is needed.", url: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma/ice-hockey/boys/varsity", go: "NFHS Network" },
      { kind: "Instagram", title: "@danversfalconshockey", text: "The official Instagram of DHS Falcons boys hockey: game days, scores and photos.", url: "https://www.instagram.com/danversfalconshockey/", go: "Instagram" },
      { kind: "Schedule", title: "Official schedule", text: "Every level's games, times and changes on the school's ArbiterLive page.", url: "https://www.arbiterlive.com/Teams?entityId=5538", go: "ArbiterLive" },
      { kind: "School", title: "Team page", text: "Coaches, program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/boys-hockey/", go: "danverspublicschools.org" },
      {
        kind: "History",
        title: "Record book",
        text: "Season records, captains, scoring leaders and the 100-point club.",
        url: "https://docs.google.com/spreadsheets/d/1vf0NtXTt-mCHhaf4qSfU9y2mp_HIP2uRHK4gkjEYRLA/edit?gid=1756060361#gid=1756060361",
        go: "Record book"
      },
      { kind: "Scores", title: "MyHockeyLive", text: "Statewide high school hockey scores, standings and schedules.", url: "https://www.myhockeylive.com/miaa/teams/3912-danvers", go: "MyHockeyLive" },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [
      { date: "2026", title: "Dunham passes 100 career points in a first-round upset", blurb: "A four-point night for Cooper Dunham in the state tournament win at Westfield.", source: "Salem News", url: "https://www.salemnews.com/sports/dunhams-4-point-night-gives-him-100-for-career-as-danvers-hockey-scores-first-round/article_987cb45a-e114-43c8-9ee3-7571f32a502d.html" },
      { date: "2024", title: "Hockey alumni game returns after eight years", blurb: "The Dec. 21 game brings former Falcons back to the ice.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-hockey-alumni-game-returns-dec-21-after-eight-year-absence/article_154dd6b0-b3fd-11ef-88f4-c373a70adc4e.html" },
      { date: "2022", title: "Falcons fly past North Quincy", blurb: "A win that put Danvers in the Division 3 state quarterfinals.", source: "Salem News", url: "https://www.salemnews.com/sports/falcons-fly-past-north-quincy-and-into-division-3-hockey-state-quarterfinals/article_4eb5be28-9f19-11ec-a95d-ab92643d1ddd.html" },
      { date: "2017", title: "Mento's goal, Bublik's saves earn a share of the NEC North title", blurb: "Danvers wins at Winthrop to claim a piece of the championship.", source: "Salem News", url: "https://www.salemnews.com/sports/mentos-goal-bubliks-saves-give-danvers-hockey-share-of-nec-north-title-with-win-at/article_89fcca3f-1d96-5be4-a35f-44ec2971b3fd.html" },
      { date: "2017", title: "There will only ever be one Flynnie", blurb: "A column on Kevin Flynn, who coached both state championship teams.", source: "Salem News", url: "https://www.salemnews.com/sports/phil-stacey-column-there-was-and-will-only-ever-be-one-flynnie-in-danvers/article_e819d947-b6d8-5ab4-bbf4-31c5cddefff1.html" },
      { date: "2012", title: "Falcons fly to first NEC hockey crown since 2002", blurb: "A win over Gloucester ends a ten-year wait.", source: "Salem News", url: "https://www.salemnews.com/sports/falcons-fly-to-first-nec-hockey-crown-since-with-win/article_2a144bdf-28be-53d1-a2e0-40721caa02e0.html" }
    ],
    photos: [
      { src: "images/action/celebrating-against-beverly.jpg", caption: "Celebrating a goal against Beverly", credit: "@danversfalconsathletics" },
      { src: "images/action/goalie-set.jpg", caption: "The goalie set in the crease", credit: "@danversfalconsathletics" },
      { src: "images/action/skating-up-ice.jpg", caption: "Skating up the ice", credit: "@danversfalconsathletics" },
      { src: "images/action/together-at-the-bench.jpg", caption: "The Falcons together at the bench", credit: "@danversfalconsathletics" }
    ],
    returnersNote: "Not full-season totals. A dash means it isn't known whether the point was a goal or an assist."
  },

  /* ====================== GIRLS (co-op with Beverly and Ipswich) ====================== */
  girls: {
    label: "Girls Hockey",
    short: "Girls (co-op)",
    teamName: "Beverly/Danvers/Ipswich",
    league: "Northeast Hockey League",
    leagueShort: "NEHL",   // its league: true games count here, not in the NEC
    headCoach: "Chris LeBlanc",
    heroTitle: "Co-op hosts Wakefield Saturday",
    preview: "Danvers girls skate on a co-op varsity team with Beverly and Ipswich. They are 4–2. They won three in a row, beating Peabody/Lynnfield/North Reading 3–1, Grafton 6–0 and Masconomet 4–0, before a 6–2 loss to unbeaten Woburn on Dec. 30. Next is Wakefield at Bourque Arena on Saturday, Jan. 2 at 2 p.m. Last winter the team went 15–6 and won the Northeast Hockey League.",
    stripTile: ["Co-op since", "2005", "Danvers · Beverly · Ipswich"],
    scheduleNote: "The co-op team's schedule can change. Home games are at Bourque Arena.",
    links: { school: "https://danverspublicschools.org/dhs/athletics/girls-hockey/", watch: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma" },
    staff: [["Head coach", "Chris LeBlanc"]],
    about: [
      "The girls hockey program is a co-operative varsity team of players from Danvers, Beverly and Ipswich high schools. It began play in 2005 and has grown into one of the area's established programs, facing teams such as Marblehead, Masconomet and Winthrop.",
      "Teammates work together across three towns, and the players often describe each other as a second family. Home games are at the Raymond J. Bourque Arena at Endicott College in Beverly.",
      "The team plays as the Beverly/Danvers/Ipswich Panthers."
    ],
    rosterNote: "The 2026–27 roster will be posted once the team is set.",
    schedule: [
      { id: 21, date: "2026-12-06T17:30", opponent: "Masconomet", mascot: "Chieftains", home: true, league: false, scrimmage: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null,
        name: "Scrimmage vs. Masconomet", notes: ["A preseason scrimmage at Bourque Arena, five days before the opener", "Not counted in the record"] },
      { id: 1, replay: "https://www.youtube.com/watch?v=iimH5yyMX0s", replayBy: "BevCam (YouTube)", date: "2026-12-11T18:00", opponent: "Gloucester", mascot: "Fishermen", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: "W", us: 2, them: 1,
        summary: "The Danvers–Beverly–Ipswich co-op opened its season with a 2–1 win over Gloucester at Bourque Arena. Eighth-grader Danielle Jacques scored both goals, the winner coming in the third period. Asuka Keough assisted on both, captain Avery LeBlanc and Libby Sher had one assist each, and freshman Avery Mason got the win in goal.",
        stats: { "Danielle Jacques": { g: 2 }, "Asuka Keough": { a: 2 }, "Avery LeBlanc": { a: 1 }, "Libby Sher": { a: 1 }, "Avery Mason": {} },
        sources: [{ label: "Salem News roundup", url: "https://www.cnhi.com/rss_feed/fridays-area-sports-roundup-martinez-gives-salem-girls-basketball-first-win-in-over-a-year/" }] },
      { id: 2, replay: "https://www.youtube.com/watch?v=m_ag6BsKq0k", replayBy: "Lynn Educational Television (YouTube)", date: "2026-12-16T19:00", opponent: "St. Mary's", mascot: "Spartans", home: false, league: false, site: "Connery Memorial Rink, Lynn", result: "L", us: 2, them: 5,
        summary: "St. Mary's beat the Danvers–Beverly–Ipswich co-op 5–2 at Connery Memorial Rink in Lynn, the co-op's first loss after a season-opening win over Gloucester. Emma Doucette had a hat trick, and Effie Parsons and Claire Fitzgerald also scored for the Spartans.",
        notes: [],
        sources: [{ label: "Roundup (The Daily Item)", url: "https://itemlive.com/2026/12/16/roundup-lynn-english-is-on-the-board/" }] },
      {
        id: 3,
        date: "2026-12-19T16:00",
        opponent: "Peabody/Lynnfield/North Reading",
        mascot: "Tanners",
        home: false,
        league: true,
        site: "McVann-O'Keefe Rink, Peabody",
        result: "W", us: 3, them: 1,
        summary: "The co-op beat Peabody/Lynnfield/North Reading 3–1 at McVann-O'Keefe Rink. Beverly eighth-grader Jeanine Medeiros scored twice, Danvers freshman Zoie Abell had two assists, and eighth-graders Eleanor Medeiros and Danielle Jacques also figured in the scoring.",
        stats: { "Jeanine Medeiros": { g: 2 }, "Zoie Abell": { a: 2 }, "Eleanor Medeiros": {}, "Danielle Jacques": {} },
        notes: [],
        sources: [{ label: "Boston Globe box score", url: "https://www.bostonglobe.com/sports/high-schools/story/?season=202627&sport=girls-hockey&id=20261219-1-beverly-peabody" }, { label: "Salem News game story", url: "https://www.salemnews.com/sports/newcomers-help-beverly-down-plnr/article_5cabd2cc-7eef-46c0-92b4-37e7386ac4e8.html" }]
      },
      { id: 4, replay: "https://www.youtube.com/watch?v=NGkXRnq3w6U", replayBy: "GHN (YouTube)", date: "2026-12-23T16:00", opponent: "Grafton", home: false, league: false, site: "Buffone Arena, Worcester", result: "W", us: 6, them: 0,
        summary: "The co-op shut out Grafton 6–0 at Buffone Arena in Worcester for its second straight win, taking 43 shots. Eighth-grader Danielle Jacques had her first hat trick, Ella Medeiros scored her first varsity goal, and freshman Avery Mason got her first shutout.",
        stats: { "Danielle Jacques": { g: 3 }, "Eleanor Medeiros": { g: 1 }, "Avery Mason": {} },
        sources: [{ label: "Salem News roundup", url: "https://www.cnhi.com/rss_feed/wednesdays-area-roundup-landman-leads-beverly-boys-hoop-to-first-win/" }, { label: "Boston Globe hockey leaders", url: "https://www.bostonglobe.com/2026/12/24/sports/globe-schools-insider-highlights-takeaways/" }, { label: "ArbiterLive", url: "https://www.arbiterlive.com/Teams/Schedule/11393446?activeEntityId=5538" }, { label: "MyHockeyLive", url: "https://www.myhockeylive.com/miaa/schedules/4397-beverly-danvers-ipswich" }] },
      { id: 5, date: "2026-12-26T16:40", opponent: "Masconomet", mascot: "Chieftains", home: false, league: true, site: "Valley Forum, Haverhill", result: "W", us: 4, them: 0,
        summary: "The co-op shut out Masconomet 4–0 at Valley Forum in Haverhill for its third straight win and second shutout in a row.",
        sources: [{ label: "Boston Globe scoreboard", url: "https://www.bostonglobe.com/sports/high-schools/girls-hockey/scoreboard/?date=2026-12-26" }, { label: "MyHockeyLive", url: "https://www.myhockeylive.com/miaa/schedules/4397-beverly-danvers-ipswich" }] },
      { id: 6, tickets: { label: "Buy tickets", note: "Beverly sells the co-op's home games online on GoFan.", url: "https://gofan.co/event/7149839?schoolId=MA14507" }, date: "2026-12-30T14:00", opponent: "Woburn", mascot: "Tanners", home: true, league: false, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: "L", us: 2, them: 6,
        summary: "Unbeaten Woburn beat the co-op 6–2 at Bourque Arena, ending the co-op's three-game winning streak. The win was Woburn's sixth in a row to open the season. Savannah Powers scored three goals for the Tanners.",
        notes: ["Woburn was No. 7 in the week's Eastern Massachusetts Top 20"],
        sources: [{ label: "Boston Globe scoreboard", url: "https://www.bostonglobe.com/sports/high-schools/girls-hockey/scoreboard/?date=2026-12-30" }, { label: "MyHockeyLive", url: "https://www.myhockeylive.com/miaa/schedules/4397-beverly-danvers-ipswich" }, { label: "Boston Globe girls hockey Top 20", url: "https://www.bostonglobe.com/2026/12/30/sports/high-school-girls-hockey-top-20-poll-archbishop-williams/" }] },
      { id: 7, tickets: { label: "Buy tickets", note: "Beverly sells the co-op's home games online on GoFan.", url: "https://gofan.co/event/7149837?schoolId=MA14507" }, date: "2027-01-02T14:00", opponent: "Wakefield", mascot: "Warriors", home: true, league: false, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null,
        notes: ["Wakefield, a co-op with Wilmington, was 1–4 in December. None of the losses was by more than two goals, and the win was 6–3 at Hanover", "Gloucester beat Wakefield 3–2 on Dec. 23. The co-op beat Gloucester 2–1 in its opener"] },
      { id: 8, watch: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gam03e4a2b5f2", watchNote: "The NFHS Network needs a subscription.", date: "2027-01-06T16:00", opponent: "Gloucester", mascot: "Fishermen", home: false, league: true, site: "Dorothy Talbot Rink, Gloucester", result: null, notes: ["A rematch of the season opener, which the co-op won 2–1", "Gloucester was 3–3 in December. It won three in a row over Newburyport (5–0), Wakefield (3–2) and Bishop Fenwick (3–0) before a 6–0 loss to St. Mary's"] },
      { id: 9, date: "2027-01-09T16:00", opponent: "Brookline", mascot: "Warriors", home: false, league: false, site: "Walter Brown Arena, Boston", result: null, notes: ["Brookline was 4–2 in December, with wins over Braintree (4–2), Newton North (6–1), Weymouth (4–2) and King Philip (4–1)", "Woburn beat both teams in December: Brookline 2–0 and the co-op 6–2"] },
      { id: 10, tickets: { label: "Buy tickets", note: "Beverly sells the co-op's home games online on GoFan.", url: "https://gofan.co/event/7149840?schoolId=MA14507" }, date: "2027-01-11T19:30", opponent: "Melrose", mascot: "Red Hawks", home: true, league: false, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null, notes: ["Melrose was 1–3–1 in December. It beat Peabody 5–0 and tied Medford 3–3", "Melrose won last winter's meeting 4–3"] },
      { id: 11, tickets: { label: "Buy tickets", note: "Beverly sells the co-op's home games online on GoFan.", url: "https://gofan.co/event/7149841?schoolId=MA14507" }, date: "2027-01-13T16:30", opponent: "Medford/Malden", mascot: "Mustangs", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null, notes: ["Medford/Malden was 2–2–1 in December, with wins over Winthrop (3–1) and Stoneham (4–2)"] },
      { id: 12, tickets: { label: "Buy tickets", note: "Beverly sells the co-op's home games online on GoFan.", url: "https://gofan.co/event/7149842?schoolId=MA14507" }, date: "2027-01-16T18:00", opponent: "Winthrop", mascot: "Vikings", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null },
      { id: 13, tickets: { label: "Buy tickets", note: "Beverly sells the co-op's home games online on GoFan.", url: "https://gofan.co/event/7149843?schoolId=MA14507" }, date: "2027-01-20T17:30", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null },
      { id: 14, date: "2027-01-23T12:10", opponent: "Bishop Fenwick", mascot: "Crusaders", home: false, league: false, site: "Essex Sports Center, Middleton", result: null },
      { id: 15, date: "2027-01-27T19:00", opponent: "Medford/Malden", mascot: "Mustangs", home: false, league: true, site: "LoConte Rink, Medford", result: null },
      { id: 16, date: "2027-02-03T19:30", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, site: "O'Keefe Center, Salem State University, Salem", result: null },
      { id: 17, tickets: { label: "Buy tickets", note: "Winthrop sells tickets online on GoFan, where it lists the co-op as Beverly.", url: "https://gofan.co/event/7147943?schoolId=MA14784" }, date: "2027-02-06T13:00", opponent: "Winthrop", mascot: "Vikings", home: false, league: true, site: "Larsen Rink, Winthrop", result: null },
      { id: 18, tickets: { label: "Buy tickets", note: "Beverly sells the co-op's home games online on GoFan.", url: "https://gofan.co/event/7149844?schoolId=MA14507" }, date: "2027-02-10T19:30", opponent: "Newburyport", mascot: "Clippers", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null },
      { id: 19, tickets: { label: "Buy tickets", note: "Beverly sells the co-op's home games online on GoFan.", url: "https://gofan.co/event/7149845?schoolId=MA14507" }, date: "2027-02-13T18:00", opponent: "Peabody/Lynnfield/North Reading", mascot: "Tanners", home: true, league: true, site: "Raymond J. Bourque Arena, Endicott College, Beverly", result: null },
      { id: 20, tickets: { label: "Buy tickets", note: "Andover sells tickets online on GoFan.", url: "https://gofan.co/event/7161628?schoolId=MA14486" }, date: "2027-02-17T14:45", opponent: "Andover", mascot: "Golden Warriors", home: false, league: false, site: "Breakaway Ice Center, Tewksbury", result: null }
    ],
    /* players named in this winter's game stories; the rest join once the co-op's roster is out */
    players: [
      { name: "Zoie Abell", num: null, pos: ["F"], grade: "Fr.", captain: false, last: { g: 4, a: 3, rows: [["Medfield, Dec. 23", "1 goal · the go-ahead goal"], ["Gloucester, Jan. 3", "2 assists"], ["Medford/Malden, Jan. 7", "1 goal"], ["Masconomet, Jan. 17", "2 goals"], ["Winthrop, Feb. 11", "1 assist in the league-title win"]] } },
      { name: "Asuka Keough", num: null, pos: ["F"], grade: "Sr.", captain: false },
      { name: "Avery LeBlanc", num: null, pos: ["F"], grade: "Jr.", captain: true },
      { name: "Libby Sher", num: null, pos: ["D"], grade: "Jr.", captain: false },
      { name: "Avery Mason", num: null, pos: ["G"], grade: "Fr.", captain: false },
      { name: "Danielle Jacques", num: null, pos: ["F"], grade: "8th gr.", captain: false },
      { name: "Eleanor Medeiros", num: null, pos: [], grade: "8th gr.", captain: false },
      { name: "Jeanine Medeiros", num: null, pos: [], grade: "8th gr.", captain: false }
    ],
    rosterMore: "The rest of the co-op's 2026–27 roster will be added once it's posted.",
    past: [
      {
        season: "2025–26",
        record: "15–6",
        coach: "Chris LeBlanc",
        finish: "NEHL Champions",
        post: "Lost in a shootout at Malden Catholic in the Round of 32",
        allLeague: "Asuka Keough, Meredith Johnston", allStars: "Morgan Linskey, Ashley Freitas, Avery LeBlanc",
        awards: "Chris LeBlanc, NEHL Coach of the Year · Asuka Keough, Boston Globe All-Scholastic honorable mention · Ashley Freitas, MIAA Bruins Sportsmanship Award",
        photo: { src: "../images/teams/girls-hockey.jpg", caption: "Members of the 2025–26 Beverly/Danvers/Ipswich girls hockey team. Photo: Danvers High School Athletics" },
        games: [
          ["2025-12-13", 0, "Gloucester", "", "W", 7, 5, "Dorothy Talbot Rink"],
          ["2025-12-20", 1, "Peabody/Lynnfield/North Reading", "", "W", 3, 1, "Bourque Arena", "Asuka Keough scored twice."],
          ["2025-12-23", 1, "Medfield", "", "W", 4, 2, "Bourque Arena", "Zoie Abell broke a 2–2 tie in an upset of No. 13 Medfield."],
          ["2025-12-27", 1, "Wakefield", "", "W", 5, 2, "Bourque Arena", "Emily Tibbetts opened the scoring with an early goal."],
          ["2025-12-30", 0, "Wakefield", "", "L", 1, 2, "Stoneham Arena", "Olivia Raposa had a goal and an assist for Wakefield."],
          ["2026-01-03", 1, "Gloucester", "", "W", 5, 2, "Bourque Arena", "Five Panthers scored. Asuka Keough and Emily Tibbetts each had a goal and an assist, Zoie Abell had two assists, and Morgan Linskey, Meredith Johnston and Victoria Deleon had the other goals."],
          ["2026-01-07", 1, "Medford/Malden", "", "W", 4, 2, "Bourque Arena", "Avery LeBlanc's shorthanded goal in the second period was the winner. Meredith Johnston had a goal and an assist, Zoie Abell and Meghan Ryan also scored, and Asuka Keough had two assists."],
          ["2026-01-10", 1, "Newburyport", "", "W", 10, 1, "Bourque Arena"],
          ["2026-01-14", 0, "Winthrop", "", "L", 1, 2, "Larsen Rink", "Avery LeBlanc tied it with 6:10 left, but Winthrop scored two minutes later. Avery Mason made 21 saves."],
          ["2026-01-17", 0, "Masconomet", "", "W", 4, 2, "Kasabuski Arena", "Zoie Abell scored twice and Avery LeBlanc had two assists."],
          [
            "2026-01-19",
            0,
            "Winchester",
            "",
            "L",
            0,
            3,
            "O'Brien Arena",
            "Riley Pimentel had the shutout for Winchester."
          ],
          ["2026-01-22", 1, "Andover", "", "W", 5, 2, "Bourque Arena", "The co-op's first win in the Colleen Ritzer Memorial Game in five years. Asuka Keough had two goals and two assists, Avery LeBlanc four assists, and Meredith Johnston two goals and an assist. Ashley Freitas also scored."],
          [
            "2026-01-24",
            0,
            "Peabody/Lynnfield/North Reading",
            "",
            "W",
            2,
            0,
            "McVann-O'Keefe Rink",
            "Asuka Keough scored both goals, each set up by Avery LeBlanc."
          ],
          ["2026-01-28", 0, "Medford/Malden", "", "W", 6, 0, "LoConte Rink", "Meredith Johnston had a hat trick in the first period. Asuka Keough had a goal and two assists, Avery LeBlanc had three assists, and Ashley Freitas and Aubrey Kelleher also scored. Avery Mason had her second straight shutout."],
          ["2026-01-31", 1, "Marblehead", "", "W", 6, 2, "Bourque Arena", "Meredith Johnston scored four times. Avery LeBlanc had a goal and an assist, Phoebe Allen also scored, and Asuka Keough had two assists."],
          ["2026-02-03", 1, "Stoneham/Wilmington", "", "W", 6, 1, "Bourque Arena", "Senior Night. Meredith Johnston had a hat trick for the third straight game, and Zoie Abell and Mia Dugdale also scored."],
          ["2026-02-07", 0, "Newburyport", "", "W", 4, 2, "Graf Rink"],
          ["2026-02-11", 1, "Winthrop", "", "W", 7, 1, "Bourque Arena", "The co-op scored the last seven goals to clinch its first league title in nine years. Asuka Keough had a hat trick and two assists, and Avery LeBlanc, Meredith Johnston, Haylee Freeman and Morgan Linskey also scored."],
          ["2026-02-14", 0, "Melrose", "", "L", 3, 4, "Flynn Memorial Rink", "Grace Doyle had a hat trick for Melrose."],
          ["2026-02-16", 0, "Woburn", "", "L", 1, 3, "O'Brien Arena", "Asuka Keough scored in the last minute, and Avery Mason made 24 saves."],
          [
            "2026-02-26",
            0,
            "Malden Catholic",
            "MIAA tournament",
            "L",
            2,
            3,
            "Round of 32 · Shootout · Kasabuski Arena",
            "A first-round game with three scoreless overtimes before Malden Catholic won the shootout 2–0. The Lancers had tied it with 2:07 left in the third."
          ]
        ],
        note: "",
        keyPlayers: [
          { name: "Asuka Keough", grade: "Jr.", note: "NEHL All-Conference. Her hat trick against Winthrop clinched the league title." },
          { name: "Avery LeBlanc", grade: "So.", note: "NEHL All-Star and the playmaker, with four assists against Andover." },
          { name: "Meredith Johnston", grade: "Sr.", note: "NEHL All-Conference. A first-period hat trick at Medford." },
          { name: "Zoie Abell", note: "Broke a 2–2 tie in the upset of No. 13 Medfield." },
          { name: "Ashley Freitas", note: "NEHL All-Star and the MIAA Bruins Sportsmanship Award. 3 goals and 10 assists." }
        ]
      },
      {
        season: "2024–25",
        record: "8–13",
        coach: "Kristen McCarthy",
        post: "Division 2 Round of 32 as the No. 28 seed: lost 9–2 at No. 5 Burlington/Central Catholic",
        games: [
          [
            "2024-12-12",
            0,
            "Central Catholic",
            "",
            "L",
            2,
            4,
            "Breakaway Ice Center",
            "Lucy Irwin had two goals and an assist for Central Catholic."
          ],
          [
            "2024-12-21",
            1,
            "Gloucester",
            "",
            "L",
            4,
            5,
            "Overtime · Bourque Arena",
            "Meredith Johnston had two goals and an assist, and Meg Ryan had a goal and two assists. Gloucester tied it in the last minute and won it with 22 seconds left in overtime."
          ],
          [
            "2024-12-23",
            0,
            "Billerica/Chelmsford",
            "",
            "L",
            2,
            8,
            "Hallenborg Memorial Pavilion",
            "Giovanna Gulinello had a hat trick for Billerica/Chelmsford."
          ],
          [
            "2024-12-27",
            0,
            "Andover",
            "",
            "L",
            3,
            7,
            "Breakaway Ice Center",
            "The Colleen Ritzer Memorial Game. Meredith Johnston scored twice, and Victoria Willington made 26 saves."
          ],
          ["2024-12-30", 0, "Peabody/Lynnfield/North Reading", "", "L", 1, 5, "McVann-O'Keefe Rink", "Avery LeBlanc scored in the third period, set up by Bradie Arnold and Caroline Horn, and Victoria Willington made 29 saves."],
          [
            "2025-01-01",
            0,
            "Plymouth",
            "",
            "L",
            3,
            6,
            "Armstrong Arena",
            "Jordan Berry scored twice for Plymouth."
          ],
          ["2025-01-04", 0, "Gloucester", "", "W", 3, 1, "Dorothy Talbot Rink", "The first win of the season. Meredith Johnston broke a 1–1 tie with 6:55 left for her second goal, and Emily Tibbetts added her first varsity goal. Meg Ryan had two assists, and Victoria Willington made 20 saves."],
          [
            "2025-01-08",
            1,
            "Medford/Malden",
            "",
            "W",
            3,
            0,
            "Bourque Arena",
            "Meredith Johnston had a hat trick, and Victoria Willington had her first shutout of the season."
          ],
          ["2025-01-11", 0, "Masconomet", "", "W", 8, 1, "Valley Forum, Haverhill"],
          [
            "2025-01-15",
            1,
            "Winthrop",
            "",
            "L",
            1,
            9,
            "Bourque Arena",
            "Amelia Spencer, Talia Martucci and Angie Coscia each scored twice for Winthrop."
          ],
          ["2025-01-18", 1, "Masconomet", "", "W", 3, 1, "Bourque Arena", "Meredith Johnston scored twice and Bradie Arnold had two assists."],
          [
            "2025-01-22",
            0,
            "Newburyport",
            "",
            "L",
            5,
            6,
            "Graf Rink",
            "Olivia Wilson had two goals and two assists for Newburyport."
          ],
          ["2025-01-25", 1, "Peabody/Lynnfield/North Reading", "", "L", 0, 3, "Bourque Arena"],
          ["2025-01-29", 0, "Medford/Malden", "", "L", 1, 2, "LoConte Rink", "Alessandra Madarese had a goal and an assist for Medford/Malden."],
          ["2025-02-01", 0, "Marblehead", "", "W", 9, 3, "O'Keefe Center, Salem State", "Meredith Johnston and Bradie Arnold each had a hat trick."],
          ["2025-02-05", 1, "Melrose", "", "W", 4, 3, "Overtime · Bourque Arena", "Morgan Linskey won it in overtime on an end-to-end rush. Asuka Keough scored twice, the second to tie it with under four minutes left, and Meredith Johnston had her 20th of the season."],
          [
            "2025-02-08",
            1,
            "Newburyport",
            "",
            "W",
            5,
            3,
            "Bourque Arena",
            "Morgan Linskey scored twice. Ashley Freitas had a goal and three assists, and Meg Ryan and Asuka Keough also scored."
          ],
          ["2025-02-11", 0, "Winthrop", "", "L", 1, 6, "Larsen Rink"],
          [
            "2025-02-15",
            1,
            "Marblehead",
            "",
            "W",
            4,
            0,
            "Bourque Arena",
            "Asuka Keough had two goals and an assist, Sarah Belford had a goal and an assist, and Victoria Willington made 10 saves for the shutout."
          ],
          ["2025-02-20", 0, "Medfield", "", "L", 1, 5, "Bourque Arena"],
          [
            "2025-02-26",
            0,
            "Burlington/Central Catholic",
            "MIAA tournament",
            "L",
            2,
            9,
            "Round of 32 · Burlington Ice Palace",
            "Four Burlington players scored twice each in the first round of the state tournament."
          ]
        ],
        note: "",
        keyPlayers: [
          { name: "Meredith Johnston", grade: "Jr.", note: "At least 20 goals, with hat tricks against Medford and at Marblehead." },
          { name: "Bradie Arnold", note: "A hat trick in the 9–3 win at Marblehead." },
          { name: "Victoria Willington", grade: "Jr.", note: "In goal: shutouts of Medford and Marblehead." },
          { name: "Asuka Keough", grade: "So.", note: "27 points in the regular season, the most on the North Shore." },
          { name: "Morgan Linskey", note: "The overtime winner against Melrose." }
        ]
      },
      {
        season: "2023–24",
        record: "11–9–1",
        coach: "Matt Lampert",
        post: "Lost in the first round at Plymouth",
        games: [
          ["2023-12-09", 1, "Peabody/Lynnfield/North Reading", "", "L", 0, 4, "Bourque Arena"],
          ["2023-12-13", 0, "Newburyport", "", "W", 8, 0, "Graf Rink"],
          ["2023-12-16", 1, "Marblehead", "", "W", 6, 1, "Bourque Arena"],
          ["2023-12-20", 0, "Medford/Malden", "", "W", 5, 2, "LoConte Rink"],
          ["2023-12-23", 0, "Tewksbury/Methuen", "", "L", 0, 2, "Methuen High School Rink", "Both goals came on the power play. Megan McGinnity made 21 saves."],
          ["2023-12-27", 0, "Shawsheen/Bedford/Lowell", "", "W", 5, 3, "Hallenborg Memorial Pavilion"],
          ["2023-12-30", 0, "Pope Francis", "", "L", 1, 5, "Amelia Park Rink"],
          ["2024-01-06", 0, "Gloucester", "", "W", 5, 4, "Dorothy Talbot Rink", "Captain Halle Greenleaf broke a 4–4 tie on a rebound with 1:04 left."],
          ["2024-01-07", 1, "Masconomet", "", "W", 4, 1, "Bourque Arena", "Freshman Clara Cary had her first hat trick, all on the power play. Halle Greenleaf had a goal and two assists, and Morgan Linskey had three assists."],
          ["2024-01-20", 1, "Winthrop", "", "T", 2, 2, "Overtime · Bourque Arena"],
          ["2024-01-24", 1, "Shawsheen/Bedford/Lowell", "", "L", 2, 4, "Bourque Arena"],
          ["2024-01-27", 0, "Peabody/Lynnfield/North Reading", "", "L", 2, 5, "McVann-O'Keefe Rink"],
          ["2024-01-31", 1, "Newburyport", "", "W", 5, 1, "Bourque Arena"],
          ["2024-02-03", 0, "Marblehead", "", "W", 5, 0, "Rockett Arena", "Victoria Willington had a shutout in her first varsity start. Halle Greenleaf had two goals and an assist, Morgan Linskey scored twice, and Clara Cary had the other."],
          ["2024-02-07", 1, "Medford/Malden", "", "W", 7, 0, "Bourque Arena"],
          ["2024-02-10", 0, "Masconomet", "", "W", 3, 1, "Valley Forum, Haverhill", "Meredith Johnston had a hat trick, with two in the third period to break a 1–1 tie."],
          ["2024-02-11", 1, "Andover", "", "L", 0, 3, "Bourque Arena"],
          ["2024-02-14", 1, "Gloucester", "", "W", 4, 2, "Bourque Arena"],
          ["2024-02-17", 0, "St. Mary's", "", "L", 2, 6, "Connery Memorial Arena"],
          ["2024-02-21", 0, "Winthrop", "", "L", 2, 4, "Larsen Rink"],
          ["2024-02-29", 0, "Plymouth", "MIAA tournament", "L", 1, 3, "First round · Gallo Arena"]
        ],
        awards: "Salem News all-stars: Halle Greenleaf, Meredith Johnston"
      }
    ],
    historyIntro: "A three-town team since 2005: seven straight state tournaments from 2011 to 2017, No. 2 seeds in Division 1 three times, the Northeast Hockey League title in 2026 and five more straight tournament trips.",
    historyNote: "In the season records, a shootout counts as a loss.",
    seasonsLabel: "on file",
    recordsNote: "A season is listed by the year it ended. Blank cells are details not on file.",
    honorsNote: "Captains aren't on file for these seasons.",
    historyTile: ["State tournament", "12 trips", "2011 to 2017 and 2022 to 2026"],
    banners: [{ year: 2026, label: "Northeast Hockey League Champions" }],
    necTitles: [],
    legendsNote: "Scorers and league MVPs from the three-town team.",
    legends: [
      {
        name: "Caitlin McBride",
        role: "Defense · Captain 2015 · Danvers",
        bio: "The Northeastern Conference Player of the Year in 2014–15 and the first North Shore defenseman to reach 100 career points. McBride finished with 121, then played softball at Merrimack.",
        tags: ["121 career points", "NEC Player of the Year"]
      },
      {
        name: "McKinley Karpa",
        role: "Forward · 2015–2017 · Ipswich",
        bio: "Put up 155 points in three seasons, 84 of them goals, and was a Boston Globe All-Scholastic. In 2016–17 Karpa and linemate Izzy Primack each finished with 73 points as the Panthers went 17–2–3.",
        tags: ["155 career points", "84 goals", "Globe All-Scholastic"]
      },
      {
        name: "Kristen McCarthy",
        role: "Forward · Class of 2016 · Danvers",
        bio: "Finished with 154 career points and came back as an assistant, then as head coach in 2024–25. McCarthy was also the conference's field hockey Player of the Year for Danvers in 2015.",
        tags: ["154 career points", "Head coach 2024–25"]
      },
      {
        name: "Nicole Woods",
        role: "Forward · Captain 2014 · Beverly",
        bio: "Set the program's season record with 46 points as a junior, then had 70 as a senior, a North Shore record at the time, and passed the program's career mark of 116 that January. Woods went on to play field hockey at Louisville and for the U.S. national team.",
        tags: ["70 points in 2013–14", "U.S. field hockey team"]
      },
      {
        name: "Izzy Primack",
        role: "Forward · Captain 2017 · Ipswich",
        bio: "In 2016–17 Primack had 34 goals and 39 assists, and the 73 points matched linemate McKinley Karpa for the North Shore record.",
        tags: ["73 points in 2016–17"]
      }
    ],
    seasons: [
      [2026, 15, 6, 0, "Chris LeBlanc", "NEHL Champions (10–1)", "Round of 32 (lost in a shootout at Malden Catholic)"],
      [2025, 8, 13, 0, "Kristen McCarthy", "5–7", "Division 2 Round of 32 as the No. 28 seed: lost 9–2 at No. 5 Burlington/Central Catholic"],
      [2024, 11, 9, 1, "Matt Lampert", "11–4–1", "First round (lost 3–1 at Plymouth)"],
      [2023, 10, 10, 2, "Matt Lampert", "10–4–1", "Division 1 Round of 32 as the No. 23 seed: lost 2–1 at No. 10 Arlington"],
      [2022, 9, 9, 2, "Matt Lampert", "", "Division 1 Round of 32 as the No. 30 seed: lost 7–2 at No. 3 Notre Dame Academy (Hingham)"],
      [2021, 5, 9, 1, "Danielle Finocchiaro", "", ""],
      [2020, 6, 12, 2, "Danielle Finocchiaro", "3–7", ""],
      [2019, 6, 13, 0, "Danielle Finocchiaro", "2–9", ""],
      [2018, 4, 15, 1, "Brian Seabury", "3–6–1", ""],
      [2017, 17, 2, 3, "Brian Seabury", "9–1–1", "Division 1 first round as the No. 2 seed: lost to No. 18 Masconomet in a shootout"],
      [2016, 17, 6, 1, "Brian Seabury", "", "Division 1 quarterfinals as the No. 7 seed: beat No. 10 Arlington 4–1, lost 5–0 to No. 2 Austin Prep"],
      [2015, 14, 6, 1, "Brian Seabury", "", "Division 1 quarterfinals as the No. 9 seed: beat No. 8 Haverhill/North Andover 3–1, lost 3–0 at No. 1 Reading"],
      [2014, 18, 3, 2, "Brian Seabury", "", "Division 1 quarterfinals as the No. 2 seed: beat No. 18 Hingham 3–2, lost 2–0 to No. 10 Austin Prep"],
      [2013, 17, 3, 2, "Brian Seabury", "", "Division 1 quarterfinals as the No. 2 seed: beat No. 18 Medford 8–1, lost 4–0 to No. 7 Arlington Catholic"],
      [2012, 10, 9, 2, "", "", "Division 1 preliminary round as the No. 21 seed: lost 4–1 to No. 12 Lexington"],
      [2011, 13, 8, 0, "", "", "Division 1 preliminary round as the No. 16 seed: lost 4–3 to No. 17 Shrewsbury in a shootout"]
    ],
    honors: [{ year: 2026, captains: "", allLeague: "Asuka Keough, Meredith Johnston", note: "NEHL All-Stars: Morgan Linskey, Ashley Freitas, Avery LeBlanc; Chris LeBlanc, NEHL Coach of the Year; Asuka Keough, Boston Globe All-Scholastic honorable mention; Ashley Freitas, MIAA Bruins Sportsmanship Award." }, { year: 2024, captains: "", allLeague: "", note: "Salem News all-stars: Halle Greenleaf, Meredith Johnston" }, { year: 2023, captains: "Sadie Papamechail, Shea Nemeskal", allLeague: "", note: "" }],
    milestones: [
      { year: "2005", text: "The co-operative girls hockey program begins play, bringing together players from Danvers, Beverly and Ipswich, with Fiona Rice as its first coach." },
      { year: "2012", text: "Brian Seabury takes over. In six seasons his teams go 87–35–10 and win four league titles." },
      { year: "2013", text: "A 16–2–2 regular season earns the No. 2 seed in Division 1; the Panthers beat Medford 8–1 before falling to Arlington Catholic in the quarterfinals." },
      { year: "2014", text: "No. 2 seed again at 17–2–2, and an 18–3–2 finish, the most wins on file, with 115 goals." },
      { year: "2015", text: "Defenseman Caitlin McBride of Danvers is the Northeastern Conference Player of the Year and passes 100 career points." },
      { year: "2017", text: "17–1–3 in the regular season and a third No. 2 seed, before Masconomet wins a first-round shootout. It closes seven straight state tournament trips." },
      { year: "2021", text: "Matt Lampert, a Beverly High hockey alum who had coached goalies and assisted the three coaches before him, becomes the program's fourth head coach." },
      { year: "2022", text: "Back in the state tournament for the first time in five seasons, in Division 1." },
      { year: "2024", text: "An 11–9–1 season and a trip to the state tournament, ending in the first round at Plymouth." },
      { year: "2025", text: "Back in the state tournament despite an 8–13 record, with a Round of 32 game at Burlington/Central Catholic." },
      { year: "2026", text: "A 15–6 season and the Northeast Hockey League championship, won as Dunn Division champions. Chris LeBlanc is the league's Coach of the Year, Asuka Keough and Meredith Johnston are All-Conference, and Ashley Freitas wins the MIAA Bruins Sportsmanship Award." }
    ],
    follow: [
      { kind: "Schedule", title: "MyHockeyLive", text: "The co-op team's schedule, scores and standings.", url: "https://www.myhockeylive.com/miaa/teams/4397-beverly-danvers-ipswich", go: "MyHockeyLive" },
      { kind: "School", title: "Team page", text: "Program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/girls-hockey/", go: "danverspublicschools.org" },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [],
    photos: [],
    returning: [
      { name: "Asuka Keough", grade: "Sr.", note: "NEHL All-Conference and a Boston Globe All-Scholastic honorable mention last winter, with at least 11 goals and 7 assists and a hat trick in the league-title win over Winthrop." },
      { name: "Avery LeBlanc", grade: "Jr.", note: "NEHL All-Star last winter, with at least 11 assists, four of them against Andover." },
      { name: "Emily Tibbetts", grade: "Sr.", note: "Scored against Wakefield/Wilmington and Gloucester last winter, with an assist against Gloucester." }
    ],
    returningTitle: "Returning Panthers to watch",
    division: "MIAA Division 1"
  }
};
