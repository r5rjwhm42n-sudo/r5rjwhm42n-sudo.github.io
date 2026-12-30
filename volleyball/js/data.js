/* =====================================================================
   DANVERS FALCONS VOLLEYBALL — SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   Anything set to null (or left as an empty list) is simply left
   off the site until it is known.
   ===================================================================== */

const HUDL_TEAM = "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/752824/girls-varsity-volleyball";
const MP = "https://www.maxpreps.com/ma/volleyball/match/";
const HOME = "DHS Field House, Danvers";

const TEAM = {
  school: "Danvers High School",
  name: "Danvers Falcons",
  sport: "Volleyball",
  season: 2026,
  location: "Danvers, MA",
  conference: "Northeastern Conference",
  division: "MIAA Division 3",
  headCoach: "Sarah Griffin",
  coachNote: "1st season",
  assistants: ["Savannah Cortez (JV)", "Samantha Tenney (JV2)"],
  stadium: "DHS Field House",
  /* MIAA power ranking (published every Tuesday and Friday in season) —
     update rank, of and asOf from miaa.net/power-rankings (Volleyball · Fall · Division 3) */
  ranking: { rank: 19, of: 68, asOf: "Nov. 3", url: "https://www.miaa.net/power-rankings" },
  /* MIAA state tournament bracket: null until the MIAA posts it (Tue., Nov. 3, 1 p.m.) at
     https://www.miaa.net/miaa-fall-volleyball-2026-division-3-state-tournament
     Then fill it in from that page and the hub's State Tournament section draws it:
       url:   that bracket page
       seeds: every team in seed order, No. 1 first, as the page's SEEDS line lists them
       games: one entry per game, named by the two seeds in it, with the score in the same order:
              { seeds: [3, 14], score: [28, 7], date: "2026-11-06T19:00", site: "Morse Field, Danvers" }
              note: "OT", "2OT" or "PKs 4–3" (optional) · winner: the winning seed, only when the score is tied
     Add each game once it's set (date and site) and its score once it's played. */
  bracket: {
    url: "https://www.miaa.net/miaa-fall-volleyball-2026-division-3-state-tournament",
    seeds: ["Bellingham", "Old Rochester Regional", "Lynnfield", "Joseph Case", "Newburyport", "Weston",
            "East Longmeadow", "Pembroke", "Ludlow", "Groton-Dunstable", "Fairhaven",
            "Blackstone Valley RVT", "Lynn Classical", "Notre Dame (Worcester)", "Hanover", "Medfield",
            "Belchertown", "Greater New Bedford", "Danvers", "North Reading", "Dracut", "Medway",
            "Shawsheen Valley Tech", "Fontbonne", "Marlborough", "Dennis-Yarmouth", "Tewksbury Memorial",
            "Arlington Catholic", "Dedham", "Dighton-Rehoboth", "Taconic", "North Middlesex Reg.",
            "Burncoat", "Salem", "St. Mary's", "Norwell", "Greater Lowell Tech", "Swampscott", "Nantucket",
            "Whittier RVT", "Gloucester", "Assabet Valley RVT", "Pope Francis", "Diman RVT",
            "Tantasqua Regional"],
    games: [
      { seeds: [32, 33], score: [3, 2], date: "2026-11-05T17:30" },
      { seeds: [25, 40], score: [3, 0], date: "2026-11-04T17:00" },
      { seeds: [24, 41], score: [3, 0], date: "2026-11-04T18:00", site: "Milton High School, Milton" },
      { seeds: [29, 36], score: [1, 3], date: "2026-11-05T18:00" },
      { seeds: [20, 45], score: [3, 0], date: "2026-11-06T17:30" },
      { seeds: [28, 37], score: [2, 3], date: "2026-11-05T18:00" },
      { seeds: [21, 44], score: [3, 0], date: "2026-11-05T17:00" },
      { seeds: [31, 34], score: [0, 3], date: "2026-11-05T17:30" },
      { seeds: [26, 39], score: [3, 0], date: "2026-11-05T17:00" },
      { seeds: [23, 42], score: [3, 0], date: "2026-11-05T17:30" },
      { seeds: [30, 35], score: [0, 3], date: "2026-11-05T18:00" },
      { seeds: [27, 38], score: [3, 0], date: "2026-11-05T18:15" },
      { seeds: [22, 43], score: [3, 0], date: "2026-11-05T17:00" },
      { seeds: [16, 17], score: [3, 1], date: "2026-11-06T18:00" },
      { seeds: [15, 18], score: [3, 1], date: "2026-11-06T17:30" },
      { seeds: [8, 25], score: [3, 0], date: "2026-11-06T17:30" },
      { seeds: [9, 24], score: [1, 3], date: "2026-11-06T17:30" },
      { seeds: [14, 19], score: [3, 0], date: "2026-11-05T17:00", site: "Notre Dame Academy, Worcester" },
      { seeds: [1, 32], score: [3, 0], date: "2026-11-07T16:00" },
      { seeds: [4, 36], score: [3, 0], date: "2026-11-07T15:00" },
      { seeds: [5, 37], score: [3, 0], date: "2026-11-06T17:00" },
      { seeds: [12, 21], score: [3, 1], date: "2026-11-06T15:30" },
      { seeds: [2, 34], score: [3, 0], date: "2026-11-07T12:00" },
      { seeds: [7, 26], score: [3, 2], date: "2026-11-06T16:30" },
      { seeds: [10, 23], score: [3, 0], date: "2026-11-07T16:00" },
      { seeds: [3, 35], score: [3, 0], date: "2026-11-06T16:00" },
      { seeds: [6, 27], score: [3, 1], date: "2026-11-07T14:30" },
      { seeds: [11, 22], score: [3, 2], date: "2026-11-07T12:00" },
      { seeds: [13, 20], score: [3, 1], date: "2026-11-07T15:00" },
      { seeds: [8, 24], score: [3, 1], date: "2026-11-08T14:00" },
      { seeds: [3, 14], score: [3, 1], date: "2026-11-09T16:30" },
      { seeds: [5, 12], score: [3, 1], date: "2026-11-10T17:00" },
      { seeds: [1, 16], score: [3, 0], date: "2026-11-11T18:00" },
      { seeds: [4, 13], score: [3, 0], date: "2026-11-10T18:00" },
      { seeds: [2, 15], score: [3, 1], date: "2026-11-10T18:00" },
      { seeds: [7, 10], score: [1, 3], date: "2026-11-09T18:00" },
      { seeds: [6, 11], score: [3, 2], date: "2026-11-10T17:00" },
      { seeds: [1, 8], score: [3, 0], date: "2026-11-14T17:00" },
      { seeds: [4, 5], score: [3, 2], date: "2026-11-13T18:00" },
      { seeds: [2, 10], score: [3, 0], date: "2026-11-13T18:00" },
      { seeds: [3, 6], score: [3, 0], date: "2026-11-12T17:30" },
      { seeds: [1, 4], score: [3, 1], date: "2026-11-18T18:00", site: "Bridgewater-Raynham Regional High School, Bridgewater" },
      { seeds: [2, 3], score: [2, 3], date: "2026-11-18T18:00", site: "Westwood High School, Westwood" },
      { seeds: [1, 3], score: [3, 1], date: "2026-11-21T09:30", site: "Newton South High School, Newton" }
    ]
  },
  address: "60 Cabot Road, Danvers, MA 01923",
  links: {
    hudl: HUDL_TEAM,
    hudlVideo: HUDL_TEAM + "/video",
    athletics: "https://www.danversfalconsathletics.com/",
    maxpreps: "https://www.maxpreps.com/ma/danvers/danvers-falcons/volleyball/schedule/",
    maxprepsStats: "https://www.maxpreps.com/ma/danvers/danvers-falcons/volleyball/stats/",
    school: "https://danverspublicschools.org/dhs/athletics/volleyball/",
    recordBook: "https://docs.google.com/spreadsheets/d/1T5IAEUabydSg9TbqgNsedSzoUtJyk6RzH5mvsHLk88U/edit#gid=1756060361"
  }
};

/* ---------------------------------------------------------------------
   SCHEDULE
   result:   "W" | "L" | null (null = not played yet)
   us / them: SETS won by each team (3–1 means Danvers won in four)
   sets:     the score of every set, Danvers first: [[25, 18], [25, 10], ...]
   home: true | false
   league:   true for matches that count in the Northeastern Conference
   scrimmage: true = preseason (listed, but left out of the record)
   cancelled: true = called off (kept on the schedule, left out of the record)
   postseason: true for an MIAA state tournament match; round names it ("Round of 32",
             "Round of 16", "Quarterfinals", "Semifinals", "State final", or
             "Preliminary") and it is listed as "MIAA <round>" instead of NEC / Non-league
   dateTbd:  true until the MIAA sets the day: date then only places the match in the
             list and dates (the round's days, e.g. "Nov 6–7") is shown instead
   timeTbd:  true when the day is set but the start time isn't
   box:      one line per Danvers player who got in, from the MaxPreps box score:
             "Player Name": [sets played, kills, aces, blocks, digs, assists,
                             attack attempts, attack errors, serve receptions]
             Hitting % is (kills − errors) ÷ attempts, for players and the team.
   standouts: extra players to call out (optional)

   Player totals, the season stat sheet and match logs on the Stats page
   are added up from the box lines, so a result is typed in once. Player names here must match
   the names in PLAYERS below.
   --------------------------------------------------------------------- */
const SCHEDULE = [
  { id: 101, date: "2026-08-29T12:00", opponent: "Stoneham", mascot: "Spartans", home: true, league: false, site: HOME,
    scrimmage: true, result: null, notes: [] },
  { id: 102, date: "2026-09-02T16:30", opponent: "Wakefield & 2 others", home: true, league: false, site: HOME,
    scrimmage: true, result: null, notes: ["Preseason play day hosted by Danvers"] },
  { id: 103, date: "2026-09-04T17:00", opponent: "Hamilton-Wenham", mascot: "Generals", home: false, league: false, site: "Hamilton-Wenham Regional HS",
    scrimmage: true, result: null, notes: [] },

  { id: 1, date: "2026-09-07T12:30", opponent: "Barnstable", mascot: "Red Hawks", home: false, league: false, site: "Barnstable High School, Hyannis",
    result: "L", us: 0, them: 3,
    sets: [[20, 25], [18, 25], [8, 25]],
    summary: "The Sarah Griffin era opened with a Labor Day trip to Cape Cod. Gabrielle Lindeman had eight kills and Hadley Brown 12 digs, but Barnstable took it in three.",
    box: {
      "Gabrielle Lindeman": [3, 8, 2, 0, 4, 0, 21, 2, 12],
      "Sienna Lynch":       [3, 3, 0, 2, 0, 0, 8, 1, 0],
      "Lauren Garofalo":    [3, 2, 2, 0, 6, 1, 18, 3, 15],
      "Kendall Murphy":     [3, 2, 1, 1, 2, 1, 8, 1, 2],
      "Brooke Bernard":     [3, 2, 0, 1, 1, 0, 9, 2, 1],
      "Gracie Monteiro":    [3, 1, 0, 1, 0, 2, 9, 3, 0],
      "Hadley Brown":       [3, 0, 2, 0, 12, 0, 0, 0, 27],
      "Lila Osborne":       [3, 0, 0, 0, 8, 5, 0, 0, 0],
      "Hannah Tersolo":     [3, 0, 0, 0, 4, 8, 0, 0, 0],
      "Hannah Laskin":      [2, 0, 0, 0, 2, 0, 0, 0, 1],
      "Emma Coffin":        [1, 0, 0, 0, 0, 0, 0, 0, 2]
    },
    notes: ["Season opener and Sarah Griffin's first match as head coach"],
    sources: [
      { label: "MaxPreps box score", url: MP + "barnstable-hyannis-vs-danvers/9-7-2026/?c=fa299626-1812-472e-871b-a1cf2d75c92c" },
      { label: "Full-match replay on Hudl", url: "https://fan.hudl.com/usa/ma/hyannis/organization/17746/barnstable-high-school/team/55091/girls-varsity-volleyball/watch?b=QnJvYWRjYXN0NDM1OTE4OA%3D%3D" }
    ] },

  { id: 2, date: "2026-09-09T17:15", opponent: "Triton", mascot: "Vikings", home: false, league: false, site: "Triton Regional HS, Byfield",
    result: "W", us: 3, them: 0,
    sets: [[25, 18], [25, 10], [25, 21]],
    summary: "Danvers served its way to Sarah Griffin's first win with 19 aces, six from Lauren Garofalo and five from Hadley Brown. Gabrielle Lindeman had seven kills and 12 digs, and setters Hannah Tersolo and Lila Osborne each handed out 11 assists.",
    box: {
      "Gabrielle Lindeman": [3, 7, 2, 0, 12, 0, 22, 3, 7],
      "Sienna Lynch":       [3, 5, 0, 2, 0, 0, 10, 0, 0],
      "Brooke Bernard":     [3, 3, 3, 2, 2, 0, 12, 4, 0],
      "Gracie Monteiro":    [3, 3, 0, 0, 2, 0, 7, 0, 0],
      "Tess Crowley":       [2, 2, 0, 0, 2, 0, 5, 1, 3],
      "Kendall Murphy":     [3, 2, 0, 1, 0, 1, 9, 2, 0],
      "Hadley Brown":       [3, 1, 5, 0, 6, 1, 3, 2, 26],
      "Hannah Tersolo":     [3, 1, 3, 0, 5, 11, 4, 0, 0],
      "Lauren Garofalo":    [3, 1, 6, 0, 4, 1, 9, 3, 5],
      "Hannah Laskin":      [2, 0, 0, 0, 1, 0, 0, 0, 1],
      "Lila Osborne":       [3, 0, 0, 0, 0, 11, 0, 0, 0],
      "Emma Coffin":        [1, 0, 0, 0, 0, 0, 1, 1, 0],
      "Isabella DeSouza":   [1, 0, 0, 0, 0, 1, 1, 0, 0]
    },
    notes: ["First win of the season", "All 13 players on the roster got into the match"],
    sources: [{ label: "Match replay on Triton Volleyball Boosters (YouTube)", url: "https://www.youtube.com/watch?v=obZrI-Fztos" }, { label: "MaxPreps box score", url: MP + "danvers-vs-triton-regional-byfield/9-9-2026/?c=690a2b85-553c-4017-8bbe-544be33814ce" }] },

  { id: 3, date: "2026-09-10T17:15", opponent: "Gloucester", mascot: "Fishermen", home: true, league: false, site: HOME,
    result: "W", us: 3, them: 0,
    sets: [[25, 14], [25, 17], [25, 15]],
    summary: "The home opener was a sweep. The Falcons hit .267 as a team, with seven kills from Gabrielle Lindeman, six aces from Lauren Garofalo and 14 assists from Hannah Tersolo.",
    box: {
      "Gabrielle Lindeman": [3, 7, 0, 0, 10, 0, 17, 2, 5],
      "Brooke Bernard":     [3, 5, 1, 1, 2, 0, 12, 2, 0],
      "Kendall Murphy":     [3, 4, 1, 1, 3, 2, 9, 0, 0],
      "Gracie Monteiro":    [3, 4, 0, 0, 1, 0, 6, 0, 0],
      "Hannah Tersolo":     [3, 2, 5, 0, 5, 14, 3, 0, 0],
      "Lauren Garofalo":    [3, 2, 6, 0, 4, 1, 11, 0, 8],
      "Hadley Brown":       [3, 1, 4, 0, 5, 0, 4, 1, 19],
      "Lila Osborne":       [3, 1, 0, 0, 2, 7, 1, 0, 0],
      "Sienna Lynch":       [3, 1, 0, 1, 1, 1, 6, 1, 0],
      "Tess Crowley":       [3, 0, 0, 0, 3, 0, 4, 0, 0],
      "Emma Coffin":        [1, 0, 0, 0, 0, 0, 2, 1, 2],
      "Hannah Laskin":      [1, 0, 0, 0, 0, 0, 0, 0, 1]
    },
    notes: ["Home opener"],
    sources: [
      { label: "MaxPreps box score", url: MP + "danvers-vs-gloucester/9-10-2026/?c=dbb2c681-c9c7-483a-9298-6db1d01abb5a" },
      { label: "Match replay on the NFHS Network (subscription)", url: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gameeab0e6382" }
    ] },

  { id: 4, date: "2026-09-14T17:30", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, site: "Marblehead High School",
    result: "L", us: 0, them: 3,
    sets: [[17, 25], [12, 25], [12, 25]],
    summary: "Marblehead took the conference opener in three sets. Sienna Lynch led the Falcons with three kills and a block, and Hannah Tersolo had two aces and three assists.",
    box: {
      "Sienna Lynch":       [3, 3, 0, 1, 1, 0, 12, 1, 0],
      "Lauren Garofalo":    [3, 1, 1, 0, 5, 2, 12, 1, 6],
      "Tess Crowley":       [3, 1, 1, 0, 4, 0, 8, 0, 13],
      "Kendall Murphy":     [3, 1, 0, 1, 3, 1, 3, 1, 0],
      "Brooke Bernard":     [3, 1, 1, 0, 2, 0, 7, 1, 0],
      "Gabrielle Lindeman": [3, 1, 1, 0, 0, 0, 2, 1, 8],
      "Hannah Tersolo":     [3, 0, 2, 0, 3, 3, 0, 0, 0],
      "Hadley Brown":       [3, 0, 0, 0, 2, 0, 4, 1, 40],
      "Lila Osborne":       [3, 0, 0, 0, 2, 2, 0, 0, 0],
      "Gracie Monteiro":    [3, 0, 0, 0, 0, 0, 1, 0, 0]
    },
    notes: ["Conference opener", "Marblehead also won the rematch in Danvers, 3–1, on Oct. 14"],
    sources: [
      { label: "Salem News roundup, Sept. 14", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-marblehead/9-14-2026/?c=2acda208-dfb7-40cc-bea9-2716d7ee46af" }
    ] },

  { id: 5, date: "2026-09-16T17:15", opponent: "Stoneham", mascot: "Spartans", home: true, league: false, site: HOME,
    result: "W", us: 3, them: 0,
    sets: [[25, 14], [25, 5], [25, 21]],
    summary: "Gabrielle Lindeman served nine aces to go with six kills and 20 digs, and Hannah Tersolo had 17 assists and 10 digs, as the Falcons gave up just five points in the second set.",
    box: {
      "Gabrielle Lindeman": [3, 6, 9, 0, 20, 0, 13, 3, 10],
      "Lauren Garofalo":    [3, 6, 0, 0, 10, 2, 28, 2, 6],
      "Sienna Lynch":       [3, 4, 2, 1, 5, 0, 7, 0, 0],
      "Brooke Bernard":     [2, 4, 0, 0, 5, 0, 8, 0, 0],
      "Lila Osborne":       [3, 4, 1, 0, 4, 6, 8, 1, 0],
      "Emma Coffin":        [2, 2, 0, 0, 1, 0, 4, 1, 0],
      "Gracie Monteiro":    [3, 2, 0, 0, 0, 0, 11, 3, 0],
      "Hannah Tersolo":     [3, 1, 1, 0, 10, 17, 1, 0, 0],
      "Hadley Brown":       [3, 0, 1, 0, 6, 1, 2, 0, 17],
      "Hannah Laskin":      [1, 0, 0, 0, 0, 0, 0, 0, 1]
    },
    notes: ["Nine aces for Lindeman, on 20 digs"],
    sources: [
      { label: "Salem News roundup, Sept. 17", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-stoneham/9-16-2026/?c=9a84952e-6fbb-4c32-b364-0ad08b8684c3" }
    ] },

  { id: 6, date: "2026-09-17T17:15", opponent: "Gloucester", mascot: "Fishermen", home: false, league: false, site: "Gloucester HS Field House",
    result: "W", us: 3, them: 2,
    sets: [[25, 23], [18, 25], [25, 17], [22, 25], [15, 9]],
    summary: "A week after sweeping Gloucester, the Falcons needed all five sets in the rematch. Kendall Murphy had five aces, three blocks and three kills, Lauren Garofalo eight kills, and Danvers served 25 aces as a team before closing out the fifth set 15–9.",
    box: {
      "Lauren Garofalo":    [5, 8, 3, 0, 9, 0, 25, 5, 25],
      "Gracie Monteiro":    [5, 7, 0, 0, 2, 0, 13, 0, 0],
      "Gabrielle Lindeman": [5, 6, 5, 0, 14, 0, 26, 6, 24],
      "Brooke Bernard":     [5, 3, 3, 2, 9, 0, 13, 4, 0],
      "Kendall Murphy":     [5, 3, 5, 3, 5, 0, 12, 1, 1],
      "Sienna Lynch":       [5, 3, 0, 1, 3, 0, 22, 8, 0],
      "Hadley Brown":       [5, 1, 3, 0, 8, 1, 2, 0, 26],
      "Lila Osborne":       [5, 0, 1, 0, 6, 12, 3, 1, 1],
      "Hannah Tersolo":     [5, 0, 5, 0, 6, 15, 0, 0, 1]
    },
    notes: ["First five-set match of the season", "25 aces as a team"],
    sources: [
      { label: "Salem News roundup, Sept. 17", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-gloucester/9-17-2026/?c=93e0a4f3-4e4f-45ee-8989-46f72289a29b" },
      { label: "Match replay on the NFHS Network (subscription)", url: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gamb3db8b3998" }
    ] },

  { id: 7, date: "2026-09-23T17:15", opponent: "Beverly", mascot: "Panthers", home: true, league: true, site: HOME,
    result: "W", us: 3, them: 0,
    sets: [[25, 23], [25, 19], [25, 23]],
    summary: "Two 25–23 sets decided a tight rivalry match at the Field House. Gabrielle Lindeman and Lauren Garofalo each had eight kills, and setters Hannah Tersolo and Lila Osborne finished with 14 assists apiece.",
    box: {
      "Gabrielle Lindeman": [3, 8, 2, 0, 12, 0, 30, 3, 28],
      "Lauren Garofalo":    [3, 8, 1, 0, 10, 0, 29, 7, 14],
      "Brooke Bernard":     [3, 6, 0, 1, 2, 1, 20, 0, 0],
      "Gracie Monteiro":    [3, 5, 0, 0, 0, 0, 9, 2, 0],
      "Kendall Murphy":     [3, 3, 3, 1, 2, 0, 11, 1, 0],
      "Hadley Brown":       [3, 2, 5, 0, 9, 1, 6, 1, 24],
      "Lila Osborne":       [3, 0, 5, 0, 11, 14, 6, 3, 0],
      "Hannah Tersolo":     [3, 0, 2, 0, 6, 14, 1, 0, 0]
    },
    notes: ["Rivalry match", "First conference win of the season", "Beverly won the rematch in five sets on Oct. 19"],
    sources: [
      { label: "Salem News roundup, Sept. 23", url: null },
      { label: "MaxPreps box score", url: MP + "beverly-vs-danvers/9-23-2026/?c=15a06c0b-ee40-4541-972a-4bbff2df95b3" },
      { label: "Match replay on the NFHS Network (subscription)", url: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam1123b82d64" }
    ] },

  { id: 8, date: "2026-09-25T17:30", opponent: "Peabody", mascot: "Tanners", home: false, league: true, site: "Peabody Veterans Memorial HS",
    result: "W", us: 3, them: 1,
    sets: [[21, 25], [25, 14], [25, 21], [25, 22]],
    summary: "Danvers dropped the first set and then won three straight. Lauren Garofalo and Tess Crowley each put down 11 kills, Hadley Brown had 23 digs, and Hannah Tersolo and Lila Osborne combined for 33 assists.",
    box: {
      "Lauren Garofalo": [4, 11, 5, 1, 15, 1, 47, 9, 16],
      "Tess Crowley":    [4, 11, 0, 0, 14, 0, 35, 4, 20],
      "Brooke Bernard":  [4, 8, 0, 2, 3, 0, 24, 3, 0],
      "Kendall Murphy":  [4, 4, 1, 2, 5, 1, 15, 1, 0],
      "Gracie Monteiro": [4, 2, 0, 0, 2, 0, 12, 6, 1],
      "Hadley Brown":    [4, 1, 3, 0, 23, 2, 10, 4, 36],
      "Lila Osborne":    [4, 0, 3, 2, 11, 15, 13, 4, 0],
      "Hannah Tersolo":  [4, 0, 1, 0, 9, 18, 3, 0, 0]
    },
    notes: [],
    sources: [
      { label: "MaxPreps box score", url: MP + "danvers-vs-peabody-veterans-memorial/9-25-2026/?c=c2fb8032-37cb-47cb-899a-c0701c7e0b3c" },
      { label: "Full-match replay on Hudl", url: "https://fan.hudl.com/usa/ma/peabody/organization/31344/peabody-veterans-high-school/team/667969/girls-varsity-volleyball/watch?b=QnJvYWRjYXN0NDM2MTg0NA%3D%3D" }
    ] },

  { id: 9, date: "2026-09-28T17:30", opponent: "Saugus", mascot: "Sachems", home: false, league: true, site: "Saugus Middle High School",
    result: "W", us: 3, them: 0,
    sets: [[25, 21], [25, 11], [25, 23]],
    summary: "Gabrielle Lindeman put down 12 kills, Lauren Garofalo added eight with 11 digs, and Hannah Tersolo had 17 assists in a sweep, the Falcons' fifth win in a row.",
    box: {
      "Gabrielle Lindeman": [3, 12, 3, 0, 8, 1, 24, 1, 17],
      "Lauren Garofalo":    [3, 8, 3, 0, 11, 2, 17, 5, 7],
      "Brooke Bernard":     [3, 7, 0, 1, 2, 0, 22, 5, 0],
      "Kendall Murphy":     [3, 2, 2, 0, 1, 0, 6, 1, 0],
      "Lila Osborne":       [3, 1, 2, 0, 1, 6, 7, 1, 0],
      "Hadley Brown":       [3, 0, 3, 0, 10, 1, 1, 1, 22],
      "Hannah Tersolo":     [3, 0, 3, 0, 7, 17, 0, 0, 0],
      "Gracie Monteiro":    [3, 0, 0, 0, 0, 0, 4, 2, 0],
      "Emma Coffin":        [1, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    notes: [],
    sources: [{ label: "Match replay on Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=XY-vEy-If4U" }, { label: "MaxPreps box score", url: MP + "danvers-vs-saugus/9-28-2026/?c=87ba35df-b08f-4076-9ccf-04f7f1f711f2" }] },

  { id: 10, date: "2026-09-30T17:30", opponent: "Masconomet", mascot: "Chieftains", home: false, league: true, site: "Masconomet Regional HS, Boxford",
    result: "W", us: 3, them: 2,
    sets: [[25, 19], [25, 10], [23, 25], [14, 25], [15, 11]],
    summary: "Danvers won the first two sets, watched the Chieftains force a fifth, then steadied itself to take it 15–11. Gabrielle Lindeman had 10 kills and 25 digs, Hadley Brown 21 digs, and Brooke Bernard five blocks.",
    box: {
      "Gabrielle Lindeman": [5, 10, 5, 0, 25, 0, 32, 1, 21],
      "Lauren Garofalo":    [5, 9, 0, 1, 17, 0, 32, 3, 26],
      "Gracie Monteiro":    [5, 3, 0, 0, 2, 0, 9, 0, 0],
      "Brooke Bernard":     [5, 3, 0, 5, 1, 1, 15, 0, 0],
      "Kendall Murphy":     [5, 2, 0, 3, 2, 0, 10, 2, 0],
      "Lila Osborne":       [5, 1, 1, 1, 19, 11, 9, 1, 0],
      "Hannah Tersolo":     [5, 1, 5, 0, 14, 12, 5, 0, 0],
      "Hadley Brown":       [5, 0, 5, 0, 21, 4, 7, 4, 26],
      "Tess Crowley":       [1, 0, 0, 0, 0, 0, 1, 0, 0],
      "Emma Coffin":        [1, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    notes: ["The teams meet again in Danvers on Oct. 28"],
    sources: [
      { label: "Salem News roundup, Sept. 30", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-masconomet-regional-boxford/9-30-2026/?c=0c72f484-e18c-497d-b1e3-90a3f54bbc74" }
    ] },

  { id: 11, date: "2026-10-02T17:15", opponent: "Bishop Fenwick", mascot: "Crusaders", home: true, league: false, site: HOME,
    result: "W", us: 3, them: 0,
    sets: [[25, 13], [25, 18], [25, 10]],
    summary: "A comfortable sweep at the Field House. Lauren Garofalo had six kills and nine digs, Hannah Tersolo handed out 16 assists, and the Falcons served 15 aces.",
    box: {
      "Lauren Garofalo":    [3, 6, 2, 0, 9, 0, 21, 2, 6],
      "Gabrielle Lindeman": [3, 5, 3, 0, 8, 0, 16, 2, 13],
      "Gracie Monteiro":    [3, 3, 0, 1, 3, 0, 10, 2, 0],
      "Kendall Murphy":     [3, 3, 0, 1, 0, 0, 8, 0, 0],
      "Brooke Bernard":     [3, 2, 0, 0, 0, 0, 9, 2, 0],
      "Tess Crowley":       [3, 1, 2, 0, 3, 0, 2, 0, 0],
      "Hannah Tersolo":     [3, 0, 4, 0, 9, 16, 2, 0, 0],
      "Hadley Brown":       [3, 0, 4, 0, 7, 1, 2, 0, 19]
    },
    notes: [],
    sources: [{ label: "MaxPreps box score", url: MP + "bishop-fenwick-peabody-vs-danvers/10-2-2026/?c=3e6a69d7-b1fc-4d87-b321-e144730ecfbb" }] },

  { id: 12, date: "2026-10-07T17:45", opponent: "Winthrop", mascot: "Vikings", home: false, league: true, site: "Winthrop High School",
    result: "W", us: 3, them: 2,
    sets: [[25, 14], [23, 25], [25, 17], [23, 25], [15, 10]],
    summary: "The Falcons' third five-set win of the season was also their eighth victory in a row. Gabrielle Lindeman had 14 kills, six aces and 23 digs, Lauren Garofalo 11 kills, and Hannah Tersolo 21 assists.",
    box: {
      "Gabrielle Lindeman": [5, 14, 6, 0, 23, 1, 47, 3, 18],
      "Lauren Garofalo":    [5, 11, 2, 0, 7, 0, 38, 8, 24],
      "Brooke Bernard":     [5, 7, 1, 1, 6, 1, 24, 5, 2],
      "Kendall Murphy":     [5, 6, 2, 0, 5, 0, 26, 5, 0],
      "Gracie Monteiro":    [5, 5, 0, 0, 4, 0, 11, 4, 0],
      "Hadley Brown":       [4, 1, 3, 0, 15, 3, 3, 0, 18],
      "Hannah Tersolo":     [5, 1, 0, 0, 9, 21, 5, 0, 0],
      "Tess Crowley":       [5, 0, 0, 0, 6, 0, 6, 2, 8],
      "Emma Coffin":        [2, 0, 0, 1, 0, 0, 0, 0, 0]
    },
    notes: ["Eighth win in a row", "Third five-set win of the season"],
    sources: [
      { label: "MaxPreps box score", url: MP + "danvers-vs-winthrop/10-7-2026/?c=dcf22755-2d21-4eff-85fa-da4ecd248e0a" },
    ] },

  { id: 13, date: "2026-10-09T17:30", opponent: "Stoneham", mascot: "Spartans", home: false, league: false, site: "Stoneham High School",
    result: "W", us: 3, them: 0,
    sets: [[25, 11], [25, 10], [25, 20]],
    summary: "Danvers swept Stoneham for the second time this season and hit .302, its best attacking night of the year. Gabrielle Lindeman had nine kills and 12 digs, Kendall Murphy five kills and five blocks, and Hannah Tersolo 17 assists as the Falcons served 13 aces.",
    box: {
      "Gabrielle Lindeman": [3, 9, 3, 0, 12, 0, 20, 3, 19],
      "Kendall Murphy":     [3, 5, 1, 5, 2, 0, 13, 0, 0],
      "Lauren Garofalo":    [3, 4, 4, 1, 13, 0, 15, 1, 6],
      "Gracie Monteiro":    [3, 3, 0, 0, 4, 0, 6, 0, 0],
      "Brooke Bernard":     [3, 2, 0, 1, 2, 0, 5, 1, 0],
      "Hannah Tersolo":     [3, 1, 0, 0, 13, 17, 1, 0, 0],
      "Hadley Brown":       [3, 1, 4, 0, 9, 3, 2, 1, 11],
      "Emma Coffin":        [3, 0, 0, 1, 2, 0, 1, 0, 0],
      "Tess Crowley":       [2, 0, 1, 0, 0, 0, 0, 0, 0]
    },
    notes: ["Ninth win in a row", "Season sweep of Stoneham"],
    sources: [
      { label: "MaxPreps box score", url: MP + "danvers-vs-stoneham/10-9-2026/?c=91ec865f-4aee-4be8-94c8-328c4e288385" },
    ] },

  { id: 14, date: "2026-10-12T10:30", opponent: "Mystic Valley", mascot: "Eagles", home: true, league: false, site: HOME,
    result: "W", us: 3, them: 0,
    sets: [[25, 19], [25, 20], [25, 17]],
    summary: "Brooke Bernard led a Monday-morning sweep with 10 kills, three aces and two blocks. Gabrielle Lindeman served seven aces to go with 20 digs, Lauren Garofalo had 13 digs and 22 serve receptions, and Hannah Tersolo handed out 20 assists.",
    box: {
      "Brooke Bernard":     [3, 10, 3, 2, 3, 0, 26, 1, 0],
      "Lauren Garofalo":    [3, 6, 2, 0, 13, 0, 11, 0, 22],
      "Gracie Monteiro":    [3, 5, 0, 3, 1, 0, 13, 5, 1],
      "Kendall Murphy":     [3, 4, 0, 3, 0, 0, 11, 1, 0],
      "Gabrielle Lindeman": [3, 2, 7, 0, 20, 0, 20, 3, 11],
      "Tess Crowley":       [3, 2, 0, 0, 2, 0, 9, 1, 0],
      "Hadley Brown":       [3, 0, 0, 0, 11, 1, 2, 1, 21],
      "Lila Osborne":       [3, 0, 3, 0, 10, 7, 0, 0, 0],
      "Hannah Tersolo":     [3, 0, 0, 0, 9, 20, 0, 0, 0]
    },
    notes: ["10th win in a row — the longest streak of the season", "12–2 overall after the win"],
    sources: [
      { label: "Salem News roundup, Oct. 13", url: null },
      { label: "MaxPreps box score", url: MP + "danvers-vs-mystic-valley-regional-malden/10-12-2026/?c=5d640047-ec89-4671-ae4f-bad70885b787" }
    ] },

  { id: 15, date: "2026-10-14T17:15", opponent: "Marblehead", mascot: "Magicians", home: true, league: true, site: HOME,
    result: "L", us: 1, them: 3,
    sets: [[25, 19], [18, 25], [19, 25], [14, 25]],
    summary: "The Falcons took the first set 25–19, but Marblehead won the next three to complete a season sweep and end Danvers' 10-match winning streak. Gabrielle Lindeman had eight kills, 26 digs and 36 serve receptions, Hadley Brown added 25 digs and Lila Osborne 19.",
    box: {
      "Gabrielle Lindeman": [4, 8, 1, 0, 26, 0, 37, 3, 36],
      "Kendall Murphy":     [4, 4, 0, 1, 9, 0, 13, 0, 0],
      "Gracie Monteiro":    [4, 4, 0, 1, 5, 0, 11, 1, 0],
      "Brooke Bernard":     [4, 4, 0, 1, 4, 1, 17, 3, 0],
      "Lauren Garofalo":    [4, 3, 4, 0, 8, 0, 27, 7, 14],
      "Tess Crowley":       [4, 1, 0, 0, 5, 0, 7, 0, 0],
      "Hadley Brown":       [4, 0, 3, 0, 25, 1, 1, 0, 24],
      "Lila Osborne":       [4, 0, 0, 0, 19, 8, 1, 0, 0],
      "Hannah Tersolo":     [4, 0, 1, 0, 10, 12, 0, 0, 0]
    },
    notes: ["Ended a 10-match winning streak", "Marblehead also won the first meeting, 3–0, on Sept. 14"],
    sources: [{ label: "MaxPreps box score", url: MP + "danvers-vs-marblehead/10-14-2026/?c=2236cf88-1a72-4938-bd72-db57cd22d502" }] },

  { id: 16, date: "2026-10-19T17:30", opponent: "Beverly", mascot: "Panthers", home: false, league: true, site: "Beverly High School",
    result: "L", us: 2, them: 3,
    sets: [[29, 27], [12, 25], [13, 25], [25, 20], [7, 15]],
    summary: "Danvers came back from nine points down to win a 29–27 first set and forced a fifth after dropping the next two, but Beverly pulled away late in the deciding set to split the rivalry series. Lauren Garofalo had nine kills, three aces and 24 digs, Brooke Bernard seven kills and two blocks, and Kendall Murphy four aces.",
    box: {
      "Lauren Garofalo":    [5, 9, 3, 0, 24, 0, 32, 6, 30],
      "Brooke Bernard":     [5, 7, 1, 2, 5, 0, 18, 2, 1],
      "Tess Crowley":       [5, 5, 0, 0, 9, 0, 21, 1, 16],
      "Kendall Murphy":     [5, 3, 4, 1, 7, 0, 12, 1, 0],
      "Gabrielle Lindeman": [5, 2, 2, 0, 12, 0, 19, 4, 15],
      "Gracie Monteiro":    [5, 2, 1, 0, 9, 0, 17, 3, 0],
      "Sienna Lynch":       [5, 2, 0, 0, 5, 0, 9, 0, 0],
      "Hadley Brown":       [5, 0, 0, 0, 17, 3, 3, 1, 37],
      "Hannah Tersolo":     [5, 0, 1, 0, 15, 16, 2, 0, 0],
      "Lila Osborne":       [5, 0, 2, 0, 9, 10, 2, 1, 0],
      "Isabelle Maffei":    [2, 0, 0, 0, 2, 0, 0, 0, 2],
      "Emma Coffin":        [1, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    notes: [
      "Rivalry match — Danvers won the first meeting 3–0 on Sept. 23",
      "A Morgan's Message match: both teams wore blue ribbons for student-athlete mental health",
      "Sophomore libero Isabelle Maffei was called up from the JV",
      "First back-to-back losses of the season"
    ],
    sources: [
      { label: "Match replay on BevCam (YouTube)", url: "https://www.youtube.com/watch?v=f7tc1weMt7c" },
      { label: "Salem News game story, Oct. 20", url: null },
      { label: "MaxPreps box score", url: MP + "beverly-vs-danvers/10-19-2026/?c=397f2426-aeda-4d7a-b961-d8db165946e7" }
    ] },

  { id: 17, date: "2026-10-21T17:15", opponent: "Swampscott", mascot: "Big Blue", home: true, league: true, site: HOME,
    result: "L", us: 2, them: 3,
    sets: [[26, 24], [25, 18], [15, 25], [19, 25], [8, 15]],
    summary: "Danvers took the first two sets, 26–24 and 25–18, but Swampscott won the next three. Gabrielle Lindeman dug 37 balls and took 28 serve receptions, Lauren Garofalo had nine kills and 18 digs, Brooke Bernard eight kills, Kendall Murphy seven kills without an error, and Hannah Tersolo 20 assists.",
    box: {
      "Lauren Garofalo":    [5, 9, 0, 0, 18, 0, 39, 8, 23],
      "Brooke Bernard":     [5, 8, 0, 1, 3, 0, 20, 2, 0],
      "Kendall Murphy":     [5, 7, 1, 1, 4, 0, 21, 0, 0],
      "Gabrielle Lindeman": [5, 6, 2, 0, 37, 1, 31, 2, 28],
      "Gracie Monteiro":    [5, 3, 0, 0, 6, 0, 11, 3, 0],
      "Sienna Lynch":       [5, 1, 0, 1, 4, 0, 15, 1, 0],
      "Hadley Brown":       [5, 1, 4, 0, 16, 5, 4, 0, 39],
      "Hannah Tersolo":     [5, 1, 4, 0, 18, 20, 6, 1, 0],
      "Tess Crowley":       [2, 1, 0, 0, 2, 0, 3, 1, 0],
      "Lila Osborne":       [5, 0, 0, 0, 4, 9, 5, 1, 0],
      "Emma Coffin":        [5, 0, 2, 0, 4, 0, 0, 0, 2]
    },
    notes: [
      "Lindeman's 37 digs are ten more than the program's single-match record of 27",
      "Third straight loss, after a 10-match winning streak",
      "116 digs as a team"
    ],
    sources: [{ label: "MaxPreps box score", url: MP + "danvers-vs-swampscott/10-21-2026/?c=5ec3bd19-91ce-48d1-880c-a8c1dc25bff9" }] },
  { id: 18, date: "2026-10-26T17:15", opponent: "Peabody", mascot: "Tanners", home: true, league: true, site: HOME,
    result: "W", us: 3, them: 0,
    sets: [[25, 11], [25, 12], [25, 16]],
    summary: "Danvers snapped a three-match skid with a sweep of Peabody, 25–11, 25–12, 25–16. The Falcons served 21 aces, eight of them from Lauren Garofalo, and had 24 kills, seven from Gabrielle Lindeman. Hadley Brown added 14 digs and four aces.",
    box: {
      "Lauren Garofalo":    [3, 3, 8, 0, 5, 1, 17, 4, 10],
      "Sienna Lynch":       [2, 3, 0, 1, 1, 0, 8, 1, 0],
      "Gabrielle Lindeman": [3, 7, 2, 1, 7, 2, 13, 0, 10],
      "Hadley Brown":       [3, 1, 4, 0, 14, 1, 4, 2, 10],
      "Brooke Bernard":     [3, 2, 0, 0, 0, 0, 9, 2, 0],
      "Tess Crowley":       [2, 2, 0, 0, 7, 0, 6, 0, 2],
      "Kendall Murphy":     [3, 3, 1, 1, 5, 0, 6, 0, 0],
      "Ellie Lindeman":     [1, 1, 0, 0, 0, 0, 1, 0, 0],
      "Gracie Monteiro":    [3, 2, 0, 0, 1, 1, 7, 1, 0],
      "Hannah Tersolo":     [3, 0, 3, 0, 7, 14, 0, 0, 0],
      "Lila Osborne":       [3, 0, 3, 0, 3, 3, 0, 0, 0],
      "Isabelle Maffei":    [1, 0, 0, 0, 1, 0, 0, 0, 0],
      "Hannah Laskin":      [1, 0, 0, 0, 0, 0, 0, 0, 1]
    },
    notes: [
      "Second meeting — Danvers won 3–1 on Sept. 25",
      "21 aces as a team"
    ],
    sources: [
      { label: "MaxPreps box score", url: MP + "danvers-vs-peabody-veterans-memorial/10-26-2026/?c=d312a82e-e647-466b-821d-7bd2ccbdf098" }
    ] },
  { id: 19, date: "2026-10-28T17:15", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: HOME,
    result: "W", us: 3, them: 0,
    sets: [[25, 15], [25, 22], [25, 20]],
    summary: "Danvers made it two wins in a row with a sweep of Masconomet, 25–15, 25–22, 25–20. Gabrielle Lindeman had 14 digs, six aces and two solo blocks, and Lauren Garofalo added six kills, 14 digs and four aces.",
    box: {
      "Lauren Garofalo":    [3, 6, 4, 0, 14, 0, 18, 2, 15],
      "Sienna Lynch":       [1, 0, 0, 1, 0, 0, 3, 0, 0],
      "Gabrielle Lindeman": [3, 3, 6, 2, 14, 1, 13, 2, 16],
      "Hadley Brown":       [3, 0, 0, 0, 14, 4, 2, 1, 16],
      "Hannah Tersolo":     [3, 0, 2, 0, 9, 7, 1, 0, 0],
      "Brooke Bernard":     [3, 7, 0, 1, 0, 0, 17, 0, 0],
      "Tess Crowley":       [3, 5, 0, 0, 1, 0, 13, 2, 0],
      "Kendall Murphy":     [3, 2, 2, 0, 1, 0, 9, 0, 1],
      "Gracie Monteiro":    [3, 4, 0, 0, 3, 0, 10, 1, 0],
      "Emma Coffin":        [1, 0, 0, 0, 0, 0, 0, 0, 0],
      "Lila Osborne":       [3, 0, 2, 0, 6, 14, 0, 0, 0]
    },
    notes: [
      "Second meeting — Danvers won 3–2 on Sept. 30, so the Falcons swept the season series",
      "Masconomet fell to 4–11"
    ],
    sources: [
      { label: "MaxPreps box score", url: MP + "danvers-vs-masconomet-regional-boxford/10-28-2026/?c=6aeadfee-b989-4613-8b2a-c35662b4ecd7" },
      { label: "MaxPreps recap", url: "https://www.maxpreps.com/news/s9bNOg5iEkuLQmPBAGsJgw/volleyball-recap-danvers-wins-going-away-against-masconomet-regional--how-to-watch.htm" }
    ] },
  { id: 20, date: "2026-10-29T17:15", opponent: "Salem", mascot: "Witches", home: true, league: true, site: HOME,
    result: "W", us: 3, them: 1,
    sets: [[21, 25], [26, 24], [25, 20], [25, 22]],
    summary: "Danvers dropped the first set to Salem, 25–21, then won the next three, 26–24, 25–20 and 25–22, to close the regular season with a third straight win. Gabrielle Lindeman led with 11 kills and 20 digs, Kendall Murphy added nine kills, Lauren Garofalo served eight aces, and Hadley Brown dug 31 balls with 39 serve receptions.",
    box: {
      "Lauren Garofalo":    [4, 2, 8, 0, 15, 0, 15, 4, 18],
      "Sienna Lynch":       [3, 5, 0, 2, 2, 0, 17, 3, 1],
      "Gabrielle Lindeman": [4, 11, 2, 0, 20, 2, 42, 1, 25],
      "Hadley Brown":       [4, 2, 3, 0, 31, 5, 6, 2, 39],
      "Emma Coffin":        [4, 2, 0, 0, 7, 0, 9, 2, 2],
      "Brooke Bernard":     [2, 5, 0, 0, 0, 0, 15, 6, 0],
      "Tess Crowley":       [3, 4, 0, 0, 2, 0, 9, 1, 2],
      "Kendall Murphy":     [4, 9, 0, 0, 5, 0, 29, 2, 0],
      "Gracie Monteiro":    [4, 7, 0, 0, 2, 0, 29, 4, 0],
      "Hannah Tersolo":     [4, 0, 2, 0, 23, 20, 0, 0, 0],
      "Lila Osborne":       [4, 0, 5, 0, 14, 15, 0, 0, 0]
    },
    notes: [
      "Regular-season finale",
      "15–5 overall",
      "121 digs as a team"
    ],
    sources: [
      { label: "MaxPreps box score", url: MP + "danvers-vs-salem/10-29-2026/?c=d1042efb-18c7-415c-ba64-dcaaf37f974b" }
    ] },
  { id: 104, date: "2026-10-30T16:00", opponent: "North Andover", mascot: "Scarlet Knights", home: true, league: false, site: HOME,
    scrimmage: true, result: null, notes: [] },

  { id: 105, date: "2026-11-05T17:00", opponent: "Notre Dame Academy", mascot: "Rebels", home: false, league: false,
    postseason: true, round: "Round of 32", site: "Notre Dame Academy, Worcester",
    result: "L", us: 0, them: 3,
    sets: [[18, 25], [10, 25], [14, 25]],
    summary: "No. 14 Notre Dame Academy ended the Falcons' season in the Division 3 Round of 32, sweeping 25–18, 25–10, 25–14 in Worcester. Kendall Murphy led Danvers with six kills on 11 swings, Lauren Garofalo added four, and Hadley Brown had 11 digs. Danvers finished 15–6 in Sarah Griffin's first season.",
    box: {
      "Lauren Garofalo":    [3, 4, 0, 0, 5, 0, 15, 3, 10],
      "Sienna Lynch":       [3, 3, 0, 0, 1, 0, 10, 2, 0],
      "Gabrielle Lindeman": [3, 1, 2, 0, 6, 0, 12, 0, 27],
      "Hadley Brown":       [3, 1, 0, 0, 11, 2, 2, 0, 24],
      "Hannah Tersolo":     [3, 0, 0, 0, 2, 5, 1, 1, 0],
      "Brooke Bernard":     [3, 2, 0, 0, 0, 0, 13, 5, 0],
      "Tess Crowley":       [1, 0, 0, 0, 1, 0, 1, 1, 5],
      "Kendall Murphy":     [3, 6, 1, 0, 1, 0, 11, 1, 0],
      "Lila Osborne":       [3, 0, 1, 0, 5, 9, 2, 2, 2],
      "Gracie Monteiro":    [3, 1, 0, 0, 1, 0, 8, 3, 0]
    },
    notes: ["MIAA Division 3 Round of 32: No. 19 Danvers at No. 14 Notre Dame Academy", "Season-ending loss — Danvers finishes 15–6", "Notre Dame moves on to face No. 3 Lynnfield in the Round of 16"],
    sources: [
      { label: "MIAA Division 3 bracket", url: "https://www.miaa.net/miaa-fall-volleyball-2026-division-3-state-tournament" },
      { label: "MaxPreps box score", url: MP + "danvers-vs-notre-dame-academy-worcester/11-5-2026/?c=00aaf372-4c6f-480a-b090-e565412ff317" },
      { label: "Match replay on the NFHS Network (subscription)", url: "https://www.nfhsnetwork.com/events/notre-dame-academy-worcester-worcester-ma/gam2b29c4f396" }
    ] }
];

/* ---------------------------------------------------------------------
   ROSTER
   num:   jersey number (null = TBD)
   pos:   ["OH"] outside hitter · ["MB"] middle blocker · ["OPP"] opposite ·
          ["S"] setter · ["L"] libero · ["DS"] defensive specialist  ([] = TBD)
   grade: "Sr." | "Jr." | "So." | "Fr." | null
   totals: { sp, k, a, b, d, as, att, e, r } — official season numbers.
           Leave it out and the site adds them up from the box lines above.
           (2026: the final season totals differ from the match box scores by
           a few digs, receptions and attempts, so the totals are used.)
   serve:  [serving points, serve %] for the season

   Names, numbers, grades and positions are from the team's MaxPreps
   roster; captains are from the Salem News preview (Sept. 11).
   --------------------------------------------------------------------- */
const STATS_AS_OF = "Season complete: all 21 matches (through Nov. 5, 2026)";

const PLAYERS = [
  { name: "Gabrielle Lindeman", num: 3, pos: ["OH"], grade: "Sr.", captain: true, totals: { sp: 72, k: 133, a: 63, b: 3, d: 294, as: 8, att: 458, e: 45, r: 350 }, serve: [157, 91.9] },
  { name: "Lauren Garofalo", num: 1, pos: ["OH"], grade: "Jr.", captain: true, totals: { sp: 76, k: 119, a: 64, b: 3, d: 222, as: 11, att: 474, e: 82, r: 306 }, serve: [155, 90.4] },
  { name: "Kendall Murphy", num: 12, pos: ["MB"], grade: "Sr.", captain: true, totals: { sp: 73, k: 74, a: 26, b: 26, d: 64, as: 6, att: 241, e: 20, r: 4 }, serve: [89, 85.8] },
  { name: "Hadley Brown", num: 4, pos: ["L"], grade: "Sr.", captain: false, totals: { sp: 75, k: 13, a: 56, b: 0, d: 271, as: 39, att: 70, e: 22, r: 519 }, serve: [122, 75.4] },
  { name: "Hannah Tersolo", num: 7, pos: ["S"], grade: "Jr.", captain: false, totals: { sp: 76, k: 8, a: 44, b: 0, d: 194, as: 299, att: 35, e: 2, r: 1 }, serve: [180, 95.8] },
  { name: "Brooke Bernard", num: 9, pos: ["OPP", "MB"], grade: "So.", captain: false, totals: { sp: 73, k: 98, a: 13, b: 24, d: 53, as: 4, att: 315, e: 47, r: 5 }, serve: [32, 83.6] },
  { name: "Gracie Monteiro", num: 16, pos: ["OPP", "S"], grade: "Jr.", captain: false, totals: { sp: 76, k: 68, a: 1, b: 6, d: 49, as: 3, att: 215, e: 42, r: 2 }, serve: [12, 92.0] },
  { name: "Lila Osborne", num: 15, pos: ["S", "DS"], grade: "So.", captain: false, totals: { sp: 65, k: 7, a: 29, b: 3, d: 136, as: 165, att: 55, e: 13, r: 2 }, serve: [76, 82.8] },
  { name: "Tess Crowley", num: 11, pos: ["OH"], grade: "Jr.", captain: false, totals: { sp: 48, k: 35, a: 4, b: 0, d: 61, as: 0, att: 130, e: 14, r: 68 }, serve: [18, 74.4] },
  { name: "Sienna Lynch", num: 2, pos: ["MB"], grade: "Jr.", captain: false, totals: { sp: 39, k: 32, a: 2, b: 14, d: 24, as: 1, att: 125, e: 17, r: 1 }, serve: [18, 85.2] },
  { name: "Emma Coffin", num: 8, pos: ["OPP", "OH"], grade: "Sr.", captain: false, serve: [12, 77.8] },
  { name: "Hannah Laskin", num: 13, pos: ["DS"], grade: "So.", captain: false, totals: { sp: 8, k: 0, a: 0, b: 0, d: 3, as: 0, att: 0, e: 0, r: 5 } },
  { name: "Ellie Lindeman", num: 14, pos: ["MB", "OPP"], grade: "So.", captain: false },
  { name: "Isabelle Maffei", num: 17, pos: ["L"], grade: "So.", captain: false, totals: { sp: 4, k: 0, a: 0, b: 0, d: 4, as: 0, att: 0, e: 0, r: 4 } },
  { name: "Isabella DeSouza", num: 20, pos: ["S"], grade: "Sr.", captain: false }
];

/* Position → group used by the filter buttons on the Stats page */
const POSITION_GROUPS = {
  "Outside Hitters": ["OH"],
  "Middles": ["MB"],
  "Opposites": ["OPP"],
  "Setters": ["S"],
  "Defense": ["L", "DS"]
};

/* ---------------------------------------------------------------------
   HISTORY — from the school's athletics page and the Danvers Girls
   Volleyball Record Book (the Google Sheet linked from that page).
   --------------------------------------------------------------------- */
const HISTORY_INTRO = "From 0–16 in the first season on file to a 25–1 run to the state final six years later — the seasons, coaches and players behind six straight Northeastern Conference titles.";

const BANNERS = [
  { year: 2019, label: "Division 2 State Finalists" },
  { year: 2019, label: "North Sectional Champions" },
  { year: 2020, label: "15–0 Unbeaten Season" },
  { year: 2017, label: "Division 2 North Finalists" }
];

/* Northeastern Conference title years, as listed on the school's athletics page */
const NEC_TITLES = [2015, 2016, 2017, 2018, 2019, 2020];
const HISTORY_TILE = ["NEC Players of the Year", "5", "Angela Saggese 2016 · Grace Leete 2017–18 · Lily Eldridge 2019–20"];
const HISTORY_NOTE = "";

/* [year, wins, losses, ties, coach, NEC finish, postseason, caveat]
   null record = not in the record book. Title years come from NEC_TITLES,
   so "NEC finish" only needs filling in for the other seasons. */
const SEASONS = [
  [2026, 15, 6, 0, "Sarah Griffin", "8–4 in the NEC", "Round of 32 as the No. 19 seed: lost 3–0 at No. 14 Notre Dame Academy (Worcester)"],
  [2025, 4, 16, 0, "Thalia Urena", "5th", "Did not qualify"],
  [2024, 11, 11, 0, "John Gehan", "3rd", "Round of 32 as the No. 24 seed: beat No. 41 Taconic 3–1 in the preliminary round, lost 3–0 at No. 9 Newburyport"],
  [2023, 12, 10, 0, "George LeVasseur", "3rd", "Round of 16 as the No. 13 seed: beat No. 20 Arlington Catholic 3–2, lost 3–0 at No. 4 Amherst-Pelham"],
  [2022, 8, 14, 0, "George LeVasseur", "", "Round of 32 as the No. 30 seed: beat No. 35 Somerset Berkley 3–0 in the preliminary round, lost 3–0 to No. 3 Duxbury"],
  [2021, 7, 15, 1, "George LeVasseur", "", "Round of 32 as the No. 30 seed: beat No. 35 Agawam 3–2 in the preliminary round, lost 3–0 to No. 3 Hopkinton"],
  [2020, 15, 0, 0, "George LeVasseur", "NEC North", "Played in spring 2021 · no tournament (COVID)"],
  [2019, 25, 1, 0, "George LeVasseur", "NEC North", "Division 2 state final as the North's No. 3 seed: beat No. 14 Newburyport 3–0, No. 6 Burlington 3–1, No. 15 Bedford 3–0 and No. 1 Lynnfield 3–0 for the North title, then Dennis-Yarmouth 3–0, lost 3–2 to Canton"],
  [2018, 18, 3, 0, "George LeVasseur", "NEC North", "Division 2 North first round as the No. 3 seed: lost 3–2 to No. 19 Wayland"],
  [2017, 20, 3, 0, "George LeVasseur", "NEC North", "Division 2 North final as the No. 4 seed: beat No. 13 Bishop Fenwick 3–0, No. 5 Lynnfield 3–1 and No. 9 Burlington 3–0, lost 3–1 to No. 2 Melrose"],
  [2016, 17, 2, 0, "George LeVasseur", "NEC North", "Division 2 North quarterfinals as the No. 2 seed, after a bye: lost 3–1 to No. 10 Bishop Fenwick"],
  [2015, 15, 6, 0, "George LeVasseur", "Co-champions", "Division 2 North semifinals as the No. 9 seed: beat No. 8 Winchester 3–2 and No. 1 Boston English 3–1, lost 3–0 to No. 5 Melrose"],
  [2014, 12, 7, 0, "George LeVasseur", "", "Division 2 North first round as the No. 10 seed: lost 3–2 to No. 7 Belmont"],
  [2013, 0, 16, 0, "George LeVasseur", "", "Did not qualify"]
];

/* Captains and honors by season, from the record book's Team Records tab.
   allLeague: NEC All-Conference — (POY) = NEC Player of the Year
   allStars:  NEC All-Stars
   Leave out anything the book doesn't have. */
const HONORS = [
  { year: 2026, captains: "Gabrielle Lindeman, Lauren Garofalo, Kendall Murphy", allStars: "Gabrielle Lindeman, Lauren Garofalo" },
  { year: 2025, captains: "Angie Djoko, Diahana Kassiotis", allStars: "Gabby Lindemen" },
  { year: 2024, captains: "Audrey Lapine, Mia Gongas, Kelly McCrea", allLeague: "Audrey Lapine", allStars: "Mia Gongas, Sophia DiPaulo" },
  { year: 2023, captains: "Audrey Lapine, Katelyn Cicerone, Riley Devitt", allLeague: "Katelyn Cicerone, Riley Devitt, Audrey Lapine",
    allStars: "Abby Sullivan, Maddie McClearn" },
  { year: 2022, captains: "Emma Callahan, Maxine Lapine, Lauren McCullough", allStars: "Ava Newton" },
  { year: 2021, captains: "Maxine Lapine, Tess Vontzalids, Alexia Simpson", allStars: "Tess Vontzalids" },
  { year: 2020, captains: "Megan Murphy, Carly Goodhue, Lily Eldridge", allLeague: "Lily Eldridge (POY), Carly Goodhue, Megan Murphy",
    allStars: "Shayla Saad, Alexia Simpson, Tess Vontzalids", note: "Lily Eldridge: Salem News Player of the Year" },
  { year: 2019, captains: "Jianna Durand, Megan Murphy, Maddie Montanari", allLeague: "Lily Eldridge (POY), Megan Murphy, Carly Goodhue, Maddie Montanari",
    allStars: "Jianna Durand, Shayla Saad, Cassidy Malley", note: "Lily Eldridge: Salem News Player of the Year" },
  { year: 2018, captains: "Grace Leete, Kayla Robinson, Kaylee McHale, Chloe Sharffenberg", allLeague: "Grace Leete (NEC MVP), Carly Goodhue, Lily Eldridge, Maddie Montanari",
    allStars: "Kaylee McHale", note: "George LeVasseur: NEC and MIAA Coach of the Year" },
  { year: 2017, captains: "Grace Leete, Lauren Tivnan, Lilly Montanari", allLeague: "Grace Leete (NEC MVP), Abby Skinner, Lilly Montanari",
    allStars: "Kaylee McHale, Lauren Tivnan, Kayla Robinson", note: "Grace Leete: Salem News Player of the Year; George LeVasseur: NEC Coach of the Year" },
  { year: 2016, captains: "Shannon Veilleux, Julia McNulty", allLeague: "Angela Saggese (NEC Player of the Year), Shannon Veilleux, Holly Tobin",
    allStars: "Grace Leete, Julia McNulty, Brynn O'Neill", note: "George LeVasseur: NEC Coach of the Year" },
  { year: 2015, captains: "Erin St. Pierre, Shannon Veilleux", allLeague: "Erin St. Pierre, Angela Saggese",
    allStars: "Shannon Veilleux, Brynn O'Neill, Lauren McKinnon", note: "Salem News all-stars: Angela Saggese, Shannon Veilleux" },
  { year: 2014, allLeague: "Erin St. Pierre", allStars: "Shannon Veilleux, Angela Saggese", note: "George LeVasseur: NEC Coach of the Year" }
];

const MILESTONES = [
  { year: "2013", text: "The earliest season on record: 0–16 under coach George LeVasseur." },
  { year: "2014", text: "A 12-win turnaround and a trip to the state tournament. LeVasseur is named NEC Coach of the Year." },
  { year: "2015", text: "The first Northeastern Conference title, shared, and a run to the sectional semifinals." },
  { year: "2016", text: "17–2 and the first of five straight NEC North championships. Angela Saggese is the NEC Player of the Year." },
  { year: "2017", text: "A 20–3 team reaches the Division 2 North final. Grace Leete is the conference MVP and sets the season digs record with 232." },
  { year: "2018", text: "18–3, a fourth straight title and a second MVP award for Grace Leete." },
  { year: "2019", text: "25–1: North sectional champions and Division 2 state finalists, a five-set loss to Canton at Worcester State. Lily Eldridge hands out a record 724 assists and Carly Goodhue a record 287 kills." },
  { year: "2020", text: "A perfect 15–0 in the shortened COVID season, with no state tournament to play. Lily Eldridge is NEC Player of the Year again." },
  { year: "2021", text: "A run of 77 straight wins in the Northeastern Conference ends with a 3–1 loss to Beverly on Sept. 17." },
  { year: "2023", text: "George LeVasseur's 11th and final season ends in the Round of 16." },
  { year: "2024", text: "11–11 and a tournament win under coach John Gehan." },
  { year: "2026", text: "Sarah Griffin takes over a team that went 4–16. Her Falcons win 10 matches in a row and are back in the state tournament by mid-October. Lauren Garofalo makes the Salem News all-star team." }
];

const LEGENDS = [
  { name: "George LeVasseur", role: "Head coach · 2013–2023",
    bio: "Took over a team that went 0–16 in 2013 and had it in the state final six years later. His teams went 149–77–1, won six straight conference titles from 2015 to 2020, and he was named NEC Coach of the Year four times.",
    tags: ["149 wins", "6 NEC titles", "4× Coach of the Year"] },
  { name: "Lily Eldridge", role: "NEC Player of the Year 2019, 2020 · Captain 2020",
    bio: "The career leader in assists (1,558) and digs (1,200). Her 724 assists in 2019 and 49 in a single match are both program records, and she once served 13 aces in a match.",
    tags: ["1,558 assists", "1,200 digs", "2× NEC Player of the Year"] },
  { name: "Carly Goodhue", role: "All-Conference 2018, 2019, 2020 · Captain 2020",
    bio: "The program's all-time kills leader with 474. Her 287 kills for the 2019 state finalists are the single-season record, and her 21 in one match are the single-match record. A two-time All-State pick, Goodhue went on to play at Assumption.",
    tags: ["474 career kills", "287 in 2019", "2× All-State"] },
  { name: "Grace Leete", role: "NEC MVP 2017, 2018 · Captain 2017, 2018",
    bio: "The conference's Most Valuable Player in back-to-back seasons. Her 232 digs in 2017 are the season record, and she served 80 aces in 2018.",
    tags: ["2× NEC MVP", "232 digs in 2017"] },
  { name: "Shannon Veilleux", role: "All-Conference 2016 · Captain 2015, 2016",
    bio: "The career aces leader with 209, including a record-tying 88 in 2014, and she topped 400 assists in three straight seasons as the program rose to the top of the league.",
    tags: ["209 career aces", "3 seasons of 400+ assists"] },
  { name: "Angela Saggese", role: "NEC Player of the Year 2016 · Outside hitter",
    bio: "The conference Player of the Year as a senior on a team that went 17–1 before the tournament. A year earlier Saggese led the Falcons with 179 kills, still fifth on the single-season list.",
    tags: ["NEC Player of the Year", "179 kills in 2015"] },
  { name: "Holly Tobin", role: "All-Conference 2016",
    bio: "The career blocks leader with 143, anchoring the net for the 2015 and 2016 conference champions.",
    tags: ["143 career blocks"] }
];

/* Record book: each list is [name, number, detail] in rank order. */
const RECORDS = {
  "Single Season": {
    Kills: [["Carly Goodhue", 287, "2019"], ["Elizabeth Montanari", 215, "2017"], ["Carly Goodhue", 186, "2018"], ["Madelyn Montanari", 181, "2019"], ["Angela Saggese", 179, "2015"]],
    Aces: [["Shannon Veilleux", 88, "2014"], ["Lily Eldridge", 88, "2019"], ["Grace Leete", 80, "2018"], ["Brynn O'Neill", 74, "2015"], ["Megan Murphy", 68, "2020"]],
    Digs: [["Grace Leete", 232, "2017"], ["Erin St. Pierre", 198, "2014"], ["Erin St. Pierre", 188, "2015"], ["Tess Vontzalids", 174, "2021"], ["Grace Leete", 170, "2018"]],
    Assists: [["Lily Eldridge", 724, "2019"], ["Kayla Robinson", 545, "2017"], ["Lily Eldridge", 476, "2018"], ["Shannon Veilleux", 440, "2016"], ["Jamie Walsh", 414, "2021"]],
    Blocks: [["Abbey Skinner", 75, "2017"], ["Madelyn Montanari", 59, "2018"], ["Shayla Saad", 59, "2019"], ["Lauren McKinnon", 55, "2014"], ["Megan Murphy", 53, "2019"]]
  },
  "Career": {
    Kills: [["Carly Goodhue", 474, ""]],
    Aces: [["Shannon Veilleux", 209, ""]],
    Digs: [["Lily Eldridge", "1,200", ""]],
    Assists: [["Lily Eldridge", "1,558", ""]],
    Blocks: [["Holly Tobin", 143, ""]],
    "Coaching Wins": [["George LeVasseur", 149, "2013–23"], ["John Gehan", 11, "2024"], ["Thalia Urena", 4, "2025"]]
  },
  "Single Match": {
    Kills: [["Carly Goodhue", 21, ""]],
    Aces: [["Lily Eldridge", 13, ""]],
    Digs: [["Erin St. Pierre", 27, ""]],
    Assists: [["Lily Eldridge", 49, ""]],
    Blocks: [["Abbey Skinner", 8, ""]]
  }
};

/* ---------------------------------------------------------------------
   MEDIA
   Hudl doesn't allow its videos to be embedded on other sites, so each
   card opens the video on Hudl. url: null falls back to the team's full
   video page.
   Every game's full replay belongs here, wherever it lives: Hudl, another
   school's or town's channel on YouTube (DCAT, Peabody TV, BevCam…) or the
   NFHS Network. by: names the channel when it isn't Hudl, e.g. "DCAT (YouTube)".
   To add photos: drop image files in /photos and list them in PHOTOS.
   Example: { src: "photos/beverly-01.jpg", caption: "Lindeman attacks vs. Beverly" }
   --------------------------------------------------------------------- */
const HL = HUDL_TEAM + "/watch?ot=TEAM&oi=752824&hr=";   // highlight / recap videos
const HL_2019 = "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/290932/girls-varsity-volleyball/watch?ot=TEAM&oi=290932&hr=";   // the 2019 team has its own Hudl page
/* A full-match replay on Hudl: link the host school's own page. Hudl hides the visitors' copy once the match is over. */
/* DCAT (Danvers Community Access Television) full games on YouTube: free to watch */
const DCAT = "https://www.youtube.com/watch?v=";
const VIDEOS = [
  { title: "Danvers at Notre Dame Academy", sub: "MIAA Round of 32 Replay · Nov. 5", season: 2026, len: "Replay", url: "https://www.nfhsnetwork.com/events/notre-dame-academy-worcester-worcester-ma/gam2b29c4f396" },
  { title: "Danvers at Beverly", sub: "Full-Match Replay · Oct. 19", season: 2026, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=f7tc1weMt7c" },
  { title: "Danvers at Saugus", sub: "Full-Match Replay · Sept. 28", season: 2026, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=XY-vEy-If4U" },
  { title: "Danvers at Peabody", sub: "Full-Match Replay · Sept. 25", season: 2026, len: "Replay", url: "https://fan.hudl.com/usa/ma/peabody/organization/31344/peabody-veterans-high-school/team/667969/girls-varsity-volleyball/watch?b=QnJvYWRjYXN0NDM2MTg0NA%3D%3D" },
  { title: "Danvers vs. Beverly", sub: "Full-Match Replay · Sept. 23", season: 2026, len: "Replay", url: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam1123b82d64" },
  { title: "Danvers at Gloucester", sub: "Full-Match Replay · Sept. 17", season: 2026, len: "Replay", url: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gamb3db8b3998" },
  { title: "Danvers vs. Gloucester", sub: "Full-Match Replay · Sept. 10", season: 2026, len: "Replay", url: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gameeab0e6382" },
  { title: "Danvers at Triton", sub: "Full-Match Replay · Sept. 9", season: 2026, len: "Replay", by: "Triton Volleyball Boosters (YouTube)", url: "https://www.youtube.com/watch?v=obZrI-Fztos" },
  { title: "Danvers at Triton", sub: "Match Recap · Sept. 9", season: 2026, len: "2:02", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YWEyNTMzZDRkM2JhOGM1YzdhZTVhZjM%3D" },
  { title: "Danvers at Barnstable", sub: "Full-Match Replay · Sept. 7", season: 2026, len: "Replay", url: "https://fan.hudl.com/usa/ma/hyannis/organization/17746/barnstable-high-school/team/55091/girls-varsity-volleyball/watch?b=QnJvYWRjYXN0NDM1OTE4OA%3D%3D" },
  { title: "Danvers vs. Bishop Fenwick", sub: "Highlights · Oct. 24", season: 2025, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTA3YmFmZGQxMGExMTA5MGJhNGNmNjU%3D" },
  { title: "Danvers vs. Marblehead", sub: "Highlights · Oct. 21", season: 2025, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTAxZWM3MmRlNDkwYjQwZWMyYWViZjk%3D" },
  { title: "Danvers vs. Andover", sub: "Highlights · Oct. 9", season: 2025, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTAxMmI1YzQ0NmNmYWQ2ZjA0Y2FiMDU%3D" },
  { title: "Danvers vs. Bishop Fenwick", sub: "Highlights · Sept. 5", season: 2025, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGJjNTJmOWM2MWFjMWZiZGEzNzczYTA%3D" },
  { title: "Danvers vs. Peabody", sub: "Highlights · Sept. 3", season: 2025, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OGMyMjk2NGE1NjQwZDFmZGRmY2NlOGU%3D" },
  { title: "Danvers vs. Bishop Fenwick", sub: "Full-Match Replay · Oct. 24, 2025", season: 2025, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "trevUX8kGS4" },
  { title: "Danvers at Marblehead", sub: "Full-Match Replay · Oct. 21, 2025", season: 2025, len: "Replay", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=zFS20Zx5NOE" },
  { title: "Danvers at Beverly", sub: "Full-Match Replay · Sept. 9, 2025", season: 2025, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=rVDHHBxzdzA" },
  { title: "Danvers vs. Peabody", sub: "Full-Match Replay · Sept. 3, 2025", season: 2025, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "5uw26RdDRGA" },
  { title: "Danvers vs. Taconic", sub: "Tournament Highlights · Nov. 1", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzYyYjA3MDZiNWE5ZDA4MGQzYTY4NDQ%3D" },
  { title: "Danvers vs. Billerica", sub: "Highlights · Oct. 25", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzFkZGUxOWVmNTQ2MDk1NGZlYjM5ZWM%3D" },
  { title: "Danvers vs. Marblehead", sub: "Highlights · Oct. 22", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzFiNTQ4NDYyN2FlM2NhNjdkNWM0OTU%3D" },
  { title: "Danvers vs. Wakefield", sub: "Highlights · Oct. 21", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzE4ZTMwMjg5MDJhOTJmY2RlZDlhYjM%3D" },
  { title: "Danvers vs. Andover", sub: "Highlights · Oct. 19", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzI0NGUyY2I2NmNjNDBmNzkyNzQzOTE%3D" },
  { title: "Danvers vs. Ipswich", sub: "Highlights · Oct. 18", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzE4ZDc1MGZiNDliNDAzYjBiNWZkMTg%3D" },
  { title: "Danvers vs. Masconomet", sub: "Highlights · Oct. 16", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzEwZTcwZGI4MGMyYzFhZjdiY2EzYzY%3D" },
  { title: "Danvers vs. Beverly", sub: "Highlights · Oct. 7", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzIzM2I2NjNlNmQwMWYyYzI4YWZjZjY%3D" },
  { title: "Danvers vs. Saugus", sub: "Highlights · Sept. 6", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzI1ZmRmMWI2NmNjNDBmNzkyODkzMjk%3D" },
  { title: "Danvers at Reading", sub: "Highlights · Oct. 9", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzA3ZDdlM2MxMTdjYjYwMjYyZGVkZTY%3D" },
  { title: "Danvers vs. Dennis-Yarmouth", sub: "Highlights · Oct. 4", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzEwOWNhYjM0MzY1MjRlNTRmZDVkZGE%3D" },
  { title: "Danvers vs. Peabody", sub: "Highlights · Oct. 1", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmZkOTRkMmU0MzkyMDgzZTBiNjIyZmE%3D" },
  { title: "Danvers vs. Swampscott", sub: "Highlights · Sept. 27", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmZhMTg4NWM0NDgxYmJkMDIwYTEyZTQ%3D" },
  { title: "Danvers at Marblehead", sub: "Highlights · Sept. 26", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmY3MjFjMmU0NjVlYzEwMzkyOGIwNTk%3D" },
  { title: "Danvers at Dennis-Yarmouth", sub: "Highlights · Sept. 23", season: 2024, len: "1:35", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmYyYzhlNDQxNjgzNjY5ZTIwN2IzY2Q%3D" },
  { title: "Danvers vs. Masconomet", sub: "Highlights · Sept. 18", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmVkZWFiZWRlNjkyYTc2ZDU1N2IzMDQ%3D" },
  { title: "Danvers vs. Salem", sub: "Highlights · Sept. 12", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmVjZGZiNzIzNzZiM2ZiY2VjMjE3NmI%3D" },
  { title: "Danvers vs. Beverly", sub: "Highlights · Sept. 10", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmU5NjBlNmQ4NmUyZDgwMzU1YWE5ZTk%3D" },
  { title: "Danvers at Peabody", sub: "Highlights · Sept. 4", season: 2024, len: "1:35", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmRmYjg5YWYxMDg5OTk2YjcyMWVkNjM%3D" },
  { title: "Danvers at Barnstable", sub: "Highlights · Sept. 2", season: 2024, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmVhMTQ5MzQ1M2Q5YjI5ZGU2M2Y5ZGU%3D" },
  { title: "Danvers vs. Marblehead", sub: "Full-Match Replay · Oct. 22, 2024", season: 2024, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "XEQV6UAWbEk" },
  { title: "Danvers at Beverly", sub: "Full-Match Replay · Oct. 7, 2024", season: 2024, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=6xxHE7WBB9c" },
  { title: "Danvers vs. Peabody", sub: "Full-Match Replay · Oct. 1, 2024", season: 2024, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "AKjdsqQObZI" },
  { title: "Danvers vs. Beverly", sub: "Full-Match Replay · Sept. 10, 2024", season: 2024, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "ukkzzYcQaDY" },
  { title: "Danvers at Saugus", sub: "Full-Match Replay · Sept. 6, 2024", season: 2024, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=WAH7kEt26yA" },
  { title: "Danvers vs. Barnstable", sub: "Full-Match Replay · Sept. 3, 2024", season: 2024, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "M0KnZKQ6BVI" },
  { title: "Danvers vs. Arlington Catholic", sub: "Tournament Highlights · Nov. 3", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTQ3MmY1NTM4NjM2ZjBmN2MzNDFiY2I%3D" },
  { title: "Danvers vs. Reading", sub: "Highlights · Oct. 27", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTNkZmMzY2MxMWEyNDBiZDgyMzIyZDM%3D" },
  { title: "Danvers at Wakefield", sub: "Highlights · Oct. 26", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTNjM2Q1YTJhYjEwNzBhODgzYTk3Njg%3D" },
  { title: "Danvers vs. Marblehead", sub: "Highlights · Oct. 24", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTM5ODU5NzE2MDBiYzBhOTBiZmE0YWE%3D" },
  { title: "Danvers vs. Peabody", sub: "Highlights · Oct. 18", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTM1ZGY2Yjk2NzYwNjA5MjQwY2Y2ZmM%3D" },
  { title: "Danvers vs. Winthrop", sub: "Highlights · Oct. 17", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTM1YTJjMjM4NmU0YzA5OGM5OThlNTc%3D" },
  { title: "Danvers at Marblehead", sub: "Highlights · Oct. 13", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTJiYTRjYzNkZjViODA5YjA5ZjJmOGM%3D" },
  { title: "Danvers vs. Beverly", sub: "Highlights · Oct. 11", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTJmMjM1MDBjNTQwNzA5ODQ0ZDBkZDU%3D" },
  { title: "Danvers at Arlington Catholic", sub: "Highlights · Oct. 6", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTIxMmQ3OGQ0NWViNjA3NzhhMWZhYzg%3D" },
  { title: "Danvers at Swampscott", sub: "Highlights · Oct. 4", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTIwZGRlZTIzNDdhMDA2MmMzOTE4ZTY%3D" },
  { title: "Danvers at Masconomet", sub: "Highlights · Oct. 2", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTFlZWI5MWE2ODFiMTA4MGM2M2E4OTA%3D" },
  { title: "Danvers vs. Saugus", sub: "Highlights · Sept. 26", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTE3MDMxMWMxMjRkMzA3ODRmZDBhM2I%3D" },
  { title: "Danvers at Dennis-Yarmouth", sub: "Highlights · Sept. 25", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTE2ZmZjMmI1MzRkMzAwZTRkZGVkOTk%3D" },
  { title: "Danvers at Billerica", sub: "Highlights · Sept. 22", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTBmODgxZGU5ODU4MTBhMGM4YTk1Zjg%3D" },
  { title: "Danvers at Peabody", sub: "Highlights · Sept. 20", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTBjMzE4NWIwMjI5NjBiNDQ0NjZiMTI%3D" },
  { title: "Danvers at Salem", sub: "Highlights · Sept. 14", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTBjY2U0MGJlZTExMjA5YjA5YWIyODk%3D" },
  { title: "Danvers vs. Dennis-Yarmouth", sub: "Highlights · Sept. 11", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTAwYjYyNmRhNWJhYTA2YTg4MGM0Yjk%3D" },
  { title: "Danvers at Andover", sub: "Highlights · Sept. 7", season: 2023, len: "1:38", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NGZhOTQxZDM0NDkzNTA2NDg2N2MzNGY%3D" },
  { title: "Danvers vs. Reading", sub: "Full-Match Replay · Oct. 27, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "TEQ8Dy52jOE" },
  { title: "Danvers vs. Peabody", sub: "Full-Match Replay · Oct. 18, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "4RQu99dXK-U" },
  { title: "Danvers vs. Saugus", sub: "Full-Match Replay · Sept. 26, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "pWZq5b0UA6s" },
  { title: "Danvers vs. Dennis-Yarmouth", sub: "Full-Match Replay · Sept. 11, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "eWk214fu0ZQ" },
  { title: "Danvers vs. Masconomet", sub: "Full-Match Replay · Sept. 5, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "o5Ilce-6M8g" },
  { title: "Danvers vs. Somerset", sub: "Full-Match Replay · Nov. 2, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Zt4Lxc2q6rY" },
  { title: "Danvers at Marblehead", sub: "Full-Match Replay · Oct. 25, 2022", season: 2022, len: "Replay", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=r37Wm3AkM6k" },
  { title: "Danvers at Beverly", sub: "Full-Match Replay · Oct. 22, 2022", season: 2022, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=L3MA5sEucMI" },
  { title: "Danvers at Saugus", sub: "Full-Match Replay · Sept. 27, 2022", season: 2022, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=mvrkIv8VPFA" },
  { title: "Danvers vs. Agawam", sub: "Full-Match Replay · Nov. 3, 2021", season: 2021, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "o-cilPqB4xs" },
  { title: "Danvers vs. Swampscott", sub: "Full-Match Replay · April 20, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "CtNUFeYhnFA" },
  { title: "Danvers vs. Peabody", sub: "Full-Match Replay · April 20, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Fyys7d0MWt4" },
  { title: "Danvers at Beverly", sub: "Full-Match Replay · April 13, 2021", season: 2020, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=Bm81RCXd6dc" },
  { title: "Danvers vs. Salem", sub: "Full-Match Replay · April 8, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "z4OQsh7w7hs" },
  { title: "Danvers vs. Masconomet", sub: "Full-Match Replay · March 30, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "MMqmG9mlkgs" },
  { title: "Danvers vs. Marblehead", sub: "Full-Match Replay · March 23, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "YKg6Am1ewHM" },
  { title: "Danvers at Peabody", sub: "Full-Match Replay · March 18, 2021", season: 2020, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=tck3xlQG5SM" },
  { title: "Danvers vs. Beverly", sub: "Full-Match Replay · March 16, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "9gkBufBnAaI" },
  { title: "Danvers at Saugus", sub: "Full-Match Replay · March 11, 2021", season: 2020, len: "Replay", by: "Saugus TV (YouTube)", url: "https://www.youtube.com/watch?v=7gnhcz6f348" },
  { title: "Danvers at Masconomet", sub: "Full-Match Replay · March 4, 2021", season: 2020, len: "Replay", by: "Masconomet Athletics (YouTube)", url: "https://www.youtube.com/watch?v=j3m_mdlgSEU" },
  { title: "Danvers vs. Lynnfield", sub: "Tournament Highlights · Nov. 9", season: 2019, len: "1:38", url: HL_2019 + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZTU1NmU4MTMyZGNiMjA5MGM4NDJjMmM%3D" },
  { title: "Danvers vs. Bedford", sub: "Tournament Highlights · Nov. 7", season: 2019, len: "1:36", url: HL_2019 + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZTU1OGU2ODVjYTk4ZjBjMTA3ZWI3NGU%3D" },
  { title: "Danvers at Marblehead", sub: "Highlights · Oct. 17", season: 2019, len: "1:38", url: HL_2019 + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZTU2OTZkYzk2NzY2ZDBkNDgzYTBhNmE%3D" },
  { title: "Danvers vs. Canton", sub: "Full-Match Replay · Nov. 16, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "i-wVBvfJaCM" },
  { title: "Danvers vs. Dennis-Yarmouth", sub: "Full-Match Replay · Nov. 13, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "qfXuv60ZRM0" },
  { title: "Danvers vs. Lynnfield", sub: "Full-Match Replay · Nov. 9, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "iUukl5mZVxs" },
  { title: "Danvers vs. Bedford", sub: "Full-Match Replay · Nov. 7, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "xieuCn3W4aY" },
  { title: "Danvers at Beverly", sub: "Full-Match Replay · Sept. 4, 2019", season: 2019, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=Gs5F7M9EZ0s" }
];

/* Newspaper stories, newest first. Each card opens the story on the paper's own site. */
const NEWS = [
  { date: "2021", title: "Can't spike this streak", blurb: "A second straight unbeaten regular season, sealed against Marblehead.", source: "Salem News", url: "https://www.salemnews.com/sports/cant-spike-this-streak-danvers-volleyball-tops-marblehead-earns-second-straight-unbeaten-regular-season/article_1358d9dc-a3cf-11eb-994e-db7497c42c28.html" },
  { date: "2019", title: "100th win in program history", blurb: "The Falcons reach the mark against Peabody.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-volleyball-tops-peabody-earns-th-win-in-program-history/article_c7f6c2bb-cdbf-5a5e-ad2d-d1f4bcc37fe7.html" },
  { date: "2021", title: "Eldridge named NEC Player of the Year again", blurb: "Setter Lily Eldridge takes the conference's top award for the second straight season.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-eldridge-named-nec-volleyball-player-of-the-year/article_710fa75f-71fe-51fe-860a-149233758695.html" },
  { date: "2018", title: "Leete named an NEC Player of the Year", blurb: "Grace Leete shares the honors with Peabody's Correia.", source: "Salem News", url: "https://www.salemnews.com/sports/peabody-s-correia-danvers-leete-named-nec-volleyball-players-of/article_46816eb5-3c50-574b-9ada-625c8b3f7090.html" },
  { date: "Commitment", title: "Goodhue commits to Assumption", blurb: "The program's single-season kills leader picks a Division 2 college.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-star-goodhue-commits-to-division-2-assumption/article_4e537fef-414c-53ef-af87-4ce5d46de688.html" },
  { date: "2015", title: "At home in the back row", blurb: "A feature on the libero in the Falcons' defense.", source: "Boston Globe", url: "https://www.bostonglobe.com/metro/regionals/north/2015/10/02/danvers-high-libero-digs-her-position-volleyball-court/t71dl3oX1Uufj75SeVQhyI/story.html" }
];

/* credit shows under the Photos grid; the first photo is also the home page backdrop and link preview */
const PHOTOS = [
  { src: "images/action/waiting-on-the-serve.jpg", caption: "Waiting on the serve", credit: "@danversfalconsathletics" },
  { src: "images/action/senior-night-salem-02.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-03.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-04.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-05.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-06.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-07.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-08.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-09.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-10.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-11.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-12.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-13.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-14.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-15.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-16.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-17.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-18.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-19.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/senior-night-salem-20.jpg", caption: "Senior Night vs. Salem", credit: "@northshorebostonphotography" },
  { src: "images/action/gabrielle-lindeman.jpg", caption: "Gabrielle Lindeman fires up the Falcons", credit: "@danversfalconsathletics" },
  { src: "images/action/celebrating-a-point.jpg", caption: "Celebrating a point", credit: "@danversfalconsathletics" }
];
