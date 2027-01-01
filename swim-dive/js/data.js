/* =====================================================================
   DANVERS FALCONS SWIM & DIVE — SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   No visible text says where information came from: no "per the Salem
   News", "according to MaxPreps" or "(X's schedule)" in summaries,
   notes or captions. Sources go only in a game's sources array.
   Anything set to null (or left as an empty list) is simply left off
   the site until it is known.

   A MEET on the schedule:
     id, date ("2026-12-15T16:00", Eastern time), opponent, mascot,
     home (true/false), league (true = NEC meet), site (the pool)
     name: "NEC Championship"               a meet with several teams
     result: "W" / "L" / "T" (null until it's swum), us, them    the team score
     place: "3rd of 10"                     the finish at a meet with several teams
     summary: a short recap    notes: ["bullet", ...]    sources: [{ label, url }]
     watch: the game's own stream page (an NFHS Network event, a Hudl broadcast) · watchNote: a line under
            its Watch button. It shows as Live stream before and Replay after; replay: (replayBy:) overrides.
     spotlight: { kicker, blurb, oppRecord } leads the home page and the hub banner for the week before
     tickets: { label, note, url } for a game sold online (the host school's GoFan event)

   A TEAM's videos (Media, Game Film; each played game's replay is added on its own):
     videos: [{ title, sub, season (the winter, as 2025–26), len: "Replay" or "Highlights", url, by }]

   An ATHLETE on the roster: { name, pos: ["Freestyle"], grade: "Sr.", captain: true }

   Sources: the school's team page, ArbiterLive (schedule, scores) and the coach's meet recaps (results).
   ===================================================================== */

const SPORT = {
  key: "swim-dive", name: "Swim & Dive", season: "2026–27",
  game: "meet", games: "meets", players: "swimmers and divers", start: "Start Time",
  scoreWord: "Points", lineTitle: "", periods: [], boxTitle: "Results",
  stats: [],
  ties: false, spanYears: true
};

const SCHOOL = {
  school: "Danvers High School", name: "Danvers Falcons", location: "Danvers, MA",
  conference: "Northeastern Conference", athletics: "https://www.danversfalconsathletics.com/"
};

const TEAMS = {
  varsity: {
    label: "Swim & Dive",
    short: "Varsity",
    headCoach: "Meghan Beaulieu",
    heroTitle: "Falcons 1–1 after two road meets",
    preview: "The co-ed swimming and diving team opened with a 99–85 win at Peabody on Thursday, Dec. 17. Marblehead beat them 97–78 on Dec. 23. Next is Swampscott on Wednesday, Jan. 6. Three home meets at St. John's Prep follow in January.",
    stripTile: ["State tournament", "D2 North", "Boys and girls · MIAA"],
    noScheduleNote: "This winter's meets haven't been posted yet. Practice began Monday, Nov. 30 at St. John's Prep.",
    scheduleNote: "The schedule can change. The NEC meet and the MIAA state meets follow for swimmers and divers who qualify.",
    links: { school: "https://danverspublicschools.org/dhs/athletics/swimming-and-diving/", schedule: "https://www.arbiterlive.com/Teams?entityId=5538" },
    staff: [["Head coach", "Meghan Beaulieu", "A Danvers High graduate who swam at Babson College"], ["Assistant coaches", "Graham Beck, Ezra Lombardi & Maddie Butler"]],
    about: [
      "Danvers has a co-ed swimming and diving program at the varsity and junior varsity levels. Boys and girls practice together five to six days a week, with a meet most weeks.",
      "Home meets are at St. John's Prep, an eight-lane, 25-yard pool with starting blocks and a diving board. The Falcons swim in the Northeastern Conference against Beverly, Marblehead, Peabody and Swampscott, and swimmers and divers qualify each year for the NEC meet at Salem State University. In the MIAA state tournament, the boys and girls both compete in Division 2 North.",
      "Head coach Meghan Beaulieu played soccer, swam and played softball at Danvers High before swimming at Babson College. She teaches business at the high school."
    ],
    rosterNote: "The 2026–27 roster will be posted once the team is set.",
    schedule: [
      { id: 1, date: "2026-12-17T19:30", opponent: "Peabody", mascot: "Tanners", home: false, league: true, site: "Peabody YMCA, Peabody", result: "W", us: 99, them: 85,
        summary: "The Falcons opened with a 99–85 win at Peabody. Sophomore Max Scott won the 200 IM and 500 free, eighth-grader Spencer McLlarky the 100 butterfly and 100 backstroke and eighth-grader Andrew Calabrese the 200 free, and Danvers won the 200 medley and 400 free relays.",
        results: [
          ["200 medley relay", "Spencer McLlarky, Max Scott, Ben Hoctor, Caleb Clark", "1st", ""],
          ["200 freestyle", "Andrew Calabrese", "1st", ""],
          ["200 freestyle", "Lia DeMato", "2nd", ""],
          ["200 freestyle", "Sean Callahan", "3rd", ""],
          ["200 IM", "Max Scott", "1st", ""],
          ["200 IM", "Caleb Clark", "3rd", ""],
          ["200 IM", "Caitlin Clark", "4th", ""],
          ["50 freestyle", "Ben Hoctor", "2nd", ""],
          ["50 freestyle", "Eddie Nardone", "4th", ""],
          ["Diving", "Taylor Landry", "2nd", ""],
          ["Diving", "Amy Nako", "3rd", ""],
          ["Diving", "Andy Hansen", "4th", ""],
          ["100 butterfly", "Spencer McLlarky", "1st", ""],
          ["100 butterfly", "Maddie Martin", "4th", ""],
          ["500 freestyle", "Max Scott", "1st", ""],
          ["500 freestyle", "Brian Callahan", "3rd", ""],
          ["500 freestyle", "Olivia Zamore", "4th", ""],
          ["100 backstroke", "Spencer McLlarky", "1st", ""],
          ["100 backstroke", "Lia DeMato", "2nd", ""],
          ["100 backstroke", "Marley Beaulieu", "4th", ""],
          ["100 breaststroke", "Caitlin Clark", "4th", ""],
          ["400 freestyle relay", "Spencer McLlarky, Max Scott, Taylor Landry, Lia DeMato", "1st", ""]
        ],
        resultsNote: "Places from coach Meghan Beaulieu's meet recap, which doesn't include times.",
        notes: [],
        sources: [{ label: "Coach Meghan Beaulieu's meet recap", url: null }] },
      { id: 9, date: "2026-12-19T13:00", name: "NEC diving meet", opponent: "Gloucester and six more teams", home: false, league: true, site: "Peabody YMCA, Peabody", result: null, resultNote: "Results not posted yet", notes: ["The Northeastern Conference diving meet at the Torigian Family YMCA in Peabody, with seven teams"] },
      { id: 2, date: "2026-12-23T16:00", opponent: "Marblehead", mascot: "Magicians", home: false, league: true, site: "Lynch/van Otterloo YMCA, Marblehead", result: "L", us: 78, them: 97,
        summary: "Marblehead beat the Falcons 97–78 at the Lynch/van Otterloo YMCA. Danvers is 1–1 after two conference road meets.",
        sources: [{ label: "Boston Globe scoreboard", url: "https://www.bostonglobe.com/sports/high-schools/scoreboard/?sport=swimming" }] },
      { id: 3, date: "2027-01-06T19:00", opponent: "Swampscott", mascot: "Big Blue", home: false, league: true, site: "Jewish Community Center, Marblehead", result: null, notes: ["Danvers won last winter's meet 88–79 at home"] },
      { id: 4, date: "2027-01-07T20:00", opponent: "Hamilton-Wenham", mascot: "Generals", home: false, league: true, site: "Gordon College, Wenham", result: null },
      { id: 10, date: "2027-01-09T13:00", name: "NEC meet at the Peabody YMCA", opponent: "Gloucester and six more teams", home: false, league: true, site: "Peabody YMCA, Peabody", result: null, notes: ["A seven-team Northeastern Conference meet", "Last winter, the seven- and eight-team NEC meets on the schedule were listed as diving meets"] },
      { id: 5, date: "2027-01-11T17:00", opponent: "Lynn Classical", home: false, league: false, site: "Lynn Vocational Technical Institute, Lynn", result: null },
      { id: 6, date: "2027-01-13T18:30", opponent: "Gloucester", mascot: "Fishermen", home: true, league: true, site: "St. John's Prep, 72 Spring Street, Danvers", result: null, notes: ["A home meet at St. John's Prep"] },
      { id: 7, date: "2027-01-20T18:30", opponent: "Salem", mascot: "Witches", home: true, league: true, site: "St. John's Prep, 72 Spring Street, Danvers", result: null, notes: ["A home meet at St. John's Prep"] },
      { id: 8, date: "2027-01-27T18:30", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: "St. John's Prep, 72 Spring Street, Danvers", result: null, notes: ["A home meet at St. John's Prep"] },
      { id: 11, date: "2027-01-29T19:00", name: "NEC meet at the Peabody YMCA", opponent: "Gloucester and six more teams", home: false, league: true, site: "Peabody YMCA, Peabody", result: null, notes: ["A seven-team Northeastern Conference meet", "Last winter, the seven- and eight-team NEC meets on the schedule were listed as diving meets"] }
    ],
    players: [
      { name: "Max Scott", pos: ["IM", "Freestyle"], grade: "So.", captain: false },
      { name: "Andrew Calabrese", pos: ["Freestyle"], grade: "8th gr.", captain: false },
      { name: "Spencer McLlarky", pos: ["Butterfly", "Backstroke"], grade: "8th gr.", captain: false },
      { name: "Marley Beaulieu", pos: ["Backstroke"], grade: null, captain: false },
      { name: "Sean Callahan", pos: ["Freestyle"], grade: null, captain: false },
      { name: "Brian Callahan", pos: ["Freestyle"], grade: null, captain: false },
      { name: "Caleb Clark", pos: ["IM"], grade: null, captain: false },
      { name: "Caitlin Clark", pos: ["IM", "Breaststroke"], grade: null, captain: false },
      { name: "Lia DeMato", pos: ["Freestyle", "Backstroke"], grade: null, captain: false },
      { name: "Andy Hansen", pos: ["Diving"], grade: null, captain: false },
      { name: "Ben Hoctor", pos: ["Freestyle"], grade: null, captain: false },
      { name: "Taylor Landry", pos: ["Diving", "Freestyle"], grade: null, captain: false },
      { name: "Maddie Martin", pos: ["Butterfly"], grade: null, captain: false },
      { name: "Amy Nako", pos: ["Diving"], grade: null, captain: false },
      { name: "Eddie Nardone", pos: ["Freestyle"], grade: null, captain: false },
      { name: "Olivia Zamore", pos: ["Freestyle"], grade: null, captain: false }
    ],
    pastIntro: "Past winters, meet by meet, with team scores and state meet results.",
    past: [
      {
        season: "2025–26",
        record: "2–4",
        coach: "Meghan Beaulieu",
        allStars: "Caleb Clark, Max Scott",
        games: [
          ["2025-12-19", 0, "Masconomet", "NEC", "L", 74, 88, ""],
          ["2025-12-20", 0, "NEC Dive", "NEC", null, null, null, "7 teams"],
          ["2026-01-06", 1, "Marblehead", "NEC", "L", 81, 92, "", "Senior Zach Cotter won the 100 freestyle (52.15) and 100 backstroke (59.27). Freshman Max Scott was second in the 500 freestyle (5:45.53) and 100 breaststroke (1:08.53)."],
          ["2026-01-11", 0, "NEC Dive", "NEC", null, null, null, "8 teams"],
          ["2026-01-14", 1, "Swampscott", "NEC", "W", 88, 79, "", "The first win of the season. Zach Cotter (50 freestyle, 100 backstroke) and Max Scott (100 freestyle, 100 breaststroke) won twice, Taylor Landry won the diving, and Danvers took the medley and 200 freestyle relays."],
          ["2026-01-19", 0, "Salem", "NEC", "W", 92, 84, "", "Taylor Landry (diving, 50 freestyle) and Max Scott (200 individual medley, 100 breaststroke) won twice. Zach Cotter won the 100 freestyle, and Danvers took the 200 freestyle relay."],
          ["2026-01-23", 1, "Peabody", "NEC", "L", 88, 92, ""],
          ["2026-01-28", 0, "Gloucester", "NEC", null, null, null, "No score on file"],
          ["2026-01-30", 0, "NEC Dive Championships", "NEC", null, null, null, "7 teams"],
          ["2026-01-31", 0, "NEC Swim Championships", "NEC", null, null, null, "7 teams"]
        ],
        note: "Two duals have no score on file.",
        photo: { src: "../images/teams/swim-dive.jpg", caption: "The 2025–26 Danvers swim and dive team. Photo: Danvers High School Athletics" },
        post: "36th at the Division 2 state meet (6 points), all from Zachary Cotter's 11th in the 100 backstroke",
        keyPlayers: [
          { name: "Zachary Cotter", note: "11th in the 100 backstroke (57.70) at the Division 2 state meet." },
          { name: "Max Scott", note: "NEC All-Star. 20th in the 100 breaststroke (1:06.18) at the Division 2 state meet." },
          { name: "Caleb Clark", note: "NEC All-Star." }
        ]
      },
      {
        season: "2024–25",
        games: [
          ["2024-12-19", 1, "Beverly", "NEC", null, null, null, "No score on file"],
          ["2024-12-19", 1, "Peabody", "NEC", "L", 80, 102, ""],
          ["2025-01-09", 1, "Masconomet", "NEC", "L", 81, 103, "", "Zach Cotter won the 100 freestyle and 100 backstroke, Agnes Osminkin the 200 freestyle, eighth-grader Max Scott the 200 individual medley and Darius Chung the 50 freestyle."],
          ["2025-01-15", 0, "Swampscott", "NEC", "W", 94, 89, ""],
          ["2025-01-16", 1, "Salem", "NEC", "W", 93, 57, "", "Max Scott (100 and 200 freestyle) and Zach Cotter (200 individual medley, 100 backstroke) won twice. Darius Chung won the 50 freestyle, and Taylor Landry and Olivia Page went 1–2 in diving."],
          ["2025-01-21", 0, "Peabody", "NEC", "L", 84, 102, ""],
          ["2025-01-23", 0, "Marblehead", "NEC", "L", 75, 103, ""],
          ["2025-01-24", 0, "NEC Championship meet", "NEC", "3rd", "601 pts", null, "Beverly · boys' and girls' points combined; 3rd of 7, behind Marblehead (1,138) and Masconomet (775)", "The Danvers boys were third with 319 points and the girls fifth with 282. Zach Cotter finished sixth overall."],
          ["2025-01-28", 1, "Gloucester", "NEC", "W", 95, 88, "", "Danvers won the diving to pull out a close one."]
        ],
        allLeague: "Zachary Cotter, Max Scott",
        allStars: "Caleb Clark",
        note: "The record counts the meets with a score.",
        record: "3–4",
        post: "Zachary Cotter, 16th in the 100 backstroke at the Division 2 state meet",
        keyPlayers: [
          { name: "Zachary Cotter", note: "NEC All-Conference and a Salem News all-star." },
          { name: "Max Scott", note: "NEC All-Conference as an eighth-grader; a sophomore this winter." },
          { name: "Caleb Clark", note: "NEC All-Star." }
        ]
      },
      {
        season: "2023–24",
        games: [
          ["2023-12-07", 1, "Beverly", "NEC", "W", 93, 65, "", "Danvers' first win over Beverly in more than five years. Zach Cotter won the 200 individual medley, Darius Chung the 50 freestyle, Agnes Osminkin the 100 freestyle, Allison O'Keefe the 100 backstroke and Brendan Lahr the diving. The Falcons also took the 200 medley and 200 freestyle relays."],
          ["2023-12-20", 1, "Marblehead", "NEC", "L", 74, 96, "", "Freshman Agnes Osminkin was second in the 500 freestyle (6:09.72), and Zach Cotter had two third places."],
          ["2024-01-03", 1, "Swampscott", "NEC", "W", 96, 82, "", "Freshmen Agnes Osminkin (100 and 200 freestyle) and Maddie Martin (100 butterfly) led the way, and Zach Cotter won the 50 freestyle and 200 individual medley. Danvers also won the medley and 200 freestyle relays."],
          ["2024-01-10", 0, "Salem", "NEC", "W", 100, 66, ""],
          ["2024-01-17", 1, "Peabody", "NEC", "L", 83, 94, ""],
          ["2024-01-19", 0, "Masconomet", "NEC", "L", 85, 93, ""],
          ["2024-01-23", 0, "Gloucester", "NEC", "W", 96, 74, "", "Zach Cotter won the 200 individual medley and 100 freestyle, Agnes Osminkin the 200 freestyle and Maddie Martin the 100 breaststroke. Danvers won both relays."],
          ["2024-01-30", 0, "NEC Championship meet", "NEC", "5th", "257 pts", null, "Girls' team standings · 5th of 8; Marblehead won with 515", "With the boys' and girls' points combined, Danvers was fourth with 454."]
        ],
        note: "The record counts the meets with a score.",
        record: "4–3"
      }
    ],
    historyIntro: "A co-ed program with the 1991 Northeastern Conference championship, two NEC Male Swimmers of the Year in Graham Beck (2011) and Jared Casey (2019), and a coach, Meghan Beaulieu, twice named NEC Coach of the Year.",
    banners: [],
    necTitles: [1991],
    historyNote: "",
    seasons: [
      [2026, 2, 4, 0, "Meghan Beaulieu", "", "36th at the Division 2 state meet (6 points)"],
      [2025, 3, 4, 0, "", "", "40th at the Division 2 state meet (1 point)"],
      [2024, 4, 3, 0, "", "", ""],
      [2023, 4, 3, 0, "", "", ""],
      [2022, 4, 3, 0, "", "", "3rd at the NEC Championships"],
      [2020, null, null, null, "", "", "Raphael Hicaro and the 200 free relay at the Division 2 state meet"],
      [2019, null, null, null, "Meghan Beaulieu", "", "24th at the North sectional (8 points) and 30th at the Division 2 state meet (6 points)"]
    ],
    honors: [
      { year: 2026, captains: "", allLeague: "", note: "NEC All-Stars: Caleb Clark, Max Scott. Division 2 state meet: Zachary Cotter 11th (100 back) and 17th (100 free), Max Scott 20th (100 breaststroke)" },
      { year: 2025, captains: "", allLeague: "Zachary Cotter, Max Scott", note: "NEC All-Star: Caleb Clark; Salem News all-star: Zachary Cotter" },
      { year: 2023, captains: "", allLeague: "Spencer Keyes", note: "NEC All-Stars: Kylee McGraw, Zachary Cotter; Salem News all-star: Spencer Keyes" },
      { year: 2021, captains: "", allLeague: "", note: "Salem News all-stars: Ethan Keyes, Spencer Keyes" },
      { year: 2020, captains: "", allLeague: "", note: "Division 2 state meet: Raphael Hicaro (50 free) and the 200 free relay" },
      { year: 2019, captains: "", allLeague: "", note: "Jared Casey, NEC Male Swimmer of the Year; Jack O'Neill, NEC Male Diver of the Year; Meghan Beaulieu, NEC Coach of the Year. NEC All-Stars: Raphael Hicaro, Ethan McGrath. Jared Casey: Moynihan Lumber Student-Athlete of the Month for January" },
      { year: 2017, captains: "", allLeague: "", note: "Meghan Beaulieu, NEC Coach of the Year" },
      { year: 2016, captains: "", allLeague: "", note: "Salem News all-star: Jared Casey, as a freshman" },
      { year: 2011, captains: "", allLeague: "", note: "Graham Beck, NEC Male Swimmer of the Year" }
    ],
    legendsNote: "Conference swimmers of the year, a state scorer and two coaches.",
    legends: [
      {
        name: "Jared Casey",
        role: "Captain 2018–19 · NEC Swimmer of the Year",
        bio: "The conference's Male Swimmer of the Year in 2019, a winter when Danvers also had the Male Diver of the Year and the Coach of the Year. Casey swam the 100 backstroke in 56.10 at the 2019 Division 2 state meet to finish 13th, faster than the 57.06 listed as the school record.",
        tags: ["56.10 backstroke", "NEC Male Swimmer of the Year"]
      },
      {
        name: "Zachary Cotter",
        role: "2023–2026 · Backstroke and freestyle",
        bio: "The first Falcon on file to score at the state meet: 16th in the Division 2 100 backstroke in 2025, then 11th in 57.70 a year later. Cotter was NEC All-Conference in 2025.",
        tags: ["11th in Division 2", "NEC All-Conference"]
      },
      {
        name: "Graham Beck",
        role: "2011 · NEC Swimmer of the Year",
        bio: "The NEC Male Swimmer of the Year in 2011, eight years before Jared Casey won the same award.",
        tags: ["NEC Male Swimmer of the Year"]
      },
      {
        name: "Meghan Beaulieu",
        role: "Head coach · NEC Coach of the Year 2017, 2019",
        bio: "Twice the conference's Coach of the Year. Beaulieu's 2022 team lost its first three meets, won the last four and placed third at the NEC Championships.",
        tags: ["2× NEC Coach of the Year"]
      },
      {
        name: "Barbara Damon",
        role: "Head coach · 1990–2016",
        bio: "Coached Danvers swimming for a quarter century while also leading the field hockey team to 251 wins. Damon ran the YMCA district swim meet for 50 years, and it now carries her name.",
        tags: ["Hall of Fame 2010", "Salem State Hall of Fame 1990"]
      }
    ],
    milestones: [
      { year: "1991", text: "Danvers wins the Northeastern Conference swimming championship." },
      { year: "2008", text: "Danvers and Marblehead meet unbeaten for the NEC title at the Danvers YMCA; Marblehead wins, 58–41." },
      { year: "2011", text: "Graham Beck is named NEC Male Swimmer of the Year." },
      { year: "2017", text: "Meghan Beaulieu is named NEC Coach of the Year." },
      { year: "2019", text: "Three of the NEC's top swimming awards go to Danvers: Jared Casey is Male Swimmer of the Year, Jack O'Neill Male Diver of the Year, and Meghan Beaulieu Coach of the Year for the second time." },
      { year: "2022", text: "After an 0–3 start the Falcons win their last four meets, against Salem, Peabody, Gloucester and Masconomet, and place 3rd at the NEC Championships." },
      { year: "2025", text: "Zachary Cotter and Max Scott are named NEC All-Conference and Caleb Clark an NEC All-Star." },
      { year: "2025", text: "Zachary Cotter scores the Falcons' first state meet point on file, 16th in the Division 2 100 backstroke." },
      { year: "2026", text: "Zachary Cotter swims to 11th in the Division 2 100 backstroke (57.70) and 17th in the 100 freestyle, and Max Scott is 20th in the 100 breaststroke." }
    ],
    follow: [
      { kind: "Instagram", title: "@dhsswimstagram", text: "The swim and dive team's own Instagram.", url: "https://www.instagram.com/dhsswimstagram/", go: "Instagram" },
      { kind: "Schedule", title: "Official schedule", text: "Every meet, time and change on the school's ArbiterLive page.", url: "https://www.arbiterlive.com/Teams?entityId=5538", go: "ArbiterLive" },
      { kind: "School", title: "Team page", text: "Coaches, program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/swimming-and-diving/", go: "danverspublicschools.org" },
      { kind: "Athletics", title: "Falcons Athletics", text: "The athletic department's site, with schedules for every level.", url: "https://www.danversfalconsathletics.com/", go: "danversfalconsathletics.com" },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [
      { date: "2022", title: "Team effort caps a successful season", blurb: "Danvers swimmers finish the winter strong.", source: "Salem News", url: "https://www.salemnews.com/sports/complete-team-effort-helps-danvers-swimmers-put-exclamation-point-on-successful-season/article_b32b789e-9036-11ec-aacc-0ba331f8d27f.html" },
      { date: "2019", title: "Casey named NEC Swimmer of the Year", blurb: "Jared Casey shares the league's top honor with Marblehead's Wager.", source: "Salem News", url: "https://www.salemnews.com/sports/marbleheads-wager-danvers-casey-named-nec-swimmers-of-the-year/article_6719480a-b360-5b49-8b64-ea7db354c3d7.html" },
      { date: "2019", title: "Remembering coach Barbara Damon", blurb: "The longtime coach of Danvers swimming and field hockey.", source: "Patch", url: "https://patch.com/massachusetts/danvers/longtime-danvers-high-coach-barbara-damon-dies" },
      { date: "2019", title: "How Jared Casey found swimming", blurb: "The story behind the program's record-setting swimmer.", source: "Salem News", url: "https://www.salemnews.com/sports/record-breaking-journey-how-danvers-swimmer-casey-found-his-passion/article_24502319-6c8e-5976-bec6-f69840524ac1.html" }
    ],
    photos: [
      { src: "images/action/on-the-board.jpg", caption: "On the diving board", credit: "@danversfalconsathletics" },
      { src: "images/action/stroke-for-stroke.jpg", caption: "Racing stroke for stroke", credit: "@danversfalconsathletics" },
      { src: "images/action/breaststroke.jpg", caption: "Swimming the breaststroke", credit: "@danversfalconsathletics" }
    ],
    seasonsLabel: "on file",
    recordsNote: "A season is listed by the year it ended, and blank cells are details not on file.",
    honorsNote: "Captains aren't on file for these seasons."
  }
};
