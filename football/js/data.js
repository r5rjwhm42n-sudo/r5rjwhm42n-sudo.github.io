/* =====================================================================
   DANVERS FALCONS FOOTBALL — SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   Anything set to null (or left as an empty list) is simply left
   off the site until it is known.
   ===================================================================== */

const HUDL_TEAM = "https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school/team/33811";
const REPLAY = HUDL_TEAM + "/boys-varsity-football/watch?b=";   // full-game livestream replays on Hudl

const TEAM = {
  school: "Danvers High School",
  name: "Danvers Falcons",
  season: 2026,
  location: "Danvers, MA",
  conference: "Northeastern Conference",
  division: "MIAA Division 4",
  ranking: "No. 3 in the MIAA Division 4 power rankings (Oct. 30)",   // null hides it
  /* MIAA state tournament bracket: null until the MIAA posts it (Sun., Nov. 1, 1 p.m.) at
     https://www.miaa.net/miaa-football-2026-division-4-state-tournament
     Then fill it in from that page and the hub's State Tournament section draws it:
       url:   that bracket page
       seeds: every team in seed order, No. 1 first, as the page's SEEDS line lists them
       games: one entry per game, named by the two seeds in it, with the score in the same order:
              { seeds: [3, 14], score: [28, 7], date: "2026-11-06T19:00", site: "Morse Field, Danvers" }
              note: "OT", "2OT" or "PKs 4–3" (optional) · winner: the winning seed, only when the score is tied
     Add each game once it's set (date and site) and its score once it's played. */
  bracket: {
    url: "https://www.miaa.net/miaa-football-2026-division-4-state-tournament",
    seeds: ["Scituate", "Tewksbury Memorial", "Danvers", "Duxbury", "Walpole", "Tantasqua Regional",
            "Shepherd Hill Regional", "Grafton", "South High Community", "Canton", "Wayland",
            "Westfield", "Nashoba Regional", "Bedford", "Wakefield Memorial", "Ashland"],
    games: [
      { seeds: [1, 16], score: [21, 0], date: "2026-11-05T18:00", site: "Scituate High School, Scituate" },
      { seeds: [8, 9], score: [17, 12], date: "2026-11-06T18:00", site: "Grafton High School, Grafton" },
      { seeds: [4, 13], score: [35, 0], date: "2026-11-05T19:00", site: "Duxbury High School, Duxbury" },
      { seeds: [5, 12], score: [48, 18], date: "2026-11-06T18:30", site: "Walpole High School, Walpole" },
      { seeds: [2, 15], score: [35, 7], date: "2026-11-06T19:00", site: "Doucette Stadium, Tewksbury" },
      { seeds: [7, 10], score: [22, 0], date: "2026-11-06T19:00", site: "Shepherd Hill Regional High School, Dudley" },
      { seeds: [3, 14], score: [30, 27], date: "2026-11-06T18:30", site: "Morse Field, Danvers" },
      { seeds: [6, 11], score: [27, 21], date: "2026-11-06T19:00", site: "Tantasqua Regional High School, Sturbridge" },
      { seeds: [1, 8], score: [49, 7], date: "2026-11-13T19:00", site: "Scituate High School, Scituate" },
      { seeds: [4, 5], score: [13, 14], date: "2026-11-13T19:00", site: "Duxbury High School, Duxbury" },
      { seeds: [2, 7], score: [49, 14], date: "2026-11-13T19:00", site: "Doucette Stadium, Tewksbury" },
      { seeds: [3, 6], score: [40, 35], date: "2026-11-13T18:30", site: "Morse Field, Danvers" },
      { seeds: [1, 5], score: [28, 29], date: "2026-11-20T18:30", site: "Bridgewater-Raynham Regional High School, Bridgewater" },
      { seeds: [2, 3], score: [28, 7], date: "2026-11-20T18:00", site: "Burlington High School, Burlington" },
      { seeds: [2, 5], date: "2026-12-06T15:00", site: "Alumni Stadium, Boston College" }
    ]
  },
  headCoach: "Ryan Nolan",
  assistants: ["Bryan Ibbitson", "Jon Babula", "Angel Adamas", "Tom Walfield", "Kyle Brennan",
               "Andrew Barton", "Sean Dunn", "Jeff Smith", "Tom Ladd"],
  stadium: "Dr. Deering Stadium",
  address: "60 Cabot Road, Danvers, MA 01923",
  /* Home games are sold on GoFan (the Falcon Pass there covers every home game).
     Shows a Tickets button next to Add to calendar; set to null to hide it. */
  tickets: { label: "Buy tickets", note: "Tickets on GoFan", url: "https://gofan.co/app/school/MA14553" },
  links: {
    hudl: HUDL_TEAM + "/boys-varsity-football",
    hudlVideo: HUDL_TEAM + "/video",
    athletics: "https://www.danversfalconsathletics.com/",
    maxpreps: "https://www.maxpreps.com/ma/danvers/danvers-falcons/football/"
  }
};

const HOME_FIELD = "Morse Field at Dr. Deering Stadium, Danvers";

/* ---------------------------------------------------------------------
   SCHEDULE
   result: "W" | "L" | null (null = not played yet)
   cancelled: true marks a game that was called off (kept on the schedule,
              shown as "Cancelled", left out of the record and countdown)
   us / them: final score        home: true | false
   quarters: { us:[q1,q2,q3,q4], them:[...] }  (optional)
   half: [us, them] halftime score, used when quarters aren't published
   scoring: list of scoring plays (optional; q "—" = quarter not published)
   performers: top performers    notes: short bullet points
   postseason: true for an MIAA state tournament game; round names it ("Round of 16",
               "Quarterfinals", "Semifinals", "State final") and it is listed as
               "MIAA <round>" instead of NEC / Non-league
   dateTbd:  true until the MIAA sets the day: date then only places the game in the
             list and dates (the round's days, e.g. "Nov 6–7") is shown instead
   timeTbd:  true when the day is set but the kickoff time isn't
   neutral:  true for a game at a neutral site (state semifinals and finals): shown as
             "vs" and "Neutral" instead of home or away
   --------------------------------------------------------------------- */
const SCHEDULE = [
  {
    id: 1, date: "2026-09-10T18:30", opponent: "Concord-Carlisle", mascot: "Patriots",
    home: true, league: false, site: HOME_FIELD,
    result: "W", us: 16, them: 0,
    quarters: { us: [0, 7, 3, 6], them: [0, 0, 0, 0] },
    summary: "Three Falcons ran for 100-plus yards and the defense never let Concord-Carlisle run a play in Danvers territory. Danvers rolled up 382 yards, 353 of them on the ground, and allowed no first downs and just 15 yards of offense in the season opener.",
    scoring: [
      { q: "2nd", play: "Zach Fultz 23 run (Colby Medeiros kick)", score: "7–0" },
      { q: "3rd", play: "Colby Medeiros 19 field goal", score: "10–0" },
      { q: "4th", play: "Evan Kaciqi 1 run (kick blocked)", score: "16–0" }
    ],
    performers: [
      { name: "Zach Fultz", line: "14 carries, 121 yds, TD" },
      { name: "Evan Kaciqi", line: "21 carries, 114 yds, TD" },
      { name: "Jack Houston", line: "16 carries, 106 yds" },
      { name: "Nate Wise", line: "2-of-4 passing, 29 yds" }
    ],
    notes: [
      "Concord-Carlisle: 0 first downs, 15 total yards, 6 rushing",
      "Danvers had the ball for more than 33 of the 48 minutes",
      "Offensive line: McGloin (LT), Travers (LG), Maylor (C), Kinney (RG), Haskell (RT)"
    ],
    sources: [
      { label: "Salem News recap", url: "https://www.salemnews.com/sports/trio-of-100-yard-runners-dominant-defense-propel-danvers-to-season-opening-win/article_d2a33c47-f2a5-4bca-b56d-0f0ed3b1b565.html" },
      { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/football/game/concord-carlisle-vs-danvers/9-10-2026/?c=8b2fa199-c0f7-480b-90f5-b59095f1dcef" },
      { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=MQH2xTfdNwE" }
    ]
  },
  {
    id: 2, date: "2026-09-18T19:00", opponent: "Melrose", mascot: "Red Raiders",
    home: false, league: false, site: "Fred Green Memorial Stadium, Melrose",
    result: "W", us: 17, them: 7,
    quarters: { us: [7, 7, 3, 0], them: [0, 7, 0, 0] },
    summary: "Zach Fultz scored on the opening drive and again with three seconds left in the half, after Melrose had tied it 7–7, and Colby Medeiros added a 35-yard field goal in the third quarter. The defense held Melrose to 136 yards.",
    scoring: [
      { q: "1st", play: "Zach Fultz 1 run, on the opening drive", score: "7–0" },
      { q: "2nd · 3:57", play: "Melrose touchdown", score: "7–7" },
      { q: "2nd · 0:03", play: "Zach Fultz 2 run", score: "14–7" },
      { q: "3rd", play: "Colby Medeiros 35 field goal", score: "17–7" }
    ],
    performers: [
      { name: "Jack Houston", line: "79 rushing yds · 2 catches, 45 yds" },
      { name: "Zach Fultz", line: "56 rushing yds, 2 TD" },
      { name: "Colby Medeiros", line: "35-yd FG · onside kick to open the 2nd half" },
      { name: "Juan Martinez", line: "Recovered the onside kick" },
      { name: "Nick Xerras", line: "Blocked punt (4th quarter)" }
    ],
    notes: ["Melrose held to 136 yards, 3.7 per play"],
    sources: [
      { label: "Full-game replay on Melrose High TV (YouTube)", url: "https://www.youtube.com/watch?v=POVpm-NKl6Q" },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2101111710316695852" },
      { label: "Salem News roundup", url: "https://www.salemnews.com/sports/friday-football-roundup-danvers-st-johns-prep-earn-big-road-wins/article_4d9c0799-dc34-4429-8822-55c36ca84e8d.html" },
      { label: "MaxPreps recap", url: "https://www.maxpreps.com/news/uySKp6oB8EOg49Tp-axluw/football-recap-danvers-handles-melrose.htm" }
    ]
  },
  {
    id: 3, date: "2026-09-25T18:00", opponent: "Reading", mascot: "Rockets",
    home: false, league: false, site: "Hollingsworth Field, Reading",
    result: "W", us: 37, them: 20,
    quarters: { us: [0, 10, 13, 14], them: [8, 6, 0, 6] },
    scoring: [
      { q: "1st", play: "Reading: Dom Pate 5 run (Dom Pate run)", score: "0–8" },
      { q: "2nd", play: "Zach Fultz 5 run (Colby Medeiros kick)", score: "7–8" },
      { q: "2nd", play: "Colby Medeiros 36 field goal", score: "10–8" },
      { q: "2nd", play: "Reading: Dom Pate 11 run (kick blocked)", score: "10–14" },
      { q: "3rd", play: "Zach Fultz 30 run (Colby Medeiros kick)", score: "17–14" },
      { q: "3rd", play: "Jack Houston 12 run (kick failed)", score: "23–14" },
      { q: "4th", play: "Reading: Kobe Johnson 7 run (rush failed)", score: "23–20" },
      { q: "4th", play: "Zach Fultz 6 run (Colby Medeiros kick)", score: "30–20" },
      { q: "4th", play: "Jack Houston 13 run (Colby Medeiros kick)", score: "37–20" }
    ],
    summary: "Danvers trailed 8–0 after a quarter and 14–10 at halftime, then outscored Reading 27–6 after the break. The ground game produced five rushing touchdowns: Jack Houston and Zach Fultz both cleared 100 yards, and Colby Medeiros added a 36-yard field goal and an interception in a non-league road win.",
    performers: [
      { name: "Jack Houston", line: "22 carries, 136 yds, 2 TD · interception" },
      { name: "Zach Fultz", line: "19 carries, 101 yds, 3 TD · 1 catch, 7 yds" },
      { name: "Colby Medeiros", line: "36-yd FG · 4 extra points · interception" },
      { name: "Nick Xerras", line: "Recovered a bad snap" }
    ],
    notes: [
      "The defense forced five turnovers, and Jack Houston's interception set up the first touchdown",
      "First time trailing at halftime this season",
      "Danvers went ahead 10–8 late in the second quarter before Reading retook the lead",
      "Reading's touchdown early in the fourth (conversion failed) cut it to 23–20, and Danvers answered to lead 30–20 with nine minutes left"
    ],
    sources: [
      { label: "Full-game replay on RCTV (YouTube)", url: "https://www.youtube.com/watch?v=u0Un_Jc0xd4" },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2103629294874309060" },
      { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/football/game/danvers-vs-reading-memorial/9-25-2026/?c=f11d41e9-7f18-40d5-bd55-eef839236282" },
      { label: "Boston Globe roundup", url: "https://www.bostonglobe.com/2026/09/25/sports/miaa-high-school-football-scores-week-3/" },
      { label: "Salem News recap", url: "https://www.cnhi.com/rss_feed/unbeaten-danvers-feasts-on-turnovers-to-top-reading/" },
      { label: "MaxPreps recap", url: "https://www.maxpreps.com/news/jNgJBQqC9kmjtMIKO3zvCQ/football-recap-higher-ranked-danvers-takes-care-of-reading-memorial.htm" }
    ]
  },
  {
    id: 4, date: "2026-10-03T11:00", opponent: "Marblehead", mascot: "Magicians",
    home: true, league: true, site: HOME_FIELD, result: null,
    cancelled: true,   // set to false and fix the date if the game is ever rescheduled
    notes: [
      "Moved from Friday night to Saturday morning, then cancelled after the death of Marblehead captain Owen Coyne.",
      "The game is not expected to be made up and does not count toward the record."
    ],
    sources: [
      { label: "Salem News", url: "https://www.salemnews.com/sports/danvers-marblehead-varsity-football-game-cancelled-this-weekend/article_f5c72aa8-6eed-486b-bc81-3b114a27df1b.html" }
    ]
  },
  {
    id: 5, date: "2026-10-09T18:30", opponent: "Beverly", mascot: "Panthers",
    home: true, league: true, site: HOME_FIELD,
    result: "W", us: 38, them: 0,
    quarters: null, quarters: { us: [7, 17, 14, 0], them: [0, 0, 0, 0] },
    summary: "In new all-black uniforms, Danvers debuted a shotgun double wing. Captain Nate Wise threw for a career-high 120 yards and two touchdowns, both to Jack Houston, and the defense forced three fumbles and held Beverly to 38 yards.",
    scoring: [
      { q: "1st", play: "Zach Fultz 2 run (Colby Medeiros kick)", score: "7–0" },
      { q: "2nd", play: "Zach Fultz 1 run (Colby Medeiros kick)", score: "14–0" },
      { q: "2nd", play: "Jack Houston 15 pass from Nate Wise (Colby Medeiros kick)", score: "21–0" },
      { q: "2nd", play: "Colby Medeiros 40 field goal as the half ended", score: "24–0" },
      { q: "3rd", play: "Jack Houston 11 pass from Nate Wise (Colby Medeiros kick)", score: "31–0" },
      { q: "3rd", play: "Matt Nikiforov 1 run (Colby Medeiros kick)", score: "38–0" }
    ],
    performers: [
      { name: "Nate Wise", line: "120 passing yds (career high), 2 TD" },
      { name: "Jack Houston", line: "TD catches of 15 and 11 yards" },
      { name: "Zach Fultz", line: "125 rushing yds, 2 TD" },
      { name: "Matt Nikiforov", line: "1-yd TD run, his first career touchdown" },
      { name: "Colby Medeiros", line: "40-yd FG on the last play of the half · 5 extra points" },
      { name: "DeDominicis, Capece, Mimo", line: "One fumble recovery each" }
    ],
    notes: [
      "Beverly: 5 first downs (3 by penalty) and 38 total yards",
      "243 rushing yards as a team",
      "Danvers led 7–0 after one quarter and 14–0 with 2:40 left in the half before scoring 10 more points by halftime",
      "First game in 14 days, after the Marblehead cancellation",
      "91st meeting. Beverly leads the series 60–29–2, but Danvers has won nine of the meetings since 2015"
    ],
    sources: [
      { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=oPuOQaoCMaw" },
      { label: "Salem News recap", url: "https://www.salemnews.com/sports/back-in-black-danvers-opens-up-its-offense-rolls-all-over-beverly/article_f184c7c4-6046-4bb5-a29d-ffe49f8eb165.html" },
      { label: "Boston Globe roundup", url: "https://www.bostonglobe.com/2026/10/09/sports/miaa-high-school-football-roundup-october-9/" },
      { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/football/game/beverly-vs-danvers/10-9-2026/?c=29748a55-fb2f-41c1-873a-84a48f00c882" }
    ]
  },
  {
    id: 6, date: "2026-10-16T18:30", opponent: "Masconomet", mascot: "Chieftains",
    home: false, league: true, site: "Masconomet Regional, Boxford",
    result: "W", us: 35, them: 0,
    quarters: { us: [14, 14, 0, 7], them: [0, 0, 0, 0] },
    summary: "Danvers scored four times in the first half, piled up 399 yards and shut out the defending NEC champions in the rain. Zach Fultz ran for 179 yards, and the defense turned Masconomet away twice deep in Danvers territory.",
    scoring: [
      { q: "1st", play: "Jack Houston 2 run", score: null },
      { q: "1st half", play: "Zach Fultz 1 run", score: null },
      { q: "1st half", play: "Zach Fultz 4 run", score: null },
      { q: "1st half", play: "Jack Houston 11 pass from Nate Wise", score: "28–0 at half" },
      { q: "4th", play: "Evan Kaciqi 25 run", score: "35–0" }
    ],
    performers: [
      { name: "Zach Fultz", line: "15 carries, 179 yds, 2 TD" },
      { name: "Evan Kaciqi", line: "12 carries, 111 yds, TD" },
      { name: "Jack Houston", line: "59 rushing yds, rushing TD and receiving TD" },
      { name: "Nate Wise", line: "5-of-6 passing, 43 yds, TD" },
      { name: "Colby Medeiros", line: "5-for-5 on extra points" },
      { name: "Alexander Mimo", line: "Fumble recovery on 4th-and-goal at the 7" }
    ],
    notes: [
      "Third shutout in five games; 27 points allowed all season",
      "Ranked No. 17 in the Boston Globe Top 20 going in",
      "First win over Masconomet since 2023 (Danvers is 4–7 all-time in the series)"
    ],
    sources: [
      { label: "Salem News recap", url: "https://www.salemnews.com/sports/defense-continues-to-dominate-for-danvers-while-offense-kicks-into-gear-in-shutout-over-masco/article_575aac00-4d6e-4d9b-8891-26367b290445.html" },
      { label: "Danvers Falcons live updates on X", url: "https://x.com/WeAreDanvers/status/2111236801679511760" },
      { label: "Boston Globe roundup", url: "https://www.bostonglobe.com/2026/10/16/sports/miaa-high-school-football-october-16-roundup/" },
      { label: "MaxPreps recap", url: "https://www.maxpreps.com/news/FoPI_SuzhEqh08J-rgB0Sw/football-recap-danvers-skates-past-masconomet-regional-with-ease.htm" }
    ]
  },
  {
    id: 7, date: "2026-10-23T18:30", opponent: "Salem", mascot: "Witches",
    home: true, league: false, site: HOME_FIELD,
    result: "W", us: 41, them: 0,
    quarters: { us: [21, 14, 6, 0], them: [0, 0, 0, 0] },
    summary: "Danvers celebrated Senior Night with its third straight shutout. Jack Houston scored three touchdowns, a 32-yard run and two catches from Nate Wise, Wise ran one in from a yard out, and captain Nick Xerras returned an interception 41 yards for another as the Falcons built a 14–0 lead in the first quarter and a 35–0 lead at halftime.",
    scoring: [
      { q: "1st", play: "Jack Houston 15 pass from Nate Wise", score: "7–0" },
      { q: "1st", play: "Nate Wise 1 run", score: "14–0" },
      { q: "1st", play: "Nick Xerras 41 interception return", score: "21–0" },
      { q: "2nd", play: "Jack Houston 32 run", score: "28–0" },
      { q: "2nd", play: "Jack Houston 14 pass from Nate Wise", score: "35–0" },
      { q: "3rd", play: "Danvers touchdown (the scorer isn't in the published box score)", score: "41–0" }
    ],
    performers: [
      { name: "Jack Houston", line: "187 yards of offense · 32-yd TD run · 2 TD catches" },
      { name: "Nate Wise", line: "2 TD passes to Houston · 1-yd TD run" },
      { name: "Nick Xerras", line: "41-yard interception return for a TD" },
      { name: "Julian Capece", line: "Held Jeremiah Barahona, Salem's all-time leading receiver, to 26 yards" }
    ],
    notes: [
      "Senior Night at Deering Stadium",
      "Third straight shutout and fourth in six games; 27 points allowed all season"
    ],
    sources: [
      { label: "Salem News recap", url: "https://www.salemnews.com/sports/unbeaten-danvers-football-pitches-third-straight-shutout-hammers-salem/article_c6f8caf9-e058-4b62-8e4b-de3e94a209ac.html" },
      { label: "Boston Globe roundup", url: "https://www.bostonglobe.com/2026/10/23/sports/eastern-mass-football-st-johns-shrewsbury/" },
      { label: "Globe football notebook on Danvers", url: "https://www.bostonglobe.com/2026/10/26/sports/high-school-football-danvers/" },
      { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=cmhsONsWyNk" },
      { label: "Danvers Falcons final score on X", url: "https://x.com/WeAreDanvers/status/2113792959753900212" },
      { label: "Danvers Falcons halftime update on X", url: "https://x.com/WeAreDanvers/status/2113776620670517517" },
      { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/football/game/danvers-vs-salem/10-23-2026/?c=26259630-cdea-40b0-ba76-b8203791a81c" }
    ]
  },
  { id: 8, date: "2026-10-30T19:00", opponent: "Peabody", mascot: "Tanners", home: false, league: true, site: "Peabody Veterans Memorial Stadium",
    result: "W", us: 17, them: 14,
    quarters: { us: [7, 3, 7, 0], them: [0, 7, 7, 0] },
    summary: "Danvers clinched the NEC Dunn Division title and a perfect 7–0 regular season. Zach Fultz scored on the opening drive, Peabody went ahead 14–10 on Drake Dixon's 3-yard run late in the third quarter, and four minutes later senior Colby Medeiros returned a punt 66 yards for his first varsity touchdown. The defense held the Tanners scoreless the rest of the way, with senior captain Nick Xerras stopping two fourth-down tries in the final quarter.",
    scoring: [
      { q: "1st", play: "Zach Fultz 4 run, on the opening drive (Colby Medeiros kick)", score: "7–0" },
      { q: "2nd", play: "Colby Medeiros 30 field goal", score: null },
      { q: "2nd", play: "Peabody: Dominik Mercier pass to Mark Mendonca", score: null },
      { q: "3rd · 5:35", play: "Peabody: Drake Dixon 3 run", score: "10–14" },
      { q: "3rd", play: "Colby Medeiros 66 punt return (Medeiros kick)", score: "17–14" }
    ],
    performers: [
      { name: "Colby Medeiros", line: "66-yd punt return TD (his first varsity TD) · 30-yd FG · 2 extra points" },
      { name: "Zach Fultz", line: "14 carries, 96 yds, 4-yd TD run on the opening drive" },
      { name: "Jack Houston", line: "15 carries, 68 yds · 1 catch, 8 yds" },
      { name: "Nick Xerras", line: "Two fourth-down stops in the 4th: a sack with 7:06 left and a tipped pass at the line with 2:01 left" }
    ],
    tag: "NEC Title Game",
    /* spotlight: a big-game banner across the top of the hub and the football home page.
       It shows for the week before the game and for two days after the final (until:
       "2026-11-19T23:59" keeps a big result up longer). The background is the first
       photo in PHOTOS below. */
    spotlight: {
      kicker: "NEC Title Game",
      blurb: "A Danvers win clinches the Northeastern Conference title, the program's first since 2019.",
      oppRecord: "6–2",   // Peabody's record after the game
      watch: "https://www.youtube.com/watch?v=JtIVvNMIin8",   // Peabody TV's YouTube broadcast
      tickets: { label: "Tickets", note: "Peabody sells tickets on GoFan", url: "https://gofan.co/" },
      won: "NEC Dunn Division Champions",
      lost: "Final"
    },
    notes: [
      "Clinched the NEC Dunn Division title, 3–0 in league play",
      "A perfect 7–0 regular season",
      "Peabody's only lead, 14–10, lasted about four minutes",
      "Peabody coach Mark Bettencourt: \"Offense and defense didn't decide this game, it happened on special teams with the punt return.\"",
      "Danvers came in No. 17 in the Boston Globe Top 20; Peabody came in 6–1"
    ],
    sources: [
      { label: "Full-game replay on Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=JtIVvNMIin8" },
      { label: "Salem News recap", url: "https://www.salemnews.com/sports/danvers-holds-off-peabody-in-classic-to-claim-nec-title/article_efb3db10-eee2-4c34-8635-bde6dac40ffa.html" },
      { label: "Boston Globe game story", url: "https://www.bostonglobe.com/2026/10/30/sports/danvers-peabody-football/" },
      { label: "Daily Item game story", url: "https://itemlive.com/2026/10/30/peabody-comes-up-short-against-unbeaten-danvers/" },
      { label: "New England Football Journal", url: "https://nefootballjournal.com/danvers-17-peabody-14-falcons-defense-holds-on-against-tanners/" },
      { label: "MaxPreps recap", url: "https://www.maxpreps.com/news/zjHXfVc68k2APXOq1YAq7g/football-recap-danvers-edges-past-peabody-veterans-memorial.htm" }
    ] },
  { id: 10, date: "2026-11-06T18:30", opponent: "Bedford", mascot: "Buccaneers",
    home: true, league: false, postseason: true, round: "Round of 16", site: HOME_FIELD,
    result: "W", us: 30, them: 27,
    quarters: { us: [0, 22, 0, 8], them: [7, 12, 0, 8] },
    summary: "No. 3 Danvers held off No. 14 Bedford 30–27 in a downpour at Deering Stadium in the MIAA Division 4 Round of 16. Bedford led 7–0 after a quarter, Danvers scored 22 points in the second to lead 22–19 at halftime, and Bedford went back in front 27–22 with 7:30 left. The Falcons answered with a touchdown pass to Jack Houston and a two-point conversion to retake the lead with under five minutes to play. Zach Fultz ran for 137 yards and three touchdowns and scored 22 points as Danvers stayed unbeaten at 8–0.",
    scoring: [
      { q: "1st", play: "Bedford: Nick Brecher 15 pass from Sylar Pimentel (Max Mezheritskiy kick)", score: "0–7" },
      { q: "2nd", play: "Zach Fultz 14 run (Colby Medeiros kick)", score: "7–7" },
      { q: "2nd", play: "Zach Fultz 1 run (Colby Medeiros kick)", score: "14–7" },
      { q: "2nd", play: "Bedford: Sylar Pimentel 1 run (kick failed)", score: "14–13" },
      { q: "2nd", play: "Bedford: Athos Quaglioz 23 pass from Sylar Pimentel (kick failed)", score: "14–19" },
      { q: "2nd", play: "Zach Fultz 3 run (two-point run)", score: "22–19" },
      { q: "4th · 7:30", play: "Bedford: Sylar Pimentel 1 run (two-point conversion)", score: "22–27" },
      { q: "4th", play: "Jack Houston 18 pass from Nate Wise (Zach Fultz run), with under five minutes left", score: "30–27" }
    ],
    performers: [
      { name: "Zach Fultz", line: "137 rushing yds, 3 TD (all in the 2nd quarter), 22 points" },
      { name: "Jack Houston", line: "Go-ahead TD catch in the 4th quarter" }
    ],
    tag: "State Tournament",
    spotlight: {
      kicker: "Division 4 Round of 16",
      blurb: "No. 3 Danvers opens the MIAA Division 4 state tournament at home against No. 14 Bedford. A win sends the Falcons to the quarterfinals.",
      oppRecord: "5–4",   // Bedford's record after the game
      watch: "https://www.youtube.com/watch?v=-Vyq5snBILM",   // DCAT's YouTube stream (the Hudl livestream replay was taken down)
      tickets: { label: "Tickets", note: "Tickets on GoFan", url: "https://gofan.co/app/school/MA14553" },
      won: "On to the Quarterfinals",
      lost: "Final"
    },
    notes: ["A 30–27 win in the MIAA Division 4 Round of 16 keeps Danvers unbeaten at 8–0", "Bedford's 27 points were the most Danvers allowed this season", "Bedford came in 5–3 on a two-game win streak: 55–30 over Wayland and 44–34 over Acton-Boxborough", "Danvers came in No. 16 in the Globe Top 20 (Nov. 2)", "Danvers hosts No. 6 Tantasqua Regional, a 27–21 winner over No. 11 Wayland, in the quarterfinals on Fri., Nov. 13", "Zach Fultz was named one of the Boston Globe's players of the week"],
    sources: [
      { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=-Vyq5snBILM" },
      { label: "MaxPreps box score", url: "https://www.maxpreps.com/ma/football/game/bedford-vs-danvers/11-6-2026/?c=48b36cbd-abb6-4f44-9163-fe865e696ac7" },
      { label: "Danvers Falcons final score on X", url: "https://x.com/WeAreDanvers/status/2118892918195007890" },
      { label: "Danvers Falcons fourth-quarter updates on X", url: "https://x.com/WeAreDanvers/status/2118884101331566614" },
      { label: "Salem News recap", url: "https://www.salemnews.com/sports/fultzs-3-tds-late-scoring-pass-to-houston-help-unbeaten-danvers-fend-off-bedford-in/article_9ee03880-4780-4181-a35d-141cf63aa4b2.html" },
      { label: "Boston Globe roundup", url: "https://www.bostonglobe.com/2026/11/06/sports/miaa-playoff-football-scores-recaps/" },
      { label: "MIAA Division 4 bracket", url: "https://www.miaa.net/miaa-football-2026-division-4-state-tournament" },
      { label: "Bedford's last game (MaxPreps)", url: "https://www.maxpreps.com/news/dfoe0HM3N0uRjdKP0slKdg/football-recap-bedford-handles-acton-boxborough.htm" },
      { label: "Globe Top 20, Nov. 2", url: "https://www.bostonglobe.com/2026/11/02/sports/eastern-mass-football-and-globe-top-20/" },
      { label: "Globe playoff preview", url: "https://www.bostonglobe.com/2026/11/01/sports/miaa-football-playoff-preview/" },
      { label: "Globe players of the week, Nov. 9", url: "https://www.bostonglobe.com/2026/11/09/sports/eastern-mass-high-school-football-players-of-the-week/" }
    ] },
  { id: 11, date: "2026-11-13T18:30", opponent: "Tantasqua", mascot: "Warriors",
    home: true, league: false, postseason: true, round: "Quarterfinals", site: HOME_FIELD,
    result: "W", us: 40, them: 35,
    spotlight: {
      kicker: "Division 4 Quarterfinal",
      blurb: "No. 3 Danvers hosts No. 6 Tantasqua Regional in the MIAA Division 4 quarterfinals. A win sends the Falcons to the semifinals.",
      oppRecord: "7–3",   // Tantasqua's record after the game
      won: "On to the Semifinals",
      lost: "Final"
    },
    summary: "Danvers won a wild MIAA Division 4 quarterfinal 40–35 over No. 6 Tantasqua Regional at Deering Stadium, and the unbeaten Falcons are one win from the first state final in school history. Nate Wise hit Zach Fultz for a 53-yard touchdown with 38 seconds left to win it, and Jack Houston intercepted a Tantasqua pass on the final play to seal it. Houston scored three touchdowns, Fultz ran for 161 yards, and Wise went 5-for-5 for 110 yards and three touchdown passes.",
    quarters: { us: [7, 14, 0, 19], them: [7, 7, 7, 14] },
    scoringNote: "Danvers trailed 35–34 before the winning catch. The order of the other 4th-quarter touchdowns isn't confirmed, so their running scores are blank.",
    scoring: [
      { q: "1st", play: "Tantasqua: Jonathan Solari 22 pass (kick good)", score: "0–7" },
      { q: "1st", play: "Jack Houston 23 run (Colby Medeiros kick)", score: "7–7" },
      { q: "2nd", play: "Jack Houston 11 run (Colby Medeiros kick)", score: "14–7" },
      { q: "2nd", play: "Tantasqua: Sean Allen 2 run (kick good)", score: "14–14" },
      { q: "2nd", play: "Nate Wise 1 run (Colby Medeiros kick)", score: "21–14" },
      { q: "3rd", play: "Tantasqua: Sean Allen 2 run (kick good)", score: "21–21" },
      { q: "4th", play: "Tim Nikiforov 8 pass from Nate Wise (Colby Medeiros kick)", score: null },
      { q: "4th", play: "Jack Houston 22 pass from Nate Wise (conversion failed)", score: null },
      { q: "4th", play: "Tantasqua: Sean Allen 32 run (kick good)", score: null },
      { q: "4th", play: "Tantasqua: 4-yard touchdown pass (kick good)", score: null },
      { q: "4th · 0:38", play: "Zach Fultz 53 pass from Nate Wise (rush failed)", score: "40–35" }
    ],
    performers: [
      { name: "Zach Fultz", line: "161 rushing yds · 53-yd game-winning TD catch with 0:38 left" },
      { name: "Jack Houston", line: "3 TD (runs of 23 and 11 yds, 22-yd catch) · game-sealing interception on the final play" },
      { name: "Nate Wise", line: "5-of-5 passing, 110 yds, 3 TD" },
      { name: "Tim Nikiforov", line: "8-yd TD catch" },
      { name: "Colby Medeiros", line: "4 extra points" }
    ],
    tag: "State Tournament",
    notes: ["A 40–35 win over No. 6 Tantasqua sends Danvers to the MIAA Division 4 semifinals at 9–0", "Wise to Fultz for 53 yards with 38 seconds left won it; Houston's interception on the last play sealed it", "Danvers is one win from the first state final (Super Bowl) appearance in school history", "Danvers was flagged 8 times for 80 yards", "Tantasqua's 35 points are the most Danvers has allowed this season, topping Bedford's 27 a week earlier", "The win ended Tantasqua's three-game winning streak; the Warriors finish their season against Shepherd Hill on Thanksgiving", "Next: No. 2 Tewksbury (9–1), a 49–14 winner over Shepherd Hill, in the semifinals"],
    sources: [
      { label: "Full-game replay on DCAT (YouTube)", url: "https://www.youtube.com/watch?v=nC8YkSKaY7Y" },
      { label: "Salem News recap and photos", url: "https://www.salemnews.com/sports/wise-to-fultz-td-with-under-a-minute-to-go-keeps-danvers-unbeaten-and-moving/article_6905e8b1-ff1d-49d2-9d39-71f73d6eada2.html" },
      { label: "MaxPreps final", url: "https://www.maxpreps.com/ma/football/game/danvers-vs-tantasqua-regional-fiskdale/11-13-2026/?c=40762c35-8a74-435e-ad4e-2d92f6fca15e" },
      { label: "MaxPreps recap", url: "https://www.maxpreps.com/news/v1g6ZTiuFkaIIXniaoingw/football-recap-tantasqua-regionals-three-game-winning-streak-comes-to-an-end.htm" },
      { label: "Boston Globe scoreboard, Nov. 13", url: "https://www.bostonglobe.com/sports/high-schools/football/scoreboard/?date=2026-11-13" },
      { label: "Boston Globe roundup", url: "https://www.bostonglobe.com/2026/11/13/sports/miaa-football-playoffs-quarterfinals-scores-recaps/" },
      { label: "Boston Globe box score", url: "https://www.bostonglobe.com/sports/high-schools/story/?season=202627&sport=football&id=20261113-1-tantasqua-danvers" },
      { label: "Globe Top 20, Nov. 9", url: "https://www.bostonglobe.com/2026/11/09/sports/eastern-mass-football-globe-top-20/" },
      { label: "MaxPreps game preview", url: "https://www.maxpreps.com/news/6xgxQ_iE6Eyo_8DAU7WYRw/football-preview-tantasqua-regional-and-danvers-both-bring-winning-streaks-into-this-one--official-tickets.htm" },
      { label: "MIAA Division 4 bracket", url: "https://www.miaa.net/miaa-football-2026-division-4-state-tournament" },
      { label: "Salem News preview", url: "https://www.salemnews.com/sports/moving-the-chains-playoff-quarterfinal-matchups-on-tap-tonight-for-danvers-peabody-sjp/article_2a8c07e3-5f68-4434-8f8e-15899d5d3b71.html" }
    ] },
  { id: 12, date: "2026-11-20T18:00", opponent: "Tewksbury", mascot: "Redmen",
    home: false, neutral: true, league: false, postseason: true, round: "Semifinals", site: "Burlington High School, Burlington",
    result: "L", us: 7, them: 28,
    quarters: { us: [0, 7, 0, 0], them: [7, 14, 0, 7] },
    scoring: [
      { q: "1st", play: "Tewksbury: Vinny Lacount return (Teddy Vorreth kick)", score: "0–7" },
      { q: "2nd", play: "Tewksbury: Will Harrison 10 run (Teddy Vorreth kick)", score: "0–14" },
      { q: "2nd", play: "Zach Fultz 46 run (Colby Medeiros kick)", score: "7–14" },
      { q: "2nd", play: "Tewksbury: Nick Colametta 11 pass from Will Harrison (Teddy Vorreth kick)", score: "7–21" },
      { q: "4th", play: "Tewksbury: Dominic Curreri 4 run (Teddy Vorreth kick)", score: "7–28" }
    ],
    performers: [
      { name: "Zach Fultz", line: "18 carries, 151 yds, 46-yd TD run · 1 catch, 12 yds" },
      { name: "Nate Wise", line: "3-of-7 passing for 27 yards" },
      { name: "Tim Nikiforov", line: "1 catch, 12 yds" },
      { name: "Colby Medeiros", line: "Extra point" }
    ],
    summary: "Danvers' unbeaten season ended in the MIAA Division 4 semifinals, 28–7 to No. 2 Tewksbury at Burlington High School. Tewksbury quarterback Will Harrison completed nine passes for 125 yards and a touchdown and ran for 82 yards and another score. Vinny Lacount returned a blocked punt for the first touchdown, Nick Colametta caught an 11-yard touchdown pass and Dominic Curreri added a 4-yard run.",
    tag: "State Tournament",
    spotlight: {
      kicker: "Division 4 Semifinal",
      blurb: "Unbeaten No. 3 Danvers meets No. 2 Tewksbury at Burlington High School. A win puts the Falcons in the first state final in school history.",
      oppRecord: "10–1",   // Tewksbury's record after the game
      tickets: { label: "Tickets", note: "MIAA tournament tickets are sold on GoFan", url: "https://gofan.co/app/school/MIAA" },
      won: "On to the State Final",
      lost: "Tournament run ends"
    },
    notes: [
      "Danvers' first loss of the season ends its state tournament run in the Division 4 semifinals at 9–1",
      "Tewksbury led 21–7 at halftime",
      "Vinny Lacount's return opened the scoring",
      "Tewksbury (10–1) plays No. 5 Walpole for the Division 4 title; Walpole beat No. 1 Scituate, the two-time defending champion, 29–28",
      "Tewksbury intercepted two passes, the second with 3:29 left",
      "Zach Fultz's 46-yard run cut it to 14–7 in the 2nd quarter; Tewksbury scored again before the half and shut Danvers out the rest of the way",
      "Danvers closed its season on Thanksgiving at Gloucester, a 7–0 loss"
    ],
    sources: [
      { label: "MIAA Division 4 bracket", url: "https://www.miaa.net/miaa-football-2026-division-4-state-tournament" },
      { label: "Boston Globe game story", url: "https://www.bostonglobe.com/2026/11/20/sports/danvers-tewksbury-miaa-football-semifinals/" },
      { label: "Boston Globe scoreboard and recap", url: "https://www.bostonglobe.com/sports/high-schools/football/scoreboard/?date=2026-11-20" },
      { label: "Boston Globe box score", url: "https://www.bostonglobe.com/sports/high-schools/story/?season=202627&sport=football&id=20261120-1-danvers-tewksbury" },
      { label: "Salem News preview and season stats", url: "https://www.salemnews.com/sports/a-super-bowl-berth-awaits-danvers-tewksbury-battle-in-division-4-state-semifinals/article_09ba7604-21d5-40f2-bb9f-7d541ca74656.html" },
      { label: "Full-game replay on TewksburyTV (YouTube)", url: "https://www.youtube.com/watch?v=Pz8kCjTdcXg" },
      { label: "MaxPreps game page", url: "https://www.maxpreps.com/ma/football/game/danvers-vs-tewksbury-memorial/11-20-2026/?c=0fc7b1ed-76d0-4913-8d3c-5c14e6dc985f" },
      { label: "Tewksbury 49, Shepherd Hill 14 (MaxPreps)", url: "https://www.maxpreps.com/ma/football/game/shepherd-hill-regional-dudley-vs-tewksbury-memorial/11-13-2026/?c=a25582ba-4d94-459c-9793-03ecf523088e" }
    ] },
  { id: 9, date: "2026-11-26T10:00", opponent: "Gloucester", mascot: "Fishermen", home: false, league: false, site: "Newell Stadium, Gloucester",
    result: "L", us: 0, them: 7,
    quarters: { us: [0, 0, 0, 0], them: [0, 7, 0, 0] },
    scoring: [
      { q: "2nd", play: "Gloucester: Tanner Smith 22 pass from Cole Mosley-Wynn (Fode Kaba kick)", score: "0–7" }
    ],
    performers: [
      { name: "Danvers defense", line: "Held Gloucester to one touchdown and kept it scoreless after halftime" }
    ],
    summary: "One play decided the 78th Thanksgiving meeting. Gloucester quarterback Cole Mosley-Wynn found Tanner Smith for a 22-yard touchdown in the second quarter, Fode Kaba added the kick, and neither team scored again. Danvers got to the Gloucester 20 with one second left, but the last pass was knocked down in the end zone. Both teams finished 9–2.",
    tag: "Thanksgiving",
    notes: [
      "Thanksgiving Day rivalry, played every Thanksgiving morning since 1964; this was the 78th Thanksgiving meeting",
      "Scoreless after one quarter and 7–0 Gloucester at halftime",
      "Danvers lost a fumble in the 2nd quarter and threw an interception in the 4th",
      "Danvers was shut out for the first time this season",
      "Gloucester's second straight Thanksgiving win over Danvers, after a 27–7 win at Danvers last year",
      "Gloucester leads the all-time series 48–28–2",
      "Danvers finishes 9–2: a perfect regular season, the NEC Dunn Division title and a trip to the Division 4 semifinals"
    ],
    sources: [
      { label: "Boston Globe game story", url: "https://www.bostonglobe.com/2026/11/26/sports/danvers-gloucester-football/" },
      { label: "The Gillnetter (Gloucester High) game story", url: "https://thegillnetter.com/22197/sports/turkey-day-victory-fishermen-slide-past-danvers-in-7-0-battle/" },
      { label: "Boston Globe box score", url: "https://www.bostonglobe.com/sports/high-schools/story/?season=202627&sport=football&id=20261126-1-danvers-gloucester" },
      { label: "Boston Globe Thanksgiving live blog", url: "https://www.bostonglobe.com/2026/11/26/sports/massachusetts-thanksgiving-football-live-scores/" },
      { label: "Full-game replay on Cape Ann LIVE! (YouTube)", url: "https://www.youtube.com/watch?v=-5I3Yt7j_xY" },
      { label: "Full-game stream on the NFHS Network (subscription)", url: "https://www.nfhsnetwork.com/events/gloucester-high-school-gloucester-ma/gam6c9d84ba83" }
    ] }
];

/* ---------------------------------------------------------------------
   ROSTER + PLAYER STATS (2026 season only)
   num:   jersey number (null = TBD)
   pos:   list of positions, e.g. ["RB","LB"]  ([] = TBD)
   grade: "Sr." | "Jr." | "So." | "Fr." | null
   stats: [ [label, value], ... ] season totals
   log:   { gameId: "stat line" } per-game breakdown. Write "yds" for rushing
          and "yards" for passing and receiving. The rushing and receiving
          charts use only the season totals in stats, never these lines.

   NOTE: No official stat sheet is published for 2026. Carries, rushing,
   passing and receiving totals are the newspaper's updated Danvers table
   before the semifinal (nine games, through Nov. 13), plus the paper's
   semifinal box score of Nov. 20: passing, receiving and Zach Fultz's
   rushing (18 for 151; the story gives the same 1,198 for the season).
   The other backs' semifinal carries aren't on file. Tim Nikiforov's
   receiving line adds his 8-yard touchdown catch of Nov. 13, which that
   table leaves out. Touchdown and points totals are complete through all
   11 games, checked against the Boston Globe's scoring summaries.
   Defensive numbers are from game stories, so they're PARTIAL.
   Replace with the team's official numbers when you get them.
   --------------------------------------------------------------------- */
const YARDS_THROUGH = "Nov. 20";   // the last game counted in the passing and receiving yards
const RUSHING_THROUGH = "Nov. 13"; // the same for rushing yards; Zach Fultz's line also counts Nov. 20 (RUSHING_NOTE says so)
const STATS_AS_OF = "Touchdowns and points: all 11 games · yardage: through Nov. 20, rushing through Nov. 13 · defense: partial";

/* ---------------------------------------------------------------------
   PASSING
   seasons: the passer's season lines, newest first. This season's line has to
            match his stats in PLAYERS below.
   best:    his best games, only ones with a published line.
   The list of touchdown passes is read from the scoring plays in SCHEDULE
   ("<receiver> <yards> pass from <passer>").
   --------------------------------------------------------------------- */
const PASSING = {
  passer: "Nate Wise",
  seasons: [
    { year: 2026, comp: 31, att: 45, yds: 487, td: 9, int: 4 },
    { year: 2025, comp: 20, att: 38, yds: 403, td: 5 }
  ],
  best: [
    { id: 11, line: "5-for-5", note: "110 yards and 3 touchdowns in the quarterfinal" },
    { id: 5, line: "120 yards", note: "A career high at the time, with 2 touchdowns" },
    { id: 6, line: "5-for-6", note: "43 yards and a touchdown" }
  ]
};
const RUSHING_NOTE = "Zach Fultz's line also counts the Nov. 20 semifinal. Fultz ran for 1,120 yards and 16 touchdowns in 2025, so this was a second straight 1,000-yard season.";

const PLAYERS = [
  { name: "Zach Fultz", num: 9, pos: ["RB", "DB"], grade: "Jr.", captain: false,
    stats: [["Carries", 176], ["Rush Yds", 1198], ["Rush TD", 16], ["Rec", 4], ["Rec Yds", 83], ["Rec TD", 1], ["Points", 106]],
    log: { 1: "14 car, 121 yds, 23-yd TD run", 2: "56 rushing yds, TD runs of 1 and 2 yards", 3: "19 car, 101 yds, 3 TD · 1 catch for 7 yards",
           5: "125 rushing yds, 2 TD", 6: "15 car, 179 yds, TD runs of 1 and 4 yards", 8: "14 car, 96 yds, 4-yd TD run on the opening drive", 10: "137 rushing yds, 3 TD runs in the 2nd quarter, 22 points", 11: "161 rushing yds · 53-yd game-winning TD catch from Nate Wise with 38 seconds left", 12: "18 car, 151 yds, 46-yd TD run · 1 catch for 12 yards" } },
  { name: "Jack Houston", num: 5, pos: ["RB", "LB"], grade: "Sr.", captain: true,
    stats: [["Carries", 126], ["Rush Yds", 801], ["Rush TD", 6], ["Rec", 20], ["Rec Yds", 338], ["Rec TD", 7], ["INT", 2], ["Points", 78]],
    log: { 1: "16 car, 106 yds", 2: "79 rushing yds · 2 catches for 45 yards", 3: "22 car, 136 yds, 2 TD · interception",
           5: "TD catches of 15 and 11 yards from Nate Wise", 6: "59 rushing yds, 2-yd TD run · 11-yard TD catch",
           7: "187 yards of offense · 32-yd TD run · 2 TD catches from Nate Wise", 8: "15 car, 68 yds · 1 catch for 8 yards", 10: "Go-ahead TD catch in the 4th quarter", 11: "TD runs of 23 and 11 yards · 22-yard TD catch · interception on the final play", 12: "1 catch for 3 yards" } },
  { name: "Evan Kaciqi", num: 26, pos: ["RB", "DB"], grade: "So.", captain: false,
    stats: [["Carries", 45], ["Rush Yds", 311], ["Rush TD", 2]],
    log: { 1: "21 car, 114 yds, 1-yd TD run (varsity debut)", 6: "12 car, 111 yds, 25-yd TD run", 8: "3 car, 20 yds" } },
  { name: "Nate Wise", num: 2, pos: ["QB"], grade: "Sr.", captain: true,
    stats: [["Comp/Att", "31/45"], ["Pass Yds", 487], ["Pass TD", 9], ["INT Thrown", 4], ["Carries", 39], ["Rush Yds", 108], ["Rush TD", 2]],
    log: { 1: "3 car, 13 yds · 2-of-4 passing for 29 yards", 3: "5 car, 5 yds · 1-of-2 passing for 7 yards", 5: "120 passing yards (career high), 2 TD",
           6: "5-of-6 passing for 43 yards, TD", 7: "2 TD passes to Jack Houston · 1-yd TD run", 8: "3 car, 2 yds · 1-of-2 passing for 8 yards", 10: "18-yard go-ahead TD pass to Jack Houston in the 4th quarter", 11: "5-of-5 passing for 110 yards, 3 TD · 1-yd TD run", 12: "3-of-7 passing for 27 yards" } },
  { name: "Colby Medeiros", num: 11, pos: ["K"], grade: "Sr.", captain: true,
    stats: [["FG Made", 5], ["Long FG", 40], ["INT", 1], ["Punt Ret TD", 1]],
    log: { 1: "19-yd FG · extra point", 2: "35-yd FG · 2 extra points · onside kick to open the 2nd half", 3: "36-yd FG · 4 extra points · interception",
           5: "40-yd FG on the last play of the half · 5 extra points", 6: "5-for-5 on extra points",
           8: "66-yard punt return TD, his first varsity touchdown · 30-yd FG · 2 extra points",
           10: "2 extra points", 11: "4 extra points", 12: "Extra point" } },
  { name: "Matt Nikiforov", num: 6, pos: ["FB", "LB"], grade: "Sr.", captain: false,
    stats: [["Rush TD", 1], ["Rec", 1], ["Rec Yds", 8], ["Fum Rec", 1]],
    log: { 1: "1 catch for 8 yards · lead blocker for three 100-yard rushers", 5: "1-yd TD run, his first career touchdown",
           6: "Fumble recovery" } },
  { name: "Nick Xerras", num: 10, pos: ["DE"], grade: "Sr.", captain: true,
    stats: [["Blocked Punts", 1], ["INT", 1], ["Def TD", 1], ["Sacks", 1], ["Fum Rec", 1]],
    log: { 2: "Blocked punt in the 4th quarter", 3: "Recovered a bad snap", 6: "Pressure off the edge all night", 7: "41-yard interception return for a TD",
           8: "Late sack on Dominik Mercier to force 3rd-and-long" } },
  { name: "Hunter DeDominicis", num: 8, pos: ["DE", "OL"], grade: "Sr.", captain: true,
    stats: [["Fum Rec", 1]],
    log: { 5: "Fumble recovery · filled in at right tackle", 6: "Pressure off the edge" } },
  { name: "Dylan Kinney", num: 75, pos: ["OL", "DL"], grade: "Sr.", captain: true,
    stats: [], log: { 1: "Started at right guard" } },
  { name: "Tim Nikiforov", num: 3, pos: ["LB"], grade: "So.", captain: false,
    stats: [["Rec", 3], ["Rec Yds", 41], ["Rec TD", 1], ["Forced Fum", 1]],
    log: { 1: "1 catch for 21 yards", 5: "Forced a fumble · tipped a pass", 11: "8-yard TD catch", 12: "1 catch for 12 yards" } },
  { name: "Alexander Mimo", num: 58, pos: ["DL"], grade: "Jr.", captain: false,
    stats: [["Fum Rec", 2]],
    log: { 5: "Fumble recovery", 6: "Fumble recovery on 4th-and-goal at the 7" } },
  { name: "Julian Capece", num: 20, pos: ["DB"], grade: "Jr.", captain: false,
    stats: [["Fum Rec", 1]],
    log: { 5: "Fumble recovery", 7: "Held Salem's Jeremiah Barahona to 26 receiving yards" } },
  { name: "Juan Martinez", num: 0, pos: [], grade: "Jr.", captain: false,
    stats: [["Onside Rec", 1]],
    log: { 2: "Recovered the onside kick to open the 2nd half", 5: "Nearly blocked a punt" } },
  { name: "Grayson Haskell", num: 59, pos: ["OL", "DL"], grade: "Jr.", captain: false,
    stats: [], log: { 1: "Started at right tackle", 6: "Pressure on the Masconomet quarterback" } },
  { name: "Lucas McGloin", num: 53, pos: ["OL"], grade: "Sr.", captain: false,
    stats: [], log: { 1: "Started at left tackle" } },
  { name: "Logan Travers", num: 52, pos: ["OL"], grade: "Sr.", captain: false,
    stats: [], log: { 1: "Started at left guard" } },
  { name: "Cole Maylor", num: 64, pos: ["OL"], grade: "Sr.", captain: false,
    stats: [], log: { 1: "Started at center" } },
  { name: "Thomas Pinto", num: 4, pos: ["TE"], grade: "Jr.", captain: false,
    stats: [], log: {} },
  { name: "Ethan Schweitzer", num: 1, pos: [], grade: "Jr.", captain: false,
    stats: [["Carries", 1], ["Rush Yds", -2]],
    log: { 1: "1 car, -2 yds" } },
  /* the rest of the 2026 roster, from the school's Arbiter Live team page */
  { name: "Aidan McClearn", num: 7, pos: [], grade: "Sr.", captain: false, stats: [], log: {} },
  { name: "Dimitri Spyropoulos", num: 12, pos: [], grade: "Sr.", captain: false, stats: [], log: {} },
  { name: "Wesley Medeiros", num: 13, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Tyler Moody", num: 14, pos: [], grade: "Jr.", captain: false, stats: [["Carries", 2], ["Rush Yds", 16]], log: {} },
  { name: "Jack Hueter", num: 16, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Adrian Shehu", num: 19, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Max Burke", num: 21, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Timothy Flewelling", num: 27, pos: [], grade: "Sr.", captain: false, stats: [], log: {} },
  { name: "Max Brown", num: 41, pos: [], grade: "Jr.", captain: false, stats: [], log: {} },
  { name: "Javier Gómez Reeves", num: 42, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Dario Santos", num: 44, pos: [], grade: "Jr.", captain: false, stats: [], log: {} },
  { name: "Ed Nardone", num: 50, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Ronald Ramos", num: 70, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Chase McGuinness", num: 73, pos: [], grade: "Jr.", captain: false, stats: [], log: {} },
  { name: "Bradley Wilson", num: 74, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Cullin Oak", num: 76, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Hunter Stewart", num: 77, pos: [], grade: "So.", captain: false, stats: [], log: {} },
  { name: "Jaden Weiner", num: null, pos: [], grade: "Jr.", captain: false, stats: [["Carries", 8], ["Rush Yds", 35]], log: {} }
];

/* Position → group used by the filter buttons on the Stats page */
const POSITION_GROUPS = {
  "Backs": ["QB", "RB", "FB"],
  "Receivers": ["WR", "TE"],
  "Linemen": ["OL", "DL", "C", "G", "T", "DE", "DT"],
  "Linebackers": ["LB"],
  "Secondary": ["DB", "CB", "S"],
  "Specialists": ["K", "P", "LS"]
};

/* ---------------------------------------------------------------------
   HISTORY
   --------------------------------------------------------------------- */
const TITLES = [
  { year: 1932, label: "Essex County League Champions" },
  { year: 1941, label: "NEC Champions" },
  { year: 2004, label: "NEC Champions" },
  { year: 2005, label: "NEC Champions" },
  { year: 2013, label: "NEC Champions" },
  { year: 2019, label: "NEC Champions" },
  { year: 2023, label: "MIAA D5 Final Four" },
  { year: 2026, label: "NEC Dunn Division Champions" }
];

/* Every season in the Danvers Football Record Book. w/l/t = overall record
   (from the record book), lw/ll = league record where known (MaxPreps,
   2004 on), nec = conference finish, post = MIAA tournament. Title years come
   from TITLES. w: null = no team that year. */
const SEASONS = [
  { year: 2026, w: 9, l: 2, t: 0, lw: 3, ll: 0, coach: "Ryan Nolan", nec: "Dunn Division champions", post: "Division 4 semifinals: beat Bedford 30–27 and Tantasqua 40–35, lost 28–7 to Tewksbury" },
  { year: 2025, w: 6, l: 5, t: 0, lw: 2, ll: 2, coach: "Ryan Nolan", nec: "2nd", post: "Division 4 Round of 16: lost 36–20 to Ashland" },
  { year: 2024, w: 5, l: 6, t: 0, lw: 3, ll: 2, coach: "Ryan Nolan", nec: "3rd", post: "Lost 27–0 to Foxborough" },
  { year: 2023, w: 8, l: 4, t: 0, lw: 3, ll: 1, coach: "Ryan Nolan", nec: "2nd", post: "Division 5 Final Four: went 2–1, lost 27–24 to Hanover" },
  { year: 2022, w: 5, l: 6, t: 0, lw: 2, ll: 2, coach: "Ryan Nolan" },
  { year: 2021, w: 5, l: 6, t: 0, lw: 0, ll: 4, coach: "Ryan Nolan", post: "Division 4 quarterfinals: went 1–1, lost 39–14 to Duxbury" },
  { year: 2020, w: 3, l: 4, t: 0, lw: 2, ll: 3, coach: "Ryan Nolan", note: "Played in spring 2021" },
  { year: 2019, w: 9, l: 2, t: 0, lw: 4, ll: 0, coach: "Ryan Nolan", post: "Went 1–1" },
  { year: 2018, w: 8, l: 3, t: 0, lw: 2, ll: 2, coach: "Ryan Nolan", post: "Division 3 North finalists: went 2–1, lost 28–21 to Tewksbury" },
  { year: 2017, w: 6, l: 5, t: 0, lw: 3, ll: 1, coach: "Ryan Nolan" },
  { year: 2016, w: 9, l: 2, t: 0, lw: 5, ll: 1, coach: "Shawn Theriault" },
  { year: 2015, w: 8, l: 4, t: 0, lw: 3, ll: 2, coach: "Shawn Theriault", post: "Division 3 Northeast champions: beat Marblehead 13–6 in the final, lost 24–7 to Melrose in the state semifinals" },
  { year: 2014, w: 6, l: 5, t: 0, lw: 3, ll: 2, coach: "Shawn Theriault" },
  { year: 2013, w: 7, l: 4, t: 0, lw: 5, ll: 0, coach: "Sean Rogers" },
  { year: 2012, w: 5, l: 6, t: 0, lw: 2, ll: 4, coach: "Sean Rogers" },
  { year: 2011, w: 4, l: 7, t: 0, lw: 1, ll: 4, coach: "Sean Rogers" },
  { year: 2010, w: 3, l: 8, t: 0, lw: 1, ll: 4, coach: "Sean Rogers" },
  { year: 2009, w: 6, l: 5, t: 0, lw: 3, ll: 2, coach: "John Sullivan", nec: "Tied for 2nd" },
  { year: 2008, w: 1, l: 10, t: 0, lw: 0, ll: 5, coach: "John Sullivan" },
  { year: 2007, w: 0, l: 11, t: 0, lw: 0, ll: 5, coach: "John Sullivan" },
  { year: 2006, w: 3, l: 7, t: 0, lw: 2, ll: 6, coach: "Mike Stellato" },
  { year: 2005, w: 8, l: 3, t: 0, lw: 5, ll: 0, coach: "John Sullivan" },
  { year: 2004, w: 8, l: 3, t: 0, lw: 8, ll: 1, coach: "John Sullivan", nec: "The first title in 63 years", post: "Division 2 semifinals: lost 19–14 to Walpole in the program's first playoff game" },
  { year: 2003, w: 7, l: 3, t: 0, coach: "John Sullivan", nec: "3rd", post: "Did not qualify" },
  { year: 2002, w: 6, l: 4, t: 0, coach: "John Sullivan", post: "Did not qualify" },
  { year: 2001, w: 5, l: 5, t: 0, coach: "John Sullivan", post: "Did not qualify" },
  { year: 2000, w: 3, l: 7, t: 0, coach: "John Sullivan", post: "Did not qualify" },
  { year: 1999, w: 3, l: 7, t: 0, coach: "John Sullivan", post: "Did not qualify" },
  { year: 1998, w: 1, l: 9, t: 0, coach: "John Sullivan", post: "Did not qualify" },
  { year: 1997, w: 5, l: 6, t: 0, coach: "John Sullivan", post: "Did not qualify" },
  { year: 1996, w: 2, l: 9, t: 0, coach: "John Sullivan", post: "Did not qualify" },
  { year: 1995, w: 1, l: 9, t: 0, coach: "John Sullivan", post: "Did not qualify" },
  { year: 1994, w: 6, l: 4, t: 0, coach: "Butch Dzierzak", post: "Did not qualify" },
  { year: 1993, w: 7, l: 3, t: 0, coach: "Butch Dzierzak", nec: "3rd", post: "Did not qualify" },
  { year: 1992, w: 4, l: 6, t: 0, coach: "Butch Dzierzak", post: "Did not qualify" },
  { year: 1991, w: 4, l: 7, t: 0, coach: "Butch Dzierzak", post: "Did not qualify" },
  { year: 1990, w: 2, l: 7, t: 1, coach: "Butch Dzierzak", post: "Did not qualify" },
  { year: 1989, w: 2, l: 8, t: 0, coach: "Paul Ingram", post: "Did not qualify" },
  { year: 1988, w: 0, l: 10, t: 0, coach: "Paul Ingram", post: "Did not qualify" },
  { year: 1987, w: 3, l: 7, t: 0, coach: "Paul Ingram", post: "Did not qualify" },
  { year: 1986, w: 3, l: 7, t: 0, coach: "Ernest Smith", post: "Did not qualify" },
  { year: 1985, w: 0, l: 10, t: 0, coach: "Ernest Smith", post: "Did not qualify" },
  { year: 1984, w: 4, l: 6, t: 0, coach: "Ernest Smith", post: "Did not qualify" },
  { year: 1983, w: 7, l: 2, t: 1, coach: "Ernest Smith", nec: "Tied for 2nd", post: "Did not qualify" },
  { year: 1982, w: 6, l: 4, t: 0, coach: "Ernest Smith" },
  { year: 1981, w: 3, l: 7, t: 0, coach: "Ernest Smith" },
  { year: 1980, w: 7, l: 3, t: 0, coach: "Ernest Smith", nec: "Tied for 2nd" },
  { year: 1979, w: 7, l: 3, t: 0, coach: "Ernest Smith" },
  { year: 1978, w: 5, l: 5, t: 0, coach: "Ernest Smith" },
  { year: 1977, w: 2, l: 8, t: 0, coach: "Ernest Smith", nec: "7th" },
  { year: 1976, w: 4, l: 5, t: 1, coach: "Ernest Smith" },
  { year: 1975, w: 2, l: 8, t: 0, coach: "Ernest Smith", nec: "9th" },
  { year: 1974, w: 5, l: 5, t: 0, coach: "Ernest Smith", nec: "5th" },
  { year: 1973, w: 4, l: 4, t: 1, coach: "Brian Karrick" },
  { year: 1972, w: 3, l: 6, t: 1, coach: "Russ Fravel" },
  { year: 1971, w: 4, l: 5, t: 0, coach: "Russ Fravel" },
  { year: 1970, w: 7, l: 2, t: 0, coach: "Russ Fravel" },
  { year: 1969, w: 8, l: 1, t: 0, coach: "Russ Fravel" },
  { year: 1968, w: 5, l: 4, t: 0, coach: "Russ Fravel" },
  { year: 1967, w: 0, l: 9, t: 0, coach: "Russ Fravel" },
  { year: 1966, w: 4, l: 4, t: 1, coach: "Russ Fravel" },
  { year: 1965, w: 2, l: 6, t: 0, coach: "Jim McKinnon" },
  { year: 1964, w: 0, l: 9, t: 0, coach: "Jim McKinnon" },
  { year: 1963, w: 4, l: 5, t: 0, coach: "Jim McKinnon" },
  { year: 1962, w: 3, l: 4, t: 2, coach: "Jim McKinnon" },
  { year: 1961, w: 6, l: 3, t: 0, coach: "Glenn O'Brien" },
  { year: 1960, w: 5, l: 4, t: 0, coach: "Glenn O'Brien" },
  { year: 1959, w: 5, l: 3, t: 1, coach: "Glenn O'Brien" },
  { year: 1958, w: 3, l: 4, t: 2, coach: "Glenn O'Brien" },
  { year: 1957, w: 4, l: 3, t: 0, coach: "Glenn O'Brien" },
  { year: 1956, w: 3, l: 6, t: 0, coach: "Glenn O'Brien" },
  { year: 1955, w: 2, l: 7, t: 0, coach: "George Radulski" },
  { year: 1954, w: 2, l: 7, t: 0, coach: "George Radulski" },
  { year: 1953, w: 1, l: 7, t: 1, coach: "George Radulski" },
  { year: 1952, w: 8, l: 2, t: 0, coach: "George Radulski" },
  { year: 1951, w: 6, l: 4, t: 0, coach: "George Radulski" },
  { year: 1950, w: 4, l: 5, t: 1, coach: "George Radulski" },
  { year: 1949, w: 5, l: 3, t: 2, coach: "George Radulski" },
  { year: 1948, w: 3, l: 5, t: 2, coach: "George Radulski" },
  { year: 1947, w: 5, l: 5, t: 0, coach: "Richard Whitmore" },
  { year: 1946, w: 5, l: 3, t: 2, coach: "Richard Whitmore" },
  { year: 1945, w: 3, l: 7, t: 0, coach: "Richard Whitmore" },
  { year: 1944, w: 0, l: 7, t: 1, coach: "Charlie Vye" },
  { year: 1943, w: 0, l: 8, t: 0, coach: "Charlie Vye" },
  { year: 1942, w: 2, l: 5, t: 2, coach: "Charlie Vye" },
  { year: 1941, w: 9, l: 1, t: 0, coach: "Charlie Vye" },
  { year: 1940, w: 2, l: 8, t: 0, coach: "Charlie Vye" },
  { year: 1939, w: 2, l: 5, t: 2, coach: "Charlie Vye" },
  { year: 1938, w: 4, l: 6, t: 0, coach: "Charlie Vye" },
  { year: 1937, w: 2, l: 7, t: 1, coach: "Charlie Vye" },
  { year: 1936, w: 3, l: 5, t: 2, coach: "Charlie Vye" },
  { year: 1935, w: 4, l: 5, t: 1, coach: "Charlie Vye" },
  { year: 1934, w: 1, l: 8, t: 0, coach: "Charlie Vye" },
  { year: 1933, w: 4, l: 5, t: 1, coach: "Charlie Vye" },
  { year: 1932, w: 9, l: 0, t: 1, coach: "Charlie Vye" },
  { year: 1931, w: 4, l: 4, t: 2, coach: "Charlie Vye" },
  { year: 1930, w: 4, l: 6, t: 0, coach: "Lester Ayers" },
  { year: 1929, w: 1, l: 7, t: 2, coach: "Lester Ayers" },
  { year: 1928, w: 5, l: 4, t: 1, coach: "Harry Rice" },
  { year: 1927, w: 9, l: 2, t: 0, coach: "Lou Crosby" },
  { year: 1926, w: 8, l: 2, t: 0, coach: "Lou Crosby" },
  { year: 1925, w: 7, l: 3, t: 0, coach: "Lou Crosby" },
  { year: 1924, w: 4, l: 4, t: 2, coach: "Lou Crosby" },
  { year: 1923, w: 4, l: 7, t: 0, coach: "Lou Crosby" },
  { year: 1922, w: 2, l: 8, t: 3, coach: "Fred Barry" },
  { year: 1921, w: 3, l: 7, t: 2, coach: "Joe Feeney" },
  { year: 1920, w: 3, l: 5, t: 0, coach: "Clarence Lombard" },
  { year: 1919, w: null, note: "No team" },
  { year: 1918, w: null, note: "No team" },
  { year: 1917, w: null, note: "No team" },
  { year: 1916, w: null, note: "No team" },
  { year: 1915, w: null, note: "No team" },
  { year: 1914, w: null, note: "No team" },
  { year: 1913, w: 5, l: 0, t: 3, coach: "Clinton Lowe" },
  { year: 1912, w: 1, l: 9, t: 0, coach: "Rev. Chauncy Colten" },
  { year: 1911, w: null, note: "No team" },
  { year: 1910, w: 7, l: 1, t: 1, coach: "John Flaherty" },
  { year: 1909, w: 5, l: 4, t: 0, coach: "Reginald Wade" },
  { year: 1908, w: 8, l: 2, t: 2, coach: "Percy Prince" },
  { year: 1907, w: 4, l: 8, t: 2, coach: "Edward Cody" },
  { year: 1906, w: 3, l: 4, t: 1, coach: "Percy Prince" },
  { year: 1905, w: 2, l: 7, t: 1, coach: "Lenny Larkin" },
  { year: 1904, w: 3, l: 3, t: 2, coach: "John French" },
  { year: 1903, w: 3, l: 3, t: 0, coach: "Edward Kearns" },
  { year: 1902, w: 5, l: 1, t: 1, coach: "Edward Kearns" }
];

/* Captains and honors by season, from the record book (2026: the
   Athletic Department's November newsletter).
   allLeague: NEC All-League picks. Leave out anything the book doesn't
   have. "…" marks a list the book doesn't finish. */
const HONORS = [
  { year: 2026, captains: "Jack Houston, Nate Wise, Colby Medeiros, Nick Xerras, Hunter DeDominicis, Dylan Kinney",
    allLeague: "Nick Xerras, Colby Medeiros, Matt Nikiforov, Jack Houston, Zach Fultz, Dylan Kinney, Grayson Haskell; All-Stars: Nate Wise, Hunter DeDominicis, Tim Nikiforov" },
  { year: 2025, captains: "Mason Ellsworth, Dylan Kinney, Nate Wise, Jack Houston, Caleb Hosler",
    allLeague: "Jack Houston, Mason Ellsworth, Colby Medeiros, Zach Fultz, Nick Xerras", note: "Ryan Nolan: MIAA Football Coach of the Year" },
  { year: 2024, captains: "Aidan Perry, Owen Shanbar, Michael Albano, plus game-day captains",
    allLeague: "Owen Shanbar, Michael Albano, George Daaboul, Aidan Perry" },
  { year: 2023, captains: "Owen Gasinowski, Adam Guzofski, Kevin Burke, Travis Voisine, Logan Metivier", allLeague: "Owen Gasinowski (NEC MVP)", note: "Salem News all-stars: Adam Guzofski, Logan Metivier, Travis Voisine" },
  { year: 2022, captains: "Aris Xerras, Steve Reardon", note: "Salem News all-star: Owen Gasinowski (17 touchdowns, 102 points)" },
  { year: 2021, captains: "Brad Wilichoski, Evan Glynos, Colin Kelter, Mike Leon, Joe Parisi", allLeague: "Mike Leon", note: "Salem News all-stars: Colin Kelter (479 rushing yards, 285 receiving yards), Mike Leon, Aris Xerras" },
  { year: 2020, captains: "Isaac Flores, Andrew Chronis, Darren McDermott", allLeague: "James Carmilia, Andrew Chronis, Colin Kelter, Brad Wilichoski", note: "NEC honorable mention: Joey Parisi" },
  { year: 2019, captains: "Tom Walfield, Ezra Lombardi, Rich Canova, Russ Canova, Jack Strangie, JP Kelter", note: "Russ Canova: All-State linebacker, and Defensive Player of the Year for both the NEC and the Salem News" },
  { year: 2018, captains: "Tom Walfield, Matt McCarthy, plus game-day captains" },
  { year: 2017, captains: "Zach Dillon, Justin Mullaney", note: "Zach Dillon's 38-yard field goal with 22 seconds left beat Beverly 24–21. Salem News all-stars: Colby Holland (72 tackles), Justin Mullaney; honorable mention: Franco Abbatessa, Russ Canova, Zach Dillon, Isaac Downs, Matt McCarthy, Tom Walfield" },
  { year: 2016, captains: "Matt Andreas, Quinn Holland, Kieran Moriarty", note: "Matt Andreas: Super 26 All-State team, defensive back" },
  { year: 2015, captains: "Mike Nestor, Danny Lynch, Sam Vitale, Marco LaGambina" },
  { year: 2014, captains: "Chris Behen, Richie Martino, Cris Valles, Nick Andreas" },
  { year: 2013, captains: "Anthony Cordoba, Michael Favreau, Alex Valles", allLeague: "Mike Favreau, Alex Valles" },
  { year: 2012, captains: "Alex Grant, Connor Morrison, Jake Cawlina", note: "Salem News all-star: Alex Valles; honorable mention: Jake Cawlina, Andy Curtin, Alex Grant, Joe Manson, Connor Morrison" },
  { year: 2011, captains: "Nick Valle, Mike Connors, Paul Nicolo, Scott Hovey" },
  { year: 2010, captains: "Greg Little, Zach Ryan" },
  { year: 2009, captains: "Greg Ladd, Eric Burgos", allLeague: "Erik Burgos, Steven Hennessey, John McInnis, Zach Ryan, Nick Serino, Dan Skinner, Corey Walker (NEC all-stars); John McInnis was also a Globe Division 3 all-star" },
  { year: 2008, captains: "Josh Levesque, Cody Croft, John Gikas" },
  { year: 2007, captains: "Chris Martin, Kevin Keogh, Pat Hennessey", allLeague: "Chris Martin" },
  { year: 2006, captains: "Nick Steele, Pete Spiros, Brett Fravel" },
  { year: 2005, captains: "Alexander Perry, Kevin McCarthy, Derek McDonald", note: "Unbeaten at home since Thanksgiving 2002" },
  { year: 2004, captains: "Chris Small, Anthony Wijeyesinghe, Ned Grady", note: "Chris Small threw for about 1,100 yards and accounted for 22 touchdowns. An estimated 7,000 fans attended the Thanksgiving game." },
  { year: 2003, captains: "Nick Hennessy, Nick Pisanelli, Sete King" },
  { year: 2002, captains: "Matt Smith, Jared Newbegin, Pat McGlaughlin" },
  { year: 2001, captains: "Chris Horn, Bryan Duggan, Brett Mullen, Daryle Crowley" },
  { year: 2000, captains: "Aaron Larcom" },
  { year: 1999, captains: "Jovan Tyler, Nathaniel Tiplady, Jason Ingemi" },
  { year: 1998, captains: "Jim Mysliwy, Nate Leung, Pat Negegin", note: "Randy Dinsmore ran for more than 1,000 yards" },
  { year: 1997, captains: "Brian Drozdowicz, Bob Mullen" },
  { year: 1996, captains: "Joey Campbell, P. Martin" },
  { year: 1995, captains: "Matt Haibon, Derel Estella, Matt Newbegin, Steve Crowe" },
  { year: 1994, captains: "M. Munzing, M. Thibault, J.M. Flint" },
  { year: 1993, captains: "T. McGraw, T. Mullen, B. Lumb" },
  { year: 1992, captains: "Kevin Brown, Jason Carter, Jeff Sawulski" },
  { year: 1987, captains: "Jeff Rich, Scott Gourley, Sean Dunn" },
  { year: 1986, captains: "Jonathan Dirks, Jamie Dembowski, Robbie Gibson" },
  { year: 1985, captains: "Tim Landers, Brian Roach" },
  { year: 1984, captains: "Tom Eagan, Adam Belanger, Dave Bavaro" },
  { year: 1983, captains: "John Arnold, Wally Dembowski, Steve Dionne, Duke St. Pierre",
    allLeague: "Duke St. Pierre, Wally Dembowski, John Arnold, Brian Richard, Tim Keenan" },
  { year: 1982, captains: "Mike Farley, Mike Landers", allLeague: "Scott Powers" },
  { year: 1981, captains: "Tom Cote, John Reddy", allLeague: "John Reddy" },
  { year: 1980, captains: "Jeff Doherty, Mar Bedrosian, …", allLeague: "John Doherty, Mark Bavaro" },
  { year: 1979, captains: "Mike Ciesinski, Bill Rossi, Nick DiPaolo", allLeague: "Bill Rossi, Mike Ciesinski, Nick DiPaolo, Jeff Doherty, Mark Bavaro" },
  { year: 1978, captains: "John Mathieu, Chuck McGrath" },
  { year: 1977, captains: "Ted St. Pierre, Tom Bouchard", allLeague: "Ted St. Pierre, Tom Bouchard" },
  { year: 1975, captains: "Dave Bevan" },
  { year: 1974, captains: "Sam Brown" },
  { year: 1973, captains: "Paul Prisby, Tom Pike, Gary Moran" },
  { year: 1972, captains: "Paul Doherty, Dick Goode, Paul Toomey" },
  { year: 1970, captains: "Chuck Flint, Del Ike, Butch Dzierzak", note: "Butch Dzierzak came back to coach the Falcons from 1990 to 1994" },
  { year: 1969, captains: "Bruce Madden, Steve Amico, Kenny St. Pierre" }
];

const MILESTONES = [
  { year: "1895", text: "First meeting in the Danvers–Gloucester series, one of the oldest rivalries on the North Shore." },
  { year: "1902", text: "The earliest season on record: 5–1–1 under coach Edward Kearns." },
  { year: "1930s", text: "The Northeastern Conference begins with a meeting in Danvers, called by principal Cornelius Dunn, faculty manager Lewis Crosby and football coach Charlie Vye of Holten High, which became Danvers High in 1962. The conference's Dunn Division is named for the principal." },
  { year: "1932", text: "Charlie Vye's Falcons go 9–0–1, with only a tie against Salem, and win the Essex County League. They outscore their opponents 243–19." },
  { year: "1941", text: "Danvers wins its first Northeastern Conference championship." },
  { year: "1964", text: "Danvers and Gloucester begin meeting on Thanksgiving morning — a tradition that continues today." },
  { year: "1969", text: "The Falcons go 8–1, their best record in 28 years, and set a then-school record with 269 points." },
  { year: "2004–05", text: "Back-to-back NEC championships. The 2004 title is the first in 63 years: that team beats Gloucester on Thanksgiving to clinch, then loses its first playoff game, 19–14 to Walpole." },
  { year: "2015", text: "Division 3 Northeast champions: a 13–6 win over Marblehead sends the Falcons to the state semifinals, where Melrose wins 24–7." },
  { year: "2018", text: "The Falcons win two playoff games to reach the Division 3 North final, a 28–21 loss to Tewksbury." },
  { year: "2019", text: "Max Leete's field goal as time expires beats Marblehead 31–28 on Oct. 25 and keeps Danvers unbeaten at 7–0. Rich Canova scores four touchdowns." },
  { year: "2019", text: "A 9–2 season and a perfect 4–0 league record deliver another NEC title, finished with a 61–12 win at Gloucester on Thanksgiving, the most points and the widest margin either way in the holiday game. Rich Canova runs for 175 yards and five touchdowns." },
  { year: "2023", text: "An 8–4 run carries Danvers to the MIAA Division 5 Final Four." },
  { year: "2024", text: "A 29–13 win at Gloucester on Thanksgiving makes it seven straight over the Fishermen since 2018, the longest winning streak Danvers has had in the rivalry." },
  { year: "2025", text: "Bruce Rich, who ran the Danvers offense for several seasons, is elected to the Massachusetts State Football Coaches Hall of Fame." },
  { year: "2026", text: "A perfect 7–0 regular season and the NEC Dunn Division title, clinched 17–14 at Peabody on Colby Medeiros's 66-yard punt return. Wins over Bedford (30–27) and Tantasqua (40–35) put the Falcons in the Division 4 semifinals, where Tewksbury won 28–7. Gloucester won the Thanksgiving game 7–0, and the Falcons finished 9–2. The nine wins tie the school record, matching 1927, 1932, 1941, 2016 and 2019. Zach Fultz ran for more than 1,000 yards. He, Jack Houston, Colby Medeiros, Matt Nikiforov and Nick Xerras make the Salem News all-star team, and Ryan Nolan is named the Salem News football Coach of the Year." }
];

const LEGENDS = [
  { name: "Mark Bavaro", pos: "Tight End", era: "Class of 1981",
    bio: "All-American at Notre Dame, then one of the best tight ends of his era with the New York Giants: two-time First-Team All-Pro and a two-time Super Bowl champion (XXI, XXV).",
    tags: ["Notre Dame", "New York Giants", "2× Super Bowl champ"] },
  { name: "David Bavaro", pos: "Linebacker", era: "Early 1980s",
    bio: "A hard-hitting all-star at Danvers who starred at Syracuse and went on to an NFL career that included stops with the Cardinals, Bills, Vikings and Patriots.",
    tags: ["Syracuse", "NFL linebacker"] },
  { name: "Ken St. Pierre", pos: "Fullback", era: "1967–69",
    bio: "A captain of the 8–1 team of 1969, when his 1,450 rushing yards set the school's single-season record. St. Pierre went on to play football and baseball at Indiana, with 1,301 rushing yards from 1971 to 1973.",
    tags: ["1,450 yards in 1969", "Captain 1969", "Indiana University"] },
  { name: "Duke St. Pierre", pos: "Quarterback / Safety", era: "Early 1980s",
    bio: "A two-time All-Northeastern Conference quarterback who threw for more than 2,700 yards and 33 touchdowns in his Danvers career — and led the team in rushing, too.",
    tags: ["2× All-NEC QB", "33 TD passes"] },
  { name: "Brian Forster", pos: "Tight End", era: "Early 1980s",
    bio: "Caught 32 passes for 700 yards and 10 touchdowns as a senior in 1982, then helped lead Rhode Island to two NCAA Division I-AA playoff appearances.",
    tags: ["URI", "10 TD senior year"] },
  { name: "Charlie Vye", pos: "Head coach", era: "1931–1944",
    bio: "Coached the Falcons for 14 seasons, including the unbeaten 9–0–1 team of 1932 and the 9–1 team of 1941, the school's first Northeastern Conference champion. Vye also helped found the conference.",
    tags: ["14 seasons", "1932 unbeaten", "1941 NEC champions"] },
  { name: "Owen Gasinowski", pos: "Running Back / Defensive Back", era: "2021–23",
    bio: "The conference MVP and a captain on the 2023 team that reached the state Final Four, with 1,120 rushing yards, 18 touchdowns and a 97-yard run in a shutout of Beverly. As a junior, Gasinowski led Danvers in rushing, receiving and scoring, with 15 touchdowns before Thanksgiving.",
    tags: ["2023 NEC MVP", "97-yard touchdown run", "Captain 2023"] },
  { name: "Russ Canova", pos: "Linebacker", era: "2017–19",
    bio: "An All-State linebacker in 2019, with more than 100 tackles that fall and more than 300 for a career. The NEC's Defensive Player of the Year on the 9–2 conference champions, Canova also won two state wrestling titles.",
    tags: ["All-State 2019", "300+ tackles", "NEC Defensive Player of the Year"] },
  { name: "Rich Canova", pos: "Running Back", era: "2019 season",
    bio: "Ran for 1,325 yards and 20 touchdowns for the 2019 NEC champions, the most rushing yards on the North Shore that fall.",
    tags: ["1,325 yards in 2019", "20 touchdowns", "Captain 2019"] },
  { name: "Matt McCarthy", pos: "Running Back / Defensive Back", era: "2017–18",
    bio: "Led the area with 1,840 yards from scrimmage in 2018: 1,330 rushing on 227 carries and 510 on a team-high 29 catches, with 20 rushing and receiving touchdowns and 23 in all. That season opened with a 93-yard kickoff return for a touchdown in a 28–14 win over Masconomet, and the Falcons reached the Division 3 North final. A year earlier, McCarthy ran for 173 yards and three touchdowns in a 24–21 comeback at Beverly.",
    tags: ["1,840 yards in 2018", "20 touchdowns", "Captain 2018"] }
];

/* ---------------------------------------------------------------------
   MEDIA
   Hudl doesn't allow its videos to be embedded on other sites, so each
   card opens the video on Hudl. url: null falls back to the full
   highlights page.
   Every game's full replay belongs here, wherever it lives: Hudl, another
   school's or town's channel on YouTube (DCAT, Peabody TV, BevCam…) or the
   NFHS Network. by: names the channel when it isn't Hudl, e.g. "DCAT (YouTube)".
   To add photos: drop image files in /photos and list them in PHOTOS.
   --------------------------------------------------------------------- */
const HL = HUDL_TEAM + "/boys-varsity-football/watch?ot=TEAM&oi=33811&hr=";
/* DCAT (Danvers Community Access Television) full games on YouTube: free to watch */
const DCAT = "https://www.youtube.com/watch?v=";
const VIDEOS = [
  { title: "Danvers at Gloucester", sub: "Thanksgiving Full-Game Replay · Nov. 26", season: 2026, len: "Replay", by: "Cape Ann LIVE! (YouTube)", url: "https://www.youtube.com/watch?v=-5I3Yt7j_xY" },
  { title: "Danvers vs. Tantasqua", sub: "Division 4 Quarterfinal Replay · Nov. 13", season: 2026, len: "Replay", by: "DCAT (YouTube)", url: "https://www.youtube.com/watch?v=nC8YkSKaY7Y" },
  { title: "Danvers vs. Bedford", sub: "Full-Game Replay · Nov. 6", season: 2026, len: "Replay", by: "DCAT (YouTube)", url: "https://www.youtube.com/watch?v=-Vyq5snBILM" },
  { title: "Danvers at Peabody", sub: "Full-Game Replay · Oct. 30", season: 2026, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=JtIVvNMIin8" },
  { title: "Danvers vs. Salem", sub: "Full-Game Replay · Oct. 23", season: 2026, len: "Replay", by: "DCAT (YouTube)", url: "https://www.youtube.com/watch?v=cmhsONsWyNk" },
  { title: "Danvers vs. Beverly", sub: "Full-Game Replay · Oct. 9", season: 2026, len: "Replay", by: "DCAT (YouTube)", url: "https://www.youtube.com/watch?v=oPuOQaoCMaw" },
  { title: "Danvers at Reading", sub: "Full-Game Replay · Sept. 25", season: 2026, len: "Replay", by: "RCTV (YouTube)", url: "https://www.youtube.com/watch?v=u0Un_Jc0xd4" },
  { title: "Danvers at Melrose", sub: "Full-Game Replay · Sept. 18", season: 2026, len: "Replay", by: "Melrose High TV (YouTube)", url: "https://www.youtube.com/watch?v=POVpm-NKl6Q" },
  { title: "Danvers vs. Concord-Carlisle", sub: "Full-Game Replay · Sept. 10", season: 2026, len: "Replay", by: "DCAT (YouTube)", url: "https://www.youtube.com/watch?v=MQH2xTfdNwE" },
  { title: "Danvers at Concord-Carlisle", sub: "Game Recap", season: 2025, len: "1:42", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2YTliMDBiNmM2NzUyOTZjZmI1MGZlZGE%3D" },
  { title: "Danvers vs. Peabody", sub: "Game Recap", season: 2025, len: "1:41", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OThmYTBhOWE2NmUzZGMxZWMxMzBjMjY%3D" },
  { title: "Danvers vs. Reading", sub: "Game Recap", season: 2025, len: "2:00", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2OTFjYTYyNmU2MzY4NzdmZTg3ZGI4ZGM%3D" },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · Nov. 27, 2025", season: 2025, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Ri2IZ775928" },
  { title: "Danvers at Marblehead", sub: "Full-Game Replay · Oct. 31, 2025", season: 2025, len: "Replay", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=uDXOB7pBMWA" },
  { title: "Danvers vs. Peabody", sub: "Full-Game Replay · Oct. 24, 2025", season: 2025, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "tI2MAo43R0Y" },
  { title: "Danvers vs. Masconomet", sub: "Full-Game Replay · Oct. 10, 2025", season: 2025, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "xrhjVaYGVaU" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · Oct. 3, 2025", season: 2025, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=oLuW9thEqbY" },
  { title: "Danvers vs. Winthrop", sub: "Full-Game Replay · Sept. 26, 2025", season: 2025, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "YDux1qrCRCs" },
  { title: "Danvers vs. Reading", sub: "Full-Game Replay · Sept. 19, 2025", season: 2025, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "DwOK0EbJo7Q" },
  { title: "Danvers vs. Salem", sub: "Game Recap", season: 2024, len: "1:53", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzRkZTgzZjk2MzE0NmUyYmQyNzM2Y2U%3D" },
  { title: "Danvers vs. Tewksbury", sub: "Game Recap", season: 2024, len: "1:46", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzM5MjJmYTJjMjFmYjJlNDE2NmEyN2E%3D" },
  { title: "Danvers vs. Peabody", sub: "Game Recap", season: 2024, len: "1:23", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzIyNWQ5YTJkMGJhMzI4N2ZmNDQ0ZmI%3D" },
  { title: "Danvers vs. Masconomet", sub: "Game Recap", season: 2024, len: "1:40", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NzBiMTlkNDE2MmI1ZmMyMTM4MmIyMGY%3D" },
  { title: "Danvers vs. Reading", sub: "Game Recap", season: 2024, len: "1:43", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NmVmNzgwODAzMzhjMmExYWIyZjBiODg%3D" },
  { title: "Danvers at Gloucester", sub: "Thanksgiving Full-Game Replay · Nov. 28, 2024", season: 2024, len: "Replay", by: "Cape Ann LIVE! (YouTube)", url: "https://www.youtube.com/watch?v=J065hh94Z_Q" },
  { title: "Danvers vs. Marblehead", sub: "Full-Game Replay · Nov. 1, 2024", season: 2024, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "5u_ItYdtDak" },
  { title: "Danvers at Peabody", sub: "Full-Game Replay · Oct. 25, 2024", season: 2024, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=Ny2UwrYdeM0" },
  { title: "Danvers vs. Beverly", sub: "Full-Game Replay · Oct. 4, 2024", season: 2024, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Vac-fU8nyVE" },
  { title: "Danvers vs. Tewksbury", sub: "Full-Game Replay · Sept. 13, 2024", season: 2024, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "ai_Zm1dOI0s" },
  { title: "Danvers vs. Salem", sub: "Full-Game Replay · Sept. 6, 2024", season: 2024, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "QG0XA5uQ-lU" },
  { title: "Danvers vs. Hanover", sub: "Playoff Recap", season: 2023, len: "1:10", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTcyMDJlZGI1MzUxMTBhZDg1MDY5ZTk%3D" },
  { title: "Danvers vs. Gloucester", sub: "Thanksgiving Recap", season: 2023, len: "2:14", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTcxZjZlZDVjYTk3MjBhNDgyZjNjZTE%3D" },
  { title: "Danvers vs. Masconomet", sub: "Game Recap", season: 2023, len: "1:33", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTQxNDExNjJhYTdjYjBkYTBkMzRjOTE%3D" },
  { title: "Danvers vs. Tewksbury", sub: "Game Recap", season: 2023, len: "1:45", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTAwOWM2OGMxMTliOTBkZGM2ZjNiZmE%3D" },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · Nov. 23, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "cEpgX2M0mAw" },
  { title: "Danvers vs. Blackstone Valley Tech", sub: "State Tournament Full-Game Replay · Nov. 3, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "vS-t0DB7IkY" },
  { title: "Danvers at Marblehead", sub: "Full-Game Replay · Oct. 27, 2023", season: 2023, len: "Replay", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=cb6FNHmaFbE" },
  { title: "Danvers vs. Masconomet", sub: "Full-Game Replay · Oct. 20, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "9nDfuegUbtU" },
  { title: "Danvers at Swampscott", sub: "Full-Game Replay · Oct. 13, 2023", season: 2023, len: "Replay", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=8Q3zsQqnrbw" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · Oct. 7, 2023", season: 2023, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=0zcbP6cZ3a4" },
  { title: "Danvers vs. Winthrop", sub: "Full-Game Replay · Sept. 29, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "IL6kgRBSaqc" },
  { title: "Danvers vs. Reading", sub: "Full-Game Replay · Sept. 22, 2023", season: 2023, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "L0lOU1APmZc" },
  { title: "Danvers at Tewksbury", sub: "Full-Game Replay · Sept. 8, 2023", season: 2023, len: "Replay", by: "TewksburyTV (YouTube)", url: "https://www.youtube.com/watch?v=TOqGTqfdBWU" },
  { title: "Danvers vs. Marblehead", sub: "Game Recap · Oct. 28, 2022", season: 2022, len: "1:10", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2NTM3ZjlkYzY2NTYwZTE1ODhiZWE3YjA%3D" },
  { title: "Danvers at Reading", sub: "Game Recap · Sept. 23, 2022", season: 2022, len: "1:49", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MzJmM2ViODlhOTFiMDA1MjgyMzM0MTc%3D" },
  { title: "Danvers vs. Haverhill", sub: "Game Recap · Sept. 15, 2022", season: 2022, len: "1:25", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MzI1NDg0MjkwZWVkMDA4YTQ3NGY5NmI%3D" },
  { title: "Danvers at Gloucester", sub: "Full-Game Replay · Nov. 24, 2022", season: 2022, len: "Replay", by: "Cape Ann LIVE! (YouTube)", url: "https://www.youtube.com/watch?v=CLrg1KLvGm8" },
  { title: "Danvers vs. Salem", sub: "Full-Game Replay · Nov. 10, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "6vm7-8bKCI8" },
  { title: "Danvers vs. Marblehead", sub: "Full-Game Replay · Oct. 28, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "YiJl9yDYQHE" },
  { title: "Danvers vs. Swampscott", sub: "Full-Game Replay · Oct. 14, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "wAG3l0kbF70" },
  { title: "Danvers vs. Beverly", sub: "Full-Game Replay · Oct. 7, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "4tfHctIMR8c" },
  { title: "Danvers at Reading", sub: "Full-Game Replay · Sept. 23, 2022", season: 2022, len: "Replay", by: "RCTV (YouTube)", url: "https://www.youtube.com/watch?v=0FsLSnxw3hQ" },
  { title: "Danvers vs. Haverhill", sub: "Full-Game Replay · Sept. 15, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "p4twkUDFp7A" },
  { title: "Danvers vs. Tewksbury", sub: "Full-Game Replay · Sept. 9, 2022", season: 2022, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "M2jk8UREX2U" },
  { title: "Danvers vs. Gloucester", sub: "Thanksgiving Recap · Nov. 25, 2021", season: 2021, len: "2:14", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MWE1YzdkNzIzNDc1MTA2NTg0Mzg1M2E%3D" },
  { title: "Danvers at Duxbury", sub: "Playoff Recap · Nov. 12, 2021", season: 2021, len: "2:09", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MTkxZjdiZTY2NTYyZTA4YmNmYTJiNjM%3D" },
  { title: "Danvers vs. Wayland", sub: "Playoff Recap · Nov. 5, 2021", season: 2021, len: "2:07", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MTg3NThlM2MxMWE1OTA5NTQ0MjExNmY%3D" },
  { title: "Danvers at Marblehead", sub: "Game Recap · Oct. 29, 2021", season: 2021, len: "1:11", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MTdkYmY1NGFiOTI3MjA5MTA2ODU4OGI%3D" },
  { title: "Danvers at Swampscott", sub: "Game Recap · Oct. 15, 2021", season: 2021, len: "1:48", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MTcxYWQ3NjA0MWQ4YzA1MjBiOGMwNjk%3D" },
  { title: "Danvers at Beverly", sub: "Game Recap · Oct. 8, 2021", season: 2021, len: "1:42", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MTY0YmEzMzY4OTAxMTA1YjQzMjA2NmY%3D" },
  { title: "Danvers vs. Reading", sub: "Game Recap · Sept. 24, 2021", season: 2021, len: "1:58", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MTUxMDZkNWU5N2FiZDA1MmNmODg3NzU%3D" },
  { title: "Danvers at Tewksbury", sub: "Game Recap · Sept. 11, 2021", season: 2021, len: "1:40", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MTNkYTJmZjJhYTZhOTA2Njg1YTZlZGI%3D" },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · Nov. 25, 2021", season: 2021, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "gNODVzQzCBk" },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · Nov. 25, 2021", season: 2021, len: "Replay", by: "Cape Ann LIVE! (YouTube)", url: "https://www.youtube.com/watch?v=EyMEe4-S-A0" },
  { title: "Danvers vs. Wayland", sub: "Full-Game Replay · Nov. 5, 2021", season: 2021, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "-XDvw604a88" },
  { title: "Danvers at Marblehead", sub: "Full-Game Replay · Oct. 29, 2021", season: 2021, len: "Replay", by: "MHTV (YouTube)", url: "https://www.youtube.com/watch?v=Nwz9PCE3jf8" },
  { title: "Danvers vs. Masconomet", sub: "Full-Game Replay · Oct. 22, 2021", season: 2021, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Q2PyP-jWmMI" },
  { title: "Danvers at Swampscott", sub: "Full-Game Replay · Oct. 15, 2021", season: 2021, len: "Replay", by: "Swampscott Big Blue Athletics (YouTube)", url: "https://www.youtube.com/watch?v=3ZTt5ys7k-Y" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · Oct. 8, 2021", season: 2021, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=WaLrRAEOPz4" },
  { title: "Danvers vs. Winthrop", sub: "Full-Game Replay · Oct. 1, 2021", season: 2021, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "kwkCHbHHBJY" },
  { title: "Danvers vs. Reading", sub: "Full-Game Replay · Sept. 24, 2021", season: 2021, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "3biRSf3VeTU" },
  { title: "Danvers at Tewksbury", sub: "Full-Game Replay · Sept. 11, 2021", season: 2021, len: "Replay", by: "TewksburyTV (YouTube)", url: "https://www.youtube.com/watch?v=V6JG8J5N1mA" },
  { title: "Danvers vs. Gloucester", sub: "Game Recap · April 23, 2021", season: 2020, len: "1:07", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MDg2YTM2YjQyMDc3MTA1OTAyZjRmODM%3D" },
  { title: "Danvers vs. Beverly", sub: "Game Recap · March 26, 2021", season: 2020, len: "5:32", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk2MDVlYTc3YjNkZWI0NDBjZjQwMDRlZWY%3D" },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · April 23, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "0qiALZe2Pog" },
  { title: "Danvers vs. Marblehead", sub: "Full-Game Replay · April 9, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "ehGQ3GL8dEo" },
  { title: "Danvers at Peabody", sub: "Full-Game Replay · April 1, 2021", season: 2020, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=hglw3yTPhQg" },
  { title: "Danvers vs. Beverly", sub: "Full-Game Replay · March 26, 2021", season: 2020, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "4SYquRKDJZY" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · March 20, 2021", season: 2020, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=lw0tdjn4TSQ" },
  { title: "Danvers vs. Belmont", sub: "Game Recap", season: 2019, len: "2:14", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZTkxMzJlMjhjZDNkNzBlODQ4NDAzNjc%3D" },
  { title: "Danvers vs. Lynn Classical", sub: "Game Recap", season: 2019, len: "2:24", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1ZGIwYzA2NDAyYmM5MzBjN2NlODJiZGU%3D" },
  { title: "Danvers at Gloucester", sub: "Full-Game Replay · Nov. 28, 2019", season: 2019, len: "Replay", by: "Cape Ann LIVE! (YouTube)", url: "https://www.youtube.com/watch?v=5G557Xivuvg" },
  { title: "Danvers vs. Winchester", sub: "Full-Game Replay · Nov. 8, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "hApp3I9QDjA" },
  { title: "Danvers vs. Belmont", sub: "Full-Game Replay · Nov. 2, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "QLqiOcuw0ps" },
  { title: "Danvers vs. Marblehead", sub: "Full-Game Replay · Oct. 25, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "miSWZbEoyJw" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · Oct. 19, 2019", season: 2019, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=DSo1rAiMuqM" },
  { title: "Danvers at Peabody", sub: "Full-Game Replay · Oct. 4, 2019", season: 2019, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=6DLu1ZBy1ag" },
  { title: "Danvers vs. Winthrop", sub: "Full-Game Replay · Sept. 27, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "WjFch9hdLAA" },
  { title: "Danvers vs. Lynn Classical", sub: "Full-Game Replay · Sept. 20, 2019", season: 2019, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "0vRyqXQ_jyE" },
  { title: "Danvers at Lynn Classical", sub: "Full-Game Replay · Sept. 20, 2019", season: 2019, len: "Replay", by: "Lynn Educational Television (YouTube)", url: "https://www.youtube.com/watch?v=2MYY0fNKRy8" },
  { title: "Danvers vs. Gloucester", sub: "Full-Game Replay · Nov. 22, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "_47PG68R638" },
  { title: "Danvers vs. Belmont", sub: "Full-Game Replay · Oct. 26, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "C3NqJHrFLJw" },
  { title: "Danvers vs. Marblehead", sub: "Full-Game Replay · Oct. 19, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "WQl3ZmpyViw" },
  { title: "Danvers vs. Beverly", sub: "Full-Game Replay · Oct. 12, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "Xs6_HazF_KQ" },
  { title: "Danvers at Beverly", sub: "Full-Game Replay · Oct. 12, 2018", season: 2018, len: "Replay", by: "BevCam (YouTube)", url: "https://www.youtube.com/watch?v=dCWhZF86SZQ" },
  { title: "Danvers vs. Peabody", sub: "Full-Game Replay · Sept. 14, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "VpavKMsZDUc" },
  { title: "Danvers vs. Masconomet", sub: "Full-Game Replay · Sept. 7, 2018", season: 2018, len: "Replay", by: "DCAT (YouTube)", url: DCAT + "E8BfvsBvJcA" },
  { title: "Danvers at Peabody", sub: "Full-Game Replay · Sept. 15, 2017", season: 2017, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=l51hMTCwC6k" },
  { title: "Danvers vs. Lynn Classical", sub: "Game Recap", season: 2015, len: "1:40", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1N2MwYjc0ZDBhZmY3YTZlYjRiMmNhZWQ%3D" },
  { title: "Danvers vs. Winthrop", sub: "Game Recap", season: 2015, len: "1:55", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1N2MwYjYyMjBhZmY3YTZlYjRiMmNhN2E%3D" },
  { title: "Danvers vs. Marblehead", sub: "Game Recap", season: 2015, len: "1:44", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1N2MwYjVkMGRhNTExNDNkNDhmMGYwZmY%3D" },
  { title: "Danvers vs. Lynn English", sub: "Game Recap", season: 2015, len: "1:48", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1N2MwYjI4Y2Y2MTcwODExNDA4NTJjMzE%3D" },
  { title: "Danvers vs. Lynnfield", sub: "Game Recap", season: 2015, len: "1:21", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1N2MwYjAzZGRhNTBiMDBhNjQ3MWRkM2I%3D" },
  { title: "2015 Season Highlights", sub: "The Season in One Video", season: 2015, len: "6:31", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1NzIxYTYwNTA0MWRkYzFiMDAyMTQ5NjA%3D" },
  { title: "Danvers at Peabody", sub: "Full-Game Replay · Oct. 23, 2015", season: 2015, len: "Replay", by: "Peabody TV (YouTube)", url: "https://www.youtube.com/watch?v=_RgGMzK0VEY" },
  { title: "2014 Season Highlights", sub: "The Season in One Video", season: 2014, len: "7:16", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1NzIxYTRkZjE5YTUzZTJhMTgyNzRmYWE%3D" },
  { title: "Danvers at Revere", sub: "Full-Game Replay · Nov. 14, 2014", season: 2014, len: "Replay", by: "RevereTV (YouTube)", url: "https://www.youtube.com/watch?v=t5L7WsR9tC8" },
  { title: "2013 Season Highlights", sub: "The Season in One Video", season: 2013, len: "11:01", url: HL + "SGlnaGxpZ2h0UmVlbFN1bW1hcnk1NzIxYTNlOWU5ODRkNDEzZDRjYmZkMDM%3D" }
];

/* Newspaper stories, newest first. Each card opens the story on the paper's own site. */
const NEWS = [
  { date: "2026", title: "Danvers is flying high with its double-wing offense", blurb: "A midseason look at the unbeaten Falcons' double-wing offense.", source: "Boston Globe", url: "https://www.bostonglobe.com/2026/10/26/sports/high-school-football-danvers/" },
  { date: "2023", title: "Falcons blank Dedham to reach the Final Four", blurb: "The Division 5 quarterfinal win.", source: "Salem News", url: "https://www.salemnews.com/sports/danvers-football-blanks-dedham-advances-to-division-5-final-four/article_ebbc0ec6-80d5-11ee-b520-c3e7352f3243.html" },
  { date: "2023", title: "Gasinowski's 97-yard run sets the tone", blurb: "A 28–0 shutout of Beverly.", source: "Salem News", url: "https://www.salemnews.com/sports/gasinowskis-97-yard-td-run-sets-the-tone-for-danvers-shutout-win-over-beverly/article_56f238aa-6588-11ee-bcb6-73d7463db17a.html" },
  { date: "2019", title: "Danvers runs all over Gloucester in a Turkey Day rout", blurb: "Rich Canova scores five times in the 61–12 win.", source: "Salem News", url: "https://www.salemnews.com/sports/record-setting-danvers-runs-all-over-gloucester-in-turkey-day/article_94af8ae6-194d-50d1-a38b-6525fc8143ea.html" },
  { date: "2019", title: "Canova named to the All-State team", blurb: "Linebacker Russ Canova is one of the state's best.", source: "Salem News", url: "https://www.salemnews.com/sports/canova-crowley-coffey-duchemin-named-to-all-state-football-team/article_ec5e9574-b7fb-54a9-aef6-bbdf8f72d34f.html" },
  { date: "2014", title: "The five greatest players in Danvers football", blurb: "The paper's pick of the program's all-time top five.", source: "Salem News", url: "https://www.salemnews.com/sports/the-fantastic-five-the-top-5-football-players-in-danvers-football-history/article_85502f91-3194-5b6f-a0e8-a3b63e4bad36.html" }
];

/* Example: { src: "photos/marblehead-01.jpg", caption: "Houston breaks one vs. Marblehead", game: "vs. Marblehead" }
   credit shows under the Photos grid; the first photo is also the home page backdrop and link preview. */
const PHOTOS = [
  { src: "images/action/bedford-round-of-16-03.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-02.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-04.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-06.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-07.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-11.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-17.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-18.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-19.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-b-11.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-b-18.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/bedford-round-of-16-b-19.jpg", caption: "Round of 16 vs. Bedford", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-01.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-02.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-03.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-04.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-05.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-07.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-08.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-09.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-10.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-11.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-13.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-18.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-19.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/peabody-nec-title-20.jpg", caption: "NEC title game at Peabody", credit: "@northshorebostonphotography" },
  { src: "images/action/falcons-on-the-move.jpg", caption: "The Falcons on the move", credit: "@danversfalconsathletics" },
  { src: "images/action/football-under-the-lights.jpg", caption: "The Falcons under the lights", credit: "@danversfalconsathletics" }
];
