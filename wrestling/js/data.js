/* =====================================================================
   DANVERS FALCONS WRESTLING — SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   No visible text says where information came from: no "per the Salem
   News", "according to MaxPreps" or "(X's schedule)" in summaries,
   notes or captions. Sources go only in a game's sources array.
   Anything set to null (or left as an empty list) is simply left off
   the site until it is known.

   A MEET on the schedule:
     id, date ("2026-12-16T17:30", Eastern time), opponent, mascot,
     home (true/false), league (true = NEC meet), site,
     tag: "Home quad"    timeTbd: true (time not set)
     name: "Tournament name"   for a tournament or practice meet with no single opponent
     scrimmage: true           not counted in the record
     result: "W" / "L" / "T" (null until it's wrestled), us, them   (team points)
     bouts:  [["113", "Wrestler Name", "W", "Pin, 1:42"], ...]       weight, Falcon, result, how
     stats:  { "Wrestler Name": { w: 1, pin: 1 } }                  adds up into the lineup
     summary: a short recap    notes: ["bullet", ...]    sources: [{ label, url }]
     watch: the game's own stream page (an NFHS Network event, a Hudl broadcast) · watchNote: a line under
            its Watch button. It shows as Live stream before and Replay after; replay: (replayBy:) overrides.
     spotlight: { kicker, blurb, oppRecord } leads the home page and the hub banner for the week before
     tickets: { label, note, url } for a game sold online (the host school's GoFan event)
   A quad or tri-meet is one entry per opponent, so each dual counts in the record.

   A TEAM's videos (Media, Game Film; each played game's replay is added on its own):
     videos: [{ title, sub, season (the winter, as 2025–26), len: "Replay" or "Highlights", url, by }]

   A WRESTLER in the lineup: { name, pos: ["138"], grade: "Sr.", captain: true }
     totals: { w: 3 }   wins from meets with no bout-by-bout results (a team recap with records only);
                        added to the wins in the meets' stats
     lines: [["Dec. 12 at Barnstable", "4–0 at 132 pounds"], ...]   his log on the card, for a meet with records only

   Sources: the school's record book and team page, and the Falcons
   athletics site (schedule).
   ===================================================================== */

const SPORT = {
  key: "wrestling", name: "Wrestling", season: "2026–27",
  game: "meet", games: "meets", players: "wrestlers", start: "Start Time",
  scoreWord: "Team points", lineTitle: "", periods: [], boxTitle: "Results",
  stats: [["w", "Wins", "win"], ["pin", "Pins", "pin"]],
  logNote: "Bout-by-bout results not posted",   // under a wrestler's season totals until bouts are on file
  ties: false, spanYears: true
};

/* Hudl's videos: add a video's id to the end */
const REEL = "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/233964/boys-varsity-wrestling/watch?ot=TEAM&oi=233964&hr=";

const SCHOOL = {
  school: "Danvers High School", name: "Danvers Falcons", location: "Danvers, MA",
  conference: "Northeastern Conference", athletics: "https://www.danversfalconsathletics.com/"
};

const TEAMS = {
  varsity: {
    label: "Wrestling",
    short: "Varsity",
    headCoach: "Tom Savage",
    heroTitle: "Back home for a quad on Jan. 2",
    preview: "The Falcons got their first two wins at a home quad on Dec. 19, where they beat East Boston 60–18 and Essex Tech/Masconomet 48–36 and fell 42–37 to Triton. They went 0–4 at Barnstable on Dec. 12 and lost 69–12 to Saugus/Peabody on Dec. 16. At a six-team meet at Marshfield on Dec. 23, they beat Bristol Aggie/Dighton-Rehoboth 61–18 and lost the other four. Next is a home quad with Foxborough and Malden Catholic on Saturday, Jan. 2.",
    stripTile: ["State champions", 13, "7 wrestlers · 2015 to 2024"],
    scheduleNote: "Tournaments are added as they're announced, and times can change.",
    links: {
      school: "https://danverspublicschools.org/dhs/athletics/wrestling/",
      schedule: "https://www.arbiterlive.com/Teams?entityId=5538",
      recordBook: "https://docs.google.com/spreadsheets/d/1smxaVhd4j4EcqWxkuHkSh6I80dgGpbHQutp4sVk-qz0/edit?gid=1756060361#gid=1756060361",
      watch: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma/wrestling"
    },
    staff: [["Head coach", "Tom Savage", "Second season"], ["Assistant coach", "Adam Guzofski", "Class of 2024 · Division 3 state champion at 285 pounds"]],
    about: [
      "Danvers wrestling began in 2011 and grew quickly from a young, inexperienced team into a Northeastern Conference contender. Falcons have won 13 individual state championships since 2015.",
      "Some wrestlers arrive with experience, but many are multi-sport athletes trying the sport for the first time. The team wrestles NEC rivals such as Beverly, Peabody and Salem, faces area prep schools and travels to tournaments through the winter.",
      "Wrestling is an individual sport and a team sport at once: every bout is one-on-one, and every result adds to the team score. Home meets are at Danvers High School, 60 Cabot Road."
    ],
    rosterNote: "The 2026–27 lineup will be posted once the team is set.",
    statsAsOf: "Through Dec. 23",
    statsNote: "Individual results from the Dec. 19 home quad haven't been posted, and only three wrestlers' results have from Dec. 23.",
    schedule: [
      {
        id: 1,
        date: "2026-12-05T09:00",
        name: "Preseason practice meet",
        opponent: "Marblehead/Swampscott and three more teams",
        home: false,
        league: false,
        scrimmage: true,
        site: "Marblehead High School, Marblehead",
        result: null,
        notes: ["A preseason practice meet at Marblehead with the Marblehead/Swampscott co-op and three other teams", "Not counted in the record"]
      },
      { id: 17, date: "2026-12-12T10:00", opponent: "Upper Cape Tech", home: false, neutral: true, league: false, site: "Barnstable High School, Hyannis",
        result: "L", us: 35, them: 48,
        summary: "Upper Cape Tech beat the Falcons 48–35 at Barnstable. On the day, junior captain Cameron Stewart (132) and brothers Ian (190) and Drew McMahon (215) went 4–0, Odin Prudente (106) and Dylan Kinney (285) went 3–1, and Joseph Moreschi (126) went 2–2.",
        notes: ["One of four duals at a Saturday meet at Barnstable High School with Barnstable, Carver, Middleboro and Upper Cape Tech; each counts in the record"] },
      { id: 18, date: "2026-12-12T10:00", opponent: "Carver", home: false, neutral: true, league: false, site: "Barnstable High School, Hyannis",
        result: "L", us: 35, them: 36,
        summary: "Carver edged the Falcons 36–35, the closest of their four duals at Barnstable. On the day, junior captain Cameron Stewart (132) and brothers Ian (190) and Drew McMahon (215) went 4–0, Odin Prudente (106) and Dylan Kinney (285) went 3–1, and Joseph Moreschi (126) went 2–2.",
        notes: ["One of four duals at a Saturday meet at Barnstable High School with Barnstable, Carver, Middleboro and Upper Cape Tech; each counts in the record"] },
      { id: 16, date: "2026-12-12T10:00", opponent: "Barnstable", home: false, league: false, site: "Barnstable High School, Hyannis",
        result: "L", us: 36, them: 48,
        summary: "Host Barnstable beat the Falcons 48–36. On the day, junior captain Cameron Stewart (132) and brothers Ian (190) and Drew McMahon (215) went 4–0, Odin Prudente (106) and Dylan Kinney (285) went 3–1, and Joseph Moreschi (126) went 2–2.",
        notes: ["One of four duals at a Saturday meet at Barnstable High School with Barnstable, Carver, Middleboro and Upper Cape Tech; each counts in the record"] },
      { id: 19, date: "2026-12-12T10:00", opponent: "Middleboro", home: false, neutral: true, league: false, site: "Barnstable High School, Hyannis",
        result: "L", us: 24, them: 56,
        headline: "Stewart, McMahons unbeaten as Falcons open 0–4 at Barnstable",
        summary: "Middleboro beat the Falcons 56–24 at Barnstable. Danvers went 0–4 at the meet, also losing 36–35 to Carver, 48–35 to Upper Cape Tech and 48–36 to Barnstable. On the day, junior captain Cameron Stewart (132) and brothers Ian (190) and Drew McMahon (215) went 4–0, Odin Prudente (106) and Dylan Kinney (285) went 3–1, and Joseph Moreschi (126) went 2–2.",
        notes: ["One of four duals at a Saturday meet at Barnstable High School with Barnstable, Carver, Middleboro and Upper Cape Tech; each counts in the record"] },
      { id: 2, replay: "https://www.youtube.com/watch?v=YGy-6dLc_F8", replayBy: "Saugus TV (YouTube)", date: "2026-12-16T17:30", opponent: "Saugus/Peabody", home: false, league: true, site: "Saugus High School, Saugus", result: "L", us: 12, them: 69,
        headline: "Ian McMahon pins at 215 as Falcons fall to Saugus/Peabody",
        summary: "The Saugus/Peabody co-op beat the Falcons 69–12 at Saugus High School in Danvers' Northeastern Conference opener. Senior Ian McMahon bumped up to the 215-pound class and pinned his opponent to improve to 5–0 on the season.",
        notes: ["Saugus/Peabody won 12 of the 14 weights: nine pins, two forfeits and a decision", "Saugus and Peabody wrestle as one co-op team; Saugus hosts"],
        sources: [{ label: "The Advocate", url: "https://advocatenews.net/saugus/sports/shs-sachems-sports-roundup-saugus-hockeys-revival-energizes-community-as-nataluccis-team-starts-2-1" }] },
      {
        id: 3, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" },
        date: "2026-12-19T09:00",
        opponent: "Triton",
        mascot: "Vikings",
        home: true,
        league: false,
        site: "Danvers High School (Vye Gym), Danvers",
        result: "L", us: 37, them: 42,
        summary: "Triton edged the Falcons 42–37, the closest dual of the home quad.",
        tag: "Home quad",
        notes: ["Quad meet at Danvers High: the Falcons wrestled Triton, Essex Tech/Masconomet and East Boston", "Each dual counts in the team record"]
      },
      {
        id: 4, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" },
        date: "2026-12-19T09:00",
        opponent: "Essex Tech/Masconomet",
        home: true,
        league: true,
        site: "Danvers High School (Vye Gym), Danvers",
        result: "W", us: 48, them: 36,
        summary: "The Falcons beat the Essex Tech/Masconomet co-op 48–36 for their first conference win.",
        tag: "Home quad",
        notes: ["Quad meet at Danvers High: the Falcons wrestled Triton, Essex Tech/Masconomet and East Boston", "Each dual counts in the team record", "Essex Tech and Masconomet wrestle as one co-op team"]
      },
      {
        id: 5, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" },
        date: "2026-12-19T09:00",
        opponent: "East Boston",
        mascot: "Jets",
        home: true,
        league: false,
        site: "Danvers High School (Vye Gym), Danvers",
        result: "W", us: 60, them: 18,
        summary: "The Falcons rolled past East Boston 60–18.",
        tag: "Home quad",
        notes: ["Quad meet at Danvers High: the Falcons wrestled Triton, Essex Tech/Masconomet and East Boston", "Each dual counts in the team record"]
      },
      { id: 21, date: "2026-12-23T12:30", opponent: "Scituate", home: false, neutral: true, league: false, site: "Marshfield High School, Marshfield",
        result: "L", us: 18, them: 63,
        summary: "Scituate beat the Falcons 63–18 at Marshfield. On the day, junior Alejandro Ruiz stepped up to 190 pounds and won twice, with a pin against Middleboro. Jack Malyerck won two matches at 175, and eighth-grader Parker Parente won three of five at 113.",
        notes: ["One of five duals at a six-team meet at Marshfield High School; each counts in the record"],
        sources: [{ label: "Salem News roundup", url: "https://www.cnhi.com/rss_feed/wednesdays-area-roundup-landman-leads-beverly-boys-hoop-to-first-win/" }, { label: "Boston Globe scoreboard", url: "https://www.bostonglobe.com/sports/high-schools/scoreboard/?sport=boys-wrestling" }] },
      { id: 6, replay: "https://fan.hudl.com/usa/ma/marshfield/organization/7098/marshfield-high-school/team/71071/boys-varsity-wrestling/watch?b=QnJvYWRjYXN0NTA4NTkyNg%3D%3D", date: "2026-12-23T12:30", opponent: "Marshfield", home: false, league: false, site: "Marshfield High School, Marshfield",
        result: "L", us: 24, them: 59,
        summary: "Host Marshfield beat the Falcons 59–24. On the day, junior Alejandro Ruiz stepped up to 190 pounds and won twice, with a pin against Middleboro. Jack Malyerck won two matches at 175, and eighth-grader Parker Parente won three of five at 113.",
        notes: ["One of five duals at a six-team meet at Marshfield High School; each counts in the record"],
        sources: [{ label: "Salem News roundup", url: "https://www.cnhi.com/rss_feed/wednesdays-area-roundup-landman-leads-beverly-boys-hoop-to-first-win/" }] },
      { id: 22, date: "2026-12-23T12:30", opponent: "Somerset Berkley", home: false, neutral: true, league: false, site: "Marshfield High School, Marshfield",
        result: "L", us: 24, them: 59,
        summary: "Somerset Berkley beat the Falcons 59–24 at Marshfield. On the day, junior Alejandro Ruiz stepped up to 190 pounds and won twice, with a pin against Middleboro. Jack Malyerck won two matches at 175, and eighth-grader Parker Parente won three of five at 113.",
        notes: ["One of five duals at a six-team meet at Marshfield High School; each counts in the record"],
        sources: [{ label: "Salem News roundup", url: "https://www.cnhi.com/rss_feed/wednesdays-area-roundup-landman-leads-beverly-boys-hoop-to-first-win/" }] },
      { id: 23, date: "2026-12-23T12:30", opponent: "Middleboro", home: false, neutral: true, league: false, site: "Marshfield High School, Marshfield",
        result: "L", us: 27, them: 54,
        summary: "Middleboro beat the Falcons 54–27 at Marshfield, closer than the 56–24 loss on Dec. 12. On the day, junior Alejandro Ruiz stepped up to 190 pounds and won twice, with a pin against Middleboro. Jack Malyerck won two matches at 175, and eighth-grader Parker Parente won three of five at 113.",
        notes: ["One of five duals at a six-team meet at Marshfield High School; each counts in the record"],
        sources: [{ label: "Salem News roundup", url: "https://www.cnhi.com/rss_feed/wednesdays-area-roundup-landman-leads-beverly-boys-hoop-to-first-win/" }] },
      { id: 24, date: "2026-12-23T12:30", opponent: "Bristol Aggie/Dighton-Rehoboth", home: false, neutral: true, league: false, site: "Marshfield High School, Marshfield",
        result: "W", us: 61, them: 18,
        headline: "Falcons win one of five at Marshfield",
        summary: "The Falcons beat the Bristol Aggie/Dighton-Rehoboth co-op 61–18, one win in five duals at a six-team meet at Marshfield. They lost to Marshfield (59–24), Scituate (63–18), Somerset Berkley (59–24) and Middleboro (54–27). On the day, junior Alejandro Ruiz stepped up to 190 pounds and won twice, with a pin against Middleboro. Jack Malyerck won two matches at 175, and eighth-grader Parker Parente won three of five at 113.",
        notes: ["One of five duals at a six-team meet at Marshfield High School; each counts in the record"],
        sources: [{ label: "Salem News roundup", url: "https://www.cnhi.com/rss_feed/wednesdays-area-roundup-landman-leads-beverly-boys-hoop-to-first-win/" }] },
      {
        id: 7, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam1cb06311b8",
        date: "2027-01-02T09:00",
        name: "Home quad meet: Foxborough, Malden Catholic and one more team",
        opponent: "Foxborough, Malden Catholic and one more team",
        home: true,
        league: false,
        tag: "Home quad",
        site: "Danvers High School (Vye Gym), Danvers",
        result: null,
        notes: ["A Saturday-morning quad meet in the Vye Gym at Danvers High: the Falcons wrestle Foxborough, Malden Catholic and one other team", "Malden Catholic beat East Boston 56–24 on Dec. 22. Danvers beat East Boston 60–18 on Dec. 19", "Foxborough lost its opener 53–22 at Westford on Dec. 12. It beat Danvers 63–18 at last January's home quad"]
      },
      { id: 8, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, watch: "https://www.nfhsnetwork.com/events/danvers-high-school-danvers-ma/gam1b345ca22c", date: "2027-01-06T17:30", opponent: "Salem", mascot: "Witches", home: true, league: true, site: "Danvers High School (Vye Gym), Danvers", result: null, notes: ["Salem lost to Gloucester 58–21 on Dec. 16", "Salem won last winter's match 48–24"] },
      {
        id: 9,
        date: "2027-01-09T09:00",
        name: "Tri-meet at Wilmington",
        opponent: "Wilmington and one more team",
        home: false,
        league: false,
        tag: "Tri-meet",
        site: "Wilmington High School, Wilmington",
        result: null,
        notes: ["A Saturday-morning meet at Wilmington High School with Wilmington and one other team", "Wilmington lost 42–0 at Melrose on Dec. 10 and beat Watertown 40–36 on Dec. 31"]
      },
      { id: 10, watch: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gam4e56305281", date: "2027-01-13T19:00", opponent: "Gloucester", mascot: "Fishermen", home: false, league: true, site: "Gloucester High School, Gloucester", result: null },
      {
        id: 20,
        date: "2027-01-16T09:00",
        timeTbd: true,
        name: "Quad meet at King Philip",
        opponent: "King Philip and three more teams",
        home: false,
        league: false,
        tag: "Quad meet",
        site: "King Philip Regional High School, Wrentham",
        result: null,
        notes: ["A Saturday meet in the King Philip Regional gym with King Philip and three other teams", "Added Dec. 16; the time hasn't been set"]
      },
      { id: 11, watch: "https://fan.hudl.com/usa/ma/marblehead/organization/15302/marblehead-high-school/team/707729/boys-varsity-wrestling/watch?b=QnJvYWRjYXN0NDk2NTA1Nw%3D%3D", date: "2027-01-20T18:30", opponent: "Marblehead/Swampscott", home: false, league: true, site: "Marblehead High School, Marblehead", result: null, notes: ["Marblehead and Swampscott wrestle as one co-op team"] },
      {
        id: 12,
        date: "2027-01-23T10:00",
        name: "Quad meet at North Reading",
        opponent: "Lynnfield and two more teams",
        home: false,
        league: false,
        tag: "Quad meet",
        site: "North Reading High School, North Reading",
        result: null,
        notes: ["A Saturday quad meet at North Reading High School: the Falcons wrestle Lynnfield and two other teams"]
      },
      {
        id: 15,
        date: "2027-01-30T10:00",
        name: "Tournament at North Reading",
        opponent: "Nine other teams",
        home: false,
        league: false,
        tag: "Tournament",
        site: "North Reading High School, North Reading",
        result: null,
        notes: ["A Saturday tournament in the North Reading High School gym with nine other teams"]
      },
      { id: 14, tickets: { label: "Falcon Pass", note: "Danvers hasn't posted single-game tickets for this game on GoFan yet. Its GoFan page has the Falcon Pass, a $40 student season pass.", url: "https://gofan.co/app/school/MA14553" }, date: "2027-02-02T17:30", opponent: "Pentucket", mascot: "Panthers", home: true, league: false, site: "Danvers High School (Vye Gym), Danvers", result: null }
    ],
    players: [
      { name: "Joseph Analoro", num: null, pos: [], grade: "Sr.", captain: false },
      { name: "Sabatino Bozzella", num: null, pos: [], grade: "Sr.", captain: false },
      { name: "Hassan Elessawy", num: null, pos: [], grade: "So.", captain: false },
      { name: "Timothy Flewelling", num: null, pos: [], grade: "Sr.", captain: false },
      { name: "Dylan Kinney", num: null, pos: ["285"], grade: "Sr.", captain: false, totals: { w: 3 }, lines: [["Dec. 12 at Barnstable", "3–1 at 285 pounds"]] },
      { name: "Colby Lessard", num: null, pos: [], grade: "So.", captain: false },
      { name: "Jack Malyerck", num: null, pos: ["175"], grade: "Sr.", captain: false, totals: { w: 2 }, lines: [["Dec. 23 at Marshfield", "Won two matches at 175 pounds"]] },
      { name: "Drew McMahon", num: null, pos: ["215"], grade: "Sr.", captain: false, totals: { w: 4 }, lines: [["Dec. 12 at Barnstable", "4–0 at 215 pounds"]] },
      { name: "Ian McMahon", num: null, pos: ["190"], grade: "Sr.", captain: false, totals: { w: 5 }, lines: [["Dec. 12 at Barnstable", "4–0 at 190 pounds"], ["Dec. 16 at Saugus/Peabody", "Won by pin at 215 pounds, 5–0 on the season"]] },
      { name: "Jack Moreschi", num: null, pos: [], grade: "So.", captain: false },
      { name: "Joseph Moreschi", num: null, pos: ["126"], grade: "Sr.", captain: false, totals: { w: 2 }, lines: [["Dec. 12 at Barnstable", "2–2 at 126 pounds"]] },
      { name: "Kyle Norbaka", num: null, pos: [], grade: "So.", captain: false },
      { name: "Parker Parente", num: null, pos: ["113"], grade: "8th gr.", captain: false, totals: { w: 3 }, lines: [["Dec. 23 at Marshfield", "3–2 at 113 pounds"]] },
      { name: "Odin Prudente", num: null, pos: ["106"], grade: "Fr.", captain: false, totals: { w: 3 }, lines: [["Dec. 12 at Barnstable", "3–1 at 106 pounds"]] },
      { name: "Heudys Ruiz Del Jesus", num: null, pos: [], grade: "Jr.", captain: false },
      { name: "Evan Sewyck", num: null, pos: [], grade: "Jr.", captain: false },
      { name: "Cameron Stewart", num: null, pos: ["132"], grade: "Jr.", captain: true, totals: { w: 4 }, lines: [["Dec. 12 at Barnstable", "4–0 at 132 pounds"]] }
    ],
    pastIntro: "Past winters: each season's record, coach, captains, honors and state meet results.",
    past: [
      {
        season: "2025–26",
        record: "3–23",
        coach: "Tom Savage",
        finish: "9th",
        allStars: "Logan Jacques",
        games: [
          ["2025-12-13", 0, "Winchester and 13 more teams", "Non-league", null, null, null, "Tournament"],
          ["2025-12-17", 0, "Salem", "NEC", "L", 24, 48, ""],
          ["2025-12-18", 0, "Triton", "Non-league", "W", 46, 36, "", "Logan Jacques, Tommy Duval and Drew McMahon won their matches."],
          ["2025-12-20", 0, "Marlborough and 20 more teams", "Non-league", null, null, null, "Tournament"],
          ["2025-12-23", 0, "Marshfield and four more teams", "Non-league", null, null, null, "Tournament"],
          ["2025-12-30", 0, "Wayland", "Non-league", "L", 12, 71, ""],
          ["2026-01-03", 1, "Lynnfield/North Reading", "Non-league", "L", 23, 53, "", "The Falcons' annual home quad. Freshman Jack Moreschi (106) got his first varsity win, and sophomore Jaden Weiner also won."], ["2026-01-03", 1, "Arlington", "Non-league", "L", 21, 57, "", "Part of the Falcons' home quad."], ["2026-01-03", 1, "Foxborough", "Non-league", "L", 18, 63, "", "Part of the Falcons' home quad."],
          ["2026-01-07", 0, "Gloucester", "NEC", "L", 34, 48, "", "Jack Moreschi, Joey Moreschi, Cam Stewart, Logan Jacques and Dylan Kinney won for Danvers, which led 22–6 before Gloucester came back."],
          ["2026-01-10", 0, "Canton and 13 more teams", "Tournament", null, null, null, "Tournament"],
          ["2026-01-14", 1, "Marblehead/Swampscott", "NEC", "L", 33, 42, "", "Seven Falcons won: Jack Moreschi (106), Logan Jacques (126), Cam Stewart (132), Jaden Weiner (144), Tommy Duval (165), Drew McMahon (215) and Dylan Kinney (285). Marblehead/Swampscott won seven matches by pin."],
          ["2026-01-15", 1, "Essex Tech", "NEC", "L", 28, 42, ""],
          ["2026-01-17", 1, "Hope (R.I.)", "Non-league", "L", 12, 67, ""],
          ["2026-01-17", 0, "King Philip", "Non-league", "L", 24, 50, ""],
          ["2026-01-21", 1, "Beverly", "NEC", "L", 18, 57, ""],
          ["2026-01-24", 0, "Whittier and two more teams", "NEC", null, null, null, "Tournament"],
          ["2026-01-27", 0, "Beverly", "NEC", null, null, null, "No score on file"],
          ["2026-01-28", 1, "Quincy Upper", "Non-league", "W", 48, 18, "", "Senior Logan Jacques won twice in his last home meet as Danvers beat Josiah Quincy Upper and fell to Saugus/Peabody."],
          ["2026-01-28", 1, "Saugus/Peabody", "NEC", "L", 21, 54, "", "Senior Logan Jacques won twice in his last home meet as Danvers beat Josiah Quincy Upper and fell to Saugus/Peabody."],
          ["2026-01-31", 0, "Beverly and two more teams", "NEC", null, null, null, "Tournament"],
          ["2026-01-31", 0, "CAL/NEC Open", "Tournament", null, null, null, "Tournament"],
          ["2026-02-04", 0, "Pentucket", "Non-league", "L", 15, 57, ""],
          ["2026-02-07", 0, "North Andover and five more teams", "Non-league", null, null, null, "Tournament"],
          ["2026-02-14", 0, "MIAA Division 3 North Sectional", "State", "12th", "61 pts", null, "14 teams scored"]
        ],
        photo: { src: "../images/teams/wrestling.jpg", caption: "The 2025–26 Danvers wrestling team. Photo: Danvers High School Athletics" },
        note: "Tournaments are scored for individuals, and a few duals have no score on file. At the Division 3 state meet Logan Jacques (126 pounds) placed 6th and Dylan Kinney wrestled at 285; Danvers scored 11.5 points, 40th in the state. At the Division 3 North sectional Danvers scored 61 points with a 3rd-place finisher, a 4th and three 6ths; Tyngsborough/Dracut won.",
        keyPlayers: [
          { name: "Logan Jacques", note: "NEC All-Star. 6th at 126 pounds at the Division 3 state meet." },
          { name: "Tommy Duval and Drew McMahon", note: "Won their bouts in the win at Triton." },
          { name: "Dylan Kinney", note: "Qualified for the Division 3 state meet at 285 pounds." }
        ],
        post: "12th of 14 at the Division 3 North sectional; Logan Jacques 6th at 126 pounds at the Division 3 state meet"
      },
      {
        season: "2024–25",
        record: "1–13–2",
        coach: "Jake Almon",
        finish: "10th",
        allLeague: "Logan Jacques, JJ Rand",
        games: [
          ["2024-12-14", 1, "Foxborough", "Non-league", "L", 9, 67, ""],
          ["2024-12-14", 0, "Northeast/Bishop Fenwick", "Non-league", "L", 30, 45, ""],
          ["2024-12-14", 0, "Westford", "Non-league", "L", 18, 59, ""],
          ["2024-12-18", 0, "Gloucester", "NEC", "L", 12, 71, "", "Gloucester won 10 matches by pin."],
          [
            "2024-12-19",
            1,
            "Triton",
            "Non-league",
            "L",
            6,
            78,
            "",
            "Triton won 10 matches by pin."
          ],
          ["2024-12-27", 0, "Pentucket and 17 more teams", "NEC", null, null, null, "Tournament"],
          ["2025-01-02", 0, "Excel Academy", "Non-league", "L", 15, 66, ""],
          ["2025-01-04", 0, "Lynnfield/North Reading", "Non-league", "L", 15, 54, ""],
          ["2025-01-08", 1, "Lynn Tech", "Non-league", "W", 62, 18, ""],
          ["2025-01-08", 1, "Marblehead/Swampscott", "NEC", "L", 18, 66, ""],
          ["2025-01-16", 1, "Essex Tech/Masconomet", "NEC", "T", 42, 42, "", "JJ McPherson, Logan Jacques, Dario Santos and Ian McMahon won by pin."],
          ["2025-01-22", 0, "Saugus/Peabody", "NEC", "L", 21, 54, "", "Logan Jacques, Drew McMahon and Dylan Kinney won by pin, and Michael Burke won a 7–4 decision."],
          ["2025-01-28", 1, "Salem", "NEC", "L", 12, 59, ""],
          ["2025-02-01", 0, "CAL/NEC Tournament", "NEC", "10th", "28 pts", null, "Triton Regional, Byfield · 10th of 10; Saugus-Peabody won with 204.5"],
          ["2025-02-05", 0, "Pentucket", "Non-league", "L", 29, 45, "", "Dylan Lightbody, JJ Rand and Michael Burke won by pin, Logan Jacques by technical fall, and Drew McMahon and Dylan Kinney by decision."],
          ["2025-02-12", 0, "Beverly", "NEC", "L", 18, 53, ""]
        ],
        note: "Tournaments are scored for individuals, and a few duals have no score on file. At the Division 3 North sectional Danvers scored 43 points, 13th, with two 5th-place finishers: JJ Rand at 113 pounds and Logan Jacques at 126.",
        post: "13th at the Division 3 North sectional (43 points)",
        keyPlayers: [{ name: "Logan Jacques", note: "NEC All-Conference; 5th at 126 pounds at the Division 3 North sectional." }, { name: "JJ Rand", note: "NEC All-Conference; 5th at 113 pounds at the Division 3 North sectional." }]
      },
      {
        season: "2023–24",
        record: "2–18",
        coach: "Jake Almon",
        finish: "8th",
        captains: "Mark Haskins, Adam Guzofski, Zach Trohon",
        allLeague: "Adam Guzofski",
        awards: "Adam Guzofski, Division 3 state champion at 285 pounds and All-State qualifier · Salem News all-star: Adam Guzofski",
        games: [
          ["2023-12-09", 0, "Methuen and two more teams", "NEC", null, null, null, "Tournament"],
          ["2023-12-13", 1, "Marblehead", "NEC", "W", 46, 36, ""],
          ["2023-12-14", 0, "Triton", "NEC", "L", 27, 54, ""],
          ["2023-12-20", 1, "Beverly", "NEC", "L", 24, 58, ""],
          ["2023-12-30", 1, "Lynnfield and one more team", "Non-league", null, null, null, "Tournament"],
          ["2023-12-30", 1, "North Middlesex", "Non-league", null, null, null, "No score on file"],
          ["2024-01-03", 1, "Excel Academy East Boston", "Non-league", "L", 19, 54, "", "Adam Guzofski (285) won by pin, and Joey Moreschi (113), Cian McCarty (120), Mark Haskins (138) and Brady Tersolo (144) won by decision."],
          ["2024-01-10", 1, "Saugus", "NEC", null, null, null, "No score on file"],
          ["2024-01-17", 0, "Salem", "NEC", "L", 13, 60, ""],
          ["2024-01-19", 1, "Essex Tech and one more team", "Non-league", "L", 33, 36, ""],
          ["2024-01-24", 1, "Gloucester", "NEC", "L", 21, 60, ""],
          ["2024-01-27", 0, "Gloucester and ten more teams", "NEC", null, null, null, "Tournament", "The NEC/CAL meet. Adam Guzofski won the heavyweight title with a 7–5 decision in the final."],
          ["2024-01-31", 1, "Pentucket", "NEC", "L", 26, 51, ""]
        ],
        note: "Tournaments are scored for individuals, and a few duals have no score on file."
      }
    ],
    historyIntro: "A program that started in 2011, won its first conference title four years later and has sent seven wrestlers to the top of the state podium.",
    banners: [],
    necTitles: [2015, 2016, 2018, 2022],
    historyNote: "Title seasons are listed by the year each season ended.",
    historyTile: ["State champions", 13, "7 wrestlers · 2015 to 2024"],
    seasons: [
      [2026, 3, 23, 0, "Tom Savage", "9th", "12th at the D3 North sectional (61 points); 40th at the Division 3 state meet (11.5), with Logan Jacques 6th at 126"],
      [2025, 1, 13, 2, "Jake Almon", "10th", "13th at the D3 North sectional (43 points)"],
      [2024, 2, 18, 0, "Jake Almon", "8th", "State champion: Adam Guzofski (285)"],
      [2023, 3, 6, 0, "Jake Almon", "", "7th at the D3 North sectional (119 points); 18th at the Division 3 state meet (39.5)"],
      [2022, 10, 1, 0, "Mike Anderson", "NEC Champions", "Sectional champion: Michael Ambliotis (170); Mark Haskins 7th at the Division 3 state meet (120)"],
      [2021, 3, 5, 1, "Mike Anderson", "", "Division 2 North quarterfinals as the No. 5 seed: lost 54–14 to No. 4 North Andover"],
      [2020, 4, 3, 0, "", "", "6th at All-States (59.5 points) and 8th in Division 2 (68); champions Max Leete (126), Russ Canova (182)"],
      [2019, 6, 2, 0, "", "", "State champions: Max Leete (120), Russ Canova (170)"],
      [2018, 8, 0, 0, "Tim Rich", "NEC Champions", "State champion: Max Leete (113)"],
      [2017, 12, 7, 1, "Tim Rich", "2nd", "2nd in the Division 3 North sectional and 4th in Division 3; state champions: Jack Anderson (160), Colby Holland (145), Quintin Holland (170)"],
      [2016, 7, 0, 0, "Mark DeCiccio", "NEC Champions", "State champion: Colby Holland (132)"],
      [2015, 12, 6, 0, "Mark DeCiccio", "NEC Champions", "State champions: Chris Behen (138), Colby Holland (113), Quintin Holland (152)"],
      [2014, 9, 11, 0, "Mark DeCiccio", "", ""],
      [2013, 5, 15, 0, "Mark DeCiccio", "", ""],
      [2012, null, null, null, "Mark DeCiccio", "", ""],
      [2011, null, null, null, "Mark DeCiccio", "", ""]
    ],
    honors: [
      { year: 2026, captains: "", allLeague: "Logan Jacques (NEC All-Star)", note: "Logan Jacques, 6th at the Division 3 state meet (126)" },
      { year: 2025, captains: "", allLeague: "Logan Jacques, JJ Rand", note: "5th at the Division 3 North sectional: JJ Rand (113), Logan Jacques (126)" },
      { year: 2024, captains: "Mark Haskins, Adam Guzofski, Zach Trohon", allLeague: "Adam Guzofski", note: "Adam Guzofski: Division 3 state champion at 285 pounds and All-State qualifier; Salem News all-star: Adam Guzofski" },
      { year: 2023, captains: "Matt Dowling, Mark Haskins, Reagan Little, Zachary Zoladz", allLeague: "",
        note: "Joseph Baker: All-NEC. NEC all-stars: Logan Jacques, Matt Dowling, Mark Haskins, Zachary Zoladz, Adam Guzofski. Baker, Division 3 North champion at 160, 4th at the Division 3 state meet and 6th at All-States; Adam Guzofski 5th in Division 3 at 285" },
      { year: 2022, captains: "", allLeague: "", note: "Salem News all-star: Michael Ambliotis; honorable mention: Dominic Baez, Joseph Baker, Matt Dowling, Seth Fagone, Mark Haskins, Connor McCarthy. Michael Ambliotis, Division 3 North champion at 170; eight Falcons placed at the sectional and five wrestled at the Division 3 state meet, where Mark Haskins was 7th at 120" },
      { year: 2021, captains: "", allLeague: "", note: "Max Leete: CAL/NEC Wrestler of the Year again, and 5th at 126 pounds at the national senior championships. Salem News all-stars: Max Leete (126 pounds), Isaac Flores (heavyweight); honorable mention: Michael Ambliotis, Connor McCarthy" },
      { year: 2020, captains: "", allLeague: "", note: "Max Leete: Salem News Wrestler of the Year. Division 2 North sectional place-winners: Max Leete 1st (126), Russ Canova 1st (182), Evan Glynos 3rd (285), Chad Abboud 4th (195), Brendan Whalen 4th (220), Connor McCarthy 5th (132)" },
      { year: 2019, captains: "", allLeague: "Max Leete (NEC Wrestler of the Year), Rich Canova (160), Russ Canova (170), Chad Abboud (220)", note: "Max Leete: Salem News Wrestler of the Year. Rich and Russ Canova: CAL/NEC tournament champions" },
      { year: 2018, captains: "Colby Holland", allLeague: "", note: "Salem News all-stars: Colby Holland (36–5 at 160 pounds), Max Leete. Tim Rich: NEC Coach of the Year" },
      { year: 2017, captains: "", allLeague: "", note: "Salem News all-stars: Jack Anderson, Colby Holland, Quintin Holland (41–7)" },
      { year: 2016, captains: "", allLeague: "", note: "Salem News all-stars: Colby Holland (40–8), Quintin Holland (30–11). Mark DeCiccio: NEC Coach of the Year" },
      { year: 2015, captains: "", allLeague: "", note: "Mark DeCiccio: NEC Coach of the Year" },
      { year: 2014, captains: "Chris Behen, Sam Anderson, Chris Davis", allLeague: "", note: "Chris Behen: NEC Wrestler of the Year" },
      { year: 2013, captains: "Matt Chigas, Sam Anderson", allLeague: "", note: "" }
    ],
    legendsNote: "State champions and record holders.",
    legends: [
      {
        name: "Max Leete",
        role: "State champion 2018, 2019, 2020",
        bio: "The program's all-time wins leader with 207, and the holder of the single-season record with 57. Leete went 52–3 as a freshman and won three straight Division 2 titles and three straight All-State titles, moving up a weight class each year: 113, 120 and 126 pounds. A New England championship followed in 2020. Wrestling for American University, Leete went to the NCAA championships in 2024 and 2026, and won the conference (EIWA) title at 133 pounds in 2026, American's first since 2012.",
        tags: ["207 career wins", "3 All-State titles", "New England champion 2020"]
      },
      {
        name: "Colby Holland",
        role: "State champion 2015, 2016, 2017",
        bio: "The program's first three-time state champion. Holland won at 113 pounds in 2015, at 132 in 2016 and at 145 in 2017. A 36–5 senior season in 2018 brought the career total to 160 wins, the program record until Max Leete passed it.",
        tags: ["3 state titles", "160 career wins", "113 · 132 · 145 lbs."]
      },
      { name: "Quintin Holland", role: "State champion 2015, 2017", bio: "A two-time state champion, at 152 pounds in 2015 and at 170 in 2017. Colby Holland also won a title in both of those years. Quintin was 115–30 for a career before the senior season even began, went 41–7 in it, and left as the program's career wins leader, a record Colby broke a year later.", tags: ["2 state titles", "41–7 in 2017", "152 · 170 lbs."] },
      {
        name: "Russ Canova",
        role: "State champion 2019, 2020",
        bio: "Won back-to-back Division 2 titles in the upper weights, at 170 pounds in 2019 and 182 in 2020, when he also won the All-State title alongside Max Leete.",
        tags: ["2 state titles", "All-State champion 2020", "170 · 182 lbs."]
      },
      {
        name: "Chris Behen",
        role: "State champion 2015 · Captain 2014",
        bio: "The Northeastern Conference Wrestler of the Year as a junior captain in 2014. A year later Behen won the state title at 138 pounds on the program's first NEC championship team, and went into that state meet with a 131–25 career record.",
        tags: ["138 lbs.", "NEC Wrestler of the Year"]
      },
      {
        name: "Adam Guzofski",
        role: "State champion 2024 · Assistant coach",
        bio: "The Division 3 state champion at 285 pounds in 2024, an All-State qualifier and a team captain. Guzofski won 36 matches in one season and now coaches the Falcons as an assistant.",
        tags: ["D3 state champion", "36 wins in a season", "Captain"]
      },
      {
        name: "Mark DeCiccio",
        role: "Head coach · 2011–2016",
        bio: "The program's first head coach. DeCiccio built the team from its first season to back-to-back NEC championships in 2015 and 2016 and was the conference's Coach of the Year both winters.",
        tags: ["First head coach", "2 NEC titles", "2× NEC Coach of the Year"]
      }
    ],
    champions: [
      ["2024", "Adam Guzofski", "Division 3 state champion · 285 lbs."],
      ["2020", "Max Leete", "All-State and Division 2 champion · 126 lbs."],
      ["2020", "Russ Canova", "All-State and Division 2 champion · 182 lbs."],
      ["2019", "Max Leete", "All-State and Division 2 champion · 120 lbs."],
      ["2019", "Russ Canova", "Division 2 state champion · 170 lbs."],
      ["2018", "Max Leete", "All-State and Division 2 champion · 113 lbs."],
      ["2017", "Jack Anderson", "Division 3 state champion · 160 lbs."],
      ["2017", "Colby Holland", "Division 3 state champion · 145 lbs."],
      ["2017", "Quintin Holland", "Division 3 state champion · 170 lbs."],
      ["2016", "Colby Holland", "State champion · 132 lbs."],
      ["2015", "Chris Behen", "State champion · 138 lbs."],
      ["2015", "Colby Holland", "State champion · 113 lbs."],
      ["2015", "Quintin Holland", "State champion · 152 lbs."]
    ],
    records: {
      "Program Records": {
        "Career wins": [["Max Leete", "207", ""], ["Colby Holland", "160", "Class of 2018"]],
        "Wins in a season": [["Max Leete", "57", ""]],
        "State titles": [["Colby Holland", "3", "2015 · 2016 · 2017"], ["Max Leete", "3", "2018 · 2019 · 2020"], ["Quintin Holland", "2", "2015 · 2017"], ["Russ Canova", "2", "2019 · 2020"]],
        "Best dual-meet seasons": [["2017–18", "8–0", "Coach Tim Rich · NEC champions"], ["2015–16", "7–0", "Coach Mark DeCiccio · NEC champions"], ["2021–22", "10–1", "Coach Mike Anderson · NEC champions"]]
      }
    },
    milestones: [
      { year: "2011", text: "Danvers High School wrestling begins under head coach Mark DeCiccio." },
      { year: "2015", text: "A 12–6 season brings the program's first NEC championship, and three Falcons win state titles: Chris Behen at 138 pounds, Colby Holland at 113 and Quintin Holland at 152." },
      { year: "2016", text: "The Falcons go 7–0 in dual meets and win the NEC again. Colby Holland takes his second state title, at 132 pounds." },
      { year: "2017", text: "Three more state champions: Jack Anderson at 160 pounds, Colby Holland at 145 and Quintin Holland at 170. In Tim Rich's first season as head coach the Falcons are 2nd in the North sectional and 4th in Division 3." },
      { year: "2018", text: "An 8–0 dual-meet season and another NEC championship under Tim Rich, the conference's Coach of the Year. Max Leete wins his first state title, at 113 pounds." },
      { year: "2020", text: "Max Leete wins his third straight All-State title, at 126 pounds, and Russ Canova takes the All-State crown at 182. Leete then wins the New England championship. With two champions the Falcons finish 6th at All-States and 8th in Division 2." },
      { year: "2022", text: "The Falcons go 10–1 under Mike Anderson and are NEC champions. In February they also win the CAL/NEC tournament at Marblehead with eight wrestlers in the finals, settled when senior captain Brendan Whalen wins by pin in the final. Michael Ambliotis wins the Division 3 North title at 170 pounds." },
      { year: "2023", text: "Joseph Baker wins the Division 3 North title at 160 pounds, places 4th at the Division 3 state meet and 6th at All-States." },
      { year: "2024", text: "Adam Guzofski wins the Division 3 state championship at 285 pounds and qualifies for All-States." }
    ],
    videos: [
      { title: "Danvers at Saugus/Peabody", sub: "Full meet replay · Jan. 22, 2025 · Loss 21–54", season: "2024–25", len: "Replay", url: "https://www.youtube.com/watch?v=u4xveiqPTlU", by: "Saugus TV (YouTube)" },
      { title: "Danvers vs. Marblehead/Swampscott", sub: "Full meet replay · Jan. 8, 2025 · Loss 18–66", season: "2024–25", len: "Replay", url: "https://www.youtube.com/watch?v=BKvmqShyYsI", by: "MHTV (YouTube)" },
      { title: "Danvers at Saugus/Peabody", sub: "Full meet replay · Jan. 5, 2023", season: "2022–23", len: "Replay", url: "https://www.youtube.com/watch?v=KPYVM4Eieig", by: "Saugus TV (YouTube)" },
      { title: "Danvers at Saugus", sub: "Full meet replay · Jan. 13, 2022", season: "2021–22", len: "Replay", url: "https://www.youtube.com/watch?v=0NKFRiJKAfo", by: "Saugus TV (YouTube)" },
      { title: "Danvers vs. Salem", sub: "Full meet replay · June 14, 2021", season: "2020–21", len: "Replay", url: "https://www.youtube.com/watch?v=RPHJ-LXXD4A", by: "DCAT (YouTube)" },
      { title: "Danvers vs. Saugus", sub: "Full meet replay · June 2, 2021", season: "2020–21", len: "Replay", url: "https://www.youtube.com/watch?v=3IkQSgFYsnA", by: "DCAT (YouTube)" },
      { title: "Danvers at Marblehead", sub: "May 18, 2021", season: "2020–21", len: "Highlights", url: REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MGE1NDc0ZGRhNTBmMjBjNjQ3YmZmZGQ%3D" },
      { title: "Danvers vs. Triton", sub: "Full meet replay · May 13, 2021", season: "2020–21", len: "Replay", url: "https://www.youtube.com/watch?v=JCVBerw6qYE", by: "DCAT (YouTube)" },
      { title: "Danvers at All-States", sub: "2020 MIAA All-State meet", season: "2019–20", len: "Highlights", url: REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZmY3NzYyYzVjYTkzZjE0ZTgxYjFlZmY%3D" },
      { title: "Danvers at Sectionals", sub: "2020 Division 2 North sectional", season: "2019–20", len: "Highlights", url: REEL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZTRkYjQ0YTVjYTk4ZjA5NDhjNTJkZmY%3D" }
    ],
    follow: [
      { kind: "Schedule", title: "Official schedule", text: "Every meet, time and change on the school's ArbiterLive page.", url: "https://www.arbiterlive.com/Teams?entityId=5538", go: "ArbiterLive" },
      { kind: "Watch", title: "Live on the NFHS Network", text: "Home meets in the Vye Gym stream live, as does the Jan. 13 dual at Gloucester. A subscription is needed.", url: "https://www.nfhsnetwork.com/schools/danvers-high-school-danvers-ma/wrestling", go: "NFHS Network" },
      { kind: "School", title: "Team page", text: "Coaches, program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/wrestling/", go: "danverspublicschools.org" },
      {
        kind: "History",
        title: "Record book",
        text: "Season records, coaches, captains and the program's wins leaders.",
        url: "https://docs.google.com/spreadsheets/d/1smxaVhd4j4EcqWxkuHkSh6I80dgGpbHQutp4sVk-qz0/edit?gid=1756060361#gid=1756060361",
        go: "Record book"
      },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [
      { date: "2022", title: "Danvers wrestlers take home the CAL/NEC title", blurb: "The Falcons win the league tournament at Marblehead.", source: "Salem News", url: "https://www.salemnews.com/sports/falcons-flourish-danvers-wrestlers-take-home-cal-nec-title/article_019582ea-8795-11ec-ae4b-b343570958cd.html" },
      { date: "2021", title: "Danvers tops Beverly in an outdoor match", blurb: "Wrestling under the sky in a spring season.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-wrestlers-top-beverly-in-first-outdoor-match/article_b3f3dd13-1109-5b3b-981a-8ccbb98bc9df.html" },
      { date: "2020", title: "Leete wins a third straight All-State crown", blurb: "Teammate Russ Canova joins Max Leete as an All-State champion.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-leete-wins-third-straight-all-state-crown-teammate-canova-joins-him-as-champion/article_9160812a-3ef1-5144-a4dd-db982b66b055.html" },
      { date: "2019", title: "Leete second at the New Englands", blurb: "Max Leete reaches the final of the New England Championships, a year before winning it.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-leete-finishes-second-at-new-england-wresting-championships/article_a1402cfd-5c1a-59b7-b126-5864b7d8e39c.html" },
      { date: "2014", title: "Behen named NEC Wrestler of the Year", blurb: "The conference's top award goes to junior captain Chris Behen.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-behen-named-nec-wrestler-of-the-year/article_870d4ffb-0836-526d-b25b-86f6ba724051.html" },
      { date: "2016", title: "Holland, a takedown specialist at linebacker", blurb: "How elite wrestling skills carried over to football for Quintin Holland.", source: "Salem News", url: "https://www.salemnews.com/sports/takedown-specialist-elite-wrestling-skills-help-danvers-holland-make-an-impact-at-linebacker/article_eb95eae3-7bea-53ec-9805-0c07303c75f3.html" }
    ],
    photos: [
      { src: "images/action/driving-for-a-takedown.jpg", caption: "Driving for a takedown against Gloucester", credit: "@danversfalconsathletics" },
      { src: "images/action/working-for-a-pin.jpg", caption: "Working for a pin", credit: "@danversfalconsathletics" },
      { src: "images/action/on-the-mat-against-gloucester.jpg", caption: "Working on the mat against Gloucester", credit: "@danversfalconsathletics" },
      { src: "images/action/working-on-the-mat.jpg", caption: "Working on the mat", credit: "@danversfalconsathletics" }
    ],
    division: "MIAA Division 3"
  }
};
