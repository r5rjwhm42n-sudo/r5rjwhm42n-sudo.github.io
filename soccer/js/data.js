/* =====================================================================
   DANVERS FALCONS SOCCER — SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   The site covers both varsity teams. Everything for the girls lives in
   TEAMS.girls and everything for the boys in TEAMS.boys; the Boys / Girls
   switch at the top of every page picks which one is shown.
   Anything set to null (or left as an empty list) is simply left
   off the site until it is known.
   ===================================================================== */

const SEASON = 2026;
const DEFAULT_TEAM = "girls";   // which team a first-time visitor sees: "girls" or "boys"

const SCHOOL = {
  school: "Danvers High School",
  name: "Danvers Falcons",
  location: "Danvers, MA",
  conference: "Northeastern Conference",
  stadium: "Dr. Deering Stadium",
  address: "60 Cabot Road, Danvers, MA 01923",
  athletics: "https://www.danversfalconsathletics.com/"
};

const HUDL_ORG = "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/";
const HOME = "Dr. Deering Stadium, Danvers";
const MORSE = "Morse Field, Danvers";

/* ---------------------------------------------------------------------
   HOW A GAME IS WRITTEN (same for both teams)
   result:   "W" | "L" | "T" | null (null = not played yet)
   us / them: final score        home: true | false
   league:   true for Northeastern Conference opponents
   scrimmage: true = scrimmage (listed, but left out of the record)
   cancelled: true = called off (kept on the schedule, left out of the record)
   postseason: true for an MIAA state tournament game; round names it ("Round of 32",
             "Round of 16", "Quarterfinals", "Semifinals", "State final", or
             "Preliminary") and it is listed as "MIAA <round>" instead of NEC / Non-league
   dateTbd:  true until the MIAA sets the day: date then only places the game in the
             list and dates (the round's days, e.g. "Nov 6–7") is shown instead
   timeTbd:  true when the day is set but the start time isn't
   halves:   { us:[1st,2nd], them:[1st,2nd] }  (optional)
   scorers:  [ [player, goals], ... ]    assists: [ [player, assists], ... ]
   shutout:  [ goalkeeper(s) who kept the clean sheet ]
   plays:    goal-by-goal summary, when it is known (optional)
   standouts: players the game recap singled out
   video:    link to the Hudl game recap (optional)
   replay:   link to the full-game replay (optional) — Hudl, or another school's or
             town's stream on YouTube or the NFHS Network
   replayBy: who carries a replay that isn't on Hudl, e.g. "DCAT (YouTube)" (optional)

   Player goals, assists, shutouts and game logs on the Stats page are
   added up from these lists, so a result only has to be typed in once.
   --------------------------------------------------------------------- */

const GIRLS_HUDL = HUDL_ORG + "752826/girls-varsity-soccer";
const GIRLS_WATCH = GIRLS_HUDL + "/watch?ot=TEAM&oi=752826&hr=";
const GIRLS_MP = "https://www.maxpreps.com/ma/soccer/girls/match/";
const X = "https://x.com/GirlsDanvers/status/";   // the team's own posts on X

const BOYS_HUDL = HUDL_ORG + "752825/boys-varsity-soccer";
const BOYS_WATCH = BOYS_HUDL + "/watch?ot=TEAM&oi=752825&hr=";
const BOYS_MP = "https://www.maxpreps.com/ma/danvers/danvers-falcons/soccer/schedule/";

/* DCAT (Danvers Community Access Television) full games on YouTube: free to watch */
const DCAT = "https://www.youtube.com/watch?v=";

const TEAMS = {

  /* ===================================================================
     GIRLS
     =================================================================== */
  girls: {
    label: "Girls Soccer",
    short: "Girls",
    division: "MIAA Division 2",
    ranking: { rank: 19, of: 63, asOf: "Nov. 3" },   // MIAA power ranking within the division
    /* MIAA state tournament bracket: null until the MIAA posts it (Thu., Nov. 5, 1 p.m.) at
       https://www.miaa.net/miaa-girls-soccer-2026-division-2-state-tournament
       Then fill it in from that page and the hub's State Tournament section draws it:
         url:   that bracket page
         seeds: every team in seed order, No. 1 first, as the page's SEEDS line lists them
         games: one entry per game, named by the two seeds in it, with the score in the same order:
                { seeds: [3, 14], score: [28, 7], date: "2026-11-06T19:00", site: "Morse Field, Danvers" }
                note: "OT", "2OT" or "PKs 4–3" (optional) · winner: the winning seed, only when the score is tied
       Add each game once it's set (date and site) and its score once it's played. */
    bracket: {
      url: "https://www.miaa.net/miaa-girls-soccer-2026-division-2-state-tournament",
      seeds: ["Duxbury", "Hingham", "King Philip Regional", "Masconomet", "Oliver Ames", "Milton",
              "Notre Dame (Hingham)", "Whitman-Hanson", "Grafton", "Minnechaug", "Sharon", "Newburyport",
              "Silver Lake Regional", "Westwood", "Wayland", "Marblehead", "Northampton", "Holliston",
              "Danvers", "Somerset Berkley", "Burlington", "North Quincy", "Walpole", "Marshfield",
              "Melrose", "North Attleborough", "Billerica Memorial", "Canton", "Mansfield",
              "Nashoba Regional", "Longmeadow", "Stoughton", "Archbishop Williams", "Shepherd Hill Regional",
              "Dartmouth", "Middleborough", "Somerville", "Bristol-Plymouth RVT", "Diman RVT", "Malden",
              "Chelsea"],
      games: [
        { seeds: [27, 38], score: [2, 3], date: "2026-11-06T15:30", site: "Billerica Memorial High School, Billerica" },
        { seeds: [31, 34], score: [0, 1], date: "2026-11-07T11:30", site: "Longmeadow High School, Longmeadow" },
        { seeds: [32, 33], score: [1, 0], date: "2026-11-07T14:00", site: "Stoughton High School, Stoughton" },
        { seeds: [24, 41], score: [10, 0], date: "2026-11-07T14:00", site: "Marshfield High School, Marshfield" },
        { seeds: [26, 39], score: [3, 0], date: "2026-11-07T14:30", site: "North Attleborough High School, North Attleborough" },
        { seeds: [28, 37], score: [3, 2], date: "2026-11-07T16:30", site: "Canton High School, Canton" },
        { seeds: [30, 35], score: [2, 0], date: "2026-11-07T16:30", site: "Nashoba Regional High School, Bolton" },
        { seeds: [29, 36], score: [2, 0], date: "2026-11-07T17:30", site: "Mansfield High School, Mansfield" },
        { seeds: [25, 40], score: [8, 0], date: "2026-11-07T19:30", site: "Fred Green Field, Melrose" },
        { seeds: [16, 17], score: [0, 1], date: "2026-11-08T15:00", site: "Marblehead High School, Marblehead" },
        { seeds: [14, 19], score: [1, 0], date: "2026-11-09T18:00", site: "Westwood High School, Westwood" },
        { seeds: [15, 18], score: [0, 1], date: "2026-11-10T18:00", site: "Wayland High School, Wayland" },
        { seeds: [13, 20], score: [4, 1], date: "2026-11-10T18:00", site: "Silver Lake Regional High School, Kingston" },
        { seeds: [11, 22], score: [1, 0], date: "2026-11-10T16:00", site: "Sharon High School, Sharon" },
        { seeds: [6, 38], score: [3, 2], date: "2026-11-08T17:30", site: "Milton High School, Milton" },
        { seeds: [12, 21], score: [2, 0], date: "2026-11-09T18:00", site: "Newburyport High School, Newburyport" },
        { seeds: [10, 23], score: [2, 0], date: "2026-11-09T19:00", site: "Minnechaug Regional High School, Wilbraham" },
        { seeds: [4, 29], score: [5, 0], date: "2026-11-09T14:00", site: "Masconomet Regional High School, Boxford" },
        { seeds: [5, 28], score: [1, 0], date: "2026-11-09T16:30", site: "Oliver Ames High School, North Easton" },
        { seeds: [1, 32], score: [3, 0], date: "2026-11-09T18:00", site: "Duxbury High School, Duxbury" },
        { seeds: [2, 34], score: [8, 0], date: "2026-11-09T18:00", site: "Hingham High School, Hingham" },
        { seeds: [3, 30], score: [5, 0], date: "2026-11-09T18:00", site: "King Philip Regional High School, Wrentham" },
        { seeds: [8, 25], score: [2, 1], date: "2026-11-09T18:00", site: "Whitman-Hanson Regional High School, Whitman" },
        { seeds: [7, 26], score: [2, 0], date: "2026-11-10T16:00", site: "Notre Dame Academy, Hingham" },
        { seeds: [9, 24], score: [3, 2], date: "2026-11-10T18:00", site: "Grafton High School, Grafton" },
        { seeds: [1, 17], score: [4, 0], date: "2026-11-11T16:30", site: "Duxbury High School, Duxbury" },
        { seeds: [3, 14], score: [4, 1], date: "2026-11-12T18:00", site: "King Philip Regional High School, Wrentham" },
        { seeds: [8, 9], score: [2, 1], date: "2026-11-12T18:00", site: "Whitman-Hanson Regional High School, Whitman" },
        { seeds: [4, 13], score: [6, 0], date: "2026-11-12T14:00", site: "Masconomet Regional High School, Boxford" },
        { seeds: [5, 12], score: [2, 0], date: "2026-11-11T19:15", site: "Oliver Ames High School, North Easton" },
        { seeds: [2, 18], score: [7, 0], date: "2026-11-12T18:00", site: "Hingham High School, Hingham" },
        { seeds: [7, 10], score: [1, 0], date: "2026-11-12T17:00" },
        { seeds: [6, 11], score: [1, 0], date: "2026-11-12T17:30", site: "Milton High School, Milton" },
        { seeds: [1, 8], score: [3, 0], date: "2026-11-14T13:00", site: "Duxbury High School, Duxbury" },
        { seeds: [4, 5], score: [1, 0], date: "2026-11-15T14:45", site: "Danvers High School, Danvers" },
        { seeds: [2, 7], score: [1, 0], date: "2026-11-15T16:00", site: "Hingham High School, Hingham" },
        { seeds: [3, 6], score: [2, 3], date: "2026-11-14T16:00", site: "King Philip Regional High School, Wrentham" },
        { seeds: [1, 4], score: [5, 0], date: "2026-11-17T18:00", site: "Hormel Stadium, Medford" },
        { seeds: [2, 6], score: [5, 2], date: "2026-11-17T19:00", site: "Scituate High School, Scituate" },
        { seeds: [1, 2], score: [1, 0], date: "2026-11-21T12:15", site: "Worcester State University, Worcester" }
      ]
    },
    headCoach: "Jimmy Hinchion",
    coachNote: "28th season · 425th career win on Oct. 21, 2026",
    assistants: ["Ashley Gawrys", "Shawn Hills", "Taylor Orlando", "Emma Hatch (JV)"],
    links: {
      hudl: GIRLS_HUDL,
      hudlVideo: HUDL_ORG + "752826/video",
      maxpreps: "https://www.maxpreps.com/ma/danvers/danvers-falcons/soccer/girls/fall/schedule/",
      arbiter: "https://www.arbiterlive.com/Teams/Schedule/5746365?activeEntityId=5538",
      school: "https://danverspublicschools.org/dhs/athletics/girls-soccer/",
      recordBook: "https://docs.google.com/spreadsheets/d/1aEta7OUlu2jtN1_9Fnpnbcnx-u_ATxXd1bkvDhLocrY/edit?gid=1756060361"
    },

    statsAsOf: "Through 17 games (Oct. 26, 2026)",

    schedule: [
      /* Scrimmages — listed on the school's schedule, not counted in the record */
      { id: 101, date: "2026-08-27T18:00", opponent: "Medford", mascot: "Mustangs", home: false, league: false, site: "Medford High School, Medford",
        scrimmage: true, result: "T", us: 0, them: 0, notes: [] },
      { id: 102, date: "2026-08-28T09:30", opponent: "Pingree", mascot: "Highlanders", home: false, league: false, site: "Pingree School, South Hamilton",
        scrimmage: true, result: null, notes: [] },
      { id: 103, date: "2026-08-31T16:00", opponent: "Arlington", mascot: "Spy Ponders", home: false, league: false, site: "Peirce Field, Arlington",
        scrimmage: true, result: null, notes: [] },
      { id: 104, date: "2026-09-01T16:00", opponent: "Weston", mascot: "Wildcats", home: false, league: false, site: "Weston High School, Weston",
        scrimmage: true, result: null, notes: [] },
      { id: 105, date: "2026-09-02T16:00", opponent: "Lynnfield", mascot: "Pioneers", home: false, league: false, site: "Lynnfield High School, Lynnfield",
        scrimmage: true, result: null, notes: [] },

      { id: 1, date: "2026-09-08T18:30", opponent: "Marblehead", mascot: "Magicians", home: true, league: true, site: HOME,
        replay: "https://www.youtube.com/watch?v=nmokQ5llhEA", replayBy: "DCAT (YouTube)",
        result: "T", us: 2, them: 2,
        halves: { us: [2, 0], them: [2, 0] },
        summary: "The Falcons twice came back from a goal down in the first half of the season opener but couldn't find a winner despite a 20–7 edge in shots. Mia St. Pierre scored from a tough angle and Emma Sutherland got the second equalizer.",
        scorers: [["Mia St. Pierre", 1], ["Emma Sutherland", 1]],
        assists: [["Cassidy Randall", 1]],
        plays: [
          { when: "1st half", play: "Mia St. Pierre, from a tough angle", score: null },
          { when: "1st half", play: "Emma Sutherland (Cassidy Randall)", score: "2–2" }
        ],
        standouts: ["Ali Doucette", "Kaia Glover"],
        notes: ["Danvers outshot Marblehead 20–7", "Mia St. Pierre's first varsity goal"],
        sources: [
          { label: "Salem News roundup, Sept. 9", url: null },
          { label: "Danvers Girls Soccer on X", url: X + "2097495320779190281" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-marblehead/9-8-2026/?c=77568c4d-2f22-425e-bcaf-b91fb7e630f0" }
        ] },

      { id: 2, date: "2026-09-14T16:30", opponent: "Winthrop", mascot: "Vikings", home: true, league: true, site: HOME,
        replay: "https://www.youtube.com/watch?v=_R8wSeXgP0c", replayBy: "DCAT (YouTube)",
        result: "W", us: 9, them: 1,
        halves: { us: [5, 4], them: [0, 1] },
        summary: "Mia St. Pierre and Rylee Sullivan both had hat tricks, and Emma Sutherland added two goals and two assists as Danvers rolled to its first win.",
        scorers: [["Mia St. Pierre", 3], ["Rylee Sullivan", 3], ["Emma Sutherland", 2], ["Maddie Hanas", 1]],
        assists: [["Emma Sutherland", 2], ["Kaitlyn Rosa", 2], ["Ella Cangiano", 1], ["Maggie Lamar", 1]],
        standouts: ["Kaitlyn Rosa"],
        notes: [],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWFhNzAyYmIxMGQ0NDkwYzAxMzM4YTc%3D",
        sources: [
          { label: "Salem News roundup, Sept. 14", url: null },
          { label: "Danvers Girls Soccer on X", url: X + "2099625700567191902" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-winthrop/9-14-2026/?c=c9b7185f-d18f-4681-93af-2a5f7ca18fb2" }
        ] },

      { id: 3, date: "2026-09-16T16:00", opponent: "Beverly", mascot: "Panthers", home: false, league: true, site: "Beverly High School, Beverly",
        result: "L", us: 2, them: 3,
        halves: null,
        summary: "Rylee Sullivan scored both Danvers goals and the Falcons led 2–1, but Beverly came back to win by a goal. Taylor Landry played well in goal.",
        scorers: [["Rylee Sullivan", 2]],
        assists: [],
        standouts: ["Taylor Landry"],
        notes: ["Danvers led 2–1 before Beverly scored twice", "Kenzie Pouliot scored all three Beverly goals, each set up by Olivia Anketell"],
        replay: "https://www.youtube.com/watch?v=o0mQX36BWUY", replayBy: "BevCam (YouTube)",
        sources: [
          { label: "Salem News Athlete of the Week, Sept. 23", url: null },
          { label: "Danvers Girls Soccer on X", url: X + "2100354234021511653" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/beverly-vs-danvers/9-16-2026/?c=9db0d860-ee7f-47a9-b656-b39ae5e6c2e8" }
        ] },

      { id: 4, date: "2026-09-18T18:30", opponent: "North Reading", mascot: "Hornets", home: true, league: false, site: MORSE,
        result: "W", us: 2, them: 1,
        halves: null,
        summary: "Emma Sutherland set up Rylee Sullivan's sixth goal of the season and then scored the go-ahead goal herself in a non-league win on Danvers Youth Soccer Night.",
        scorers: [["Rylee Sullivan", 1], ["Emma Sutherland", 1]],
        assists: [["Emma Sutherland", 1], ["Mia St. Pierre", 1]],
        plays: [
          { when: "—", play: "Rylee Sullivan (Emma Sutherland)", score: null },
          { when: "—", play: "Emma Sutherland (Mia St. Pierre), go-ahead goal", score: null }
        ],
        standouts: ["Kaitlyn Rosa", "Maddie Hanas", "Ali Doucette", "Maggie Lamar"],
        notes: ["Danvers Youth Soccer Night"],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWIwNDJhZmIyNjk2MThmNzk3NWRhZjc%3D",
        replay: "https://www.youtube.com/watch?v=bhQR4vFNPQ8", replayBy: "DCAT (YouTube)",
        sources: [
          { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=bhQR4vFNPQ8" },
          { label: "Salem News roundup", url: "https://www.salemnews.com/sports/fridays-area-roundup-sutherland-nets-the-game-winner-for-danvers-girls-soccer/article_c44299e5-4c84-4466-8763-1a39f5668cb5.html" },
          { label: "Danvers Girls Soccer on X", url: X + "2101104164214653233" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-north-reading/9-18-2026/?c=eb038759-92c2-41af-8598-df1887b3cd33" }
        ] },

      { id: 5, date: "2026-09-21T16:00", opponent: "Masconomet", mascot: "Chieftains", home: false, league: true, site: "Masconomet Regional, Boxford",
        result: "L", us: 1, them: 5,
        halves: null,
        summary: "A tough loss to a very talented Masconomet team. Mia St. Pierre scored a beautiful goal and played well in the middle of the field.",
        scorers: [["Mia St. Pierre", 1]],
        assists: [],
        standouts: ["Mia St. Pierre"],
        notes: ["Maggie and KiKi Blosser each scored twice for Masconomet"],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWJhMzZmYjU2NWUyYzcxNzI0MDM4YTA%3D",
        sources: [
          { label: "Danvers Girls Soccer on X", url: X + "2102154083750551992" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-masconomet-regional-boxford/9-21-2026/?c=ff57359e-31d3-4935-b469-31ea06c3b12f" }
        ] },

      { id: 6, date: "2026-09-23T17:30", opponent: "Saugus", mascot: "Sachems", home: true, league: true, site: HOME,
        result: "W", us: 6, them: 0,
        halves: { us: [3, 3], them: [0, 0] },
        summary: "Kaia Glover scored twice and Mia St. Pierre had a goal and two assists in a home shutout. Goalkeepers Taylor Landry and Stella Shairs shared the clean sheet.",
        scorers: [["Kaia Glover", 2], ["Mia St. Pierre", 1], ["Rylee Sullivan", 1], ["Maggie Lamar", 1], ["Emma Sutherland", 1]],
        assists: [["Mia St. Pierre", 2], ["Rylee Sullivan", 1], ["Maggie Lamar", 1]],
        shutout: ["Taylor Landry", "Stella Shairs"],
        standouts: ["Maddie Hanas", "Ali Doucette", "Ella Cangiano", "Scarlet Chung"],
        notes: [],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWI4MGRkZDU2NWUyYzcxNzIzMjhiZDg%3D",
        replay: "https://www.youtube.com/watch?v=R-3GeJAP7DM", replayBy: "DCAT (YouTube)",
        sources: [
          { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=R-3GeJAP7DM" },
          { label: "Salem News roundup, Sept. 23", url: null },
          { label: "Danvers Girls Soccer on X", url: X + "2102910796091015403" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-saugus/9-23-2026/?c=2d1e5f1b-b447-4004-a031-2bd7eb7b79bc" }
        ] },

      { id: 7, date: "2026-09-25T16:00", opponent: "Melrose", mascot: "Red Hawks", home: true, league: false, site: MORSE,
        result: "T", us: 1, them: 1,
        halves: { us: [0, 1], them: [1, 0] },
        summary: "Nine minutes into the second half, Mia St. Pierre took a feed from Emma Sutherland and scored the tying goal.",
        scorers: [["Mia St. Pierre", 1]],
        assists: [["Emma Sutherland", 1]],
        plays: [{ when: "49'", play: "Mia St. Pierre (Emma Sutherland)", score: "1–1" }],
        standouts: ["Maddie Hanas", "Ali Doucette", "Kaia Glover", "Maggie Lamar"],
        notes: [],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWJhMjE1NDRjMzdiZDk4OTFkMmVmMGI%3D",
        replay: "https://www.youtube.com/watch?v=iGa30ebj2pI", replayBy: "DCAT (YouTube)",
        sources: [
          { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=iGa30ebj2pI" },
          { label: "Salem News roundup, Sept. 25", url: null },
          { label: "Danvers Girls Soccer on X", url: X + "2103616918863454313" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-melrose-red-hawks/9-25-2026/?c=8aac035f-eba0-4dfe-b882-0b824e5775a6" }
        ] },

      { id: 8, date: "2026-09-28T16:00", opponent: "Peabody", mascot: "Tanners", home: false, league: true, site: "Peabody Veterans Memorial HS, Peabody",
        result: "W", us: 2, them: 1,
        halves: { us: [1, 1], them: [1, 0] },
        summary: "In a rain and wind storm, Rylee Sullivan tied it before halftime off an Emma Sutherland pass, then set up Mia St. Pierre's winner in the first minute of the second half as the Falcons stretched their unbeaten run to three.",
        scorers: [["Rylee Sullivan", 1], ["Mia St. Pierre", 1]],
        assists: [["Emma Sutherland", 1], ["Rylee Sullivan", 1]],
        plays: [
          { when: "1st half", play: "Rylee Sullivan (Emma Sutherland)", score: "1–1" },
          { when: "41'", play: "Mia St. Pierre (Rylee Sullivan)", score: "2–1" }
        ],
        standouts: ["Ali Doucette", "Maddie Hanas", "Maggie Lamar", "Raegan Cassidy", "Kaia Glover"],
        notes: [],
        replay: "https://fan.hudl.com/usa/ma/peabody/organization/31344/peabody-veterans-high-school/team/667971/girls-varsity-soccer/watch?b=QnJvYWRjYXN0NDQ1OTI4OA%3D%3D",
        sources: [
          { label: "Salem News roundup, Sept. 28", url: null },
          { label: "Danvers Girls Soccer on X", url: X + "2104697292322115833" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-peabody-veterans-memorial/9-28-2026/?c=63a0fedc-525d-4b84-9f4d-b7d311d18ad1" }
        ] },

      { id: 9, date: "2026-09-30T16:00", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, site: "Piper Field, Marblehead",
        replay: "https://www.youtube.com/watch?v=Nrstjq2EPbg", replayBy: "MHTV (YouTube)",
        result: "L", us: 0, them: 3,
        halves: null,
        summary: "Danvers carried the play early but fell behind and couldn't recover, getting shut out for the first time this fall.",
        scorers: [], assists: [],
        standouts: ["Maggie Lamar", "Kaia Glover", "Ali Doucette"],
        notes: ["Ainsley McDonald had a goal and two assists for Marblehead"],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWMwMTczOWI2NGUyMjliNmU1ZTI5YzA%3D",
        sources: [
          { label: "Salem News roundup, Sept. 30", url: null },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-marblehead/9-30-2026/?c=8e6be50c-9bc7-46f0-959b-b8a0740f4e91" }
        ] },

      { id: 10, date: "2026-10-02T16:00", opponent: "Bishop Fenwick", mascot: "Crusaders", home: false, league: false, site: "Donaldson Field, Peabody",
        replay: "https://www.youtube.com/watch?v=1kOguAwHM2o", replayBy: "Bishop Fenwick Athletics (YouTube)",
        result: "T", us: 2, them: 2,
        halves: null,
        summary: "Rylee Sullivan scored with five minutes left to earn a draw on the road. Emma Sutherland had put Danvers ahead in the 12th minute, and the Falcons held a big edge in shots on goal.",
        scorers: [["Emma Sutherland", 1], ["Rylee Sullivan", 1]],
        assists: [["Rylee Sullivan", 1]],
        plays: [
          { when: "12'", play: "Emma Sutherland (Rylee Sullivan)", score: "1–0" },
          { when: "75'", play: "Rylee Sullivan, penalty kick", score: "2–2" }
        ],
        standouts: ["Kaia Glover", "Ella Cangiano"],
        notes: [],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWMyNmY1Y2U1N2Q2YTZiOWI0OTRkYTk%3D",
        sources: [
          { label: "Salem News roundup, Oct. 2", url: null },
          { label: "Danvers Girls Soccer on X", url: X + "2106169059670892560" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/bishop-fenwick-peabody-vs-danvers/10-2-2026/?c=8aa9be7f-dea8-417a-b8bd-1bf0a17ff16f" }
        ] },

      { id: 11, date: "2026-10-05T16:30", opponent: "Swampscott", mascot: "Big Blue", home: false, league: true, site: "Blocksidge Field, Swampscott",
        result: "W", us: 3, them: 0,
        halves: { us: [1, 2], them: [0, 0] },
        summary: "In what coach Jimmy Hinchion called his team's best win of the season, Rylee Sullivan scored in the first half and Mia St. Pierre and Emma Sutherland added goals after the break. Taylor Landry earned the shutout in goal.",
        scorers: [["Rylee Sullivan", 1], ["Mia St. Pierre", 1], ["Emma Sutherland", 1]],
        assists: [["Rylee Sullivan", 2], ["Emma Sutherland", 1]],
        shutout: ["Taylor Landry"],
        plays: [
          { when: "1st half", play: "Rylee Sullivan (Emma Sutherland)", score: "1–0" },
          { when: "2nd half", play: "Mia St. Pierre (Rylee Sullivan)", score: "2–0" },
          { when: "2nd half", play: "Emma Sutherland (Rylee Sullivan)", score: "3–0" }
        ],
        standouts: ["Maddie Hanas", "Kaia Glover", "Maggie Lamar"],
        notes: [],
        replay: "https://www.youtube.com/watch?v=MopTJySYo0Y", replayBy: "Swampscott Big Blue Athletics (YouTube)",
        sources: [
          { label: "Salem News roundup, Oct. 5", url: null },
          { label: "Danvers Girls Soccer on X", url: X + "2107237857806922097" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-swampscott/10-5-2026/?c=02153da1-cb12-4eea-8264-ee710ab1bc7f" }
        ] },

      { id: 12, date: "2026-10-10T18:00", opponent: "Lynnfield", mascot: "Pioneers", home: true, league: false, site: HOME,
        result: "W", us: 4, them: 0,
        halves: { us: [2, 2], them: [0, 0] },
        summary: "In what coach Jimmy Hinchion called the team's most complete game of the season, Rylee Sullivan scored twice, Mia St. Pierre had a goal and an assist, and Taylor Landry kept another clean sheet.",
        scorers: [["Rylee Sullivan", 2], ["Mia St. Pierre", 1], ["Maggie Lamar", 1]],
        assists: [["Mia St. Pierre", 1], ["Emma Sutherland", 1], ["Sophia Blodgett", 1]],
        shutout: ["Taylor Landry"],
        notes: [],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWNkNDQzM2U0N2VmMzkwYmY3MjBhMzU%3D",
        sources: [{ label: "Salem News roundup, Oct. 11", url: null }, { label: "Danvers Girls Soccer on X", url: X + "2109079255401607219" }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-lynnfield/10-10-2026/?c=9a0b9792-d8c2-4784-bd1d-8e479647cbcd" }] },

      { id: 13, date: "2026-10-13T18:30", opponent: "Beverly", mascot: "Panthers", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 2,
        halves: { us: [0, 0], them: [0, 2] },
        summary: "Beverly scored twice in the second half to complete a season sweep. Danvers had its chances but couldn't crack the Panthers' defense, which posted its fourth straight shutout.",
        scorers: [], assists: [],
        standouts: ["Raegan Cassidy", "Ali Doucette"],
        notes: ["Jaydin Simpson and Genevieve Bilotti scored for Beverly"],
        video: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWQwYzg0YjkyMTNhY2YxMDlmN2RlNDU%3D",
        replay: "https://www.youtube.com/watch?v=SZZCZjfoMy0", replayBy: "DCAT (YouTube)",
        sources: [{ label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=SZZCZjfoMy0" }, { label: "Salem News roundup, Oct. 13", url: null }, { label: "Danvers Girls Soccer on X", url: X + "2110173343882342743" }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/beverly-vs-danvers/10-13-2026/?c=4bf97627-a495-4524-9478-f7862595213a" }] },

      { id: 14, date: "2026-10-17T15:00", opponent: "Andover", mascot: "Golden Warriors", home: false, league: false, site: "Lovely Stadium, Andover",
        result: "T", us: 1, them: 1,
        halves: null,
        summary: "Junior captain Maddie Hanas scored in the first half off a Rylee Sullivan assist, and the Falcons held on through a defensive second half for a road draw that moved them a step closer to the state tournament.",
        scorers: [["Maddie Hanas", 1]],
        assists: [["Rylee Sullivan", 1]],
        plays: [{ when: "1st half", play: "Maddie Hanas (Rylee Sullivan)", score: null }],
        standouts: ["Maggie Lamar", "Ella Cangiano"],
        notes: [],
        sources: [{ label: "Salem News roundup, Oct. 18", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/andover-vs-danvers/10-17-2026/?c=dd4ade73-c6a6-404f-acf2-8fe72ef72741" }] },

      { id: 15, date: "2026-10-19T16:30", opponent: "Salem", mascot: "Witches", home: false, league: true, site: "Bertram Field, Salem",
        result: "L", us: 1, them: 2,
        halves: { us: [0, 1], them: [1, 1] },
        summary: "Mia St. Pierre scored with eight minutes to go, but Danvers couldn't find the equalizer. A long-range strike by Jackie Fritz held up as the winner, and Salem beat Danvers for the first time in close to 20 years.",
        scorers: [["Mia St. Pierre", 1]],
        assists: [],
        plays: [{ when: "72'", play: "Mia St. Pierre", score: "1–2" }],
        notes: ["Salem's goalkeeper made 10 saves"],
        sources: [
          { label: "Salem News roundup, Oct. 19", url: null },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-salem/10-19-2026/?c=56ac466e-b500-4c56-b53d-0b6e3227390e" }
        ] },

      { id: 16, date: "2026-10-21T18:30", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: HOME,
        result: "W", us: 3, them: 2,
        halves: null,
        summary: "On Pink Out night, Rylee Sullivan, Emma Sutherland and Mia St. Pierre scored and the Falcons held a 3–2 lead through the last 15 minutes to beat Masconomet, a month after losing 5–1 in Boxford. The win clinched a state tournament berth for the 35th straight season and was coach Jimmy Hinchion's 425th career victory.",
        scorers: [["Rylee Sullivan", 1], ["Emma Sutherland", 1], ["Mia St. Pierre", 1]],
        assists: [["Rylee Sullivan", 1], ["Kaia Glover", 1], ["Ali Doucette", 1]],
        notes: [
          "Clinched a spot in the MIAA tournament for the 35th year in a row, which the team calls the longest streak in Eastern Mass.",
          "Jimmy Hinchion's 425th career win",
          "Pink Out game for Breast Cancer Awareness Month",
          "Masconomet came in 11–1–2 and won the first meeting 5–1 on Sept. 21"
        ],
        replay: "https://www.youtube.com/watch?v=ZvpHphV7LLA", replayBy: "DCAT (YouTube)",
        sources: [
          { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=ZvpHphV7LLA" },
          { label: "Danvers Girls Soccer on X", url: X + "2113068827408056577" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-masconomet-regional-boxford/10-21-2026/?c=b30f279d-1ca6-4537-9dd2-26ca53204cbf" }
        ] },
      { id: 17, date: "2026-10-26T18:30", opponent: "Peabody", mascot: "Tanners", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 1,
        halves: null,
        summary: "On Senior Night for Emma Sutherland, Taylor Landry and Ari Fajardo, Peabody scored the only goal to win 1–0 and split the season series.",
        scorers: [], assists: [],
        notes: [
          "Senior Night for Emma Sutherland, Taylor Landry and Ari Fajardo",
          "Second meeting — Danvers won 2–1 at Peabody on Sept. 28", "Ava Barresi scored for Peabody, which beat Danvers for the first time since 2016"],
        replay: "https://www.youtube.com/watch?v=qR3Z3p4PuAA", replayBy: "DCAT (YouTube)",
        sources: [
          { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=qR3Z3p4PuAA" },
          { label: "Danvers Girls Soccer on X", url: X + "2114354518167343340" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/girls/match/danvers-vs-peabody-veterans-memorial/10-26-2026/?c=9b4b43b7-c2bb-4c44-9a98-e3cee50db060" }
        ] },
      { id: 18, date: "2026-10-28T16:30", opponent: "Gloucester", mascot: "Fishermen", home: false, league: true, site: "Newell Stadium, Gloucester",
        result: "W", us: 7, them: 1,
        halves: null,
        summary: "Danvers poured in seven goals at Newell Stadium for a 7–1 win over Gloucester, its most in a game since the 9–1 rout of Winthrop in September. Kaitlyn Rosa and Paige Dembowski scored twice each, and eight different Falcons had a goal or an assist.",
        scorers: [["Kaitlyn Rosa", 2], ["Paige Dembowski", 2]], assists: [],
        notes: ["Regular-season finale", "Eight different players had a goal or an assist"],
        replay: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gamf6b6ca0e67", replayBy: "NFHS Network",
        sources: [
          { label: "Danvers Girls Soccer on X", url: X + "2115568532515967366" },
          { label: "Gloucester High scores, Oct. 28 (Good Morning Gloucester)", url: "https://goodmorninggloucester.com/2026/10/29/gloucester-high-school-fishermen-yesterdays-scores/" }
        ] },

      { id: 106, date: "2026-11-02T16:00", opponent: "Lynnfield", mascot: "Pioneers", home: false, league: false, site: "Lynnfield High School, Lynnfield",
        scrimmage: true, result: null, notes: ["Scrimmage after the regular season"] },

      { id: 107, date: "2026-11-09T18:00", opponent: "Westwood", mascot: "Wolverines", home: false, league: false,
        postseason: true, round: "Round of 32", site: "Westwood High School, Westwood",
        replay: "https://www.youtube.com/watch?v=1x_TmOs_D0c", replayBy: "Westwood Media Center (YouTube)",
        result: "L", us: 0, them: 1,
        halves: null,
        summary: "The Falcons' season ended at Westwood, where the 14th-seeded Wolverines won 1–0 in the MIAA Division 2 Round of 32. Danvers finishes 8–7–4.",
        scorers: [], assists: [],
        notes: ["MIAA Division 2 Round of 32: No. 19 Danvers at No. 14 Westwood", "Season over: Danvers finishes 8–7–4", "Westwood (9–6–5) plays No. 3 King Philip Regional in the Round of 16 on Thu., Nov. 12"],
        sources: [
          { label: "MIAA Division 2 bracket (final score)", url: "https://www.miaa.net/miaa-girls-soccer-2026-division-2-state-tournament" }
        ] }
    ],

    /* -----------------------------------------------------------------
       ROSTER — numbers and classes from the school's team page (Arbiter
       Live); positions from the Salem News 2026 preview.
       num:   jersey number (null = TBD)
       pos:   ["F"] forward · ["M"] midfielder · ["D"] defender · ["GK"] goalkeeper
       grade: "Sr." | "Jr." | "So." | "Fr." | null
       totals: { g, a } — season goals/assists. Leave it out and the site
               adds them up from the game recaps above.
       ----------------------------------------------------------------- */
    players: [
      { name: "Emma Sutherland", num: 5, pos: ["F"], grade: "Sr.", captain: true },
      { name: "Rylee Sullivan", num: 9, pos: ["F"], grade: "So.", captain: false },
      { name: "Mia St. Pierre", num: 20, pos: ["M"], grade: "Jr.", captain: false },
      { name: "Maddie Hanas", num: 3, pos: ["D", "F"], grade: "Jr.", captain: true },
      { name: "Ali Doucette", num: 24, pos: ["D"], grade: "Jr.", captain: true },
      { name: "Cassidy Randall", num: 2, pos: ["D"], grade: "Jr.", captain: true },
      { name: "Kaia Glover", num: 8, pos: ["M"], grade: "Jr.", captain: false },
      { name: "Maggie Lamar", num: 22, pos: ["M"], grade: "So.", captain: false },
      { name: "Kaitlyn Rosa", num: 7, pos: ["F"], grade: "Jr.", captain: false },
      { name: "Ella Cangiano", num: 6, pos: ["D"], grade: "So.", captain: false },
      { name: "Taylor Landry", num: 13, pos: ["GK"], grade: "Sr.", captain: false },
      { name: "Stella Shairs", num: 18, pos: ["GK"], grade: "So.", captain: false },
      { name: "Sophia Blodgett", num: 12, pos: ["M"], grade: "Jr.", captain: false },
      { name: "Scarlet Chung", num: 14, pos: ["M"], grade: "Jr.", captain: false },
      { name: "Raegan Cassidy", num: 11, pos: ["D"], grade: "So.", captain: false },
      { name: "Dani Scarpaci", num: 15, pos: ["M"], grade: "Jr.", captain: false },
      { name: "Flavia Locilento", num: 4, pos: ["F"], grade: "Jr.", captain: false },
      { name: "Ari Fajardo", num: 10, pos: ["D"], grade: "Sr.", captain: false },
      { name: "Paige Dembowski", num: null, pos: [], grade: null, captain: false }   // two goals at Gloucester (Globe, Oct. 29); not on the school's roster page
    ],

    /* -----------------------------------------------------------------
       HISTORY — from the school's athletics page and the Danvers High
       Girls Soccer Record Book.
       ----------------------------------------------------------------- */
    historyIntro: "A state championship, 18 conference titles and 35 straight trips to the state tournament — the seasons and the players behind one of the North Shore's most consistent programs.",
    banners: [
      { year: 2017, label: "MIAA D2 State Champions" },
      { year: 2009, label: "North Sectional Champions" },
      { year: 2007, label: "North Sectional Champions" },
      { year: 2003, label: "North & Eastern Mass. Champions" },
      { year: 2002, label: "North Sectional Champions" }
    ],
    necTitles: [1995, 1996, 1998, 2000, 2001, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2012, 2013, 2017, 2018, 2019, 2021],
    historyTile: ["State tournaments", "35", "Straight MIAA tournament trips, through 2026"],
    historyNote: "",

    /* [year, wins, losses, ties, coach, NEC finish, postseason] — null record = not in the record book */
    seasons: [
      [2026, 8, 7, 4, "Jimmy Hinchion", "6–6–1 in the NEC", "Round of 32 as the No. 19 seed: lost 1–0 at No. 14 Westwood"],
      [2025, 11, 7, 2, "Jimmy Hinchion", "4th", "Round of 32 as the No. 24 seed: beat No. 41 Chelsea 6–0 in the preliminary round, lost 1–0 at No. 9 Newburyport"],
      [2024, 14, 4, 3, "Jimmy Hinchion", "2nd", "Elite 8 as the No. 7 seed: beat No. 26 Dedham 2–1 in overtime and No. 10 Newburyport 3–1, lost 5–3 at No. 2 Medfield"],
      [2023, 14, 4, 2, "Jimmy Hinchion", "2nd", "Round of 16 as the No. 9 seed: beat No. 24 St. Mary's 6–1, lost 2–1 in overtime to No. 8 Tantasqua"],
      [2022, 11, 4, 2, "Jimmy Hinchion", "2nd", "Round of 16 as the No. 12 seed: beat No. 21 Wilmington 2–0, lost 6–1 to No. 5 Grafton"],
      [2021, 13, 2, 1, "Jimmy Hinchion", "NEC Champions", "Elite 8 as the No. 5 seed: beat No. 28 North Attleboro 1–0 on penalty kicks and No. 21 Holliston 3–1, lost 2–1 to No. 4 Silver Lake"],
      [2020, 11, 0, 0, "Jimmy Hinchion", "NEC Champions", "No tournament (COVID)"],
      [2019, 15, 2, 2, "Jimmy Hinchion", "NEC Champions", "North quarterfinals as the No. 1 seed, after a bye: lost 1–0 to No. 8 Concord-Carlisle"],
      [2018, 18, 3, 1, "Jimmy Hinchion", "NEC Champions", "North final as the No. 4 seed: beat No. 13 Tewksbury 3–1, No. 12 Wilmington 4–0 and No. 1 Masconomet 3–1, lost 3–1 to No. 2 Winchester"],
      [2017, 15, 2, 1, "Jimmy Hinchion", "NEC Champions", "Division 2 State Champions as the North's No. 4 seed: beat No. 5 Beverly 3–1, No. 8 Arlington 2–1 and No. 2 Winchester 1–0 for the North title, then Medway 3–2 on penalty kicks in the state final", "Regular season only"],
      [2016, 13, 4, 1, "Jimmy Hinchion", "3rd", "North final as the No. 8 seed: beat No. 9 Beverly 4–0, No. 17 Woburn 4–0 and No. 12 Belmont 2–0, lost 3–0 to No. 7 Arlington", "Regular season only"],
      [2015, 16, 4, 1, "Jimmy Hinchion", "Runner-up", "North semifinals as the No. 5 seed: beat No. 12 O'Bryant 9–0 and No. 13 Winchester 1–0 on penalty kicks, lost to No. 8 Concord-Carlisle"],
      [2014, 11, 6, 1, "Jimmy Hinchion", "3rd", "North first round as the No. 12 seed: lost 2–1 to No. 5 North Andover on penalty kicks", "Regular season only"],
      [2013, 11, 6, 1, "Jimmy Hinchion", "NEC Champions", "North quarterfinals as the No. 9 seed: beat No. 8 Marblehead 2–1 on penalty kicks, lost 2–1 to No. 1 Wilmington in overtime", "Regular season only"],
      [2012, 14, 2, 2, "Jimmy Hinchion", "NEC Champions", "North first round as the No. 3 seed: lost 2–1 to No. 14 Wayland in overtime", "Regular season only"],
      [2011, 11, 5, 2, "Jimmy Hinchion", "Runner-up", "North quarterfinals as the No. 7 seed: beat No. 10 Amesbury 3–2 in overtime, lost 4–1 to No. 2 Stoneham", "Regular season only"],
      [2010, 14, 2, 2, "Jimmy Hinchion", "Runner-up", "North final as the No. 2 seed: beat No. 15 Amesbury 2–1, No. 10 Tewksbury 3–0 and No. 11 Hamilton-Wenham 3–0, lost 1–0 to No. 1 Belmont on penalty kicks", "Regular season only"],
      [2009, 15, 0, 3, "Jimmy Hinchion", "NEC Champions", "North Champions as the No. 1 seed: beat No. 16 Gloucester 4–0, No. 8 Swampscott 6–0, No. 13 Bishop Fenwick 6–0 and No. 3 Wayland 1–0 on penalty kicks, lost the state semifinal 2–1 to Cardinal Spellman", "Regular season only"],
      [2008, 16, 1, 1, "Jimmy Hinchion", "NEC Champions", "North quarterfinals as the No. 1 seed, after a bye: lost 2–1 to No. 8 Belmont", "Regular season only"],
      [2007, 15, 3, 0, "Jimmy Hinchion", "NEC Champions", "North Champions as the No. 3 seed: beat No. 14 Stoneham 1–0 in overtime, No. 11 Saugus 4–1, No. 7 Belmont 2–1 in double overtime and No. 12 Wakefield 1–0, lost the state semifinal 1–0 to Oliver Ames", "Regular season only"],
      [2006, 14, 2, 2, "Jimmy Hinchion", "NEC Champions", "North semifinals as the No. 3 seed: beat No. 14 Reading 2–1 on penalty kicks and No. 6 Arlington Catholic 1–0 in overtime, lost 2–1 to No. 2 Arlington in overtime", "Regular season only"],
      [2005, 14, 1, 3, "Jimmy Hinchion", "NEC Champions", "North final as the No. 2 seed: beat No. 16 Melrose 3–1, No. 10 Arlington 2–0 and No. 3 Swampscott 2–1 on penalty kicks, lost 1–0 to No. 1 Bishop Fenwick", "Regular season only"],
      [2004, 15, 4, 3, "Jimmy Hinchion", "NEC Champions", "North semifinals as the No. 4 seed: beat No. 13 Central Catholic 2–0 and No. 5 North Andover 2–0, lost to No. 1 Belmont"],
      [2003, 20, 2, 2, "Jimmy Hinchion", "NEC Champions", "North and Eastern Mass. Champions as the No. 1 seed: beat No. 16 Hamilton-Wenham 2–0, No. 8 Arlington 5–0, No. 5 Wakefield 4–1 and No. 2 Swampscott 3–0 for the North title, then Canton 2–1, lost the state final 1–0 to Belchertown"],
      [2002, 16, 2, 0, "Jimmy Hinchion", "Runner-up", "North Champions as the No. 1 seed: beat No. 17 Arlington Catholic 7–0, No. 8 Westford Academy 3–2 in overtime, No. 5 Arlington 1–0 and No. 3 Belmont 1–0, lost the state semifinal 1–0 to King Philip", "Regular season only"],
      [2001, 17, 0, 1, "Jimmy Hinchion", "NEC Champions", "North semifinals as the No. 3 seed: beat No. 14 Dracut 4–0 and No. 6 Central Catholic 1–0, lost 3–2 to No. 2 Bishop Fenwick in overtime", "Regular season only"],
      [2000, 15, 2, 1, "Jimmy Hinchion", "NEC Champions", "North semifinals as the No. 2 seed: beat No. 15 Salem 3–2 and No. 10 Pentucket 1–0, lost 2–1 to No. 11 Masconomet"],
      [1999, 14, 3, 1, "Jimmy Hinchion", "Runner-up", "North first round as the No. 4 seed: lost 2–1 to No. 13 Wakefield in a shootout", "Regular season only"],
      [1998, 18, 0, 0, "Kristen Ockvist", "NEC Champions", "North first round as the No. 2 seed: lost 1–0 to No. 15 Concord-Carlisle", "Regular season only"],
      [1997, 16, 1, 1, "Kristen Ockvist", "", "North quarterfinals"],
      [1996, 20, 0, 1, "Gerry Hills", "NEC Champions", "North final: lost 2–1 to Belmont", "Regular season only"],
      [1995, 18, 0, 0, "Gerry Hills", "NEC Champions", "North final: lost 4–2 to Belmont", "Regular season only"],
      [1994, 12, 1, 5, "Gerry Hills", "", ""],
      [1993, 11, 5, 2, "Gerry Hills", "3rd", "North final: lost 4–1 to Masconomet"],
      [1992, 14, 3, 1, "Gerry Hills", "Runner-up", "North semifinals"],
      [1991, 9, 5, 0, "Gerry Hills", "", "First round"],
      [1990, 8, 7, 3, "Gerry Hills & D. Ellard", "", ""],
      [1989, 4, 12, 2, "Gerry Hills & D. Ellard", "", ""],
      [1988, 4, 12, 1, "Phillip Sullivan", "", ""],
      [1987, 2, 14, 0, "Phillip Sullivan", "", ""],
      [1986, 3, 13, 0, "Jim White", "", ""],
      [1985, 1, 12, 1, "Beverly Guarino", "", ""],
      [1984, 6, 10, 0, "Beverly Guarino", "", ""],
      [1983, 6, 9, 3, "Nancy Feldman", "", ""],
      [1982, 4, 2, 1, "Phil Abbott", "", ""],
      [1981, 7, 6, 1, "Phil Abbott", "", ""],
      [1980, 4, 4, 1, "Doug Macdonald", "", ""]
    ],

    /* Captains and honors by season, from the record book's Team Records tab.
       allLeague: NEC All-Conference / first team · allStars: NEC All-Stars / second team
       (MVP) = NEC MVP. Leave out anything the book doesn't have. "…" marks a
       name the book doesn't finish. */
    honors: [
      { year: 2026, captains: "Emma Sutherland, Maddie Hanas, Cassidy Randall, Ali Doucette", allLeague: "Ali Doucette, Mia St. Pierre",
        allStars: "Emma Sutherland", note: "All-Eastern Mass: Mia St. Pierre (first team), Ali Doucette (second team). Salem News all-stars: Ali Doucette, Mia St. Pierre, Emma Sutherland" },
      { year: 2025, captains: "Addi McCarty, Lila Doucette, Ashley Freitas, Lily Delafano", allLeague: "Addi McCarty, DeAnna Figueirdo",
        allStars: "Rylee Sullivan, Lila Doucette" },
      { year: 2024, captains: "Brooke Wynott, Georgia Prouty, Maddie Dembowski", allLeague: "Georgia Prouty (MVP), Ashley Freitas",
        allStars: "Lila Doucette, Addi McCarty", note: "Georgia Prouty: Moynihan Lumber Student-Athlete of the Month for September" },
      { year: 2023, captains: "Reese Holland, Molly Godfried, Krysta Zamejtis, Skylar Laws", allLeague: "Georgia Prouty (MVP), Olivia St. Pierre",
        allStars: "Lila Doucette, Addi McCarty (2nd team)" },
      { year: 2022, captains: "Emily Goddard, Eliana Anderson, Mikayla Shaffaval, Teagan Price", allLeague: "Georgia Prouty, Mikayla Shaffaval",
        allStars: "Emily Goddard, Liv St. Pierre" },
      { year: 2021, captains: "Ari Bezanson, Reese Pszenny, Emma Dunn, Gabby Chisholm", allLeague: "Arianna Bezanson (MVP), Georgia Prouty, Gabby Chisholm",
        allStars: "Emily Goddard, Eliana Anderson, Reese Pszenny", note: "Arianna Bezanson: Moynihan Lumber Student-Athlete of the Month for September, then the award's 2021–22 Student-Athlete of the Year" },
      { year: 2020, captains: "Livvy Anderson, Riley DiGilio", note: "Arianna Bezanson: Salem News Player of the Year (22 goals, 6 assists)" },
      { year: 2019, captains: "Becca Rocker, Abbi Clickstein, Abby Cash", allLeague: "Arianna Bezanson (MVP)",
        allStars: "Livvi Anderson, Abby Cash, Riley DiGilio, Becca Rocker, Abbi Clickstein, Reese Pszenny" },
      { year: 2018, captains: "Erica Blanch, Lauren Clement, Jessica Pelletier, Madison Pesce, Riley Baker",
        allStars: "Lauren Clement, Livvi Anderson, Arianna Bezanson, Riley Baker, Jess Pelletier, Madison Pesce" },
      { year: 2017, captains: "Hannah Lejeune, Sarah McCarriston, Lydia Runnals", allLeague: "Hannah Lejeune, Madison Pesce, Lydia Runnals",
        allStars: "Mackenzie Gilmore, Sarah McCarriston, Riley Baker", note: "Jimmy Hinchion: MIAA Girls Soccer Coach of the Year" },
      { year: 2016, captains: "Morgan Mscisz, Nicole White", allStars: "Lydia Runnals, Morgan Mscisz, Nicole White, Hannah Lejeune, Sarah McCarriston", note: "Nicole White: Salem News Player of the Year" },
      { year: 2015, captains: "Katherine Kowalski, Olivia Davis, Allie Zunick",
        allStars: "Katherine Kowalski, Hannah Lejeune, Nicole White, Morgan Mscisz, Lydia Runnals" },
      { year: 2014, allLeague: "Emily Murphy, Kat Kowalski (1st team)", allStars: "Meaghan McCarriston, Morgan Mscisz (2nd team)" },
      { year: 2013, captains: "Kylie Plaza, Erin Loehner, Stephanie Kowalski", allStars: "Kylie Plaza, Erin Loehner, Stephanie Kowalski, Delaney Zecha, Shannon Pohle" },
      { year: 2012, captains: "Renee Pohle, Chrissy Gikas, Jackie Morse, Meghan Kenny",
        allStars: "Leah Ciampa, Kylie Plaza, Jackie Morse, Emily Murphy, Renee Pohle, Delaney Zecha" },
      { year: 2011, captains: "Alex Strangie, Corey Persson", allStars: "Corey Persson, Kylie Plaza, Jackie Morse, Kristin Yost" },
      { year: 2010, captains: "Brittany Russo, Gabby Vega, Becky Landers, Kellie Macdonald",
        allStars: "Corey Persson, Brittany Russo, Kellie Macdonald, Gabby Vega, Allison Tivnan, Becky Landers" },
      { year: 2009, captains: "Christie Kaczynski, Tess Saunders, Kathleen Landers", allLeague: "Corey Persson (MVP)", note: "Boston Globe All-Scholastics: Corey Persson, an All-American as a sophomore with 42 goals and 13 assists, and Brittany Russo, All-State with 38 goals and 16 assists",
        allStars: "Brittany Russo, Kellie Macdonald, Gabby Vega, Tess Saunders, Allison Tivnan, Becky Landers" },
      { year: 2008, captains: "Liz Burgess, Lindsey Dattoli", allLeague: "Becky Landers (MVP)",
        allStars: "Gabby Vega, Tess Saunders, Liz Burgess, Kellie Macdonald, Brittany Russo, Corey Persson" },
      { year: 2007, captains: "Jackie Gauthier, Katelyn Hartnett, Casey King, Caraline Moholland, Ashley Sullivan", allLeague: "Casey King (MVP)",
        allStars: "Ashley Sullivan, Casey King, Katelyn Hartnett, Jackie Gauthier, Brittany Russo" },
      { year: 2006, captains: "Kayla Corbett, Jennie Barrett, Liz Theberge, Taylor Orlando, Briana Russo", allLeague: "Katelyn Hartnett (MVP)",
        allStars: "Jennie Barrett, Kayla Corbett, Jackie Gauthier, Caraline Moholland, Taylor Orlando, Briana Russo, Liz Theberge" },
      { year: 2005, captains: "Allie Scherer, Ashley Hutchinson, Colleen Hopkins", allStars: "Ashley Sullivan, Jackie Gauthier, Katelyn Hartnett, Briana Russo" },
      { year: 2004, captains: "Jessica Miele, Lindsey Yost, Rachel Wright",
        allStars: "Jessica Miele, Lindsey Yost, Rachel Wright, Liz Theberge, Jackie Gauthier, Ashley Sullivan" },
      { year: 2003, captains: "Amanda Bickford, Nicole Theberge, Kristen Dattoli, Hayley Kornachuk, Missy Jackman",
        allStars: "Nicole Theberge, Missy Jackman, Jessica Miele, Amanda Bickford, Kristen Dattoli, Hayley Kornachuk" },
      { year: 2002, captains: "Becky Macdonald, Aimee Tetrault, Hillary Tutko", allStars: "Nicole Theberge, Missy Jackman, Becky Macdonald" },
      { year: 2001, captains: "Erin Jaworski, Lindsay Williamson",
        allStars: "Stephanie Anastopoulos, Lindsay Williamson, Becky Macdonald, Missy Jackman, Kate Gamer" },
      { year: 2000, captains: "Danille DeLisio, Erin Fitzpatrick", allStars: "Lindsay Williamson, Becky Macdonald, Kate Soucy, Hillary Tutko" },
      { year: 1999, allStars: "Courtney Saunders, Lindsay Williamson, Erin Fitzpatrick, Danille DeLisio" },
      { year: 1996, captains: "Liz Curtis, Tiffany DeCoff, Alison Saunders, Shauna Wilson" },
      { year: 1995, captains: "Lisa Figueiredo, Karyn MacNeill, Ryanne LeBlanc" },
      { year: 1993, captains: "Amy Scarpaci, Amanda Hart, Krissy Vetree" },
      { year: 1992, captains: "Amy Allen, Lisa Brown, Jenny Gould" },
      { year: 1991, captains: "Amy Fallon" },
      { year: 1990, captains: "Karen Saunders, Jen Miles, Lisa Haibon, Tracy Cote" },
      { year: 1989, captains: "Michelle Kelleher, Michelle Turcotte" },
      { year: 1988, captains: "Denise Stamulis, Paula Joyce" },
      { year: 1987, captains: "Denise Stamulis, Paula Joyce" },
      { year: 1986, captains: "Jen Pirrota, Lisa Brennan", allLeague: "Jen Pirrota (MVP)" },
      { year: 1985, captains: "Patti Hogan, Kathy Hogan", allLeague: "Kathy Hogan (MVP)", note: "Patti Hogan: Salem News honorable mention" },
      { year: 1983, captains: "Lisa Meyer, Lisa Cote", allStars: "Beth Myers, Lisa Cote" },
      { year: 1982, captains: "Lauren Rydgren, Martha Hanley, Denise Deschene", allStars: "Mo McNulty, Shannon Murphy, Beth Myers" },
      { year: 1981, captains: "Lisa Kornachuk, Kathy Flick, Wanda Robinson", allStars: "Lisa Kornachuk, Kathy Flick", note: "Phil Abbott: NEC Coach of the Year" },
      { year: 1980, captains: "Lisa Kornachuk, Kathy Flick, Wanda Robinson" }
    ],

    milestones: [
      { year: "1980", text: "The earliest season on record: 4–4–1 under coach Doug Macdonald." },
      { year: "1995", text: "An 18–0 regular season brings the program's first Northeastern Conference title, and the Falcons reach the North final." },
      { year: "1996", text: "The Falcons go 20–0–1 in the regular season and reach the North sectional final again, a 2–1 loss to Belmont." },
      { year: "1999", text: "Jimmy Hinchion takes over as head coach. 2026 is his 28th season." },
      { year: "2003", text: "A 20–2–2 team wins the North and Eastern Massachusetts championships and plays for the state title, a 1–0 loss to Belchertown." },
      { year: "2003–09", text: "Seven straight NEC titles, with North sectional crowns in 2007 and 2009." },
      { year: "2009", text: "An unbeaten 15–0–3 regular season and a North title. Corey Persson scores 42 goals, still the single-season record." },
      { year: "2017", text: "State champions: Danvers beats Medway 3–2 on penalty kicks for the program's first MIAA Division 2 title, after a 2–2 tie through overtime. Lydia Runnals makes the deciding kick." },
      { year: "2020", text: "A perfect 11–0–0 in the shortened COVID season, with no state tournament to follow." },
      { year: "2021", text: "Arianna Bezanson is named the Gatorade Massachusetts Player of the Year for the 2020–21 school year, then is an All-American for the second straight fall." },
      { year: "2023", text: "Georgia Prouty, a junior, reaches 50 points for the season and 100 for a career on the same assist, in a 6–1 state tournament win over St. Mary's." },
      { year: "2024", text: "Jimmy Hinchion wins a 400th game as head coach, 3–1 over Beverly." },
      { year: "2024", text: "Georgia Prouty finishes her career with a program-record 146 points." },
      { year: "2026", text: "An 8–7–4 team makes the state tournament for the 35th straight year before a 1–0 loss at Westwood. Mia St. Pierre is first-team All-Eastern Mass, and senior captain Emma Sutherland commits to Saint Michael's College." }
    ],

    legends: [
      { name: "Jimmy Hinchion", role: "Head coach · 1999 to today",
        bio: "In charge for 28 seasons, with a state championship in 2017, five North titles and more than 400 wins. Hinchion's teams won seven NEC titles in a row from 2003 to 2009 and have never missed the state tournament.",
        tags: ["400+ wins", "2017 state champions", "5 North titles"] },
      { name: "Arianna Bezanson", role: "2018–2021 · NEC MVP 2019, 2021",
        bio: "The Gatorade Massachusetts Player of the Year for 2020–21 and an All-American in both 2020 and 2021. Bezanson scored at least 20 goals in each of four seasons, including 22 in the 11–0 season of 2020, and went on to play at Colgate.",
        tags: ["Gatorade Player of the Year", "2× All-American", "Colgate"] },
      { name: "Lindsay Williamson", role: "Class of 2002",
        bio: "Scored 31 goals in 1999, still third on the single-season list, for 42 points. Williamson entered the Danvers High Hall of Fame in 2023.",
        tags: ["31 goals in 1999", "Hall of Fame 2023"] },
      { name: "Corey Persson", role: "2008–2011 · NEC MVP 2009",
        bio: "The program's all-time leading goal scorer with 106. Her 42 goals and 55 points in 2009 are both single-season records, set while Danvers went 15–0–3 in the regular season.",
        tags: ["106 career goals", "42 goals in 2009", "All-decade team"] },
      { name: "Georgia Prouty", role: "2021–2024 · NEC MVP 2023, 2024",
        bio: "The career points leader with 146, on 83 goals and a record 63 assists. Her 26 assists in 2023 are the most in a season, and she was the conference MVP twice.",
        tags: ["146 career points", "2× NEC MVP"] },
      { name: "Brittany Russo", role: "2007–2010 · Captain 2010",
        bio: "One of two Falcons with 100 career goals, finishing with 101 goals and 139 points. She scored 38 times in 2009 alongside Persson.",
        tags: ["101 career goals", "139 points"] },
      { name: "Becky Landers", role: "2008–2010 · NEC MVP 2008",
        bio: "The playmaker of the late-2000s title teams. Her 61 career assists are second in program history, and she was the conference MVP in 2008.",
        tags: ["61 career assists", "NEC MVP"] },
      { name: "Hannah Lejeune", role: "2015–2017 · Captain 2017",
        bio: "Scored 29 goals as a senior captain in 2017, the fifth-highest total in program history, as Danvers won its first state championship.",
        tags: ["29 goals in 2017", "State champion"] },
      { name: "Emily Goddard", role: "2021–2022 · Captain 2022",
        bio: "Holds the program records for shutouts in a season (8, in both 2021 and 2022) and in a career (16), and was an NEC All-Star both years.",
        tags: ["16 career shutouts", "2× NEC All-Star"] }
    ],

    /* Record book: each list is [player, number, detail] in rank order */
    records: {
      season: {
        Goals: [["Corey Persson", 42, "2009"], ["Brittany Russo", 38, "2009"], ["Lindsay Williamson", 31, "1999"], ["Georgia Prouty", 30, "2024"], ["Hannah Lejeune", 29, "2017"]],
        Assists: [["Georgia Prouty", 26, "2023"], ["Olivia St. Pierre", 20, "2023"], ["Abby Cash", 20, "2019"], ["Arianna Bezanson", 20, "2019"], ["Riley DiGilio", 17, "2019"]],
        Points: [["Corey Persson", 55, "2009"], ["Brittany Russo", 54, "2009"], ["Georgia Prouty", 52, "2023"], ["Georgia Prouty", 44, "2024"], ["Lindsay Williamson", 42, "1999"]],
        Shutouts: [["Emily Goddard", 8, "2021 and 2022"], ["Maddie Dembowski", 6, "2023"], ["Maddie Dembowski", 5, "2024"], ["Holly DeAngelis", 5, "2020"]]
      },
      career: {
        Goals: [["Corey Persson", 106, ""], ["Brittany Russo", 101, ""], ["Georgia Prouty", 83, ""]],
        Assists: [["Georgia Prouty", 63, ""], ["Becky Landers", 61, ""], ["Corey Persson", 39, ""], ["Brittany Russo", 38, ""]],
        Points: [["Georgia Prouty", 146, ""], ["Corey Persson", 145, ""], ["Brittany Russo", 139, ""]],
        Shutouts: [["Emily Goddard", 16, ""], ["Maddie Dembowski", 11, ""]]
      }
    },

    /* -----------------------------------------------------------------
       MEDIA — Hudl doesn't allow its videos to be embedded on other
       sites, so each card opens the video on Hudl. url: null falls back
       to the team's full video page.
       To add photos: drop image files in /photos and list them in photos.
       Example: { src: "photos/swampscott-01.jpg", caption: "Sullivan scores at Swampscott" }
       credit shows under the Photos grid; the first photo is also the home page backdrop.
       ----------------------------------------------------------------- */
    videos: [
      { title: "Danvers at Westwood", sub: "State Tournament Recap", season: 2026, len: "1:02", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWY0YTZkNTIyMTdjNTI0Yjk4YTc2NjE%3D" },
      { title: "Danvers vs. Peabody", sub: "Game Recap", season: 2026, len: "1:02", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWU0ODFmYmMxMzZmZmJlNmI0MGUxYmU%3D" },
      { title: "Danvers vs. Masconomet", sub: "Game Recap", season: 2026, len: "1:41", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWRjMmU2MGY1MTc0YzZhNGIwN2E2YTM%3D" },
      { title: "Danvers at Salem", sub: "Game Recap", season: 2026, len: "1:10", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWU0NzEyOGMxMzZmZmJlNmI0MDY1Y2Y%3D" },
      { title: "Danvers vs. Beverly", sub: "Game Recap", season: 2026, len: "1:17", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWQwYzg0YjkyMTNhY2YxMDlmN2RlNDU%3D" },
      { title: "Danvers vs. Lynnfield", sub: "Game Recap", season: 2026, len: "1:34", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWNkNDQzM2U0N2VmMzkwYmY3MjBhMzU%3D" },
      { title: "Danvers at Bishop Fenwick", sub: "Game Recap", season: 2026, len: "1:25", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWMyNmY1Y2U1N2Q2YTZiOWI0OTRkYTk%3D" },
      { title: "Danvers at Marblehead", sub: "Game Recap", season: 2026, len: "1:16", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWMwMTczOWI2NGUyMjliNmU1ZTI5YzA%3D" },
      { title: "Danvers vs. Melrose", sub: "Game Recap", season: 2026, len: "1:25", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWJhMjE1NDRjMzdiZDk4OTFkMmVmMGI%3D" },
      { title: "Danvers vs. Saugus", sub: "Game Recap", season: 2026, len: "1:19", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWI4MGRkZDU2NWUyYzcxNzIzMjhiZDg%3D" },
      { title: "Danvers at Masconomet", sub: "Game Recap", season: 2026, len: "1:17", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWJhMzZmYjU2NWUyYzcxNzI0MDM4YTA%3D" },
      { title: "Danvers vs. North Reading", sub: "Game Recap", season: 2026, len: "1:33", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWIwNDJhZmIyNjk2MThmNzk3NWRhZjc%3D" },
      { title: "Danvers vs. Winthrop", sub: "Game Recap", season: 2026, len: "0:42", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWFhNzAyYmIxMGQ0NDkwYzAxMzM4YTc%3D" },
      { title: "Danvers vs. Chelsea", sub: "Playoff Highlights", season: 2025, len: "1:33", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTBhMTdkYjMxNGMyZWJjZjIzOWQ1ZWM%3D" },
      { title: "Danvers vs. Andover", sub: "Game Highlights", season: 2025, len: "1:18", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTAyODU0NmQ1NzUyMDg0ZWI2MjEzNGY%3D" },
      { title: "Danvers vs. Bishop Feehan", sub: "Game Highlights", season: 2025, len: "0:41", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTAyMDJmNmY2MjYyZWQ3ZGUwYjJjZTI%3D" },
      { title: "Danvers vs. Lynnfield", sub: "Game Highlights", season: 2025, len: "1:31", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGY0NzRkNDczMTE5MWIwNDllYzY2ZjE%3D" },
      { title: "Danvers vs. Marblehead", sub: "Game Highlights", season: 2025, len: "0:46", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGY1MTg2NDliMTE3MDdhNmM5YzRkMjI%3D" },
      { title: "Danvers vs. Swampscott", sub: "Game Highlights", season: 2025, len: "1:27", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGY1MjIzMzgzNTY3MjRmMTc3NzhiZmI%3D" },
      { title: "Danvers vs. Bishop Fenwick", sub: "Game Highlights", season: 2025, len: "1:12", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGM4ZGMxZTRiMjRhYzZiYTUwZDNmNzM%3D" },
      { title: "Danvers vs. Gloucester", sub: "Game Highlights", season: 2025, len: "1:33", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGMyNmRiODI4Mjc3MDdlNWMxNTM4YjQ%3D" },
      { title: "Danvers vs. Beverly", sub: "Game Highlights · Sept. 5, 2025", season: 2025, len: "1:22", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGJkY2U2MWRiMzBmYjQzYzFiZjE0Yjc%3D" },
      { title: "Danvers at Peabody", sub: "Game Highlights · Sept. 3, 2025", season: 2025, len: "1:39", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGJhMmMzMjM0M2UxN2QyOGFlMDlmNjA%3D" },
      { title: "Danvers vs. Chelsea", sub: "State Tournament Full Game · Nov. 3, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "LF8-eE2AjlY" },
      { title: "Danvers vs. Andover", sub: "Full Game · Oct. 28, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "C9OURrIHRzs" },
      { title: "Danvers vs. Bishop Feehan", sub: "Full Game · Oct. 25, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "r52yFvgPgv8" },
      { title: "Danvers vs. Salem", sub: "Full Game · Oct. 20, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "S3ZyqDLhCHQ" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Oct. 15, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "s3_ObZYISWk" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Oct. 13, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "8CLUDD7VHw8" },
      { title: "Danvers at Saugus", sub: "Full Game · Oct. 6, 2025", season: 2025, len: "Full game", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=BT7hbQhNpbk" },
      { title: "Danvers at Beverly", sub: "Full Game · Sept. 29, 2025", season: 2025, len: "Full game", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=n5y1DrbM76g" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Sept. 24, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "AAvl7Fz8H5Y" },
      { title: "Danvers vs. Gloucester", sub: "Full Game · Sept. 8, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "BB-lsLTvu3s" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Sept. 5, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "3bjHnU11iOw" },
      { title: "Danvers at Peabody", sub: "Full Game · Sept. 3, 2025", season: 2025, len: "Full game", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=Bmhz9gq0XXw" },
      { title: "Danvers at Medfield", sub: "Playoff Highlights · Nov. 13, 2024", season: 2024, len: "1:39", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzM1ODJkOTJhMzQ2OGY0MGIxNTFlNjU%3D" },
      { title: "Danvers vs. Dedham", sub: "Playoff Highlights · Nov. 5, 2024", season: 2024, len: "1:02", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzJjMGRjOGVhMDBmNmY4M2FlMmIyYTM%3D" },
      { title: "Danvers vs. Brookline", sub: "Game Highlights · Oct. 26, 2024", season: 2024, len: "1:14", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzFmYzM0NDVjNGNhZjJlNmY0NDY1OGU%3D" },
      { title: "Danvers vs. Andover", sub: "Game Highlights · Oct. 21, 2024", season: 2024, len: "1:34", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzE4MTlkODNiMGQ0ZGFhOTIwZTBlNGM%3D" },
      { title: "Danvers at Marblehead", sub: "Game Highlights · Oct. 16, 2024", season: 2024, len: "1:07", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzExZDU5MzA1NjlmOWVhZmVhOGNhMDk%3D" },
      { title: "Danvers at North Andover", sub: "Game Highlights · Oct. 14, 2024", season: 2024, len: "1:32", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzBlM2Q0ZTRjNjIxN2YyNGI0ZjYxZDI%3D" },
      { title: "Danvers vs. Lynnfield", sub: "Game Highlights · Oct. 12, 2024", season: 2024, len: "1:34", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzBjMTQ3ZDg2NGZmMDQxOGMzZjUzZGI%3D" },
      { title: "Danvers vs. Masconomet", sub: "Game Highlights · Oct. 9, 2024", season: 2024, len: "0:50", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzA3YWI5NjhlMTU0NTk2MTAzM2NhOTk%3D" },
      { title: "Danvers vs. Saugus", sub: "Game Highlights · Oct. 7, 2024", season: 2024, len: "1:30", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzA1MDZmYWZhNGE2MmM3ZGYxYWMzOWM%3D" },
      { title: "Danvers at Bishop Fenwick", sub: "Game Highlights · Oct. 4, 2024", season: 2024, len: "1:20", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzAxYzRjZWI5Nzk3MzA4YTU0ZmQ1NGE%3D" },
      { title: "Danvers at Salem", sub: "Game Highlights · Oct. 2, 2024", season: 2024, len: "1:34", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmZmMDViMDdlMTFlNzliZGY0OTMxMzU%3D" },
      { title: "Danvers vs. Beverly", sub: "Game Highlights · Sept. 30, 2024", season: 2024, len: "1:33", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmZjODNhZjM4NjY3NWNkNWZiZmJhODY%3D" },
      { title: "Danvers at Peabody", sub: "Game Highlights · Sept. 25, 2024", season: 2024, len: "1:32", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmY1M2U1MGM2NjAzNjQ5OGU3MjM5NDI%3D" },
      { title: "Danvers vs. Marblehead", sub: "Game Highlights · Sept. 20, 2024", season: 2024, len: "1:34", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmYzYWUwYzNkMTkxOGU3YTViM2NhZWQ%3D" },
      { title: "Danvers vs. Winthrop", sub: "Game Highlights · Sept. 12, 2024", season: 2024, len: "1:34", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmU5MWRjMGRmNWQxMTllOGY0MGRhMDQ%3D" },
      { title: "Danvers at Beverly", sub: "Game Highlights · Sept. 6, 2024", season: 2024, len: "1:26", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmUyYmQ2M2Q2MjZhYzU1NDRmNzA5NTE%3D" },
      { title: "Danvers vs. Peabody", sub: "Game Highlights · Sept. 4, 2024", season: 2024, len: "1:38", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmQ5NzcxY2E4MTc5MGZkZmM3MTkyMjk%3D" },
      { title: "Danvers vs. Newburyport", sub: "State Tournament Full Game · Nov. 8, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "H8KkDu70JJk" },
      { title: "Danvers vs. Dedham", sub: "State Tournament Full Game · Nov. 5, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "0XZVLUoMqBM" },
      { title: "Danvers at Marblehead", sub: "Full Game · Oct. 16, 2024", season: 2024, len: "Full game", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=b1JC1TsWTpA" },
      { title: "Danvers vs. Saugus", sub: "Full Game · Oct. 7, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "6XBuJ7UNlS4" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Sept. 30, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "clgpcMS0f1M" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Sept. 20, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "NyDclr6I-QQ" },
      { title: "Danvers at Beverly", sub: "Full Game · Sept. 6, 2024", season: 2024, len: "Full game", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=AOlhVrH_HrI" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Sept. 4, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "4-cX9WOS84Y" },
      { title: "Danvers vs. St. Mary's", sub: "Playoff Highlights · Nov. 4, 2023", season: 2023, len: "1:34", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTRkOTcwZDBkYzllZDA1ZTgxOGU3YWI%3D" },
      { title: "Danvers vs. Salem", sub: "Game Highlights · Oct. 25, 2023", season: 2023, len: "1:17", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTRkNmQ2YmRmZDdmNjBiYmNkZTNjMGM%3D" },
      { title: "Danvers at Beverly", sub: "Game Highlights · Oct. 19, 2023", season: 2023, len: "1:40", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTRkNzBjMGIzYzllNDExMGNkNWM4MjU%3D" },
      { title: "Danvers at Lynnfield", sub: "Game Highlights · Oct. 7, 2023", season: 2023, len: "1:02", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTI2YjA1ODIzNTI2ZjA5ZjAzNjEzMDY%3D" },
      { title: "Danvers vs. Bishop Fenwick", sub: "Game Highlights · Sept. 23, 2023", season: 2023, len: "1:27", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTFmNGQzMGQ0NWViNjA3Nzg5ZjE0ZTY%3D" },
      { title: "Danvers vs. Beverly", sub: "Game Highlights · Sept. 18, 2023", season: 2023, len: "1:30", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTFmNGM2Y2I1MzQ5YzA4OWM5ZTZmYzE%3D" },
      { title: "Danvers at Andover", sub: "Game Highlights · Sept. 15, 2023", season: 2023, len: "1:02", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTA1ZjE5MGY1NmFkYTAxNTRjYmE1NmI%3D" },
      { title: "Danvers vs. Gloucester", sub: "Game Highlights · Sept. 11, 2023", season: 2023, len: "1:37", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTA1ZWE1OWY1NmFkYTAxNTRjYmEwMDQ%3D" },
      { title: "Danvers vs. Masconomet", sub: "Game Highlights · Sept. 8, 2023", season: 2023, len: "0:46", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTA2MDA5ZWRhNWJlZjBiZTg2M2VhMjU%3D" },
      { title: "Danvers at Peabody", sub: "Game Highlights · Sept. 6, 2023", season: 2023, len: "1:37", url: GIRLS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NGZhMDc1OGRmZDllMDA4N2MzOWQxNTU%3D" },
      { title: "Danvers vs. St. Mary's", sub: "State Tournament Full Game · Nov. 4, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "yES0ot_09mQ" },
      { title: "Danvers vs. Salem", sub: "Full Game · Oct. 25, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "V_mTW0_x6Qs" },
      { title: "Danvers at Beverly", sub: "Full Game · Oct. 19, 2023", season: 2023, len: "Full game", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=FZQ8OjLw6S4" },
      { title: "Danvers at Saugus", sub: "Full Game · Oct. 17, 2023", season: 2023, len: "Full game", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=DoXLaYM3yjQ" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Oct. 11, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "lGDY4U6mG3E" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Oct. 4, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Ymah2PwnMus" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Sept. 29, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "K8Inz7JTmPc" },
      { title: "Danvers vs. Bishop Fenwick", sub: "Full Game · Sept. 23, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "IneodJgC4r0" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Sept. 18, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Fq3uJOBahcA" },
      { title: "Danvers vs. Gloucester", sub: "Full Game · Sept. 11, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "SYWoLZQAMs4" },
      { title: "Danvers vs. Masconomet", sub: "Full Game · Sept. 8, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "NHHuRzNBNjE" },
      { title: "Danvers vs. Wilmington", sub: "State Tournament Full Game · Nov. 7, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "nThryf9Oad0" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Oct. 20, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "SpR6Oaor3nk" },
      { title: "Danvers vs. Saugus", sub: "Full Game · Oct. 18, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "IZax0n4H7xA" },
      { title: "Danvers at Marblehead", sub: "Full Game · Oct. 12, 2022", season: 2022, len: "Full game", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=my10sfGzIQ8" },
      { title: "Danvers vs. Masconomet", sub: "Full Game · Oct. 10, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "6ss7ex-DvqI" },
      { title: "Danvers vs. Brookline", sub: "Full Game · Oct. 8, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "xEsHS-hilu0" },
      { title: "Danvers vs. Andover", sub: "Full Game · Oct. 3, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "2U_O5gzezh4" },
      { title: "Danvers vs. Lynnfield", sub: "Full Game · Sept. 24, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Ky41QxDDgPc" },
      { title: "Danvers vs. Winthrop", sub: "Full Game · Sept. 21, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "91gI3yhZoeU" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Sept. 7, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "5dGpYRlKpdQ" },
      { title: "Danvers vs. Holliston", sub: "Full Game · Nov. 10, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "1p2lcjHTPJo" },
      { title: "Danvers vs. North Attleborough", sub: "Full Game · Nov. 6, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "uPplCzb_1G4" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Oct. 30, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "tHuJAdhyHlE" },
      { title: "Danvers vs. Salem", sub: "Full Game · Oct. 28, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "_svUpvV7VU4" },
      { title: "Danvers vs. North Andover", sub: "Full Game · Oct. 15, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "vTWE-IlsIDA" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Oct. 5, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "OYvb-0e89HA" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Oct. 2, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Re5ROVmBdUw" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Sept. 21, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "P6OjiQPcA-w" },
      { title: "Danvers vs. Bishop Fenwick", sub: "Full Game · Sept. 16, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "GFV06tXBfQs" },
      { title: "Danvers vs. Gloucester", sub: "Full Game · Sept. 14, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "1AcjS6Bqnjo" },
      { title: "Danvers vs. Masconomet", sub: "Full Game · Sept. 9, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "OZcUjLHCrww" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Nov. 14, 2020", season: 2020, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "hhUycUXFjs8" },
      { title: "Danvers at Beverly", sub: "Full Game · Nov. 3, 2020", season: 2020, len: "Full game", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=v086SbDAqqc" },
      { title: "Danvers vs. Salem", sub: "Full Game · Oct. 20, 2020", season: 2020, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "S9y2WygqmHo" },
      { title: "Danvers vs. Concord-Carlisle", sub: "Full Game · Nov. 7, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "bFL3U4oC37E" },
      { title: "Danvers vs. Gloucester", sub: "Full Game · Oct. 21, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "UZAiU3uOLds" },
      { title: "Danvers vs. Andover", sub: "Full Game · Oct. 19, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "zyUqN4FLcss" },
      { title: "Danvers at Lynn Classical", sub: "Full Game · Oct. 7, 2019", season: 2019, len: "Full game", by: "Lynn Educational Television (YouTube)", url: "https://www.youtube.com/watch?v=iXgFzKZ4N6M" },
      { title: "Danvers vs. Brookline", sub: "Full Game · Oct. 5, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "JEKxfqrOzgw" },
      { title: "Danvers vs. Lynn English", sub: "Full Game · Sept. 23, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "YKC8fDX3V6k" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Sept. 19, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "FK22lC2eZ4A" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Sept. 13, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "cPS5ocWCu88" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Sept. 11, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "9mxnkF5RZZc" },
      { title: "Danvers vs. Wilmington", sub: "Full Game · Nov. 5, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "x8WuuBm1NNg" },
      { title: "Danvers vs. Tewksbury", sub: "Full Game · Nov. 3, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "sbEd2-pG-Ec" },
      { title: "Danvers vs. Bishop Fenwick", sub: "Full Game · Oct. 5, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "MbqcmGjGCok" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Sept. 17, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "V_-tiZD2gzE" }
    ],
    news: [
      { date: "2024", title: "Prouty earns an All-America nod", blurb: "Georgia Prouty joins a short list of Danvers All-Americans.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-prouty-earns-all-america-nod/article_52954ef6-a127-11ef-aef3-c381ce8308e8.html" },
      { date: "2024", title: "Prouty's overtime goal sends Danvers to the Sweet 16", blurb: "Georgia Prouty wins a state tournament game in overtime.", source: "Salem News", url: "https://www.salemnews.com/sports/powered-by-peach-proutys-overtime-goal-sends-danvers-to-sweet-16/article_51c3c610-9be1-11ef-b64a-af8ffb7c95bf.html" },
      { date: "2024", title: "Hinchion's 400th victory", blurb: "Jimmy Hinchion reaches the milestone with a 3–1 win over Beverly.", source: "Salem News", url: "https://www.salemnews.com/sports/hinchion-hits-milestone-400th-victory-for-danvers/article_debbdfb6-6f05-11ef-bc0b-3fe936168bf8.html" },
      { date: "2021", title: "Bezanson and Chisholm rise to the occasion", blurb: "A column on two seniors, Arianna Bezanson and Gabby Chisholm.", source: "Salem News", url: "https://www.salemnews.com/sports/set-pieces-girls-soccer-column-danvers-seniors-bezanson-chisholm-rise-to-the-occasion/article_3710508e-35f2-11ec-9fc1-137fa4f1a05e.html" },
      { date: "2021", title: "Bezanson is the Gatorade Player of the Year", blurb: "The first Danvers athlete to win the state award.", source: "Salem News", url: "https://www.salemnews.com/sports/bezanson-named-gatorade-player-of-the-year-for-girls-soccer/article_ba0dc2fa-4c58-5b1f-899a-31ff5369a231.html" },
      { date: "2017", title: "First state championship", blurb: "Danvers beats Medway in the Division 2 final.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-girls-soccer-win-first-ever-state-championship/article_9b8f9ea5-a7bb-588d-a646-c4faacec92c7.html" }
    ],
    photos: [
      { src: "images/action/girls-emma-sutherland.jpg", caption: "Emma Sutherland pushes the ball upfield", credit: "@danversfalconsathletics" },
      { src: "images/action/girls-ella-cangiano.jpg", caption: "Ella Cangiano sets up a throw-in", credit: "@danversfalconsathletics" },
      { src: "images/action/girls-dribbling-upfield.jpg", caption: "Dribbling upfield", credit: "@danversfalconsathletics" }
    ]
  },

  /* ===================================================================
     BOYS
     =================================================================== */
  boys: {
    label: "Boys Soccer",
    short: "Boys",
    division: "MIAA Division 2",
    ranking: { rank: 60, of: 61, asOf: "Nov. 3" },   // MIAA power ranking within the division
    headCoach: "Sam Perel",
    coachNote: "3rd season · 17–16–6 entering 2026",
    assistants: ["Nathan Dos Santos", "Jamie Kidney (JV)"],
    links: {
      hudl: BOYS_HUDL,
      hudlVideo: HUDL_ORG + "752825/video",
      maxpreps: BOYS_MP,
      arbiter: "https://www.arbiterlive.com/Teams/Schedule/5746364?activeEntityId=5538",
      school: "https://danverspublicschools.org/dhs/athletics/boys-soccer/",
      recordBook: "https://docs.google.com/spreadsheets/d/18a7tVEOYReMH80QCl6_rTqgiZfDyWE195MJkjmbHhLQ/edit?gid=1756060361"
    },

    statsAsOf: "Season complete: 18 games (Oct. 30, 2026)",

    schedule: [
      /* Scrimmages — listed on the school's schedule, not counted in the record */
      { id: 101, date: "2026-08-29T09:00", opponent: "St. Mary's", mascot: "Spartans", home: true, league: false, site: HOME,
        scrimmage: true, result: null, notes: [] },
      { id: 102, date: "2026-08-31T16:00", opponent: "Mystic Valley", mascot: "Eagles", home: false, league: false, site: "Mystic Valley athletic complex, Malden",
        scrimmage: true, result: "T", us: 0, them: 0, notes: [] },

      { id: 1, date: "2026-09-08T16:00", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, site: "Piper Field, Marblehead",
        result: "L", us: 0, them: 7,
        halves: { us: [0, 0], them: [4, 3] },
        scorers: [], assists: [],
        notes: ["Season opener"],
        sources: [{ label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-marblehead/9-8-2026/?c=6107b017-a490-4a30-be2d-361e7d030547" }] },

      { id: 2, date: "2026-09-14T16:30", opponent: "Winthrop", mascot: "Vikings", home: false, league: true, site: "Miller Field, Winthrop",
        result: "L", us: 0, them: 7,
        halves: null,
        scorers: [], assists: [],
        notes: [],
        sources: [{ label: "Salem News roundup, Sept. 14", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-winthrop/9-14-2026/?c=6671ae04-02e7-467d-9be0-f444fae9cb7f" }] },

      { id: 3, date: "2026-09-16T17:30", opponent: "Beverly", mascot: "Panthers", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 5,
        halves: { us: [0, 0], them: [1, 4] },
        summary: "Danvers trailed by a goal at halftime, but four second-half Beverly goals put it away. The Falcons, who don't have a single starter back from last year, lost five players to cramping early in the second half.",
        scorers: [], assists: [],
        standouts: ["Lucas St. Pierre", "Matthew McCrea", "Adrian Sazo"],
        notes: ["Five Danvers players left the game early in the second half with cramps"],
        video: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWFlOWRlNGE3NmY1YzlhMGIyZjhiYzE%3D",
        replay: "https://www.youtube.com/watch?v=-OySNUhhUxQ", replayBy: "DCAT (YouTube)",
        sources: [{ label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=-OySNUhhUxQ" }, { label: "Salem News roundup, Sept. 16", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/beverly-vs-danvers/9-16-2026/?c=b309f7ec-5e7d-46e5-9cba-c635d26de734" }] },

      { id: 4, date: "2026-09-18T16:00", opponent: "Pioneer Charter", mascot: "", home: true, league: false, site: MORSE,
        result: "L", us: 0, them: 4,
        halves: { us: [0, 0], them: [1, 3] },
        summary: "Down just a goal at halftime, the young Falcons couldn't find the equalizer and gave up three in the second half.",
        scorers: [], assists: [],
        notes: ["Opponent: Pioneer Charter School of Science (Everett)"],
        video: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWI1MDAyNzk5NTc1MDYwMzM3MGNhYjY%3D",
        replay: "https://www.youtube.com/watch?v=2N-uEpYT0fs", replayBy: "DCAT (YouTube)",
        sources: [{ label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=2N-uEpYT0fs" }, { label: "Salem News roundup, Sept. 18", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-pioneer-charter-school-of-science-everett/9-18-2026/?c=8f4f221e-814b-4ebd-8907-c3c7cc5e7621" }] },

      { id: 5, date: "2026-09-21T16:00", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 7,
        halves: { us: [0, 0], them: [4, 3] },
        scorers: [], assists: [],
        notes: ["Masconomet came in unbeaten", "Sam Costa and Luke Fiedler each scored twice for Masconomet"],
        video: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWI1MDFmNDk5NTc1MDYwMzM3MGQzNjU%3D",
        replay: "https://www.youtube.com/watch?v=M4GqB3m6tPo", replayBy: "DCAT (YouTube)",
        sources: [{ label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=M4GqB3m6tPo" }, { label: "Salem News roundup, Sept. 21", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-masconomet-regional-boxford/9-21-2026/?c=c40fa034-938e-402b-919b-75fcb25ffbe0" }] },

      { id: 6, date: "2026-09-23T16:30", opponent: "Saugus", mascot: "Sachems", home: false, league: true, site: "Serino Field, Saugus",
        result: "W", us: 2, them: 1,
        halves: null,
        summary: "Nathan Kounga scored both goals — one off an Andrew Morse free kick, the other off a cross from Alejandro Henry — to give the Falcons their first win of the season.",
        scorers: [["Nathan Kounga", 2]],
        assists: [["Andrew Morse", 1], ["Alejandro Henry", 1]],
        plays: [
          { when: "—", play: "Nathan Kounga, off an Andrew Morse free kick", score: null },
          { when: "—", play: "Nathan Kounga, off an Alejandro Henry cross", score: null }
        ],
        standouts: ["Matthew McCrea", "Mateo Musta", "Luke Wynott", "Lucas St. Pierre", "Cam Sillars", "Bradley Powers", "Adrian Sazo", "Gideon Achilles"],
        notes: ["First win of the season"],
        replay: "https://www.youtube.com/watch?v=c8QCl_Ya3NY", replayBy: "Saugus TV (YouTube)",
        sources: [{ label: "Salem News roundup, Sept. 23", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-saugus/9-23-2026/?c=bfc64097-bc8f-4364-9ea9-8f1c1db94296" }] },

      { id: 7, date: "2026-09-28T18:00", opponent: "Peabody", mascot: "Tanners", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 3,
        halves: { us: [0, 0], them: [1, 2] },
        summary: "Peabody led 1–0 at the half on a penalty kick and added two more after the break.",
        scorers: [], assists: [],
        notes: ["Jason Decost had a goal and an assist for Peabody"],
        video: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWJkNjhhZDI5MmYxMDIzODVhZmI0YWE%3D",
        replay: "https://www.youtube.com/watch?v=pLj1Wjmv1jA", replayBy: "DCAT (YouTube)",
        sources: [{ label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=pLj1Wjmv1jA" }, { label: "Salem News roundup, Sept. 28", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-peabody-veterans-memorial/9-28-2026/?c=3425d68f-bfe6-4097-a5af-188752707a09" }] },

      { id: 8, date: "2026-09-30T18:00", opponent: "Marblehead", mascot: "Magicians", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 7,
        halves: { us: [0, 0], them: [6, 1] },
        summary: "Missing three starters to injury, the Falcons played much better in the second half, giving up just one goal after the break.",
        scorers: [], assists: [],
        standouts: ["Nathan Kounga", "Eoannis Nako", "Landon Raftery", "Lucas St. Pierre", "Gideon Achilles", "Matthew McCrea", "Bryce Page"],
        notes: ["Three starters out injured"],
        video: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWMwMDRmNGM0NGFmNDUyMWFkYzgzNTk%3D",
        replay: "https://www.youtube.com/watch?v=fG9yuGqVkKk", replayBy: "DCAT (YouTube)",
        sources: [{ label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=fG9yuGqVkKk" }, { label: "Salem News roundup, Sept. 30", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-marblehead/9-30-2026/?c=e0b34b4d-c3ad-46f6-9516-1e75d936b589" }] },

      { id: 9, date: "2026-10-05T18:30", opponent: "Swampscott", mascot: "Big Blue", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 3,
        halves: null,
        scorers: [], assists: [],
        notes: ["Enzo Douillette, Konrad Pitman and Ollie Braham scored for Swampscott"],
        video: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWM2YzNjZjA5M2Y3MjQ1NGUxZDc1MTk%3D",
        replay: "https://www.youtube.com/watch?v=98ktkMbVFjY", replayBy: "DCAT (YouTube)",
        sources: [{ label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=98ktkMbVFjY" }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-swampscott/10-5-2026/?c=477c3af4-6bdc-4842-bbe6-90643a06c925" }] },

      { id: 10, date: "2026-10-10T12:00", opponent: "Bishop Fenwick", mascot: "Crusaders", home: false, league: false, site: "Donaldson Field, Peabody",
        result: "L", us: 0, them: 2,
        halves: null,
        scorers: [], assists: [],
        notes: [],
        sources: [{ label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/bishop-fenwick-peabody-vs-danvers/10-10-2026/?c=975bff4e-b5f0-4fca-90aa-cccdcac34e72" }] },

      { id: 11, date: "2026-10-12T16:30", opponent: "Lynn Classical", mascot: "Rams", home: false, league: false, site: "Manning Field, Lynn",
        result: "L", us: 1, them: 2,
        halves: null,
        summary: "Sophomore Andrew Morse finished a pass from classmate Mateo Musta to give the Falcons the lead, but Lynn Classical answered with two goals.",
        scorers: [["Andrew Morse", 1]],
        assists: [["Mateo Musta", 1]],
        plays: [{ when: "—", play: "Andrew Morse (Mateo Musta)", score: "1–0" }],
        standouts: ["Lucas St. Pierre", "Luke Wynott", "Matthew McCrea", "Cam Sillars", "Bradley Powers", "Drew Maioli"],
        notes: [],
        replay: "https://www.youtube.com/watch?v=ulVvpUS44UU", replayBy: "Lynn Educational Television (YouTube)",
        sources: [{ label: "Salem News roundup, Oct. 12", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-lynn-classical/10-12-2026/?c=9b3bc863-7734-4c04-82a8-c1112463e67b" }] },

      { id: 12, date: "2026-10-14T16:00", opponent: "Beverly", mascot: "Panthers", home: false, league: true, site: "Beverly High School, Beverly",
        result: "L", us: 0, them: 7,
        halves: null,
        summary: "Beverly completed the season sweep with a convincing home win.",
        scorers: [], assists: [],
        notes: [],
        replay: "https://www.youtube.com/watch?v=Zeyp4IM71OY", replayBy: "BevCam (YouTube)",
        sources: [{ label: "Salem News roundup, Oct. 14", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/beverly-vs-danvers/10-14-2026/?c=b89e44aa-a16e-4734-8511-a008f63a1487" }] },

      { id: 13, date: "2026-10-16T16:00", opponent: "Gloucester", mascot: "Fishermen", home: false, league: false, site: "Newell Stadium, Gloucester",
        result: "L", us: 1, them: 2,
        halves: { us: [1, 0], them: [0, 2] },
        summary: "Matthew McCrea scored to give the Falcons a 1–0 halftime lead, but Gloucester tied it on a shot that deflected off a Danvers defender and won it about five minutes from the end off a corner kick. \"Danvers is a nice young team, they put up a good fight,\" Gloucester coach Armando Marnoto said.",
        scorers: [["Matthew McCrea", 1]], assists: [],
        notes: ["The first of two meetings with Gloucester; the Oct. 28 game is the NEC one"],
        replay: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gama87b0df8a2", replayBy: "NFHS Network",
        sources: [
          { label: "Area roundup, Oct. 18", url: null },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-gloucester/10-16-2026/?c=c3e0e5c5-02fb-4af2-b37a-c11e670ee07b" }
        ] },

      { id: 14, date: "2026-10-19T17:30", opponent: "Salem", mascot: "Witches", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 2,
        halves: { us: [0, 0], them: [0, 2] },
        summary: "A scoreless first half gave way to two second-half goals from Salem senior captain Henry Beauparlant.",
        scorers: [], assists: [],
        notes: [],
        video: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWQ5YzFjY2RlNzVlNzkzNmQ1ZmViOTA%3D",
        sources: [{ label: "Salem News roundup, Oct. 19", url: null }, { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-salem/10-19-2026/?c=0e4ae061-c418-407b-b2c5-b3089fe6e0aa" }] },

      { id: 15, date: "2026-10-21T16:00", opponent: "Masconomet", mascot: "Chieftains", home: false, league: true, site: "Masconomet Regional, Boxford",
        result: "L", us: 0, them: 7,
        halves: null,
        summary: "Masconomet won 7–0 on its home field, the same score as the first meeting in Danvers.",
        scorers: [], assists: [],
        notes: ["Second meeting — Masconomet also won 7–0 on Sept. 21", "Matteo Stefanelli scored three for Masconomet and Luke Fiedler had two"],
        sources: [{ label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-masconomet-regional-boxford/10-21-2026/?c=72a09f70-101c-453e-998a-ab39c39bedac" }] },
      { id: 16, date: "2026-10-26T16:00", opponent: "Peabody", mascot: "Tanners", home: false, league: true, site: "Peabody Veterans Memorial HS, Peabody",
        result: "T", us: 0, them: 0,
        halves: { us: [0, 0], them: [0, 0] },
        summary: "Goalkeeper Drew Maioli kept a clean sheet as Danvers held Peabody scoreless on the road for a 0–0 draw, a month after the Tanners won 3–0 in Danvers. The tie ended a nine-game losing streak.",
        scorers: [], assists: [],
        shutout: ["Drew Maioli"],
        replay: "https://fan.hudl.com/usa/ma/peabody/organization/31344/peabody-veterans-high-school/team/667970/boys-varsity-soccer/watch?b=QnJvYWRjYXN0NDIzMjg0Mg%3D%3D",
        notes: ["Second meeting — Peabody won 3–0 on Sept. 28"],
        sources: [
          { label: "Livestream on Hudl", url: "https://fan.hudl.com/usa/ma/peabody/organization/31344/peabody-veterans-high-school/team/667970/boys-varsity-soccer/watch?b=QnJvYWRjYXN0NDIzMjg0Mg%3D%3D" },
          { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/soccer/match/danvers-vs-peabody-veterans-memorial/10-26-2026/?c=8e9d8f0b-8683-43f8-aee6-928d7f9c9b7f" }
        ] },
      { id: 17, date: "2026-10-28T18:30", opponent: "Gloucester", mascot: "Fishermen", home: true, league: true, site: HOME,
        result: "L", us: 0, them: 2,
        halves: null,
        summary: "Gloucester shut out the Falcons 2–0 at Deering Stadium to sweep the season series, 12 days after a 2–1 win in Gloucester.",
        scorers: [], assists: [],
        notes: ["Senior Night", "Second meeting — Gloucester won 2–1 on Oct. 16"],
        replay: "https://www.youtube.com/watch?v=yahxjiD2MwU", replayBy: "DCAT (YouTube)",
        sources: [
          { label: "MaxPreps recap", url: "https://www.maxpreps.com/news/pd3lzQPSx0y9xV9rrXQEww/soccer-recap-gloucester-blanks-danvers.htm" },
          { label: "Gloucester High scores, Oct. 28 (Good Morning Gloucester)", url: "https://goodmorninggloucester.com/2026/10/29/gloucester-high-school-fishermen-yesterdays-scores/" }
        ] },
      { id: 18, date: "2026-10-30T18:30", opponent: "Essex Tech", mascot: "Hawks", home: true, league: false, site: MORSE,
        result: "L", us: 0, them: 4,
        halves: null,
        summary: "Essex Tech shut out the Falcons 4–0 at Morse Field in the season finale.",
        scorers: [], assists: [],
        notes: ["Season finale", "Essex Tech improved to 10–7–2"],
        sources: [{ label: "MaxPreps recap", url: "https://www.maxpreps.com/news/HzjOW2fcQ0yZd4tixJrcWg/soccer-recap-essex-north-shore-agric-and-tech-school-holds-danvers-scoreless.htm" }] }
    ],

    /* -----------------------------------------------------------------
       ROSTER — numbers and classes from the school's team page (Arbiter
       Live). Captains and their positions per the Salem News 2026
       preview; other positions are still TBD.
       ----------------------------------------------------------------- */
    players: [
      { name: "Nathan Kounga", num: 3, pos: ["F"], grade: "Sr.", captain: true },
      { name: "Bryce Page", num: 13, pos: ["D"], grade: "Sr.", captain: true },
      { name: "Matthew McCrea", num: 7, pos: ["M"], grade: "Jr.", captain: true },
      { name: "Luke Wynott", num: 2, pos: ["M"], grade: "Jr.", captain: true },
      { name: "Andrew Morse", num: 16, pos: [], grade: "So.", captain: false },
      { name: "Alejandro Henry", num: 18, pos: [], grade: "So.", captain: false },
      { name: "Mateo Musta", num: 14, pos: [], grade: "So.", captain: false },
      { name: "Lucas St. Pierre", num: 10, pos: [], grade: "Fr.", captain: false },
      { name: "Adrian Sazo", num: 17, pos: [], grade: "Jr.", captain: false },
      { name: "Eoannis Nako", num: 20, pos: [], grade: "Sr.", captain: false },
      { name: "Gideon Achilles", num: 21, pos: [], grade: "Fr.", captain: false },
      { name: "Cam Sillars", num: 15, pos: [], grade: "Fr.", captain: false },
      { name: "Bradley Powers", num: 11, pos: [], grade: "So.", captain: false },
      { name: "Landon Raftery", num: 9, pos: [], grade: "So.", captain: false },
      { name: "Drew Maioli", num: 24, pos: ["GK"], grade: "Jr.", captain: false },
      { name: "Arthur Dos Santos", num: 1, pos: [], grade: "Sr.", captain: false },
      { name: "Beckett Serino", num: 4, pos: [], grade: "So.", captain: false },
      { name: "Joseph Moreschi", num: 5, pos: [], grade: "Sr.", captain: false },
      { name: "Atharva Aher", num: 6, pos: [], grade: "Jr.", captain: false },
      { name: "Liam Winterton", num: 8, pos: [], grade: "So.", captain: false },
      { name: "Jayko Lora", num: 12, pos: [], grade: "So.", captain: false },
      { name: "Jeronimo Silva", num: 25, pos: [], grade: "Jr.", captain: false },
      { name: "Conner Cassidy", num: null, pos: [], grade: "Sr.", captain: false }
    ],

    /* -----------------------------------------------------------------
       HISTORY — from the school's athletics page and the Danvers Boys
       Soccer Record Book.
       ----------------------------------------------------------------- */
    historyIntro: "Sixteen conference titles, three sectional crowns and more than fifty seasons of Danvers soccer — the teams, the coaches and the players who wore royal blue.",
    banners: [
      { year: 2004, label: "Sectional Champions" },
      { year: 2003, label: "Sectional Champions" },
      { year: 1993, label: "D2 North & Eastern Mass. Champions" }
    ],
    necTitles: [1974, 1977, 1978, 1993, 1994, 1996, 1998, 1999, 2002, 2004, 2010, 2011, 2012, 2013, 2014, 2016],
    historyTile: ["Sectional titles", "3", "1993 · 2003 · 2004"],
    historyNote: "",

    seasons: [
      [2026, 1, 16, 1, "Sam Perel", "1–11–1 in the NEC", "Did not qualify"],
      [2025, 8, 8, 3, "Sam Perel", "4th", "Preliminary round as the No. 38 seed: lost 2–1 to No. 27 Chelsea"],
      [2024, 9, 8, 3, "Sam Perel", "4th", "Round of 32 as the No. 25 seed: beat No. 40 Taconic 3–1 in the preliminary round, lost 2–0 to No. 8 Weston"],
      [2023, 4, 12, 2, "Tony Vatousios", "5th", ""],
      [2022, 3, 14, 1, "Tony Vatousios", "5th", ""],
      [2021, 6, 7, 5, "Tony Vatousios", "3rd", ""],
      [2020, 2, 6, 1, "Michael Chase", "", ""],
      [2019, 3, 11, 4, "Michael Chase", "5th", ""],
      [2018, 6, 9, 3, "Pawel Brzykcy", "4th", ""],
      [2017, 12, 4, 4, "Pawel Brzykcy", "", "Division 2 North quarterfinals as the No. 7 seed: beat No. 10 Salem 5–0, lost 2–1 to No. 2 Masconomet in overtime"],
      [2016, 17, 2, 1, "Pawel Brzykcy", "NEC Champions", "Division 2 North semifinals as the No. 2 seed: beat No. 15 Burlington 3–2 on penalty kicks and No. 10 North Andover 3–2, lost 2–1 to No. 3 Beverly in overtime"],
      [2015, 11, 3, 5, "Michael Chase", "2nd", "North first round as the No. 8 seed: lost 2–0 to No. 9 Masconomet"],
      [2014, 8, 8, 2, "Michael Chase", "NEC Champions", "North first round as the No. 14 seed: lost 4–0 to No. 3 Beverly"],
      [2013, 12, 3, 6, "Michael Chase", "NEC Champions", "North quarterfinals as the No. 6 seed: beat No. 11 Greater Lowell 4–3, lost 3–0 to No. 3 Masconomet"],
      [2012, 15, 4, 1, "Michael Chase", "NEC Champions", "North quarterfinals as the No. 4 seed: beat No. 13 Lynn Tech 5–1, lost 5–3 to No. 5 Concord-Carlisle"],
      [2011, 16, 4, 2, "Michael Chase", "NEC Champions", "North semifinals as the No. 1 seed: beat No. 16 Bedford 3–2 on penalty kicks and No. 9 Pentucket 2–1, lost 2–1 to No. 20 Wayland in overtime"],
      [2010, null, null, null, "Michael Chase", "NEC Co-Champions", ""],
      [2009, 15, 3, 4, "Antonio Large", "NEC Champions", "North semifinals as the No. 5 seed: beat No. 21 Malden Catholic 1–0 on penalty kicks and No. 20 Arlington 3–0, lost 2–0 to No. 8 Concord-Carlisle"],
      [2008, 8, 7, 4, "Antonio Large", "2nd", "North first round as the No. 19 seed: beat No. 14 Melrose 3–2 on penalty kicks in the preliminary round, lost 4–3 to No. 3 Chelsea in overtime"],
      [2007, 11, 8, 0, "Antonio Large", "", "North first round as the No. 13 seed: lost 2–0 to No. 4 Masconomet"],
      [2006, 12, 6, 0, "Antonio Large", "", "North first round as the No. 8 seed: lost 1–0 to No. 9 North Andover", "Regular season only"],
      [2005, 11, 3, 1, "Michael Chase", "", "North first round as the No. 9 seed: lost 7–5 to No. 8 Newburyport"],
      [2004, 18, 3, 2, "Michael Chase", "NEC Champions", "North Champions as the No. 4 seed: beat No. 13 Dracut 3–1, No. 5 Lincoln-Sudbury 2–1, No. 9 Winchester 3–2 and No. 14 Westford Academy 2–1, lost the state semifinal 3–2 to Somerset"],
      [2003, 18, 5, 0, "Michael Chase", "", "North Champions as the No. 7 seed: beat No. 10 Greater Lowell 5–0, No. 2 Masconomet 1–0 in overtime, No. 11 Woburn 4–3 on penalty kicks and No. 9 Concord-Carlisle 2–1, lost the state semifinal 2–1 to Middleboro"],
      [2002, 15, 3, 1, "Phil Sullivan", "NEC Champions", "North first round as the No. 4 seed: lost 2–1 to No. 13 Melrose"],
      [2001, 14, 2, 2, "Phil Sullivan", "2nd", "North quarterfinals as the No. 5 seed: beat No. 21 Burke 3–2, lost 2–0 to No. 4 Masconomet", "Regular season only"],
      [2000, 12, 4, 2, "Phil Sullivan", "", "North semifinals as the No. 9 seed: beat No. 8 Arlington 2–1 and No. 16 Winchester 3–1, lost 3–2 to No. 5 North Andover"],
      [1999, 16, 2, 0, "Phil Sullivan", "NEC Champions", "North quarterfinals as the No. 3 seed: beat No. 14 Concord-Carlisle 2–1, lost 3–2 to No. 11 Winchester", "Regular season only"],
      [1998, 14, 2, 3, "Phil Sullivan", "Tied for 1st", "North first round as the No. 2 seed: lost 2–1 to No. 15 North Andover in overtime"],
      [1997, 12, 3, 3, "Phil Sullivan", "2nd", "Third round"],
      [1996, 17, 1, 2, "Phil Sullivan", "", ""],
      [1995, 14, 4, 2, "Phil Sullivan", "", "Second round"],
      [1994, 16, 0, 2, "Phil Sullivan", "", ""],
      [1993, 20, 2, 2, "Phil Sullivan", "NEC Champions", "Division 2 North and Eastern Mass. Champions: beat Reading 3–0 for the North title, lost the state final 3–1 to Shepherd Hill"],
      [1992, 15, 3, 2, "Phil Sullivan", "2nd", ""],
      [1991, 14, 2, 2, "Phil Sullivan", "", "North final: lost 2–0 to Burlington"],
      [1990, 13, 3, 2, "Phil Sullivan", "", ""],
      [1989, 11, 6, 1, "Phil Sullivan", "", "Quarterfinals"],
      [1988, 11, 5, 2, "Doug MacDonald", "3rd", ""],
      [1987, 3, 10, 4, "Phil Grayton", "", ""],
      [1986, null, null, null, "Phil Grayton", "", ""],
      [1985, 1, 13, 4, "Phil Grayton", "", ""],
      [1984, 6, 11, 1, "Phil Grayton", "", ""],
      [1983, 11, 5, 2, "John Greene", "5th", ""],
      [1982, 6, 8, 0, "John Greene", "", "", "NEC games only"],
      [1981, 9, 3, 2, "John Greene", "2nd", "First round", "NEC games only"],
      [1980, null, null, null, "John Greene", "4th", ""],
      [1979, 10, 5, 3, "John Greene", "", ""],
      [1978, 12, 3, 3, "John Greene", "NEC Champions", ""],
      [1977, 13, 3, 2, "John Greene", "NEC Champions", "State semifinals"],
      [1976, 6, 6, 6, "John Greene", "", ""],
      [1975, 8, 5, 5, "John Greene", "", ""],
      [1974, 15, 3, 0, "John Greene", "NEC Champions", ""],
      [1973, 10, 5, 1, "John Greene", "3rd", ""],
      [1972, 10, 2, 3, "", "", ""],
      [1971, 3, 10, 1, "", "", ""]
    ],

    /* Captains and honors by season, from the record book's Team Records tab.
       allLeague: NEC All-League / All-Conference · allStars: NEC All-Stars
       (POY) = NEC Player of the Year. Leave out anything the book doesn't
       have. "…" marks a name the book doesn't finish. */
    honors: [
      { year: 2026, captains: "Luke Wynott, Matt McCrea, Nathan Kounga, Bryce Page", allStars: "Andrew Morse" },
      { year: 2025, captains: "Luca D'Angelo, Jack Chronis, Gianluca Locilento, Drew Godfried, Connor DiTomaso", allLeague: "Gianluca Locilento" },
      { year: 2024, captains: "Bradley Piscitello, Kevin Oulette, Keegan Witterton", allLeague: "Gianluca Locilento" },
      { year: 2023, captains: "Chris McCrea, Kevin Oulette, Bradley Piscitello" },
      { year: 2022, captains: "Spencer Keyes, Daniel Vatousios, Daniel Molina", allStars: "Spencer Keyes", note: "Salem News all-star: Spencer Keyes; honorable mention: Daniel Molina, Daniel Vatousios" },
      { year: 2021, captains: "Adam Mentzer, Sean Ouellette, Ali Elhadidy", allLeague: "Chance Prouty" },
      { year: 2020, captains: "Dillon Driscoll, Thomas Lisi, Ben Nourai, Ryan Overberg" },
      { year: 2019, captains: "Mohammad Elhadidy, Connor Fitzgerald, Nicholas Nadeu, Declan Quinn, Daniel Rossitto", note: "Salem News honorable mention: Connor Fitzgerald, Daniel Rossitto" },
      { year: 2018, captains: "Matt Brennan, Kevin Jordan, Kyle White", allLeague: "Kevin Jordan", note: "Salem News all-star: Kevin Jordan; NEC honorable mention: Kyle White" },
      { year: 2017, captains: "Kevin Jordan, Teddy Vaillancourt", allLeague: "Kevin Jordan, Jay McPherson" },
      { year: 2016, captains: "James McEachern, Jackson McPherson, Spencer Persson", allLeague: "Jay McPherson (NEC MVP), Jackson McPherson, Spencer Persson",
        note: "Pawel Brzykcy: NEC Coach of the Year" },
      { year: 2015, captains: "Cameron Bornstein, Spencer Persson", allLeague: "Jackson McPherson, Jay McPherson, Spencer Persson" },
      { year: 2014, captains: "Ryan Buchanan, Nikolay Sakhin, Cameron Bornstein, Kyle Cahill", allLeague: "Ryan Buchanan, Spencer Persson, Kyle Cahill" },
      { year: 2013, captains: "Matthew Kidney, Zach Noring", allLeague: "Cameron Bornstein" },
      { year: 2012, captains: "Matt Hogan, Eric Martin, Brian Trefry" },
      { year: 2011, captains: "JD Hodgkins, Eric Martin" },
      { year: 2010, allLeague: "Andrew Douglass, Nick Gikas, Ethan Collins, Cater Ocko, Eric Martin, Nick Strangie" },
      { year: 2009, captains: "Dylan Davis, Ben Pasquariello, Chris Ciampa",
        allLeague: "Eric Martin (POY), Chris Ciampa, Dylan Davis, Tom Conway, Tom Hurley, Andrew Mikulski, Aaron Tye", note: "Chris Ciampa: Boston Globe All-Scholastic and Coaches All-State; he led Eastern Mass. with 33 goals and 14 assists." },
      { year: 2008, captains: "Ben Pasquariello, David Wright" },
      { year: 2007, captains: "Phil Marchwinski, Tim Davison", allLeague: "Phil Marchwinski", note: "Phil Marchwinski: Eastern Mass. recognition" },
      { year: 2006, captains: "Eric Oxford, Matt Dabrieo" },
      { year: 2005, captains: "Matt Chin, Andrew Ames, Matt Dabrieo" },
      { year: 2004, captains: "Joe Dattoli, Dan Powers, Joe Coulson", allLeague: "Joe Dattoli (POY), Steve Ibanez, Matt Dabrieo",
        note: "Joe Dattoli: All-New England" },
      { year: 2003, captains: "Kevin Powers, John Thayer", allLeague: "Mark Downing" },
      { year: 2002, captains: "Ed Lamy, Dan Bastable" },
      { year: 2001, captains: "Adam Crawford, Eric Girard, Andrew Giunta" },
      { year: 2000, captains: "Marc McQuesten, Andy Stevenson, Matt Valentine" },
      { year: 1999, captains: "Alex Burg, Rich Mandelbaum", allStars: "Berg, McQuesten, Mandelbaum, Valentine" },
      { year: 1998, captains: "Larry Conroy, Jeff Bruhm", allStars: "Larry Conroy, Jeff Bruhm, Al Berg" },
      { year: 1997, captains: "Larry Anthony, Ean Sullivan" },
      { year: 1996, captains: "K. Susi, A. Lewis, M. Chase, K. MacNeil" },
      { year: 1995, captains: "Kim Bruhm, Ben Howland, Mike Chase" },
      { year: 1993, captains: "Andy Ouimette, Ky Nyugun, Conroy" },
      { year: 1992, captains: "Mike Tortolano, Tom Boudreau, Jim LaChapelle, Ky Nyugen" },
      { year: 1991, captains: "Ken DeAlmeida, Chris Pourde, Darin Edler, Matt Vetree" },
      { year: 1989, captains: "Rob Horn and …", allStars: "Kevin Smith, Scott Sillars" },
      { year: 1988, allLeague: "Seth Klaiman (NEC MVP)", allStars: "Kevin Smith, Frank Koczalka", note: "Doug MacDonald: Coach of the Year" },
      { year: 1987, captains: "Seth Klaiman, Brian Dix" },
      { year: 1986, captains: "G. Stamulis, T. Merkle, E. Butler" },
      { year: 1985, captains: "Shawn Hills, Ceroi Mello", allStars: "Shawn Hills and …" },
      { year: 1984, captains: "Steve Horn, Barry Hobey", allStars: "Steve Horn, Barry Hobey" },
      { year: 1983, captains: "Ted Klemm, Bill Begin" },
      { year: 1982, captains: "Jim Sullivan and …" },
      { year: 1981, captains: "John Fitzgerald, Jeff St. Cyr, Jeff Phinney", allStars: "Jeff Phinney, Jeff St. Cyr" },
      { year: 1980, captains: "Shawn Sullivan, Peter Marshall, Brian Ellis" },
      { year: 1979, captains: "Mark Grabowski, Dave Twombly, Shawn Sullivan", allStars: "Bob White (MVP), Shawn Sullivan, Greg Curtis" },
      { year: 1978, captains: "Tom Creese, Jeff Hines", allLeague: "Phil Abbott (MVP), Tom Creese, Dave Twombly" },
      { year: 1977, captains: "Steve Begin, Mark Castellano, Ralph Cardarelli" },
      { year: 1976, captains: "Al Griffith, Steve Begin", allLeague: "Al Griffith (MVP)" },
      { year: 1975, captains: "Steve Begin, Corey Melvin" },
      { year: 1973, captains: "Dave Cerat, Jack Sweeney" }
    ],

    milestones: [
      { year: "1971", text: "The earliest season with a record on file: 3–10–1." },
      { year: "1974", text: "A 15–3 season under John Greene brings the first Northeastern Conference title." },
      { year: "1977", text: "NEC champions again, and a run to the state semifinals." },
      { year: "1993", text: "The Falcons go 20–2–2 and win the Division 2 North and Eastern Massachusetts championships, then lose the state final 3–1 to Shepherd Hill." },
      { year: "1994", text: "An unbeaten 16–0–2 season under Phil Sullivan." },
      { year: "2003", text: "North champions, 2–1 over Concord-Carlisle, the first of two straight." },
      { year: "2004", text: "An 18–3–2 NEC and North title team led by Joe Dattoli, the conference Player of the Year and an All-New England pick." },
      { year: "2010–14", text: "Five straight conference titles." },
      { year: "2016", text: "17–2–1 and NEC champions. Jay McPherson is the conference MVP and Pawel Brzykcy the NEC Coach of the Year." },
      { year: "2024", text: "Sam Perel's first season: a 9–8–3 record and a state tournament win, the program's first trip back since 2017." }
    ],

    legends: [
      { name: "Joe Dattoli", role: "Captain 2004 · NEC Player of the Year",
        bio: "The conference Player of the Year and an All-New England selection in 2004, when he captained an 18–3–2 team to the NEC title.",
        tags: ["NEC Player of the Year", "All-New England"] },
      { name: "Eric Martin", role: "2009–2012 · NEC Player of the Year 2009",
        bio: "Named the NEC Player of the Year in 2009, then captain of the 2011 and 2012 conference championship teams.",
        tags: ["NEC Player of the Year", "2× captain"] },
      { name: "Jay McPherson", role: "2015–2017 · NEC MVP 2016",
        bio: "A three-time all-league pick and the conference MVP on the 17–2–1 team that won the 2016 NEC title and reached the Division 2 North semifinals. McPherson had 20 goals and 24 assists as a senior in 2017, finished with 68 goals and 60 assists, and went on to play at UMass.",
        tags: ["NEC MVP", "3× all-league", "68 goals, 60 assists"] },
      { name: "Spencer Persson", role: "2014–2016 · Captain 2015, 2016",
        bio: "An all-league selection three years running and a two-time captain, including on the 2016 NEC championship team.",
        tags: ["3× all-league", "2× captain"] },
      { name: "Gianluca Locilento", role: "2024–2025 · Captain 2025",
        bio: "The program's all-league selection in both 2024 and 2025, and an NEC All-Conference pick as a senior captain.",
        tags: ["2× all-league", "NEC All-Conference"] },
      { name: "Seth Klaiman", role: "Captain 1987 · NEC MVP 1988",
        bio: "The conference MVP in 1988, when Danvers went 11–5–2 a year after winning three games.",
        tags: ["NEC MVP", "1988"] }
    ],

    /* The individual-records tab of the boys record book is still blank. */
    records: null,

    videos: [
      { title: "Danvers vs. Salem", sub: "Game Recap", season: 2026, len: "1:17", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWQ5YzFjY2RlNzVlNzkzNmQ1ZmViOTA%3D" },
      { title: "Danvers vs. Swampscott", sub: "Game Recap", season: 2026, len: "0:47", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWM2YzNjZjA5M2Y3MjQ1NGUxZDc1MTk%3D" },
      { title: "Danvers vs. Marblehead", sub: "Game Recap", season: 2026, len: "0:46", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWMwMDRmNGM0NGFmNDUyMWFkYzgzNTk%3D" },
      { title: "Danvers vs. Peabody", sub: "Game Recap", season: 2026, len: "0:32", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWJkNjhhZDI5MmYxMDIzODVhZmI0YWE%3D" },
      { title: "Danvers vs. Masconomet", sub: "Game Recap", season: 2026, len: "1:17", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWI1MDFmNDk5NTc1MDYwMzM3MGQzNjU%3D" },
      { title: "Danvers vs. Pioneer Charter", sub: "Game Recap", season: 2026, len: "0:47", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWI1MDAyNzk5NTc1MDYwMzM3MGNhYjY%3D" },
      { title: "Danvers vs. Beverly", sub: "Game Recap", season: 2026, len: "1:02", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWFlOWRlNGE3NmY1YzlhMGIyZjhiYzE%3D" },
      { title: "Danvers vs. Bishop Fenwick", sub: "Full Game · Oct. 29, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "1r3cq6ugAgw" },
      { title: "Danvers vs. Rockport", sub: "Full Game · Oct. 25, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "GVJ3bNrOHbo" },
      { title: "Danvers at Marblehead", sub: "Full Game · Oct. 15, 2025", season: 2025, len: "Full game", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=sTIl2D3BMWI" },
      { title: "Danvers vs. Masconomet", sub: "Full Game · Oct. 8, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "dgS85CzfocQ" },
      { title: "Danvers vs. Saugus", sub: "Full Game · Oct. 6, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "3XyyHk06AjE" },
      { title: "Danvers at Swampscott", sub: "Full Game · Sept. 26, 2025", season: 2025, len: "Full game", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=SdiB9xNTWIk" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Sept. 19, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "ctg3T2qbRpY" },
      { title: "Danvers vs. Winthrop", sub: "Full Game · Sept. 17, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "ps12xkUkAdE" },
      { title: "Danvers vs. Pioneer Charter", sub: "Full Game · Sept. 10, 2025", season: 2025, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "aXLAuu0iYW8" },
      { title: "Danvers vs. Weston", sub: "Playoff Highlights", season: 2024, len: "0:33", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzJjMDUwMWQwMmM2NmVlZmUwMTc1ZGI%3D" },
      { title: "Danvers vs. Taconic", sub: "Playoff Highlights", season: 2024, len: "1:33", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzI5OTQ3YmJmMzIzMjU0YzE4ODU3OGM%3D" },
      { title: "Danvers vs. Essex Tech", sub: "Game Highlights", season: 2024, len: "1:26", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzE4MGNkODg5MDJhOTJmY2RlYzViM2I%3D" },
      { title: "Danvers vs. Salem", sub: "Game Highlights", season: 2024, len: "1:39", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzEzYTRlMTVmNjMzNmVmYmNkZjdlYjc%3D" },
      { title: "Danvers vs. Marblehead", sub: "Game Highlights", season: 2024, len: "1:14", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzExMGMwODY5M2I5ODkwMDA1ODBjNjQ%3D" },
      { title: "Danvers vs. Pioneer Charter", sub: "Game Highlights", season: 2024, len: "1:19", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzBlM2IyODRhNjdiMjM1MWJiMzU3ZjQ%3D" },
      { title: "Danvers vs. Bishop Fenwick", sub: "Game Highlights", season: 2024, len: "1:38", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzAxZDliODczMDNiMTk5NzRkMmRmZWE%3D" },
      { title: "Danvers vs. Swampscott", sub: "Game Highlights", season: 2024, len: "1:02", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmZhZjllZDljMTdlMzQ4OTNiNWFhYmU%3D" },
      { title: "Danvers vs. Peabody", sub: "Game Highlights · Sept. 25, 2024", season: 2024, len: "0:54", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmY1YzljZDZhNzA1YWU4Nzg3NDgyOTU%3D" },
      { title: "Danvers at Marblehead", sub: "Game Highlights · Sept. 20, 2024", season: 2024, len: "1:36", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmVlYTM0MDU3MWY2MDc5M2RkOGE4NWQ%3D" },
      { title: "Danvers vs. Masconomet", sub: "Game Highlights · Sept. 16, 2024", season: 2024, len: "1:05", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmU5OTM5NzAyNzA5YTc3YzJmNjk5YWM%3D" },
      { title: "Danvers vs. Salem Academy", sub: "Game Highlights · Sept. 13, 2024", season: 2024, len: "1:20", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmU1Njc1OTliNjU5MzJkYTQ4NGUxNWU%3D" },
      { title: "Danvers vs. Gloucester", sub: "Game Highlights · Sept. 9, 2024", season: 2024, len: "1:06", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmUwOTFmZmU3NGU4YzI2NThjMzBhNzk%3D" },
      { title: "Danvers vs. Beverly", sub: "Game Highlights · Sept. 6, 2024", season: 2024, len: "1:06", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmRkMWU4MzRlNzBkN2Y4NzFkODAyYWU%3D" },
      { title: "Danvers at Peabody", sub: "Game Highlights · Sept. 4, 2024", season: 2024, len: "1:23", url: BOYS_WATCH + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmRkMmQ2NjZjMTNhZTcyZTYwZDVjZDQ%3D" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Oct. 16, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "90EoO2OnsPA" },
      { title: "Danvers vs. Pioneer Charter", sub: "Full Game · Oct. 11, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "6-7B4zXlQfY" },
      { title: "Danvers at Saugus", sub: "Full Game · Oct. 7, 2024", season: 2024, len: "Full game", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=K_7dnYEc_Do" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Sept. 27, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "nw5UesAcinw" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Sept. 25, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "8oOW7qFrIqw" },
      { title: "Danvers vs. Masconomet", sub: "Full Game · Sept. 16, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "UXUBvm17_2E" },
      { title: "Danvers vs. Salem Academy", sub: "Full Game · Sept. 13, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "uj8l4gTCX8Q" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Sept. 6, 2024", season: 2024, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "3lGYI64rkOw" },
      { title: "Danvers vs. Saugus", sub: "Full Game · Oct. 17, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Lu18CNav5Ek" },
      { title: "Danvers at Marblehead", sub: "Full Game · Oct. 11, 2023", season: 2023, len: "Full game", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=Cn3QJqal4NQ" },
      { title: "Danvers at Swampscott", sub: "Full Game · Oct. 4, 2023", season: 2023, len: "Full game", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=keW-IvU8JPo" },
      { title: "Danvers vs. Bishop Fenwick", sub: "Full Game · Oct. 2, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Xq8JXdMAezc" },
      { title: "Danvers vs. Winthrop", sub: "Full Game · Sept. 20, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "bC2UIqX_cS0" },
      { title: "Danvers vs. St. Mary's", sub: "Full Game · Sept. 15, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "vhN8EmvGGQU" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Sept. 13, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "hbbPGYvHHQo" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Sept. 6, 2023", season: 2023, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "SJM0dIcr9J8" },
      { title: "Danvers vs. Salem", sub: "Full Game · Oct. 26, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Yx3XxVuJU_M" },
      { title: "Danvers at Beverly", sub: "Full Game · Oct. 20, 2022", season: 2022, len: "Full game", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=k7EB4h-kFXs" },
      { title: "Danvers at Saugus", sub: "Full Game · Oct. 18, 2022", season: 2022, len: "Full game", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=v67f7rdQYgA" },
      { title: "Danvers at Swampscott", sub: "Full Game · Oct. 14, 2022", season: 2022, len: "Full game", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=UwSzV8k24Mg" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Oct. 12, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "4JR7kFgK414" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Oct. 6, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "OvYv4WZCO9w" },
      { title: "Danvers vs. Pentucket", sub: "Full Game · Oct. 3, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "8skN4LMzfQc" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Sept. 30, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "rWWhJaKu2IE" },
      { title: "Danvers vs. Tewksbury", sub: "Full Game · Sept. 26, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "6G81QZS6IMQ" },
      { title: "Danvers vs. Masconomet", sub: "Full Game · Sept. 23, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "zdwhQDD54E4" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Sept. 19, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "woHHK_aBRCQ" },
      { title: "Danvers vs. Gloucester", sub: "Full Game · Sept. 12, 2022", season: 2022, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Mg5-Qmdd5N0" },
      { title: "Danvers vs. Gloucester", sub: "Full Game · Oct. 30, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "xNA3eptQGyQ" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Oct. 23, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "cY2sXlg74l0" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Oct. 20, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "fOkJvWObt1I" },
      { title: "Danvers vs. Saugus", sub: "Full Game · Oct. 18, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "EeJqzpe6cS0" },
      { title: "Danvers vs. Salem", sub: "Full Game · Oct. 9, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "zpilIzxO8k0" },
      { title: "Danvers vs. Masconomet", sub: "Full Game · Oct. 7, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "myJnO3Nld4I" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Sept. 27, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "gdZTZ0dBAww" },
      { title: "Danvers vs. Winthrop", sub: "Full Game · Sept. 23, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "vkQ0h28DrVY" },
      { title: "Danvers at Beverly", sub: "Full Game · Sept. 21, 2021", season: 2021, len: "Full game", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=YRphbHLXqlA" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Sept. 17, 2021", season: 2021, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "rmRzZGcJ9gU" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Nov. 20, 2020", season: 2020, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "rmlTMz3HxHU" },
      { title: "Danvers vs. Saugus", sub: "Full Game · Nov. 13, 2020", season: 2020, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "AzZhsQXR8eY" },
      { title: "Danvers vs. Gloucester", sub: "Full Game · Oct. 23, 2020", season: 2020, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "Lj31RhpL5UY" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Oct. 29, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "mXvrXhV4Gtc" },
      { title: "Danvers vs. North Reading", sub: "Full Game · Oct. 28, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "irWmkh7kycc" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Oct. 21, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "fle2fy59hyE" },
      { title: "Danvers vs. Beverly", sub: "Full Game · Oct. 15, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "tJxGf3OdBT8" },
      { title: "Danvers at Peabody", sub: "Full Game · Oct. 11, 2019", season: 2019, len: "Full game", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=yvlK9pjV6z4" },
      { title: "Danvers vs. Pentucket", sub: "Full Game · Oct. 8, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "p2MIq5PfffU" },
      { title: "Danvers vs. Lynn Classical", sub: "Full Game · Oct. 7, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "bFpJrlsB7XY" },
      { title: "Danvers vs. Salem", sub: "Full Game · Sept. 25, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "fkR6U7QUA1s" },
      { title: "Danvers at Lynn English", sub: "Full Game · Sept. 23, 2019", season: 2019, len: "Full game", by: "Lynn Educational Television (YouTube)", url: "https://www.youtube.com/watch?v=l_opmCbkZ1M" },
      { title: "Danvers vs. Gloucester", sub: "Full Game · Sept. 17, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "ASURcF2Ulrk" },
      { title: "Danvers vs. Peabody", sub: "Full Game · Sept. 9, 2019", season: 2019, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "DxgMk2SsRsA" },
      { title: "Danvers vs. Swampscott", sub: "Full Game · Oct. 13, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "3YDMgtq1Sc8" },
      { title: "Danvers vs. Marblehead", sub: "Full Game · Oct. 10, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "MSimJ_L8428" },
      { title: "Danvers vs. Somerville", sub: "Full Game · Oct. 4, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "nn5pqUOo3us" },
      { title: "Danvers vs. Revere", sub: "Full Game · Sept. 28, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "VAo2wbRHdPk" },
      { title: "Danvers at Winthrop", sub: "Full Game · Sept. 27, 2018", season: 2018, len: "Full game", by: "Winthrop High Media (YouTube)", url: "https://www.youtube.com/watch?v=9XvbCrqAY60" },
      { title: "Danvers vs. Medway", sub: "Full Game · Sept. 22, 2018", season: 2018, len: "Full game", by: "DCAT (YouTube)", url: DCAT + "fDVi1MEsJZw" }
    ],
    photos: [
      { src: "images/action/boys-on-the-attack.jpg", caption: "The Falcons on the attack", credit: "@danversfalconsathletics" },
      { src: "images/action/boys-lining-up-a-shot.jpg", caption: "Lining up a shot", credit: "@danversfalconsathletics" },
      { src: "images/action/boys-ball-in-the-air.jpg", caption: "Chasing a ball in the air", credit: "@danversfalconsathletics" },
      { src: "images/action/boys-moving-upfield.jpg", caption: "Moving the ball upfield", credit: "@danversfalconsathletics" },
      { src: "images/action/boys-scramble-at-the-goal.jpg", caption: "A scramble in front of the goal", credit: "@danversfalconsathletics" }
    ]
  }
};

/* Position → group used by the filter buttons on the Stats page */
const POSITION_GROUPS = {
  "Forwards": ["F"],
  "Midfielders": ["M"],
  "Defenders": ["D"],
  "Goalkeepers": ["GK"]
};
