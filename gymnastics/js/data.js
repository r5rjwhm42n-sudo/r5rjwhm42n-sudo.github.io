/* =====================================================================
   DANVERS FALCONS GYMNASTICS — SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   No visible text says where information came from: no "per the Salem
   News", "according to MaxPreps" or "(X's schedule)" in summaries,
   notes or captions. Sources go only in a game's sources array.
   Anything set to null (or left as an empty list) is simply left off
   the site until it is known.

   A MEET on the schedule:
     id, date ("2026-12-18T19:30", Eastern time), opponent, mascot,
     home (true/false), league (true = NEC meet), site (the gym)
     result: "W" / "L" / "T" (null until it's held), us, them    team scores (128.45)
     results: [["Vault", "Gymnast Name", "1st", "9.4"], ...]     event, gymnast, place, score; adds up into the roster
     summary: a short recap    notes: ["bullet", ...]    sources: [{ label, url }]
     watch: the game's own stream page (an NFHS Network event, a Hudl broadcast) · watchNote: a line under
            its Watch button. It shows as Live stream before and Replay after; replay: (replayBy:) overrides.
     spotlight: { kicker, blurb, oppRecord } leads the home page and the hub banner for the week before
     tickets: { label, note, url } for a game sold online (the host school's GoFan event)

   A TEAM's videos (Media, Game Film; each played game's replay is added on its own):
     videos: [{ title, sub, season (the winter, as 2025–26), len: "Replay" or "Highlights", url, by }]

   A GYMNAST on the roster: { name, pos: ["All-around"], grade: "Sr.", captain: true }

   Sources: the school's team page (coaches, record, honors) and the
   Falcons athletics site (schedule).
   ===================================================================== */

const SPORT = {
  key: "gymnastics", name: "Gymnastics", season: "2026–27",
  game: "meet", games: "meets", players: "gymnasts", start: "Start Time",
  scoreWord: "Team score", lineTitle: "", periods: [], boxTitle: "Scores", markTitle: "Score",
  stats: [],
  ties: false, spanYears: true
};

const SCHOOL = {
  school: "Danvers High School", name: "Danvers Falcons", location: "Danvers, MA",
  conference: "Northeastern Conference", athletics: "https://www.danversfalconsathletics.com/"
};

const TEAMS = {
  varsity: {
    label: "Gymnastics",
    short: "Varsity",
    headCoach: "Jen Habeeb",
    heroTitle: "Delainy Murphy wins the all-around in home opener",
    preview: "The season opened Friday, Dec. 18 with a 131.15–128.1 loss at Beverly. In the home opener Sunday, Dec. 20, Masconomet won 135.45–128 and Delainy Murphy took the all-around with a 36.95. The Falcons are 0–2. Next is Hamilton-Wenham at Yellow Jackets on Sunday, Jan. 3.",
    stripTile: ["Home meets", 4, "Yellow Jackets Gymnastics"],
    scheduleNote: "The schedule can change. Home meets are at Yellow Jackets Gymnastics, 274 Newbury Street, Peabody.",
    links: { school: "https://danverspublicschools.org/dhs/athletics/gymnastics/", schedule: "https://www.arbiterlive.com/Teams?entityId=5538" },
    staff: [["Head coach", "Jen Habeeb", "2025–26 MIAA Gymnastics Coach of the Year"], ["Assistant coach", "Aimee Sinewitz"]],
    about: [
      "Danvers gymnastics is a varsity co-op: the Falcons practice and compete together with Lynnfield at the Yellow Jackets gym in Peabody. North Reading gymnasts were part of the team through 2022–23.",
      "The program has won Northeastern Conference championships in multiple seasons and often advances to sectional and state competition. The Falcons face Peabody, Salem, Masconomet and Winthrop, and the meet with Beverly is the most anticipated of the season.",
      "Teammates work together across town lines, which makes the team different from most at Danvers High."
    ],
    rosterNote: "The 2026–27 roster will be posted once the team is set.",
    schedule: [
      { id: 1, date: "2026-12-18T19:30", opponent: "Beverly", mascot: "Panthers", home: false, league: true, site: "Sterling YMCA, Beverly", result: "L", us: 128.1, them: 131.15,
        summary: "Beverly won the season opener 131.15–128.1 on its depth, with key second- and third-place finishes. Senior Delainy Murphy had the top all-around score of the meet (36.05) and won vault and bars, and eighth-grader Cali Wiley won beam. Marblehead also competed and scored 126.65.",
        results: [
          ["All-around", "Delainy Murphy", "1st", "36.05"],
          ["Vault", "Delainy Murphy", "1st", "9.55"],
          ["Bars", "Delainy Murphy", "1st", "8.9"],
          ["Beam", "Cali Wiley", "1st", "8.7"],
          ["Floor", "Cali Wiley", "2nd", "8.7"]
        ],
        notes: [],
        sources: [{ label: "Danvers Falcons results on X", url: "https://x.com/WeAreDanvers" }, { label: "Salem News roundup", url: "https://www.salemnews.com/sports/fridays-area-roundup-beverly-gymnasts-capture-two-opening-night-wins/article_1e006bb4-4c69-499c-9aed-b04e7eed5389.html" }] },
      { id: 2, date: "2026-12-20T12:00", opponent: "Masconomet", mascot: "Chieftains", home: true, league: true, site: "Yellow Jackets Gymnastics, Peabody", result: "L", us: 128, them: 135.45,
        summary: "Masconomet won the Falcons' home opener 135.45–128. Senior Delainy Murphy won the all-around with a 36.95, taking first on vault (9.4), tying for first on floor (9.3) and finishing second on bars (9.45) and beam (8.8).",
        results: [
          ["All-around", "Delainy Murphy", "1st", "36.95"],
          ["Vault", "Delainy Murphy", "1st", "9.4"],
          ["Bars", "Delainy Murphy", "2nd", "9.45"],
          ["Beam", "Delainy Murphy", "2nd", "8.8"],
          ["Floor", "Delainy Murphy", "1st (tie)", "9.3"]
        ],
        notes: [],
        sources: [{ label: "Danvers Falcons results on X", url: "https://x.com/WeAreDanvers/status/2134762513057108155" }] },
      { id: 3, date: "2027-01-03T14:00", opponent: "Hamilton-Wenham", mascot: "Generals", home: true, league: false, site: "Yellow Jackets Gymnastics, Peabody", result: null, notes: ["Hamilton-Wenham/Manchester Essex won both meetings last winter, 133.05–121.95 and 136.05–127.8", "Danvers has scored 128.1 and 128 in its first two meets this winter, higher than in either of those"] },
      { id: 4, date: "2027-01-16T17:30", opponent: "Winthrop", mascot: "Vikings", home: true, league: true, site: "Yellow Jackets Gymnastics, Peabody", result: null, notes: ["Winthrop beat Medford/Somerville 129–119 on Dec. 30"] },
      { id: 5, date: "2027-01-17T12:00", opponent: "Essex Tech", mascot: "Hawks", home: true, league: false, site: "Yellow Jackets Gymnastics, Peabody", result: null, notes: ["Essex Tech won last winter's meet 119.7–109.35"] },
      { id: 6, date: "2027-01-31T17:00", opponent: "Bishop Fenwick", mascot: "Crusaders", home: false, league: false, site: "Legends Gymnastics, North Andover", result: null }
    ],
    /* the school's 2026–27 roster on Arbiter Live (Dec. 3, 2026): Danvers gymnasts only */
    players: [
      { name: "Addison Burke", pos: [], grade: "8th gr.", captain: false },
      { name: "Sophia Capozzi", pos: [], grade: "8th gr.", captain: false },
      { name: "Sophia Catinazzo", pos: ["Vault", "Floor"], grade: "Sr.", captain: false },
      { name: "Lily Hines", pos: [], grade: "8th gr.", captain: false },
      { name: "Charlotte Kinney", pos: [], grade: "Fr.", captain: false },
      { name: "Delainy Murphy", pos: ["All-around"], grade: "Sr.", captain: false },
      { name: "Cali Wiley", pos: [], grade: "8th gr.", captain: false }
    ],
    pastIntro: "Each winter's meets and team scores, plus North sectional and state meet results.",
    past: [
      {
        season: "2025–26",
        record: "0–6",
        coach: "Jen Habeeb",
        allLeague: "Delainy Murphy",
        awards: "Jen Habeeb, MIAA Gymnastics Coach of the Year · Delainy Murphy, Boston Globe All-Scholastic honorable mention",
        games: [
          ["2025-12-21", 0, "Essex Tech", "", "L", 109.35, 119.7, ""],
          ["2025-12-28", 0, "Masconomet", "", "L", 122.45, 139.3, ""],
          ["2026-01-08", 0, "Hamilton-Wenham/Manchester Essex", "", "L", 121.95, 133.05, ""],
          ["2026-01-08", 0, "Marblehead/Swampscott", "", "L", 121.95, 123.5, ""],
          ["2026-01-12", 0, "Beverly", "", "L", 121.75, 132.4, "", "Delainy Murphy won the vault (9.15) and was second in the all-around (35.6) and on bars, beam and floor. Sophia Catinazzo tied for second on vault (9.0), and Maddy St. Pierre (bars) and Ollie Marshall (beam) were third."],
          ["2026-01-17", 1, "Hamilton-Wenham/Manchester Essex", "", "L", 127.8, 136.05, ""],
          ["2026-01-18", 0, "Bishop Fenwick", "", "L", 122.5, 123.15, ""],
          ["2026-02-02", 0, "Beverly", "", "L", 101.5, 133.55, ""],
          ["2026-02-07", 0, "Beverly and eight more teams", "NEC", null, null, null, "Multi-team meet"]
        ],
        photo: { src: "../images/teams/gymnastics.jpg", caption: "The 2025–26 Danvers gymnastics team. Photo: Danvers High School Athletics" },
        note: "A meet against two teams counts as two. The MIAA seeds the state tournament on the average of a team's four best scores: Danvers' was 123.68.",
        tiles: [["Record", "0–6", "Regular season"], ["Season high", "127.8", "vs. Hamilton-Wenham/Manchester Essex, Jan. 17"], ["MIAA seeding average", "123.68", "Average of the four best scores"]]
      },
      {
        season: "2024–25",
        record: "6–1",
        coach: "Jen Habeeb",
        post: "4th at the MIAA state meet (146.325)",
        captains: "Maddie Wescott, Camryn Donovan",
        allLeague: "Kaylee Wescott, Camryn Donovan, Callie Donovan, Sophia Catinazzo",
        awards: "Kaylee Wescott: NEC/CAL MVP, MIAA State Individuals all-around champion, Boston Globe All-Scholastic and team MVP · Camryn Donovan: Boston Globe All-Scholastic and the team's Unsung Hero Award",
        games: [
          ["2024-12-22", 1, "Masconomet", "", "L", 145.95, 147.35, ""],
          ["2025-01-05", 1, "Marblehead/Swampscott", "", "W", 141.6, 127.3, ""],
          ["2025-01-19", 1, "Bishop Fenwick", "", "W", 144.45, 119.95, ""],
          ["2025-01-19", 1, "Peabody", "", "W", 144.45, 64.7, ""],
          ["2025-01-30", 1, "Hamilton-Wenham/Manchester Essex", "", "W", 144.1, 133.65, ""],
          ["2025-02-07", 0, "Winthrop", "NEC", "W", null, null, "A win; no score on file"],
          ["2025-02-09", 1, "Essex Tech", "", "W", 148.4, 126.45, ""]
        ],
        note: "The season high, 148.4 against Essex Tech, was the best regular-season score of the winter.",
        keyPlayers: [
          { name: "Kaylee Wescott", note: "NEC/CAL MVP and Boston Globe All-Scholastic; won the MIAA State Individuals all-around." },
          { name: "Camryn Donovan", note: "Senior captain and Boston Globe All-Scholastic; 4th in the state all-around." },
          { name: "Maddie Wescott", note: "Senior captain, a captain for three winters." },
          { name: "Sophia Catinazzo", note: "NEC/CAL all-star as a sophomore." },
          { name: "Callie Donovan", note: "NEC/CAL all-star for the second straight winter." }
        ],
        tiles: [["Record", "6–1", "Regular season"], ["Season high", "148.4", "vs. Essex Tech, Feb. 9"]]
      },
      {
        season: "2023–24",
        games: [
          ["2023-12-27", 1, "Bishop Fenwick", "NEC", "W", 145.4, 127.5, ""],
          ["2024-01-06", 1, "Peabody", "NEC", null, null, null, "No score on file"],
          ["2024-01-15", 1, "Hamilton-Wenham", "NEC", "W", 145.95, 136.9, "A tri-meet with Masconomet"],
          ["2024-01-15", 1, "Masconomet", "NEC", "L", 145.95, 149.35, "A tri-meet with Hamilton-Wenham"],
          ["2024-01-21", 1, "Beverly", "NEC", "W", 143.45, 128.4, ""],
          ["2024-01-28", 0, "Marblehead", "NEC", "W", 146.05, 140.05, ""],
          ["2024-02-11", 0, "Essex Tech", "NEC", "W", 144.2, 118, ""]
        ],
        coach: "Jen Habeeb",
        post: "3rd at the MIAA state meet; 3rd at the North sectional (145.5)",
        captains: "Maddie Wescott",
        allLeague: "Kaylee Wescott, Camryn Donovan, Callie Donovan",
        awards: "Kaylee Wescott, North sectional all-around champion (38.725)",
        note: "",
        record: "5–1",
        keyPlayers: [
          { name: "Kaylee Wescott", note: "North sectional all-around champion (38.725) as a freshman." },
          { name: "Camryn Donovan", note: "NEC all-star on bars (9.525 average)." },
          { name: "Callie Donovan", note: "NEC all-star on vault (9.225 average)." },
          { name: "Maddie Wescott", note: "Team captain for the second straight winter." }
        ],
        tiles: [["Record", "5–1", "In meets with a score on file"], ["Season high", "146.05", "at Marblehead, Jan. 28"]]
      }
    ],
    historyIntro: "Six MIAA state championships, in 1984, 1986, three straight from 1996 to 1998, and 2005, plus North sectional titles in 2005 and 2010. The Danvers/Lynnfield co-op was back on the podium in 2023 and 2024, and Kaylee Wescott won the state all-around title in 2025.",
    banners: [
      { year: 2010, label: "North Sectional Champions" },
      { year: 2005, label: "State and North Sectional Champions" },
      { year: 1998, label: "MIAA State Champions" },
      { year: 1997, label: "MIAA State Champions" },
      { year: 1996, label: "MIAA State Champions" },
      { year: 1986, label: "MIAA State Champions" },
      { year: 1984, label: "MIAA State Champions" }
    ],
    necTitles: [1984, 1986, 1996, 1997, 1998, 2005],
    seasons: [
      [2026, 0, 6, 0, "Jen Habeeb", "", ""],
      [2025, 6, 1, 0, "Jen Habeeb", "", "4th at the MIAA state meet (146.325); 3rd at the North sectional (146.525)"],
      [2024, 5, 1, 0, "Jen Habeeb", "", "3rd at the MIAA state meet; 3rd at the North sectional (145.5)"],
      [2023, 4, 1, 0, "Jen Habeeb", "", "2nd at the MIAA state meet (148.15); 3rd at the North sectional (146.475)"],
      [2022, 2, 4, 0, "", "", ""],
      [2020, null, null, null, "", "", "9th at the North sectional (132.35)"],
      [2019, null, null, null, "", "", "9th at the North sectional (138.225)"],
      [2016, null, null, null, "", "", "12th at the North sectional (128.725)"],
      [2015, null, null, null, "", "", "8th at the MIAA state meet (136.975); 2nd at the North sectional (141.355, behind Andover's 142.325)"]
    ],
    honors: [
      { year: 2026, captains: "", allLeague: "Delainy Murphy", note: "Jen Habeeb: MIAA Gymnastics Coach of the Year. Delainy Murphy, Boston Globe All-Scholastic honorable mention" },
      {
        year: 2025,
        captains: "Maddie Wescott, Camryn Donovan",
        allLeague: "Kaylee Wescott (MVP), Camryn Donovan, Callie Donovan, Sophia Catinazzo",
        note: "Boston Globe All-Scholastics: Kaylee Wescott, all-around champion at the MIAA State Individuals, and Camryn Donovan. At the state team meet (March 1) Wescott was 2nd in the all-around (38.4), won vault (9.7) and tied for first on floor (9.65), and Donovan was 4th; at the North sectional Wescott won floor (9.875) and was 2nd in the all-around (38.275). Wescott was the Moynihan Lumber Student-Athlete of the Month for February"
      },
      { year: 2024, captains: "Maddie Wescott", allLeague: "Kaylee Wescott (all-around), Camryn Donovan (bars), Callie Donovan (vault)", note: "Kaylee Wescott, North sectional all-around (38.725) and beam (9.6) champion; Camryn Donovan 7th all-around and 4th on floor" },
      { year: 2023, captains: "Maddie Wescott", allLeague: "Maddie Wescott, Kaylee Wescott, Maddie Migliero, Camryn Donovan", note: "Salem News all-stars: Camryn Donovan, Maddie Migliero, Kaylee Wescott (team MVP as an eighth grader), Maddie Wescott. State meet: Wescott tied for 2nd in the all-around (38.6), Migliero 5th (36.75); North sectional: Wescott 3rd all-around and 1st on floor (9.8)" },
      { year: 2022, captains: "Allie Taylor", allLeague: "Maddie Wescott (all-around)", note: "A Danvers–North Reading co-op that season; Maddie Wescott competed at State Individuals as a freshman" },
      { year: 2020, captains: "", allLeague: "", note: "North sectional: Jessica Mandri 15th in the all-around and 7th on beam; Allie Taylor 16th" },
      { year: 2019, captains: "", allLeague: "", note: "North sectional: Jessica Mandri and Allie Taylor tied for 14th in the all-around (35.35). Salem News all-stars: Caroline Boucher, Jessica Mandri, Allie Taylor" },
      { year: 2016, captains: "", allLeague: "", note: "North sectional: Rachel Hill 11th in the all-around (34.625), Alyson Kelleher 17th" },
      { year: 2015, captains: "", allLeague: "", note: "State meet all-around: Jackie Veatch 13th (34.375), Julia Valenti 14th (34.35). North sectional: Danvers had the top floor score of the 13 teams (35.755); Julia Valenti 9th in the all-around (35.855) and Jackie Veatch 11th (35.425); Rachel Hill 4th on beam (9.175) and Veatch tied for 5th (9.1)" },
      { year: 2013, captains: "", allLeague: "", note: "NEC/CAL all-stars: Roni Levine, Emily McPherson, Jackie Veatch" },
      { year: 2012, captains: "", allLeague: "Roni Levine", note: "Roni Levine: Boston Globe All-Scholastic, team MVP for the second straight year and an NEC/CAL All-Star for the third; 5th in the all-around and 3rd on vault (9.5) at the North sectional" }
    ],
    legendsNote: "State champions, all-scholastics and members of the area's all-decade team.",
    legends: [
      {
        name: "Kaylee Wescott",
        role: "State all-around champion 2025 · NEC/CAL MVP",
        bio: "Tied for second in the state all-around as an eighth grader in 2023, won the North sectional all-around in 2024 and the MIAA State Individuals all-around in 2025. Wescott has committed to the University of Arizona.",
        tags: ["2025 state champion", "9.875 on floor", "Globe All-Scholastic"]
      },
      {
        name: "Roni Levine",
        role: "Class of 2013 · Globe All-Scholastic",
        bio: "Fifth in the all-around and third on vault, with a 9.5, at the 2012 North sectional. Levine averaged 36.875 in the all-around as a freshman, and was a Boston Globe All-Scholastic, the team MVP three times and a Salem News all-star four years running.",
        tags: ["All-Scholastic 2012", "3× team MVP", "All-decade team"]
      },
      {
        name: "Jackie Veatch",
        role: "Class of 2015",
        bio: "Tied for fifth on beam at the 2015 North sectional and 13th in the all-around at the state meet, as Danvers finished second in the North. Veatch was an NEC/CAL all-star four times, with a career-best 35.775 in the all-around, and made the area's all-decade team.",
        tags: ["13th in the state, 2015", "All-decade team"]
      },
      {
        name: "Julia Valenti",
        role: "Class of 2016",
        bio: "Ninth in the all-around at the 2015 North sectional and 14th at the state meet with a 34.35, one place behind Veatch. Valenti scored 36.65 in the all-around as a sophomore, and is also a member of the all-decade team.",
        tags: ["14th in the state, 2015", "All-decade team"]
      },
      {
        name: "Jessica Mandri",
        role: "Class of 2020",
        bio: "Placed in the top 15 in the all-around at the North sectional in both 2019 and 2020, with a seventh on beam as a senior. Mandri's bests were 36.1 in the all-around and 9.5 on vault, and Mandri made the all-decade team.",
        tags: ["2× top 15 in the North", "9.5 on vault", "All-decade team"]
      }
    ],
    milestones: [
      { year: "1984", text: "Danvers wins its first MIAA state gymnastics championship." },
      { year: "1986", text: "A second state title." },
      { year: "1996", text: "The first of three straight state championships, 1996 through 1998." },
      { year: "2005", text: "State champions for the sixth time, and North sectional champions too." },
      { year: "2010", text: "North sectional champions." },
      { year: "2015", text: "2nd at the North sectional and 8th at the MIAA state meet, led by Jackie Veatch and Julia Valenti, 13th and 14th in the state all-around." },
      { year: "2022", text: "Gymnasts from Danvers and North Reading compete as one team. Freshman Maddie Wescott is an NEC/CAL all-star in the all-around and competes at State Individuals." },
      { year: "2023", text: "Runners-up at the MIAA state meet, 0.45 behind Masconomet (148.6 to 148.15). Eighth grader Kaylee Wescott ties for 2nd in the all-around (38.6) and freshman Maddie Migliero is 5th." },
      { year: "2024", text: "Kaylee Wescott wins the North sectional all-around title as a freshman (38.725), and the Falcons place 3rd in the state." },
      {
        year: "2025",
        text: "A 6–1 regular season, with the only loss to Masconomet by 1.4 points. Kaylee Wescott is the NEC/CAL MVP and wins the MIAA State Individuals all-around; at the state meet she is 2nd in the all-around and Camryn Donovan 4th, and the team finishes 4th, 0.075 out of 3rd."
      }
    ],
    follow: [
      { kind: "Schedule", title: "Official schedule", text: "Every meet, time and change on the school's ArbiterLive page.", url: "https://www.arbiterlive.com/Teams?entityId=5538", go: "ArbiterLive" },
      { kind: "Instagram", title: "@dhs_gymnastics", text: "The team's own Instagram, Danvers Varsity Gymnastics: meet days, scores and photos.", url: "https://www.instagram.com/dhs_gymnastics/", go: "Instagram" },
      { kind: "School", title: "Team page", text: "Coaches, program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/gymnastics/", go: "danverspublicschools.org" },
      { kind: "Athletics", title: "Falcons Athletics", text: "The athletic department's site, with schedules for every level.", url: "https://www.danversfalconsathletics.com/", go: "danversfalconsathletics.com" },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [
      { date: "2026", title: "Jen Habeeb named MIAA Coach of the Year", blurb: "The MIAA names the Danvers coach its 2025–26 Gymnastics Coach of the Year, an award for character, leadership and community service.", url: "https://www.miaa.net/educational-athletics/pillars/coaches-education/coach-year", source: "MIAA" },
      { date: "2026", title: "Kaylee Wescott commits to Arizona", blurb: "The 2025 state all-around champion, a senior, commits to the University of Arizona gymnastics program.", url: "https://danversfalconsathletics.org/newsletter/#fall-signing-day", source: "Athletic Department newsletter" },
      { date: "2025", title: "Danvers takes fourth at the state meet", blurb: "Masconomet wins the team title.", source: "Salem News", url: "https://www.salemnews.com/sports/masco-wins-state-gymnastics-title-danvers-takes-fourth/article_b1e982f6-f6e9-11ef-b536-339281a8aa4e.html" },
      { date: "2025", title: "Wescott wins the state all-around title", blurb: "Kaylee Wescott is the individual champion as a sophomore.", source: "Salem News", url: "https://www.salemnews.com/sports/mondays-area-roundup-danvers-westcott-wins-state-individual-gymnastics-title/article_97361654-ed5c-11ef-8970-3fbea48797c5.html" },
      { date: "2025", title: "Wescott named Most Valuable Gymnast at the NEC meet", blurb: "The league meet's top honor.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-westcott-named-most-valuable-gymnast-at-nec-meet/article_fdf30f24-e694-11ef-9b09-7bf264f0428c.html" }
    ],
    photos: [
      { src: "images/action/on-the-beam.jpg", caption: "On the beam", credit: "@danversfalconsathletics" }
    ],
    historyNote: "Danvers didn't reach the state meet in 2017, 2018, 2019, 2022 or 2026. Meet by Meet has every Danvers gymnast's scores at the North sectional in 2015, 2016, 2019, 2020 and 2023 to 2025, and at the state meet in 2015, 2023 and 2025. The Record Book lists the best of them.",
    titlesLabel: "MIAA state championships",
    titlesShort: "State titles",
    titleYear: "State title year",
    seasonsLabel: "on file",
    recordsNote: "A season is listed by the year it ended.",
    honorsNote: "",
    champions: [["2025", "Kaylee Wescott", "MIAA State Individuals all-around champion"], ["2025", "Kaylee Wescott", "Vault champion at the MIAA state meet (9.7)"], ["2024", "Kaylee Wescott", "MIAA North sectional all-around champion (38.725)"]]
  }
};
