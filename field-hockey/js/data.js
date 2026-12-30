/* =====================================================================
   DANVERS FALCONS FIELD HOCKEY — SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   Anything set to null (or left as an empty list) is simply left
   off the site until it is known.
   ===================================================================== */

const HUDL_TEAM = "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/356796/girls-varsity-field-hockey";
const MP = "https://www.maxpreps.com/ma/field-hockey/game/";
const HOME = "Dr. Deering Stadium, Danvers";

const TEAM = {
  school: "Danvers High School",
  name: "Danvers Falcons",
  sport: "Field Hockey",
  season: 2026,
  location: "Danvers, MA",
  conference: "Northeastern Conference",
  division: "MIAA Division 3",
  headCoach: "Jill McGinnity",
  coachNote: "2nd season back at Danvers, 10th overall · 88–48–20 with the Falcons entering 2026",
  assistants: ["Elizabeth Swenson", "Meghan Henrichon (JV)"],
  stadium: "Dr. Deering Stadium",
  address: "60 Cabot Road, Danvers, MA 01923",
  /* MIAA power ranking (published every Tuesday and Friday in season) —
     update rank, of and asOf from miaa.net/power-rankings (Field Hockey · Girls · Division 3) */
  ranking: { rank: 25, of: 54, asOf: "Nov. 3", url: "https://www.miaa.net/power-rankings" },
  /* MIAA state tournament bracket: null until the MIAA posts it (Tue., Nov. 3, 11 a.m.) at
     https://www.miaa.net/miaa-field-hockey-2026-division-3-state-tournament
     Then fill it in from that page and the hub's State Tournament section draws it:
       url:   that bracket page
       seeds: every team in seed order, No. 1 first, as the page's SEEDS line lists them
       games: one entry per game, named by the two seeds in it, with the score in the same order:
              { seeds: [3, 14], score: [28, 7], date: "2026-11-06T19:00", site: "Morse Field, Danvers" }
              note: "OT", "2OT" or "PKs 4–3" (optional) · winner: the winning seed, only when the score is tied
     Add each game once it's set (date and site) and its score once it's played. */
  bracket: {
    url: "https://www.miaa.net/miaa-field-hockey-2026-division-3-state-tournament",
    seeds: ["Sandwich", "Uxbridge", "Dover-Sherborn", "Watertown", "Foxborough", "Gloucester", "Dedham",
            "East Longmeadow", "Medfield", "Medway", "Falmouth", "St. Mary's", "Marlborough",
            "Ursuline Academy", "Weston", "Scituate", "Nauset Regional", "Hanover", "Bellingham",
            "Bishop Fenwick", "Lynnfield", "Blackstone Valley RVT", "St. Bernard's", "Oakmont Regional",
            "Danvers", "Nantucket", "Old Rochester Regional", "Apponequet Regional", "Norwell",
            "Wilmington", "Belchertown", "Groton-Dunstable", "Tantasqua Regional", "North Middlesex Reg.",
            "Franklin County Tech"],
    games: [
      { seeds: [32, 33], score: [0, 1], date: "2026-11-05T16:00", site: "Groton-Dunstable Regional High School, Groton" },
      { seeds: [31, 34], score: [4, 1], date: "2026-11-05T17:00", site: "Belchertown High School, Belchertown" },
      { seeds: [30, 35], score: [2, 0], date: "2026-11-04T18:00", site: "Wilmington High School, Wilmington" },
      { seeds: [16, 17], score: [1, 0], date: "2026-11-07T17:00", site: "Scituate High School, Scituate" },
      { seeds: [8, 25], score: [1, 0], date: "2026-11-05T18:00", site: "East Longmeadow High School, East Longmeadow" },
      { seeds: [9, 24], score: [6, 0], date: "2026-11-05T16:30", site: "Medfield High School, Medfield" },
      { seeds: [4, 29], score: [4, 0], date: "2026-11-05T18:00", site: "Victory Field, Watertown" },
      { seeds: [13, 20], score: [1, 0], date: "2026-11-05T18:00", site: "Whitcomb Middle School, Marlborough" },
      { seeds: [5, 28], score: [4, 0], date: "2026-11-08T10:30", site: "Foxborough High School, Foxborough" },
      { seeds: [12, 21], score: [5, 0], date: "2026-11-07T14:00", site: "Manning Field, Lynn" },
      { seeds: [15, 18], score: [6, 0], date: "2026-11-05T18:00", site: "Weston High School, Weston" },
      { seeds: [7, 26], score: [3, 1], date: "2026-11-08T13:00", site: "Dedham High School, Dedham" },
      { seeds: [10, 23], score: [3, 2], date: "2026-11-07T13:00", site: "Medway High School, Medway" },
      { seeds: [14, 19], score: [1, 0], date: "2026-11-05T17:00", site: "SM Lorusso Complex, Walpole" },
      { seeds: [6, 27], score: [5, 0], date: "2026-11-09T17:00", site: "Gloucester High School, Gloucester" },
      { seeds: [11, 22], score: [2, 1], date: "2026-11-05T17:00", site: "Falmouth High School, Falmouth" },
      { seeds: [3, 30], score: [6, 0], date: "2026-11-07T16:00", site: "Dover-Sherborn High School, Dover" },
      { seeds: [1, 33], score: [7, 0], date: "2026-11-08T16:30", site: "Sandwich High School, Sandwich" },
      { seeds: [2, 31], score: [6, 0], date: "2026-11-06T18:30", site: "Uxbridge High School, Uxbridge" },
      { seeds: [8, 9], score: [4, 1], date: "2026-11-09T17:00", site: "East Longmeadow High School, East Longmeadow" },
      { seeds: [4, 13], score: [5, 0], date: "2026-11-10T15:30", site: "Victory Field, Watertown" },
      { seeds: [2, 15], score: [7, 0], date: "2026-11-10T17:30", site: "Uxbridge High School, Uxbridge" },
      { seeds: [1, 16], score: [3, 0], date: "2026-11-10T17:00", site: "Sandwich High School, Sandwich" },
      { seeds: [5, 12], score: [3, 1], date: "2026-11-10T17:30", site: "Foxborough High School, Foxborough" },
      { seeds: [7, 10], score: [0, 2], date: "2026-11-10T18:00", site: "Dedham High School, Dedham" },
      { seeds: [3, 14], score: [5, 0], date: "2026-11-11T15:00", site: "Dover-Sherborn High School, Dover" },
      { seeds: [1, 8], score: [5, 1], date: "2026-11-12T13:30", site: "Sandwich High School, Sandwich" },
      { seeds: [4, 5], score: [4, 0], date: "2026-11-13T15:30", site: "Victory Field, Watertown" },
      { seeds: [6, 11], score: [5, 1], date: "2026-11-11T14:00", site: "Gloucester High School, Gloucester" },
      { seeds: [2, 10], score: [7, 1], date: "2026-11-14T14:00", site: "Uxbridge High School, Uxbridge" },
      { seeds: [3, 6], score: [2, 0], date: "2026-11-14T14:00", site: "Dover-Sherborn High School, Dover" },
      { seeds: [1, 4], score: [0, 1], date: "2026-11-17T19:00", site: "Bridgewater-Raynham Regional High School, Bridgewater" },
      { seeds: [2, 3], score: [3, 1], date: "2026-11-17T17:00", site: "Bridgewater-Raynham Regional High School, Bridgewater" },
      { seeds: [2, 4], score: [3, 1], date: "2026-11-21T10:00", site: "UMass Dartmouth, Dartmouth" }
    ]
  },
  links: {
    hudl: HUDL_TEAM,
    hudlVideo: HUDL_TEAM + "/video",
    athletics: "https://www.danversfalconsathletics.com/",
    maxpreps: "https://www.maxpreps.com/ma/danvers/danvers-falcons/field-hockey/schedule/",
    school: "https://danverspublicschools.org/dhs/athletics/field-hockey/",
    arbiter: "https://www.arbiterlive.com/Teams/Schedule/4285268?activeEntityId=5538",
    standings: "https://www.maxpreps.com/ma/field-hockey/26-27/league/northeast/?leagueid=37b680b2-833c-438b-be63-ea7041bbe02d",
    recordBook: "https://docs.google.com/spreadsheets/d/1jEHroi6pC-NbIG6HTWR2c3VpSZvV-oJg03icwzpfk0Y/edit?gid=1756060361"
  }
};

/* ---------------------------------------------------------------------
   SCHEDULE
   result:   "W" | "L" | "T" | null (null = not played yet)
   us / them: final score        home: true | false
   league:   true for games that count in the Northeastern Conference
   scrimmage: true = preseason (listed, but left out of the record)
   cancelled: true = called off (kept on the schedule, left out of the record)
   postseason: true for an MIAA state tournament game; round names it ("Round of 32",
             "Round of 16", "Quarterfinals", "Semifinals", "State final", or
             "Preliminary") and it is listed as "MIAA <round>" instead of NEC / Non-league
   dateTbd:  true until the MIAA sets the day: date then only places the game in the
             list and dates (the round's days, e.g. "Nov 6–7") is shown instead
   timeTbd:  true when the day is set but the start time isn't
   quarters: { us:[q1,q2,q3,q4], them:[...] }  (optional)
   halftime: [us, them] — used when the quarter scores aren't known
   scorers:  [ [player, goals], ... ]    assists: [ [player, assists], ... ]
   saves:    [ [goalkeeper, saves], ... ]
   shutout:  [ goalkeeper(s) who kept the clean sheet ]
   plays:    goal-by-goal summary, when it is known (optional)
   standouts: players the game recap singled out
   video:    link to the full-game replay (optional)

   Player goals, assists, saves, shutouts and game logs on the Stats
   page are added up from these lists, so a result is typed in once.
   Player names here must match the names in PLAYERS below.
   --------------------------------------------------------------------- */
const SCHEDULE = [
  { id: 101, date: "2026-08-27T15:00", opponent: "Wilmington", mascot: "Wildcats", home: false, league: false, site: "Wilmington, MA",
    scrimmage: true, result: null, notes: [] },
  { id: 102, date: "2026-08-31T16:00", opponent: "Weston", mascot: "Wildcats", home: false, league: false, site: "Weston, MA",
    scrimmage: true, result: null, notes: [] },
  { id: 103, date: "2026-09-04T08:00", opponent: "Manchester Essex & 8 others", home: true, league: false, site: "Danvers High School",
    scrimmage: true, result: null, notes: ["Preseason play day hosted by Danvers"] },

  { id: 1, date: "2026-09-07T10:00", opponent: "Marblehead", mascot: "Magicians", home: true, league: true, site: HOME,
    result: "L", us: 2, them: 6,
    quarters: { us: [0, 0, 0, 2], them: [2, 1, 1, 2] },
    summary: "Senior captain Kyla Moroney and freshman Zoie Abell each had a goal and an assist in the Labor Day opener, but Marblehead pulled away on the Falcons' home turf.",
    scorers: [["Kyla Moroney", 1], ["Zoie Abell", 1]],
    assists: [["Kyla Moroney", 1], ["Zoie Abell", 1]],
    saves: [["Eva Selaya-Mendez", 4], ["Ellie Barnes", 3]],
    standouts: ["Olivia Henry", "Addie Moore"],
    notes: ["Both goalkeepers saw time in the cage", "Marblehead led 4–0 going into the fourth quarter", "Zoe Dwyer scored the first two goals for Marblehead"],
    sources: [
      { label: "Salem News roundup, Sept. 8", url: null },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2096981858093318490" },
      { label: "MaxPreps box score", url: MP + "danvers-vs-marblehead/9-7-2026/?c=082823ea-f631-4b35-80ac-f8b5c5996cbb" }
    ] },

  { id: 2, date: "2026-09-08T16:00", opponent: "Hamilton-Wenham", mascot: "Generals", home: true, league: false, site: HOME,
    result: "W", us: 4, them: 3,
    quarters: { us: [2, 0, 2, 0], them: [2, 1, 0, 0] },
    summary: "The Falcons came from behind three separate times for their first win. Kyla Moroney had a hat trick and set up Zoie Abell's goal, and freshman goalkeeper Ellie Barnes made 14 saves.",
    scorers: [["Kyla Moroney", 3], ["Zoie Abell", 1]],
    assists: [["Kyla Moroney", 1], ["Mia Calabro", 1]],
    saves: [["Ellie Barnes", 14]],
    standouts: ["Olivia Henry", "Addie Moore", "Caden Diozzi"],
    notes: ["Hamilton-Wenham was held without a goal over the final two quarters"],
    sources: [
      { label: "Salem News roundup, Sept. 8", url: null },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2097434360588726436" },
      { label: "MaxPreps box score", url: MP + "danvers-vs-hamilton-wenham-regional-south-hamilton/9-8-2026/?c=7e011654-3635-4e36-968f-c1390f58f7fe" }
    ] },

  { id: 3, date: "2026-09-15T16:00", opponent: "Peabody", mascot: "Tanners", home: true, league: true, site: HOME,
    result: "W", us: 8, them: 3,
    quarters: null, halftime: [5, 0],
    summary: "Freshman Zoie Abell scored four goals, and Kyla Moroney (a goal and three assists) and Addie Moore (four assists) also finished with four points as Danvers built a 5–0 halftime lead at Deering Stadium.",
    scorers: [["Zoie Abell", 4], ["Charlotte Walfield", 2], ["Isabella Latusky", 1], ["Kyla Moroney", 1]],
    assists: [["Addie Moore", 4], ["Kyla Moroney", 3], ["Olivia Henry", 1]],
    saves: [["Eva Selaya-Mendez", 1], ["Ellie Barnes", 4]],
    standouts: ["Olivia Henry", "Elizabeth Sher", "Rylee Sheppard"],
    notes: [
      "Danvers led 3–0 after one quarter and 5–0 at halftime",
      "Abell's four goals match the program's single-game record",
      "Peabody goalkeeper Mia Covey made 37 saves",
      "Selaya-Mendez played the first half in goal and Barnes the second"
    ],
    sources: [
      { label: "Salem News game story, Sept. 15", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-peabody-veterans-memorial/9-15-2026/?c=21a88b77-594c-4303-b191-32173d1f0a75" }
    ] },

  { id: 4, date: "2026-09-17T19:00", opponent: "Saugus", mascot: "Sachems", home: true, league: true, site: HOME,
    result: "W", us: 2, them: 1,
    quarters: null, halftime: [1, 1],
    summary: "Under the lights at Deering Stadium, Kyla Moroney tied it 50 seconds before halftime and won it on a penalty stroke in the third quarter. Danvers earned 15 corners and put 27 shots on goal in its third straight win.",
    scorers: [["Kyla Moroney", 2]],
    assists: [["Zoie Abell", 1]],
    saves: [["Eva Selaya-Mendez", 6], ["Ellie Barnes", 1]],
    plays: [
      { when: "2nd · 0:50 left", play: "Kyla Moroney, tying goal", score: "1–1" },
      { when: "3rd", play: "Kyla Moroney, penalty stroke", score: "2–1" }
    ],
    notes: ["15 penalty corners and 27 shots on goal for Danvers"],
    sources: [
      { label: "Salem News roundup, Sept. 17", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-saugus/9-17-2026/?c=2f7e0701-9628-4937-8a07-66505da51bf4" }
    ] },

  { id: 5, date: "2026-09-21T16:00", opponent: "Ipswich", mascot: "Tigers", home: false, league: false, site: "Ipswich High School",
    result: "L", us: 2, them: 6,
    quarters: null, halftime: [2, 4],
    summary: "It was 1–1 after one quarter before Ipswich took control in the second. Kyla Moroney had a goal and an assist, and the two Danvers goalkeepers combined for 11 saves.",
    scorers: [["Kyla Moroney", 1]],
    assists: [["Kyla Moroney", 1]],
    saves: [["Eva Selaya-Mendez", 6], ["Ellie Barnes", 5]],
    notes: ["Ella McCarthy scored twice for Ipswich"],
    sources: [
      { label: "Salem News roundup, Sept. 21", url: null },
      { label: "Ipswich Athletics on X", url: "https://x.com/ihstigers/status/2102148644296151325" },
      { label: "MaxPreps box score", url: MP + "danvers-vs-ipswich/9-21-2026/?c=8269720e-63a5-4c90-91ec-8d2e7203a27d" }
    ] },

  { id: 6, date: "2026-09-24T16:00", opponent: "Beverly", mascot: "Panthers", home: false, league: true, site: "Forti Field, Beverly",
    result: "L", us: 0, them: 2,
    quarters: { us: [0, 0, 0, 0], them: [0, 0, 1, 1] },
    summary: "The Falcons played their rival to a scoreless first half and held Beverly to six corners, but the unbeaten-in-the-league Panthers scored in the third and fourth quarters. Eva Selaya-Mendez made 11 saves.",
    scorers: [], assists: [],
    saves: [["Eva Selaya-Mendez", 11]],
    standouts: ["Olivia Henry", "Addie Moore", "Lia Chiarenza"],
    notes: ["Rivalry game", "Lia Chiarenza was voted the team's Player of the Game by her teammates"],
    sources: [
      { label: "Salem News game story, Sept. 25", url: null },
      { label: "MaxPreps box score", url: MP + "beverly-vs-danvers/9-24-2026/?c=7a95ad11-7240-44c0-84bf-1f819ca52f52" }
    ] },

  { id: 7, date: "2026-09-29T16:00", opponent: "Bishop Fenwick", mascot: "Crusaders", home: false, league: false, site: "Bishop Fenwick, Peabody",
    result: "T", us: 2, them: 2,
    quarters: null,
    summary: "Zoie Abell buried a pass from Kyla Moroney off a penalty corner with no time left on the clock to earn a tie at one-loss Bishop Fenwick. Moroney scored the first Danvers goal and Eva Selaya-Mendez stopped 11 shots.",
    scorers: [["Kyla Moroney", 1], ["Zoie Abell", 1]],
    assists: [["Addie Moore", 1], ["Kyla Moroney", 1]],
    saves: [["Eva Selaya-Mendez", 11]],
    plays: [
      { when: "—", play: "Kyla Moroney (Addie Moore)", score: null },
      { when: "4th · 0:00", play: "Zoie Abell (Kyla Moroney), off a penalty corner", score: "2–2" }
    ],
    notes: ["Fenwick came in at 6–1"],
    sources: [
      { label: "Full-game replay on Bishop Fenwick Athletics (YouTube)", url: "https://www.youtube.com/watch?v=nep3-lIF6-w" },
      { label: "Salem News roundup, Sept. 29", url: null },
      { label: "MaxPreps box score", url: MP + "bishop-fenwick-peabody-vs-danvers/9-29-2026/?c=2e34ecf1-cf89-4404-a931-9ab560ee06af" }
    ] },

  { id: 8, date: "2026-10-01T16:30", opponent: "Gloucester", mascot: "Fishermen", home: false, league: true, site: "Newell Stadium, Gloucester",
    result: "L", us: 2, them: 5,
    quarters: null, halftime: [2, 2],
    summary: "First-half goals from Zoie Abell and Addie Moore, both set up by Kyla Moroney, had Danvers level with unbeaten Gloucester at halftime before a tough third quarter. Eva Selaya-Mendez made a career-high 21 saves.",
    scorers: [["Zoie Abell", 1], ["Addie Moore", 1]],
    assists: [["Kyla Moroney", 2]],
    saves: [["Eva Selaya-Mendez", 21]],
    standouts: ["Elizabeth Sher"],
    notes: ["Elizabeth Sher made two defensive saves", "Gloucester improved to 8–0"],
    sources: [
      { label: "Salem News roundup, Oct. 1", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-gloucester/10-1-2026/?c=d11bc06e-0b5b-4eae-adb7-05b2c2f1fa2f" },
      { label: "Full-game replay on the NFHS Network (subscription)", url: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gamd65855a3ea" }
    ] },

  { id: 9, date: "2026-10-02T16:30", opponent: "Swampscott", mascot: "Big Blue", home: false, league: true, site: "Blocksidge Field, Swampscott",
    result: "W", us: 4, them: 2,
    quarters: null, halftime: [1, 2],
    summary: "Down a goal at halftime, the Falcons scored three unanswered in the second half. Olivia Henry and Kyla Moroney each had a goal and an assist, Addie Moore scored, and sophomore Elynne Silva got her first varsity goal.",
    scorers: [["Olivia Henry", 1], ["Kyla Moroney", 1], ["Addie Moore", 1], ["Elynne Silva", 1]],
    assists: [["Zoie Abell", 2], ["Olivia Henry", 1], ["Kyla Moroney", 1]],
    saves: [["Eva Selaya-Mendez", 7]],
    notes: ["Elynne Silva's first varsity goal"],
    sources: [
      { label: "Full-game replay on Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=ideMqUE3kNE" },
      { label: "Salem News roundup, Oct. 2", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-swampscott/10-2-2026/?c=b8f5f204-0f9f-433b-a90d-d9b18384a04b" }
    ] },

  { id: 10, date: "2026-10-06T17:30", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: HOME,
    result: "L", us: 1, them: 3,
    quarters: null, halftime: [1, 2],
    summary: "Kyla Moroney finished a pass from Olivia Henry just 50 seconds in for a 1–0 lead, but the defending conference champions answered with three. Eva Selaya-Mendez made six saves.",
    scorers: [["Kyla Moroney", 1]],
    assists: [["Olivia Henry", 1]],
    saves: [["Eva Selaya-Mendez", 6]],
    plays: [
      { when: "1st · 0:50 in", play: "Kyla Moroney (Olivia Henry)", score: "1–0" }
    ],
    standouts: ["Olivia Henry", "Rylee Sheppard", "Lia Chiarenza"],
    notes: ["Masconomet led 2–1 at halftime and 3–1 after three quarters; neither team scored in the fourth"],
    sources: [
      { label: "Salem News roundup, Oct. 6", url: null },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2107602786791669992" },
      { label: "MaxPreps box score", url: MP + "danvers-vs-masconomet-regional-boxford/10-6-2026/?c=2527bbfe-959b-4236-a5df-91cbbcc041d2" }
    ] },

  { id: 11, date: "2026-10-09T15:45", opponent: "Gloucester", mascot: "Fishermen", home: true, league: true, site: HOME,
    result: "L", us: 0, them: 5,
    quarters: { us: [0, 0, 0, 0], them: [2, 1, 2, 0] },
    summary: "Unbeaten Gloucester, the conference leader, kept a clean sheet and clinched a state tournament berth. Olivia Henry made plays at both ends, Rylee Sheppard was strong on defense, and Kyla Moroney was double-teamed for most of the afternoon. Eva Selaya-Mendez made seven saves.",
    scorers: [], assists: [],
    saves: [["Eva Selaya-Mendez", 7]],
    standouts: ["Olivia Henry", "Rylee Sheppard", "Kyla Moroney"],
    notes: ["Second meeting in nine days — Gloucester also won 5–2 on Oct. 1", "Gloucester improved to 10–0 and qualified for the Division 3 tournament", "Gloucester goalkeeper Aleena Brown made eight saves"],
    sources: [
      { label: "Salem News roundups, Oct. 9 and Oct. 11", url: null },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2108659812577821148" },
      { label: "MaxPreps box score", url: MP + "danvers-vs-gloucester/10-9-2026/?c=1da8bf2a-41e8-4316-b297-d5c266da4c58" }
    ] },

  { id: 12, date: "2026-10-13T16:00", opponent: "Malden Catholic", mascot: "Lancers", home: true, league: false, site: HOME,
    result: "W", us: 5, them: 1,
    quarters: { us: [0, 1, 0, 4], them: [1, 0, 0, 0] },
    summary: "Down 1–0 after a quarter and tied 1–1 going into the fourth, the Falcons scored four times in the final quarter. Captain Kyla Moroney had her second hat trick of the season and an assist, and freshman Zoie Abell added two goals and two assists.",
    scorers: [["Kyla Moroney", 3], ["Zoie Abell", 2]],
    assists: [["Zoie Abell", 2], ["Kyla Moroney", 1], ["Olivia Henry", 1], ["Sabrina Stoney", 1]],
    saves: [["Ellie Barnes", 3], ["Eva Selaya-Mendez", 6]],
    standouts: ["Rylee Sheppard", "Isabella Latusky", "Addie Moore"],
    notes: ["Four goals in the fourth quarter", "Barnes played the first half in goal (3 saves on 4 shots) and Selaya-Mendez the second (6 saves, no goals allowed)"],
    sources: [
      { label: "Salem News roundup, Oct. 13", url: null },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2110113850502639921" },
      { label: "MaxPreps box score", url: MP + "danvers-vs-malden-catholic/10-13-2026/?c=71d161ee-a654-4dce-8908-b79fcb17fde2" }
    ] },

  { id: 13, date: "2026-10-15T18:30", opponent: "Swampscott", mascot: "Big Blue", home: false, league: true, site: "Blocksidge Field, Swampscott",
    result: "T", us: 3, them: 3,
    quarters: null,
    summary: "A back-and-forth game under the lights at Blocksidge Field ended level. Freshman Zoie Abell scored twice and Kyla Moroney had a goal and an assist.",
    scorers: [["Zoie Abell", 2], ["Kyla Moroney", 1]],
    assists: [["Kyla Moroney", 1], ["Olivia Henry", 1]],
    saves: [["Eva Selaya-Mendez", 3], ["Ellie Barnes", 4]],
    standouts: ["Lia Chiarenza"],
    notes: ["Selaya-Mendez made 3 saves on 6 shots and Barnes 4 saves on 4 shots", "Second meeting — Danvers won 4–2 at Swampscott on Oct. 2"],
    sources: [
      { label: "Full-game replay on Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=T4iu4bF6mT4" },
      { label: "Salem News roundup, Oct. 15", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-swampscott/10-15-2026/?c=e0f7f8ca-f898-432b-a205-9a27d0f25d1f" }
    ] },

  { id: 14, date: "2026-10-16T16:00", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, site: "Piper Field, Marblehead",
    result: "W", us: 5, them: 3,
    quarters: null,
    summary: "Down 2–0 after the first quarter, the Falcons came back behind their captains: Kyla Moroney (a goal and two assists), Olivia Henry (a goal and an assist) and Addie Moore (a goal). Senior Mia Calabro and freshman Zoie Abell each added a goal and an assist.",
    scorers: [["Kyla Moroney", 1], ["Olivia Henry", 1], ["Addie Moore", 1], ["Mia Calabro", 1], ["Zoie Abell", 1]],
    assists: [["Kyla Moroney", 2], ["Olivia Henry", 1], ["Mia Calabro", 1], ["Zoie Abell", 1]],
    saves: [["Eva Selaya-Mendez", 8]],
    standouts: ["Elizabeth Sher", "Sophia Goudreau"],
    notes: ["Danvers trailed 2–0 after one quarter", "Revenge for the 6–2 opening-day loss to Marblehead"],
    sources: [
      { label: "Salem News roundup, Oct. 16", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-marblehead/10-16-2026/?c=f79313c9-8814-4ecf-831d-31d44454528f" }
    ] },

  { id: 15, date: "2026-10-20T19:00", opponent: "Saugus", mascot: "Sachems", home: false, league: true, site: "Serino Field, Saugus",
    result: "W", us: 6, them: 2,
    quarters: null,
    summary: "The Falcons scored six times under the lights at Serino Field to sweep the season series with Saugus, getting back above .500 overall and to .500 in the conference. Freshman Zoie Abell had a hat trick, Kyla Moroney scored twice and set up two more, and junior Elizabeth Sher had the other goal.",
    scorers: [["Zoie Abell", 3], ["Kyla Moroney", 2], ["Elizabeth Sher", 1]], assists: [["Kyla Moroney", 2]],
    notes: ["Second meeting — Danvers won 2–1 at home on Sept. 17", "Saugus' Senior Night"],
    sources: [
      { label: "Boston Globe box score", url: "https://www.bostonglobe.com/sports/high-schools/story/?season=202627&sport=field-hockey&id=20261020-1-danvers-saugus" },
      { label: "Globe Schools Insider, Oct. 21 (stat leaders)", url: "https://www.bostonglobe.com/2026/10/21/sports/globe-schools-insider-takeaways-highlights/" },
      { label: "Full-game replay on Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=gyVKz-9KcqY" },
      { label: "Salem News roundup, Oct. 20", url: "https://www.salemnews.com/sports/tuesdays-area-roundup-beverly-danvers-fenwick-field-hockey-all-score-big-wins/article_2c88f6e2-5712-4e03-ba8b-e2041bd6252f.html" },
      { label: "Result on Arbiter Live", url: "https://www.arbiterlive.com/Teams/Schedule/4285268?activeEntityId=5538" }
    ] },

  { id: 16, date: "2026-10-21T16:00", opponent: "St. Mary's", mascot: "Spartans", home: false, league: false, site: "Manning Bowl, Lynn",
    result: "L", us: 0, them: 5,
    quarters: null,
    summary: "A day after the win at Saugus, the Falcons were shut out by St. Mary's on the turf at the Manning Bowl in a non-league game.",
    scorers: [], assists: [],
    notes: ["Second game in two days"],
    sources: [{ label: "MaxPreps box score", url: MP + "danvers-vs-st-marys-lynn/10-21-2026/?c=28677cba-f670-4b16-89da-13abff0da084" }] },
  { id: 17, date: "2026-10-27T17:30", opponent: "Bishop Fenwick", mascot: "Crusaders", home: true, league: false, site: HOME,
    result: "L", us: 1, them: 2,
    quarters: null,
    halftime: [1, 0],
    summary: "Kyla Moroney gave the Falcons a 1–0 halftime lead at Deering Stadium, but Fenwick tied it late in the third quarter and Reese Robillard scored the winner with 17 seconds left. A month earlier Danvers had tied the Crusaders with a goal at the final whistle.",
    scorers: [["Kyla Moroney", 1]], assists: [],
    plays: [
      { when: "3rd · 5:00 left", play: "Bishop Fenwick goal", score: "1–1" },
      { when: "4th · 0:17 left", play: "Reese Robillard (Bishop Fenwick)", score: "1–2" }
    ],
    notes: ["Second meeting — the teams tied 2–2 on Sept. 29", "Fenwick improved to 11–3–3"],
    sources: [
      { label: "Salem News roundup, Oct. 27", url: "https://www.salemnews.com/sports/tuesdays-area-roundup-robillards-last-second-tally-gives-fenwick-field-hockey-dramatic-win/article_2afefd52-4443-4517-874b-31d073f65529.html" },
      { label: "Danvers Athletics on X", url: "https://x.com/WeAreDanvers/status/2115215456474960112" },
      { label: "MaxPreps box score", url: MP + "bishop-fenwick-peabody-vs-danvers/10-27-2026/?c=c30b03d9-cdb3-42ed-8732-44330a625f55" }
    ] },
  { id: 18, date: "2026-10-30T16:00", opponent: "Masconomet", mascot: "Chieftains", home: false, league: true, site: "Boxford Commons turf field, Boxford",
    result: "W", us: 3, them: 1,
    quarters: null,
    summary: "The Falcons closed the regular season with a 3–1 win at Boxford Commons, turning the score around on Masconomet after the Chieftains won by the same margin at Deering Stadium on Oct. 6. Captain Kyla Moroney had a goal and two assists, Mia Calabro and Elizabeth Sher each scored, and Eva Selaya-Mendez made eight saves. The win evened Danvers at 8–8–2.",
    scorers: [["Kyla Moroney", 1], ["Mia Calabro", 1], ["Elizabeth Sher", 1]], assists: [["Kyla Moroney", 2]],
    saves: [["Eva Selaya-Mendez", 8]],
    standouts: ["Lia Chiarenza"],
    notes: ["Regular-season finale", "Lia Chiarenza made two defensive saves", "The eight saves gave Selaya-Mendez 120 for the season", "Second meeting — Masconomet won 3–1 on Oct. 6", "Masconomet fell to 9–7–2"],
    sources: [
      { label: "Boston Globe box score", url: "https://www.bostonglobe.com/sports/high-schools/story/?season=202627&sport=field-hockey&id=20261030-1-danvers-masconomet" },
      { label: "Globe Schools Insider, Oct. 31 (stat leaders)", url: "https://www.bostonglobe.com/2026/10/31/sports/globe-schools-insider-takeaways-highlights/" },
      { label: "MaxPreps box score", url: MP + "danvers-vs-masconomet-regional-boxford/10-30-2026/?c=9392ca63-588e-406f-bc6b-698388ee4941" },
      { label: "Danvers Field Hockey on Instagram", url: "https://www.instagram.com/p/DfIobbtNLgN/" }
    ] },

  { id: 104, date: "2026-11-03T16:30", opponent: "Woburn", mascot: "Tanners", home: false, league: false, site: "Woburn High School Stadium, Woburn",
    scrimmage: true, result: null, notes: ["Scrimmage after the regular season"] },

  { id: 105, date: "2026-11-05T18:00", opponent: "East Longmeadow", mascot: "Spartans", home: false, league: false,
    postseason: true, round: "Round of 32", site: "East Longmeadow High School, East Longmeadow",
    result: "L", us: 0, them: 1,
    halftime: [0, 0],
    summary: "The Falcons held No. 8 East Longmeadow scoreless into the final minutes on the road, but the Spartans scored with just under three minutes left to win 1–0 and end Danvers' season in the Division 3 Round of 32.",
    notes: ["MIAA Division 3 Round of 32: No. 25 Danvers at No. 8 East Longmeadow", "Scoreless through three quarters", "Season-ending loss — Danvers finishes 8–9–2", "East Longmeadow moves on to host No. 9 Medfield in the Round of 16"],
    sources: [
      { label: "MIAA Division 3 bracket", url: "https://www.miaa.net/miaa-field-hockey-2026-division-3-state-tournament" },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2118497370292080759" },
      { label: "Full-game replay on East Longmeadow Cable Access TV (YouTube)", url: "https://www.youtube.com/watch?v=v3s-Vyq0TkM" }
    ] }
];

/* ---------------------------------------------------------------------
   ROSTER — the official 2026 varsity roster from the school's schedule
   site (Arbiter Live): jersey numbers, class and positions.
   num:   jersey number (null = TBD)
   pos:   ["F"] forward · ["M"] midfielder · ["D"] defender · ["GK"] goalkeeper
   grade: "Sr." | "Jr." | "So." | "Fr." | null
   nick:  what she goes by, when it isn't her first name (optional)
   totals: { g, a, sv } — official season goals / assists / saves. Leave
           it out and the site adds them up from the game recaps above.
   Names in the game lists above must match these names exactly.
   --------------------------------------------------------------------- */
const STATS_AS_OF = "Regular season: all 18 games (through Oct. 30, 2026)";

const PLAYERS = [
  { name: "Ellie Barnes", num: 0, pos: ["GK"], grade: "Fr.", captain: false },
  { name: "Hannah Moccia", num: 2, pos: ["F"], grade: "Sr.", captain: false },
  { name: "Charlotte Walfield", num: 3, pos: ["F"], grade: "Jr.", captain: false },
  { name: "Audrey Silva", num: 6, pos: ["M"], grade: "Jr.", captain: false },
  { name: "Elizabeth Sher", nick: "Libby", num: 7, pos: ["D"], grade: "Jr.", captain: false },
  { name: "Mia Calabro", num: 8, pos: ["D"], grade: "Sr.", captain: false },
  { name: "Isabella Latusky", nick: "Izzy", num: 9, pos: ["M"], grade: "Jr.", captain: false },
  { name: "Zoie Abell", num: 10, pos: ["F"], grade: "Fr.", captain: false },
  { name: "Sabrina Stoney", num: 11, pos: ["D"], grade: "Jr.", captain: false },
  { name: "Elynne Silva", num: 12, pos: ["F"], grade: "So.", captain: false },
  { name: "Kyla Moroney", num: 13, pos: ["F"], grade: "Sr.", captain: true },
  { name: "Olivia Henry", num: 14, pos: ["M", "D"], grade: "Sr.", captain: true },
  { name: "Rylee Sheppard", num: 15, pos: ["D"], grade: "Sr.", captain: false },
  { name: "Sophia Goudreau", num: 17, pos: ["F"], grade: "Jr.", captain: false },
  { name: "Lia Chiarenza", num: 18, pos: ["M"], grade: "Jr.", captain: false },
  { name: "Addie Moore", num: 23, pos: ["F", "M"], grade: "Sr.", captain: true },
  { name: "Caden Diozzi", num: 25, pos: ["D"], grade: "Sr.", captain: false },
  { name: "Delia Smith", num: 26, pos: ["D"], grade: "Sr.", captain: false },
  { name: "Eva Selaya-Mendez", num: 99, pos: ["GK"], grade: "So.", captain: false, totals: { sv: 120 } }
];

/* ---------------------------------------------------------------------
   NORTHEASTERN CONFERENCE STANDINGS — copy from the MaxPreps league page
   (TEAM.links.standings). [team, league W, L, T, overall W, L, T]
   --------------------------------------------------------------------- */
const STANDINGS_AS_OF = "Oct. 31";
const STANDINGS = [
  ["Gloucester", 13, 0, 0, 17, 0, 0],
  ["Beverly", 8, 2, 1, 13, 4, 1],
  ["Masconomet", 6, 5, 1, 9, 7, 2],
  ["Danvers", 6, 5, 1, 8, 8, 2],
  ["Swampscott", 4, 4, 2, 4, 8, 4],
  ["Marblehead", 5, 7, 2, 6, 8, 3],
  ["Saugus", 2, 9, 1, 7, 9, 2],
  ["Peabody", 0, 12, 0, 4, 14, 0]
];

/* Position → group used by the filter buttons on the Stats page */
const POSITION_GROUPS = {
  "Forwards": ["F"],
  "Midfielders": ["M"],
  "Defenders": ["D"],
  "Goalkeepers": ["GK"]
};

/* ---------------------------------------------------------------------
   HISTORY — from the school's athletics page and the Danvers Field
   Hockey Record Book (the Google Sheet linked from that page).
   --------------------------------------------------------------------- */
const HISTORY_INTRO = "Thirty conference titles, four sectional crowns and an 87-game league winning streak — the seasons, coaches and players behind one of the Northeastern Conference's proudest programs.";

const BANNERS = [
  { year: 2022, label: "MIAA Division 2 Final Four" },
  { year: 1991, label: "Division 1 North Champions" },
  { year: 1989, label: "North Sectional & Eastern Mass. Champions" },
  { year: 1988, label: "North Sectional Champions" },
  { year: 1981, label: "North Sectional Champions" }
];

/* Northeastern Conference title years, as listed on the school's athletics page */
const NEC_TITLES = [1971, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1983, 1984, 1985, 1986,
                    1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998,
                    2000, 2002, 2003, 2014, 2015, 2019, 2023];
const HISTORY_TILE = ["NEC win streak", "87", "Straight conference wins, 1987 to 1995"];
const HISTORY_NOTE = "";

/* [year, wins, losses, ties, coach, NEC finish, postseason, caveat]
   null record = not in the record book. Title years come from NEC_TITLES,
   so "NEC finish" only needs filling in for the other seasons. */
const SEASONS = [
  [2026, 8, 9, 2, "Jill McGinnity", "Tied for 3rd", "Round of 32 as the No. 25 seed: lost 1–0 at No. 8 East Longmeadow"],
  [2025, 4, 11, 3, "Jill McGinnity", "4th", "Did not qualify"],
  [2024, 4, 10, 4, "Kristen McCarthy", "6th", "Did not qualify"],
  [2023, 14, 3, 3, "Kristen McCarthy", "13–0–1 in the NEC", "Round of 16 as the No. 9 seed: beat No. 24 Auburn 1–0, lost 3–0 to No. 8 Dennis-Yarmouth"],
  [2022, 16, 3, 3, "Kristen McCarthy", "11–3–1 in the NEC", "State semifinals (Final Four) as the No. 6 seed: beat No. 27 Notre Dame Academy (Hingham) 3–1, No. 11 Somerset Berkley 1–0 and No. 3 Reading 2–1, lost 2–0 to No. 2 Nashoba"],
  [2021, 15, 3, 4, "Kristen McCarthy", "11–2–1 in the NEC", "State quarterfinals as the No. 6 seed: beat No. 27 Westfield 4–0 and No. 11 Dartmouth, lost 2–1 to No. 3 Westwood in two overtimes"],
  [2020, 7, 3, 0, "Jill McGinnity", "", "No tournament (COVID)"],
  [2019, 15, 1, 2, "Jill McGinnity", "11–0–1 in the NEC", "Division 2 North quarterfinals as the No. 3 seed: beat No. 14 Newburyport 2–1, lost 2–0 to No. 6 Gloucester", "Regular season only"],
  [2018, 11, 6, 1, "Jill McGinnity", "", "Division 2 North first round as the No. 7 seed: lost 3–1 to No. 10 Newburyport", "Regular season only"],
  [2017, 8, 4, 6, "Jill McGinnity", "", "Division 2 North first round as the No. 9 seed: lost 2–0 to No. 8 Lynnfield", "Regular season only"],
  [2016, 10, 5, 2, "Jill McGinnity", "", "Division 1 North first round as the No. 10 seed: lost to No. 7 Acton-Boxborough"],
  [2015, 13, 1, 4, "Jill McGinnity", "", "Division 1 North quarterfinals as the No. 6 seed: beat No. 11 Lexington 2–0, lost 4–0 to No. 3 Andover", "Regular season only"],
  [2014, 15, 5, 0, "Jill McGinnity", "", "Division 1 North first round as the No. 7 seed: lost 2–0 to No. 10 Belmont", "Regular season only"],
  [2013, 11, 5, 2, "Jill McGinnity", "", "Division 1 North first round as the No. 12 seed: lost 4–0 to No. 5 Needham", "Regular season only"],
  [2012, 9, 6, 3, "Barb Damon", "", "Division 1 North quarterfinals as the No. 11 seed: beat No. 6 Lexington 1–0, lost 7–0 to No. 3 Acton-Boxborough", "Regular season only"],
  [2011, 14, 3, 1, "Barb Damon", "", "Division 1 North first round as the No. 7 seed: lost 3–2 to No. 10 Lincoln-Sudbury in overtime", "Regular season only"],
  [2010, 10, 7, 1, "Barb Damon", "", "Division 1 North first round as the No. 14 seed: lost 6–0 to No. 3 Beverly", "Regular season only"],
  [2009, 8, 7, 3, "Barb Damon", "NEC Sportsmanship Award", "Division 1 North preliminary round as the No. 17 seed: lost 3–0 to No. 16 Masconomet", "Regular season only"],
  [2008, 8, 7, 3, "Barb Damon", "", "Division 1 North preliminary round as the No. 19 seed: lost 3–0 to No. 14 Chelmsford", "Regular season only"],
  [2007, 3, 10, 5, "Barb Damon", "", "Did not qualify"],
  [2006, 5, 9, 4, "Barb Damon", "NEC Sportsmanship Award", "Did not qualify"],
  [2005, 6, 9, 2, "Jen Hicks", "", "Did not qualify"],
  [2004, 7, 8, 1, "Jen Hicks", "", "Division 1 North preliminary round as the No. 17 seed: lost 4–3 to No. 16 Wakefield"],
  [2003, 9, 3, 3, "Jen Brown", "", "Division 1 North first round as the No. 8 seed: lost 3–0 to No. 9 Wakefield", "Regular season only"],
  [2002, 10, 2, 0, "Barb Damon", "", "Division 1 North quarterfinals as the No. 7 seed: beat No. 10 Bishop Fenwick 1–0, lost 1–0 to No. 2 Reading"],
  [2001, 10, 2, 3, "Barb Damon", "2nd", "Division 1 North semifinals as the No. 7 seed: beat No. 10 Acton-Boxborough 1–0 and No. 2 Andover 1–0, lost 2–0 to No. 3 Gloucester", "Regular season only"],
  [2000, 14, 0, 2, "Barb Damon", "", "Division 1 North quarterfinals as the No. 1 seed, after a bye: beat No. 16 Westford Academy 1–0 on penalty strokes, lost 2–1 to No. 9 Newton North in double overtime", "Regular season only"],
  [1999, 7, 3, 4, "Barb Damon", "", "Division 1 North quarterfinals as the No. 8 seed: beat No. 9 Wakefield 2–0, lost 2–1 to No. 1 Waltham in overtime"],
  [1998, 11, 0, 1, "Barb Damon", "", "Division 1 North semifinals as the No. 1 seed: beat No. 16 Framingham 6–2 and No. 9 Newton North 1–0, lost 3–2 to No. 12 Acton-Boxborough", "Regular season only"],
  [1997, 11, 0, 1, "Barb Damon", "", "Division 1 North quarterfinals as the No. 1 seed: beat No. 16 Andover 1–0, lost 1–0 to No. 8 Acton-Boxborough", "Regular season only"],
  [1996, 11, 0, 1, "Barb Damon", "", "North sectional runner-up: lost 1–0 to Hamilton-Wenham", "Regular season only"],
  [1995, 9, 5, 0, "Barb Damon", "", ""],
  [1994, 12, 1, 1, "Barb Damon", "", ""],
  [1993, 14, 1, 2, "Barb Damon", "", "Division 1 North runner-up: lost 2–0 to Weston"],
  [1992, 9, 0, 3, "Barb Damon", "", "North sectional runner-up: lost 1–0 to Reading", "Regular season only"],
  [1991, 14, 1, 2, "Barb Damon", "", "Division 1 North champions: beat Reading 2–1, then the state semifinals"],
  [1990, 11, 1, 3, "Barb Damon", "", "North sectional runner-up: lost 2–1 to Bishop Fenwick"],
  [1989, 12, 1, 1, "Barb Damon", "", "North sectional champions: beat Wellesley 2–0, lost the state final 2–1 to Greenfield in overtime"],
  [1988, 15, 1, 0, "Barb Damon", "", "North sectional champions: beat Weston 1–0 in a shootout"],
  [1987, 11, 1, 2, "Barb Damon", "", "North sectional runner-up: lost 1–0 to Acton-Boxborough"],
  [1986, 11, 2, 1, "Barb Damon", "", "North sectional runner-up"],
  [1985, 13, 1, 0, "Barb Damon", "", "Semifinals"],
  [1984, 14, 0, 0, "Patricia Blanchard & Barb Damon", "", "First round", "Regular season only"],
  [1983, 13, 1, 0, "Patricia Blanchard", "", "Second round"],
  [1982, 7, 5, 2, "Tara Carney Runnals", "", ""],
  [1981, null, null, null, "Lynn Ellison", "", "North sectional champions: beat Woburn 1–0"],
  [1980, 20, 2, 0, "Lynn Ellison", "", "Semifinals"],
  [1979, 12, 1, 1, "Lynn Ellison", "", "Qualified"],
  [1978, 9, 2, 3, "Lynn Ellison", "", "Did not qualify"],
  [1977, null, null, null, "Lynn Ellison", "", "Third round"],
  [1976, null, null, null, "Lynn Ellison", "", "Second round"],
  [1975, null, null, null, "Lynn Ellison", "", "Qualified"],
  [1974, 4, 3, 2, "Lynn Ellison", "", ""],
  [1973, 3, 4, 1, "Lynn Ellison", "", ""],
  [1972, 2, 2, 4, "", "", ""],
  [1971, 4, 4, 1, "", "", ""],
  [1970, 0, 7, 4, "", "", ""],
  [1969, 2, 6, 1, "", "", ""]
];

/* Captains and honors by season, from the record book's Team Records tab.
   allLeague: NEC All-League picks — (POY) = NEC Player of the Year
   best60:    Best of 60 All-Stars      allScholastic: Globe / Herald All-Scholastics
   Leave out anything the book doesn't have. "…" marks a cell that is cut
   off in the record book. */
const HONORS = [
  { year: 2026, captains: "Olivia Henry, Kyla Moroney, Addie Moore", allLeague: "Kyla Moroney; All-Stars: Olivia Henry, Addie Moore" },
  { year: 2025, captains: "Aly McGinnity, Ava Patch", allLeague: "Kyla Moroney" },
  { year: 2024, captains: "Caroline Horn, Emma Cross", allLeague: "Caroline Horn" },
  { year: 2023, captains: "Maddie Chase, Megan McGinnity, Bobbi Serino", allLeague: "Maddie Chase (POY), Megan McGinnity, Bobbi Serino, Malana Moy",
    best60: "Maddie Chase", allScholastic: "Maddie Chase (Globe)" },
  { year: 2022, captains: "Sadie Papamechail, Sophie Papamechail, Katherine Purcell, Emma Wilichoski", allLeague: "Sophie Papamechail, Katherine Purcell, Emma Wilichoski",
    best60: "Sophie Papamechail, Katherine Purcell", allScholastic: "Katherine Purcell (Globe & Herald)", note: "NEC all-stars: Sadie Papamechail, Malana Moy; Kristen McCarthy: NEC Coach of the Year" },
  { year: 2021, captains: "Sabrina Auciello, Ashley Clark, Grace Brinkley", allLeague: "Grace Brinkley, Katherine Purcell",
    best60: "Grace Brinkley", allScholastic: "Ashley Clark (Globe)", note: "Salem News all-stars: Grace Brinkley, Ashley Clark, Megan McGinnity, Katherine Purcell; honorable mention: Sabrina Auciello, Sadie Papamechail, Sophie Papamechail, Emma Wilichoski" },
  { year: 2020, captains: "Ashley Curcuru, Janessa Marchegiani" },
  { year: 2019, captains: "Emma Thibodeau, Maddie Butler, Ella Brinkley", allLeague: "Emma Thibodeau (POY), Ella Brinkley, Janessa Marchegiani",
    best60: "Emma Thibodeau", allScholastic: "Emma Thibodeau (Globe & Herald)", note: "Salem News all-star: Emma Thibodeau (19 goals, 12 assists); honorable mention: Grace Brinkley, Ashley Clark, Ashley Curcuru" },
  { year: 2018, allLeague: "Bella Silva, Emma Thibodeau, Shelby Johnson", note: "Salem News all-stars: Bella Silva (4 goals, 7 assists), Emma Thibodeau; honorable mention: Shelby Johnson" },
  { year: 2017, allLeague: "Molly Thibodeau" },
  { year: 2016, allLeague: "Rhianna Leslie, Taylor Gent" },
  { year: 2015, captains: "Bryn Churchill, Kristen McCarthy, Annie Tarricone", allLeague: "Kristen McCarthy (POY), Anna O'Neill, Annie Tarricone",
    best60: "Kristen McCarthy", allScholastic: "Kristen McCarthy (Globe & Herald)" },
  { year: 2014, captains: "Kellie Condon, Lauren Johnson", allLeague: "Kellie Condon (POY), Lauren Johnson, Kristen McCarthy", best60: "Kellie Condon" },
  { year: 2013, captains: "Nicole Kamens, Nicole Papamechail", allLeague: "Nicole Kamens, Nicole Papamechail, Katherine Leonard" },
  { year: 2011, allLeague: "Seth Kamens, Ashlee Ataya, Lauren Romano, Nicole Pszenny" },
  { year: 2010, allLeague: "Katharine Jennings, Seth Kamens, Emily Swindell" },
  { year: 2009, captains: "Alicia Cummings, Stephanie Coast, Rebecca Leslie", allLeague: "All-Stars: Alicia Cummings, Rebecca Leslie" },
  { year: 2008, captains: "Suzy Libby, Biana Bean", allLeague: "Suzy Libby, Stephanie Robinson" },
  { year: 2007, captains: "Stephanie Costas, Jaime Leonard, Kim Leonard", allLeague: "Stephanie Costas, Jamie Leonard" },
  { year: 2006, captains: "Catherine Law, Elyse Citroni" },
  { year: 2005, captains: "Becky Davison, Courtney Costanza" },
  { year: 2004, captains: "Patty Santorella, Jacki Lapointe", allLeague: "Courtney Costanza, Jacki Lapointe (POY), Patty Santorella", best60: "Jacki Lapointe" },
  { year: 2003, captains: "Cindy Armand, Amanda Chase, Kate Parent", allLeague: "Jacki Lapointe, Patty Santorella" },
  { year: 2002, captains: "Kristen Bartlett, Kelleen Forlizzi, Anna Dobbins" },
  { year: 2001, captains: "Jackie Larivee, Katie Marquis, Jeanne Powers" },
  { year: 2000, captains: "S. Hunt, E. Hinchey, S. Schevis", note: "55 goals, the program's scoring high to that point · Goalkeeper Herwig: 91 saves, 5 goals allowed" },
  { year: 1999, captains: "Meredith Perkins, Jamie Morgan, Elizabeth Cunny" },
  { year: 1998, captains: "Liz Flood, Katie Symmes, Nikki Gamer", note: "The three captains were first, second and third in the league in scoring" },
  { year: 1997, captains: "Melissa Anderson, Leanne Jaworski, Jackie St. Pierre", allLeague: "Liz Flood (POY), Leanne Jaworski, Jackie St. Pierre, Nikki Gamer, Katie Symmes",
    allScholastic: "Liz Flood (Herald & Globe)", note: "Scored 48 goals and allowed 3 in the regular season" },
  { year: 1996, captains: "Maisa Badawy, Katie Creamer, Alana Linick", allLeague: "NEC MVP: Maisa Badawy, Liz Flood",
    note: "Not scored on in the regular season · 40 goals, and 3 in the postseason" },
  { year: 1995, captains: "Taryn Chase, Alison Dembowski", note: "87-game winning streak before the first game of 1995 · Maisa Badawy was the NEC's leading scorer" },
  { year: 1994, captains: "Katie Gordon, Amanda Noyes", allLeague: "Alicia Roberts (POY), Katie Gordon, Andrea Roberts, Amanda Noyes",
    best60: "Alicia Roberts, Andrea Roberts", allScholastic: "Andrea Roberts (Herald & Globe), Alicia Roberts (Globe)",
    note: "Barb Damon: Coach of the Year and her 100th win · Andrea Roberts went on to play at Dartmouth" },
  { year: 1993, captains: "Jamie Smith, Heather Trentini", allLeague: "Alicia Roberts, Andrea Roberts, Danielle Baldassare, Heather Trentini",
    best60: "Heather Trentini", allScholastic: "Heather Trentini (Herald)", note: "Barb Damon: Coach of the Year" },
  { year: 1992, captains: "Dara Meinerth, Kristen Cullen, Heather Trentini", allLeague: "Alicia Roberts, Andrea Roberts, Heather Trentini, Dara Meinerth",
    best60: "Dara Meinerth and …", allScholastic: "Dara Meinerth (Globe & Herald)", note: "0 goals against" },
  { year: 1991, captains: "Renee LaGrassa, Heather Eagan, Kristen Smith", allLeague: "Alicia Roberts", note: "1 goal against in the regular season" },
  { year: 1990, captains: "Natasha Romsavich, Renee LaGrassa", allLeague: "Renee LaGrassa, Milu Mello, Cynthia Roberts, Lyn Cignetti",
    allScholastic: "Cynthia Roberts (Herald)", note: "9–0–3 in the regular season" },
  { year: 1989, captains: "Michelle Giffune, Jen Brown" },
  { year: 1988, captains: "Becca Mitchell, Mary Beth McInnis", allLeague: "Rebecca Mitchell (POY)", note: "Barb Damon: Coach of the Year" },
  { year: 1987, captains: "Amy Breen, Laura Freeley", note: "Barb Damon: Coach of the Year" },
  { year: 1986, captains: "Jen Clark, Carol Niciewsky" },
  { year: 1985, captains: "Laura Sullivan, Julie Butler", note: "Scored 56 goals" },
  { year: 1984, captains: "Vicki Griffin, Diane McGinnis", allLeague: "Vicki Griffin, Kathy Carney, Ellen Thomson, Jill DiBattista, Carol Niciewsky" },
  { year: 1983, captains: "Michelle Boudreau, Tonya Taskey", allLeague: "Michelle Boudreau, Kathy Chambers, Shannon Murphy, Karen Puska, Vicki Griffin",
    allScholastic: "Shannon Murphy (Globe)", note: "Leading scorer: Kathy Chambers, 13 goals and 10 assists for 23 points" },
  { year: 1982, captains: "Sherry Sabol, Kathleen Sherman", allLeague: "Kathy Sacco, Kathleen Sherman, Joanne Spadorcia" },
  { year: 1981, captains: "Jane Spadorcia, Linda Griffin", allLeague: "Jane Spadorcia, Linda Griffin, Nancy Skarmeas, Kathleen Sherman, Joanne Spadorcia" },
  { year: 1980, captains: "Lauren Griffin", allLeague: "Laurie Griffin, Linda Griffin, Kathleen Sherman, Jane Spadorcia",
    allScholastic: "Laurie Griffin, Linda Griffin (Globe)", note: "12 shutouts" },
  { year: 1979, captains: "Pat Santin, Kathleen Gahagan", allLeague: "Joanne Lavender, Janet McHugh, Laurie Griffin, Linda Griffin", note: "11 shutouts" },
  { year: 1978, captains: "Lisa Sullivan, Andrea Kornachuk", allLeague: "Lisa Sullivan, Claire Beaulieu, Joanne Lavender",
    note: "Coach Lynn Ellison was 40–3–7 up to this season" },
  { year: 1977, captains: "Cathie Sauchek, Tara Carney" },
  { year: 1976, captains: "Kathy Kiely, Diane Cwik" },
  { year: 1974, captains: "Karen Kennedy, Connie O'Brient", note: "First season with a field hockey field" },
  { year: 1973, captains: "Debbie Compas" },
  { year: 1972, note: "10 girls on varsity" }
];

const MILESTONES = [
  { year: "1969", text: "The earliest season on record: 2–6–1." },
  { year: "1974", text: "The program plays its first season on a field of its own." },
  { year: "1975–81", text: "Seven straight Northeastern Conference titles under coach Lynn Ellison." },
  { year: "1980", text: "A 20–2 season, still the most wins in program history, with 12 shutouts from goalkeeper Kathleen Sherman." },
  { year: "1981", text: "North sectional champions, 1–0 over Woburn. Nancy Skarmeas scores 26 goals and 39 points, the single-season points record." },
  { year: "1987–95", text: "An 87-game winning streak in Northeastern Conference play under coach Barb Damon." },
  { year: "1988–89", text: "Back-to-back North sectional titles; the 1989 team goes on to win the Eastern Massachusetts championship and loses the state final to Greenfield, 2–1 in overtime." },
  { year: "1991", text: "Division 1 North champions, 2–1 over Reading in the final." },
  { year: "1992", text: "A 9–0–3 team is not scored on in the regular season, and Amanda Noyes posts 12 shutouts." },
  { year: "1994", text: "Barb Damon earns her 100th win and is named Coach of the Year. She finishes with 251." },
  { year: "2000", text: "An unbeaten 14–0–2 regular season. The team's 55 goals are the most the program had scored to that point." },
  { year: "2019", text: "Emma Thibodeau is the conference Player of the Year as Danvers goes 15–1–2 and 11–0–1 in the league." },
  { year: "2022", text: "A 16–3–3 team reaches the MIAA Division 2 Final Four, with a 2–1 quarterfinal win over Reading. It is the program's first state semifinal since 1991." },
  { year: "2023", text: "The most recent conference title: 14–3–3 overall and 13–0–1 in the NEC." },
  { year: "2026", text: "Senior captain Kyla Moroney is the Salem News Player of the Year, and fellow captains Olivia Henry and Addie Moore join her on the paper's all-star team." }
];

const LEGENDS = [
  { name: "Barb Damon", role: "Head coach · 1985–2002, 2006–2012",
    bio: "The winningest coach in program history with 251 victories and 13 conference championships, 11 of them in a row. Damon's teams won 87 straight NEC games from 1987 to 1995. Damon played basketball, field hockey and soccer and swam at Salem State, and received the MIAA's Distinguished Women in Sports award in 2001.",
    tags: ["251 wins", "13 NEC titles", "New Agenda Hall of Fame", "Salem State Hall of Fame 1990", "Danvers Hall of Fame 2010"] },
  { name: "Liz Flood", role: "Captain 1998 · NEC Player of the Year 1997",
    bio: "Her 34 goals are the single-season record. A Globe and Herald All-Scholastic in 1997, she captained the 1998 team that was unbeaten in the regular season and reached the North semifinals.",
    tags: ["34 goals in a season", "All-Scholastic", "Hall of Fame 2010"] },
  { name: "Emma Thibodeau", role: "Captain 2019 · NEC Player of the Year 2019",
    bio: "The career leader in goals (36) and points (66), and a Globe and Herald All-Scholastic on the 15–1–2 conference champions of 2019, with 19 goals and 12 assists that fall.",
    tags: ["36 career goals", "66 career points", "19 goals in 2019"] },
  { name: "Megan McGinnity", role: "Goalkeeper · Captain 2023",
    bio: "Made a program-record 313 career saves with 27 shutouts. Her 12 shutouts in 2021 share the single-season record, and she once stopped 30 shots in a game.",
    tags: ["313 career saves", "27 shutouts"] },
  { name: "Kristen McCarthy", role: "Captain 2015 · NEC Player of the Year 2015",
    bio: "The career assists leader with 32, including a record five in one game, and a Globe and Herald All-Scholastic. She came back as head coach and took the 2022 Falcons to the Final Four.",
    tags: ["32 career assists", "All-decade team", "Coached 2021–24"] },
  { name: "Kathleen Sherman", role: "Goalkeeper · Captain 1982",
    bio: "The goalkeeper behind the title teams of 1979 to 1981, credited with about 34 career shutouts, including 12 in the 20-win season of 1980.",
    tags: ["≈34 career shutouts", "3× All-League"] }
];

/* Record book: each list is [name, number, detail] in rank order.
   Only what the school's record book has on file, so the lists are short. */
const RECORDS = {
  "Single Season": {
    Goals: [["Liz Flood", 34, ""], ["Jacki Lapointe", 28, "2004"], ["Nancy Skarmeas", 26, "1981"], ["Laurie Griffin", 23, "1980"]],
    Points: [["Nancy Skarmeas", 39, "1981 · 26 goals, 13 assists"]],
    Saves: [["Grace McLaughlin", 124, "2024"], ["Megan McGinnity", 117, "2023"], ["Megan McGinnity", 114, "2021"], ["Molly Verhoosly", 104, "2025"], ["Herwig", 91, "2000"]],
    Shutouts: [["Amanda Noyes", 12, "1992"], ["Megan McGinnity", 12, "2021"], ["Kathleen Sherman", 12, "1980"], ["Megan McGinnity", 10, "2023"]]
  },
  "Career": {
    Goals: [["Emma Thibodeau", 36, ""], ["Bobbi Serino", 34, ""]],
    Assists: [["Kristen McCarthy", 32, ""]],
    Points: [["Emma Thibodeau", 66, ""]],
    Saves: [["Megan McGinnity", 313, ""], ["Grace McLaughlin", 127, ""]],
    Shutouts: [["Kathleen Sherman", "≈34", "Approximate"], ["Megan McGinnity", 27, ""]],
    "Coaching Wins": [["Barb Damon", 251, ""], ["Jill McGinnity", 94, ""], ["Lynn Ellison", 84, ""], ["Kristen McCarthy", 45, ""]]
  },
  "Single Game": {
    Goals: [["Ashley Curcuru", 4, ""], ["Zoie Abell", 4, "vs. Peabody, 2026"]],
    Assists: [["Kristen McCarthy", 5, ""]],
    Saves: [["Megan McGinnity", 30, ""]]
  }
};

/* ---------------------------------------------------------------------
   MEDIA
   Hudl doesn't allow its videos to be embedded on other sites, so each
   card opens the video on Hudl. url: null falls back to the team's full
   video page To add one, open it on the team's Hudl video page and copy
   the address (watch?b=… for a replay, watch?hr=… for a highlight).
   To add photos: drop image files in /photos and list them in PHOTOS.
   Example: { src: "photos/peabody-01.jpg", caption: "Abell scores vs. Peabody" }
   --------------------------------------------------------------------- */
const WATCH = HUDL_TEAM + "/watch?b=";                                      // full-game livestream replays
const REEL = (id) => HUDL_TEAM + "/watch?hr=" + id + "&ot=TEAM&oi=356796";   // highlight reels
/* DCAT (Danvers Community Access Television) full games on YouTube: free to watch */
const DCAT = "https://www.youtube.com/watch?v=";
const VIDEOS = [
  { title: "Danvers at East Longmeadow", sub: "State Tournament Full-Game Replay · Nov. 5", season: 2026, len: "Replay", by: "East Longmeadow Cable Access TV (YouTube)", url: "https://www.youtube.com/watch?v=v3s-Vyq0TkM" },
  { title: "Danvers at Saugus", sub: "Full-Game Replay · Oct. 20", season: 2026, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=gyVKz-9KcqY" },
  { title: "Danvers at Swampscott", sub: "Full-Game Replay · Oct. 15", season: 2026, len: "Replay", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=T4iu4bF6mT4" },
  { title: "Danvers at Swampscott", sub: "Full-Game Replay · Oct. 2", season: 2026, len: "Replay", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=ideMqUE3kNE" },
  { title: "Danvers at Bishop Fenwick", sub: "Full-Game Replay · Sept. 29", season: 2026, len: "Replay", by: "Bishop Fenwick Athletics (YouTube)", url: "https://www.youtube.com/watch?v=nep3-lIF6-w" },
  { title: "Kyla Moroney", sub: "Player Highlights", season: 2025, len: "0:40", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTA4ZWU1ODBjMDJjYzc4OGU3MjkxMWU%3D") },
  { title: "Danvers at Marblehead", sub: "Game Highlights", season: 2025, len: "0:40", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTA3ZmI0MDYwMzFmNmZlMjRiYmMwYzc%3D") },
  { title: "Danvers at Marblehead", sub: "Full-Game Replay · Oct. 20, 2025", season: 2025, len: "Replay", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=X15yo60R1rY" },
  { title: "Danvers at Swampscott", sub: "Full-Game Replay · Oct. 16, 2025", season: 2025, len: "Replay", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=CK4mCG2xmzk" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · Oct. 10, 2025", season: 2025, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=_F92SK2nPSk" },
  { title: "Danvers at Saugus", sub: "Full-Game Replay · Sept. 16, 2025", season: 2025, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=Odz6mexCwRc" },
  { title: "Danvers at Saugus", sub: "Full-Game Replay · Oct. 17, 2024", season: 2024, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=R5FJsPLSHxQ" },
  { title: "Danvers at Swampscott", sub: "Full-Game Replay · Oct. 8, 2024", season: 2024, len: "Replay", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=_CsO1tR3AgA" },
  { title: "Danvers at Marblehead", sub: "Full-Game Replay · Oct. 1, 2024", season: 2024, len: "Replay", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=lH6QKJJ9M94" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · Sept. 17, 2024", season: 2024, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=vQ55BTH22Iw" },
  { title: "Danvers at Peabody", sub: "Full-Game Replay · Sept. 10, 2024", season: 2024, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=xTJR6aMlYLw" },
  { title: "Danvers vs. Auburn", sub: "State Tournament Full-Game Replay · Nov. 2, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "MlvBnr6LVCw" },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · Oct. 24, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "2vrqKNpLLQc" },
  { title: "Danvers vs. St. Mary's", sub: "Full-Game Replay · Oct. 21, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "WITRsDpnkrM" },
  { title: "Danvers vs. Saugus", sub: "Full-Game Replay · Oct. 16, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "aMaNBmtS1-c" },
  { title: "Danvers at Swampscott", sub: "Full-Game Replay · Oct. 5, 2023", season: 2023, len: "Replay", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=VPjklL7nfEY" },
  { title: "Danvers vs. Manchester Essex", sub: "Full-Game Replay · Oct. 3, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "ZX_-ZplAMG8" },
  { title: "Danvers vs. Masconomet", sub: "Full-Game Replay · Sept. 22, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "IP-ko2Qcc1o" },
  { title: "Danvers at Saugus", sub: "Full-Game Replay · Sept. 19, 2023", season: 2023, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=uTykzvcA-J0" },
  { title: "Danvers vs. Marblehead", sub: "Full-Game Replay · Sept. 18, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "jjtVGshUCxs" },
  { title: "Danvers vs. Peabody", sub: "Full-Game Replay · Sept. 14, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Pl2FbqpbnXI" },
  { title: "Danvers vs. Somerset", sub: "State Tournament Full-Game Replay · Nov. 8, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "M8nUFzVVdVk" },
  { title: "Danvers vs. Hingham", sub: "Full-Game Replay · Nov. 4, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "mM7-OFewthA" },
  { title: "Danvers at Saugus", sub: "Full-Game Replay · Oct. 17, 2022", season: 2022, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=D5iWh43v3b0" },
  { title: "Danvers at Marblehead", sub: "Full-Game Replay · Oct. 11, 2022", season: 2022, len: "Replay", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=lEQTuBdad74" },
  { title: "Danvers at Swampscott", sub: "Full-Game Replay · Sept. 8, 2022", season: 2022, len: "Replay", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=QqUu0xPoIKE" },
  { title: "Danvers vs. Westwood", sub: "Tournament Highlights", season: 2021, len: "3:54", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MThlODg4NzE5YWYyMjBjYThjNGRhZjA%3D") },
  { title: "Danvers vs. Dartmouth", sub: "Full-Game Replay · Nov. 8, 2021", season: 2021, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "8JHbDdApoCE" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · Oct. 1, 2021", season: 2021, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=4j472mK8osI" },
  { title: "Danvers at Gloucester", sub: "Full-Game Replay · Sept. 29, 2021", season: 2021, len: "Replay", by: "Cape Ann LIVE! (YouTube)", url: "https://www.youtube.com/watch?v=17mdQttJZEY" },
  { title: "Danvers vs. Beverly", sub: "Full-Game Replay · Nov. 19, 2020", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "cGpcNbv9SkE" },
  { title: "Danvers vs. Marblehead", sub: "Full-Game Replay · Nov. 16, 2020", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "g0QlTIH1aiQ" },
  { title: "Danvers vs. Swampscott", sub: "Full-Game Replay · Nov. 5, 2020", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Lf_uNr79bLE" },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · Nov. 2, 2020", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "58dXViMzG6E" },
  { title: "Danvers at Gloucester", sub: "Full-Game Replay · Oct. 22, 2020", season: 2020, len: "Replay", by: "Cape Ann LIVE! (YouTube)", url: "https://www.youtube.com/watch?v=KlDEojK-QOg" },
  { title: "Danvers vs. Masconomet", sub: "Full-Game Replay · Oct. 19, 2020", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "prWYr2CgLrM" },
  { title: "Danvers vs. Central Catholic", sub: "Game Highlights", season: 2019, len: "2:17", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZDdhZTk2MGMxMWIyMTE2NjQxODQ4NjM%3D") },
  { title: "Danvers vs. Gloucester", sub: "Game Highlights", season: 2019, len: "2:13", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZDdhY2ZjMGY1NmEyZDExNDg0MDc3MDQ%3D") },
  { title: "Marblehead at Danvers", sub: "Game Highlights", season: 2019, len: "1:07", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZDczMzI0NWMxMjQyYTE0YjAyZjY5ZmI%3D") },
  { title: "Danvers vs. Manchester Essex", sub: "Scrimmage Highlights", season: 2019, len: "2:01", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZDZhYWY1ZGYzMWNkMzA1NjAyODRhNmE%3D") },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · Nov. 3, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "ZD3UmQiWdJM" },
  { title: "Danvers vs. North Andover", sub: "Game Highlights", season: 2018, len: "1:58", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk1YmM2OGRkN2EwMjJhYzA0YzBiZTQzZjc%3D") },
  { title: "Danvers vs. Marblehead", sub: "Game Highlights", season: 2018, len: "3:17", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk1YmI2MTJhNDY2NTY2MjBhZDgwZDJkYmY%3D") },
  { title: "Danvers vs. Malden", sub: "Game Highlights", season: 2018, len: "1:14", url: REEL("SGlnaGxpZ2h0UmVlbFN1bW1hcnk1YmFmOTZjMjlhOWMwYjBlMzBiYWQ0OGY%3D") },
  { title: "Danvers vs. Newburyport", sub: "Full-Game Replay · Nov. 1, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "vgymoG54JPY" },
  { title: "Danvers vs. Lowell", sub: "Full-Game Replay · Oct. 25, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Q7U2ioYzb8E" },
  { title: "Danvers vs. Swampscott", sub: "Full-Game Replay · Oct. 9, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "RctqeRYmbRA" },
  { title: "Danvers vs. Peabody", sub: "Full-Game Replay · Oct. 5, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "X-w5r2r1BvE" },
  { title: "Danvers vs. Beverly", sub: "Full-Game Replay · Oct. 3, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "ZnCI4mgOHck" },
  { title: "Danvers vs. Marblehead", sub: "Full-Game Replay · Oct. 1, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "ey9IrN7L5LE" },
  { title: "Danvers vs. Wilmington", sub: "Full-Game Replay · Sept. 24, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "f8wnBYT9TNw" },
  { title: "Danvers vs. Everett", sub: "Full-Game Replay · Sept. 21, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "CWstTaJShao" },
  { title: "Danvers at Peabody", sub: "Full-Game Replay · Oct. 10, 2017", season: 2017, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=AeNeFaRXBBY" }
];

/* Newspaper stories, newest first. Each card opens the story on the paper's own site. */
const NEWS = [
  { date: "2022", title: "Final Four Falcons", blurb: "Danvers tops Reading to reach the state semifinals.", source: "Salem News", url: "https://www.salemnews.com/sports/final-four-falcons-danvers-field-hockey-tops-reading-advances-to-state-semifinals/article_76a83b3e-6397-11ed-a034-0760d0ae3e16.html" },
  { date: "2021", title: "McCarthy named Falcons' new coach", blurb: "A former conference Player of the Year comes home to run the program.", source: "Salem News", url: "https://www.salemnews.com/sports/ex-danvers-great-mccarthy-named-falcons-new-field-hockey-coach/article_f4eedfd6-ad49-5191-81bb-3db18f296018.html" },
  { date: "2015", title: "McCarthy named NEC Player of the Year", blurb: "Kristen McCarthy leads the conference all-stars.", source: "Salem News", url: "https://www.salemnews.com/sports/nec-field-hockey-all-stars-danvers-mccarthy-named-player-of-the-year/article_af2ec9ad-7be9-59bd-ae9d-84b104e858f2.html" }
];

/* credit shows under the Photos grid; the first photo is also the home page backdrop and link preview */
const PHOTOS = [
  { src: "images/action/woburn-scrimmage-01.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-02.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-03.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-04.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-05.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-07.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-08.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-09.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-10.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-11.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-12.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-13.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-15.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-16.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-17.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-18.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-19.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/woburn-scrimmage-20.jpg", caption: "Scrimmage vs. Woburn", credit: "@northshorebostonphotography" },
  { src: "images/action/pushing-upfield.jpg", caption: "Pushing the ball upfield", credit: "@danversfalconsathletics" },
  { src: "images/action/driving-upfield.jpg", caption: "Driving the ball upfield", credit: "@danversfalconsathletics" },
  { src: "images/action/battle-for-the-ball.jpg", caption: "Battling for the ball", credit: "@danversfalconsathletics" },
  { src: "images/action/controlling-the-ball.jpg", caption: "Controlling the ball", credit: "@danversfalconsathletics" }
];
