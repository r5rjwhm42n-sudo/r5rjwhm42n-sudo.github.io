/* =====================================================================
   DANVERS FALCONS INDOOR TRACK — SITE DATA
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   No visible text says where information came from: no "per the Salem
   News", "according to MaxPreps" or "(X's schedule)" in summaries,
   notes or captions. Sources go only in a game's sources array.
   Anything set to null (or left as an empty list) is simply left off
   the site until it is known.

   A MEET on a team's schedule:
     id, date ("2026-12-17T16:30", Eastern time), home (true/false), league (true = NEC meet), site
     opponent: "Gloucester"                 a dual meet
     name: "NEC Championship Meet"          a meet with several teams (field: ["Beverly", ...] lists them)
     result: "W" / "L" / "T" (null until it's run), us, them     a dual meet's team score
     place: "3rd of 10"                     the finish at a meet with several teams
     summary: a short recap    notes: ["bullet", ...]    sources: [{ label, url }]
     results: [[event, athlete, place, mark], ...]   the Falcons' event results, a table in the meet's popup · resultsNote: a line under it
     us/them: null with a result     a result posted before its score (resultNote: "Score not posted yet")
     headline: the home page's headline for the latest meet, when the usual "Falcons beat …" doesn't fit
     unofficial: a line under a scoreless result, e.g. a partial count from the posted event results
     watch: the game's own stream page (an NFHS Network event, a Hudl broadcast) · watchNote: a line under
            its Watch button. It shows as Live stream before and Replay after; replay: (replayBy:) overrides.
     spotlight: { kicker, blurb, oppRecord } leads the home page and the hub banner for the week before
     tickets: { label, note, url } for a game sold online (the host school's GoFan event)

   A TEAM's videos (Media, Game Film; each played game's replay is added on its own):
     videos: [{ title, sub, season (the winter, as 2025–26), len: "Replay" or "Highlights", url, by }]

   An ATHLETE on a roster: { name, pos: ["Sprints"], grade: "Sr.", captain: true }

   Sources: the school's team page (coaches, records, honors) and the
   Falcons athletics site (schedule).
   ===================================================================== */

const SPORT = {
  key: "indoor-track", name: "Indoor Track", season: "2026–27",
  game: "meet", games: "meets", players: "athletes", start: "Start Time",
  scoreWord: "Points", lineTitle: "", periods: [], boxTitle: "Results",
  stats: [],
  ties: false, spanYears: true
};

const SCHOOL = {
  school: "Danvers High School", name: "Danvers Falcons", location: "Danvers, MA",
  conference: "Northeastern Conference", athletics: "https://www.danversfalconsathletics.com/"
};

const TEAMS = {
  /* ================================ BOYS ================================ */
  boys: {
    label: "Boys Indoor Track",
    short: "Boys",
    headCoach: "Tom Walsh",
    heroTitle: "Dunn and Capece win at the NEC Invitational",
    preview: "The Falcons opened 1–1 at Marblehead on Dec. 10, losing to Marblehead and beating Winthrop. On Dec. 17 they lost to Masconomet 29–22 at Swampscott, where Zachary Dunn won the 55, Bennett Tenney won the hurdles and Julian Capece tied for first in the high jump. At the NEC Invitational on Dec. 28, Dunn won the 55 again and Capece won the triple jump. The ninth and tenth graders were sixth of nine teams at their own conference championship in Gloucester on Dec. 29, where Andrew Morse won the high jump. Next is the first of two January home meets, with Beverly, Saugus and Winthrop on Wednesday, Jan. 6. The NEC Championship is Saturday, Jan. 30 at the Reggie Lewis Center.",
    stripTile: ["NEC Championship", "Jan 30", "Reggie Lewis Center, Boston"],
    scheduleNote: "The schedule can change. State divisional and All-State meets follow the conference championship for athletes who qualify.",
    links: { school: "https://danverspublicschools.org/dhs/athletics/winter-track-and-field/", schedule: "https://www.arbiterlive.com/Teams?entityId=5538" },
    staff: [["Head coach", "Tom Walsh"], ["Assistant coaches", "Philip Goudie, Annie Rose Carter, Pat Hennessey & Jeff Bartlett"]],
    about: [
      "Danvers runs winter track and field for boys and girls of every experience level. No background is needed, and many Falcons are multi-sport athletes trying the sport for the first time. Athletes are encouraged to try different events through the season.",
      "The Falcons compete in the Northeastern Conference against schools such as Marblehead, Peabody and Saugus, and the meets with Beverly and Swampscott are the most anticipated of the winter. Each year Danvers athletes qualify for the state divisional and All-State meets.",
      "Boys and girls home meets are held together in the Danvers High School field house, 60 Cabot Road."
    ],
    rosterNote: "The 2026–27 roster will be posted once the team is set.",
    schedule: [
      {
        id: 1,
        date: "2026-12-10T16:30",
        opponent: "Marblehead",
        mascot: "Magicians",
        home: false,
        league: true,
        site: "Marblehead High School, Marblehead",
        result: "L", us: 22, them: 56,
        summary: "Zachary Dunn won the 50 meters in 6.0. Julian Capece cleared 5-10 for second in the high jump, Benjamin Blum threw 38-10 for second in the shot put, Marcus Morais was second in the mile (5:28.1) and Bennett Tenney was second in the 55-meter hurdles (8.2).",
        notes: ["The season opener: a three-team conference meet at Marblehead, scored as two dual meets. The Falcons lost to Marblehead and beat Winthrop to start 1–1"],
        results: [
          ["50 meters", "Zachary Dunn", "1st of 8", "6.0"],
          ["50 meters", "Calvin Bucco", "6th of 8", "6.6"],
          ["50 meters", "Keshav Patel", "7th of 8", "6.8"],
          ["55 hurdles", "Bennett Tenney", "2nd of 6", "8.2"],
          ["55 hurdles", "Cian McCarty", "3rd of 6", "9.8"],
          ["55 hurdles", "Stephan Makhlouta", "6th of 6", "12.9"],
          ["300 meters", "Joshua Theriault", "3rd of 7", "41.5"],
          ["300 meters", "Nathan Kounga", "4th of 7", "41.9"],
          ["300 meters", "Brayden Eason", "6th of 7", "44.0"],
          ["600 meters", "Andrew Morse", "4th of 7", "1:34.7"],
          ["600 meters", "Colin Wilhelm", "7th of 7", "2:03.1"],
          ["Mile", "Marcus Morais", "2nd of 7", "5:28.1"],
          ["High jump", "Julian Capece", "2nd of 9", "5-10"],
          ["High jump", "Andrew Morse", "4th of 9", "5-04"],
          ["Shot put", "Benjamin Blum", "2nd of 12", "38-10.00"],
          ["Shot put", "Grayson Haskell", "5th of 12", "33-10.00"],
          ["Shot put", "Ryan Moore", "6th of 12", "33-00.00"],
          ["Shot put", "Mason Agganis", "8th of 12", "29-07.50"]
        ],
        resultsNote: "Relays not included: the 4x400 results will be added once they're confirmed. Places are out of the athletes who finished or cleared a height.",
        sources: [{ label: "Danvers' score (ArbiterLive)", url: "https://www.arbiterlive.com/Teams/Schedule/9558142?activeEntityId=5538" },
          { label: "Marblehead's score (ArbiterLive)", url: "https://www.arbiterlive.com/Teams/Schedule/9558150?activeEntityId=13789" }]
      },
      {
        id: 10,
        date: "2026-12-10T16:30",
        opponent: "Winthrop",
        mascot: "Vikings",
        home: false,
        neutral: true,
        league: true,
        site: "Marblehead High School, Marblehead",
        result: "W", us: null, them: null,
        resultNote: "Score not posted yet",
        headline: "Falcons split opening tri-meet, move to 1–1",
        unofficial: "Partial, unofficial count: Danvers 48, Winthrop 15 in the 7 individual events with posted results (dual-meet scoring: 5-3-1). Relays and the other events aren't counted yet, so this isn't the final score.",
        summary: "The Falcons lost to Marblehead and beat Winthrop in the season-opening tri-meet at Marblehead, for a 1–1 start. Their event-by-event results are with the Marblehead meet.",
        notes: ["Scores against Marblehead: Danvers 22–56, Winthrop 8–70. The Danvers–Winthrop score will be added when it's available."],
        sources: [{ label: "Winthrop's schedule (ArbiterLive)", url: "https://www.arbiterlive.com/Teams/Schedule/9558152?activeEntityId=26112" }]
      },
      {
        id: 2,
        date: "2026-12-17T16:30",
        opponent: "Masconomet",
        mascot: "Chieftains",
        home: false,
        neutral: true,
        league: true,
        site: "Swampscott High School, Swampscott",
        result: "L", us: 22, them: 29,
        summary: "Zachary Dunn won the 55 meters in 6.80, Bennett Tenney won the 55-meter hurdles in a personal-best 8.39, and Julian Capece tied for first in the high jump at 5-6. Andrew Morse ran a personal-best 1:33.60 for second in the 600, and Benjamin Blum threw a personal-best 41-6.5 for second in the shot put.",
        notes: ["Danvers was scored against Masconomet. Places are out of everyone in the event at Swampscott High School"],
        results: [
          ["55 meters", "Zachary Dunn", "1st of 12", "6.80", "SB"],
          ["55 meters", "Joshua Theriault", "3rd of 12", "7.02", "PR"],
          ["55 meters", "Calvin Bucco", "7th of 12", "7.70", "PR"],
          ["55 hurdles", "Bennett Tenney", "1st of 7", "8.39", "PR"],
          ["55 hurdles", "Cian McCarty", "4th of 7", "10.34"],
          ["55 hurdles", "Stephan Makhlouta", "7th of 7", "11.50", "PR"],
          ["300 meters", "Nathan Kounga", "6th of 12", "42.03", "PR"],
          ["300 meters", "Brayden Eason", "8th of 12", "44.51"],
          ["300 meters", "Miles Lamontagne", "12th of 12", "49.28", "PR"],
          ["300 meters (JV)", "Carden McLaughlin", "3rd of 8", "47.67", "PR"],
          ["300 meters (JV)", "Matthew Makhlouta", "7th of 8", "49.16", "PR"],
          ["600 meters", "Andrew Morse", "2nd of 11", "1:33.60", "PR"],
          ["600 meters", "Brayden Hinchion", "7th of 11", "1:50.90", "PR"],
          ["600 meters", "Riley Hinchion", "8th of 11", "1:51.40", "PR"],
          ["1000 meters", "Atharva Aher", "8th of 10 (tie)", "3:52.00"],
          ["1000 meters", "Colin Wilhelm", "8th of 10 (tie)", "3:52.00", "SB"],
          ["Mile", "Jason Rooney", "7th of 8", "5:34.19", "PR"],
          ["Mile", "Levi James", "8th of 8", "5:38.36", "SB"],
          ["2 miles", "Marcus Morais", "4th of 8", "11:48.89", "SB"],
          ["2 miles", "Ethan Santiago", "8th of 8", "14:28.71"],
          ["4x400 relay", "Nathan Kounga, Joshua Theriault, Andrew Morse, Zachary Dunn", "4th of 4", "4:24.50"],
          ["High jump", "Julian Capece", "1st of 10 (tie)", "5-06"],
          ["High jump", "Brandon Weeks", "2nd of 10", "5-04", "PR"],
          ["High jump", "Andrew Morse", "5th of 10 (tie)", "5-02"],
          ["Shot put", "Benjamin Blum", "2nd of 15", "41-06.50", "PR"],
          ["Shot put", "Grayson Haskell", "6th of 15", "34-03.00", "SB"],
          ["Shot put", "Jefferson Seymour", "9th of 15", "33-03.00", "PR"],
          ["Shot put", "Ryan Moore", "12th of 15", "30-11.25"],
          ["Shot put (JV)", "Bradley Wilson", "1st of 10", "28-10.00", "PR"],
          ["Shot put (JV)", "Mason Agganis", "2nd of 10", "27-10.00"],
          ["Shot put (JV)", "Brandon Cobb", "3rd of 10", "25-09.50", "PR"],
          ["Shot put (JV)", "John Mancini", "5th of 10", "21-10.50", "SB"],
          ["Shot put (JV)", "Cullin Oak", "6th of 10", "21-10.00", "PR"],
          ["Shot put (JV)", "Hayden Irgens", "8th of 10", "19-01.00", "PR"]
        ],
        resultsNote: "Places are out of every finisher from all four teams. PR: a personal best · SB: a season best. JV races are junior varsity.",
        sources: [{ label: "Official results (athletic.net)", url: "https://www.athletic.net/TrackAndField/meet/682277/results/all" },
          { label: "Danvers' schedule (ArbiterLive)", url: "https://www.arbiterlive.com/Teams/Schedule/9558142?activeEntityId=5538" }]
      },
      {
        id: 3,
        date: "2026-12-28T14:00",
        name: "NEC Invitational",
        opponent: "NEC Invitational",
        home: false,
        league: true,
        tournament: true,
        site: "The Track at New Balance, Brighton",
        field: ["Beverly", "Gloucester", "Marblehead", "Masconomet", "Peabody", "Salem", "Saugus", "Swampscott", "Winthrop"],
        result: null, resultNote: "No team scoring",
        headline: "Dunn and Capece win at the NEC Invitational",
        summary: "Zachary Dunn won the 55 meters in 6.73 and Julian Capece won the triple jump with a personal-best 41-1.75 at the Track at New Balance. Capece also cleared 6 feet for third in the high jump, Bennett Tenney was third in the 55-meter hurdles in a personal-best 8.38, and the 4x200 relay was fourth in 1:39.41. The boys set 10 personal bests.",
        notes: ["Every Northeastern Conference team in one meet, with no team scoring"],
        results: [
          ["55 meters", "Zachary Dunn", "1st of 31", "6.73", "SB"],
          ["55 meters", "Joshua Theriault", "5th of 31", "7.02"],
          ["55 meters", "Calvin Bucco", "15th of 31", "7.29", "PR"],
          ["55 meters", "Keshav Patel", "27th of 31", "7.77", "PR"],
          ["55 hurdles", "Bennett Tenney", "3rd of 18", "8.38", "PR"],
          ["55 hurdles", "Stephan Makhlouta", "16th of 18", "11.24", "PR"],
          ["300 meters", "Nathan Kounga", "8th of 23", "38.63", "PR"],
          ["300 meters", "Joshua Theriault", "12th of 23", "39.21", "PR"],
          ["1000 meters", "Atharva Aher", "7th of 16", "3:19.84", "SB"],
          ["1000 meters", "Colin Wilhelm", "14th of 16", "3:38.10", "PR"],
          ["Mile", "Marcus Morais", "8th of 22", "5:06.04", "SB"],
          ["Mile", "Jason Rooney", "10th of 22", "5:21.94", "PR"],
          ["4x200 relay", "Zachary Dunn, Nathan Kounga, Joshua Theriault, Julian Capece", "4th of 7", "1:39.41"],
          ["High jump", "Julian Capece", "3rd of 12", "6-00", "SB"],
          ["High jump", "Brandon Weeks", "9th of 12 (tie)", "5-02"],
          ["Long jump", "Brandon Weeks", "6th of 16", "16-11.00", "PR"],
          ["Long jump", "Stephan Makhlouta", "14th of 16", "13-10.00", "SB"],
          ["Triple jump", "Julian Capece", "1st of 7", "41-01.75", "PR"],
          ["Shot put", "Benjamin Blum", "7th of 21", "37-01.50"],
          ["Shot put", "Grayson Haskell", "13th of 21", "32-01.25"],
          ["Shot put", "Jefferson Seymour", "16th of 21", "29-09.50"]
        ],
        resultsNote: "Places are out of every finisher from all ten teams. PR: a personal best · SB: a season best.",
        sources: [{ label: "Official results (Lancer Timing)", url: "https://lancertiming.com/results/winter27/northeast1228-b.pdf" }, { label: "Order of events", url: "https://lancertiming.com/nec-hs/2026-2027%20NEC%20Winter%20Invitational.pdf" }]
      },
      {
        id: 4,
        date: "2026-12-29T09:30",
        name: "NEC Freshman/Sophomore Championship",
        opponent: "NEC Freshman/Sophomore Championship",
        home: false,
        league: true,
        tournament: true,
        site: "Gloucester High School, Gloucester",
        field: ["Beverly", "Gloucester", "Marblehead", "Peabody", "Salem", "Saugus", "Swampscott", "Winthrop"],
        result: null, place: "6th of 9", score: "29 points",
        headline: "Morse wins the high jump at the NEC Freshman/Sophomore Championship",
        summary: "Andrew Morse won the high jump at 5-4 and was second in the 600 meters in a personal-best 1:30.81 in Gloucester. Riley Hinchion (1:45.46) and Brayden Hinchion (1:47.38) were fifth and sixth in the 600, and Bradley Wilson was fifth in the shot put at 30-9, all personal bests. The boys set 10 personal bests.",
        notes: ["The conference championship for ninth and tenth graders", "Team scores: Peabody 103, Marblehead 70, Swampscott 60.5, Gloucester 58, Winthrop 43.5, Danvers 29, Salem 19, Beverly 13, Saugus 5"],
        results: [
          ["55 meters", "Johnny McGinnity", "34th of 35", "9.05", "PR"],
          ["300 meters", "Brayden Eason", "9th of 19", "43.74", "PR"],
          ["300 meters", "Matthew Makhlouta", "16th of 19", "48.34", "PR"],
          ["600 meters", "Andrew Morse", "2nd of 7", "1:30.81", "PR"],
          ["600 meters", "Riley Hinchion", "5th of 7", "1:45.46", "PR"],
          ["600 meters", "Brayden Hinchion", "6th of 7", "1:47.38", "PR"],
          ["Mile", "Ethan Santiago", "15th of 15", "6:18.15", "PR"],
          ["High jump", "Andrew Morse", "1st of 6", "5-04"],
          ["Shot put", "Bradley Wilson", "5th of 17", "30-09.00", "PR"],
          ["Shot put", "Brandon Cobb", "11th of 17", "23-10.00"],
          ["Shot put", "Cullin Oak", "13th of 17", "22-05.00", "PR"],
          ["Shot put", "Johnny McGinnity", "14th of 17", "21-02.00", "PR"],
          ["Shot put", "Hayden Irgens", "16th of 17", "18-09.50"]
        ],
        resultsNote: "Places are out of every finisher; the 55-meter place is from the prelims. PR: a personal best.",
        sources: [{ label: "Official results and team scores (athletic.net)", url: "https://www.athletic.net/team/19210/track-and-field-indoor" }]
      },
      {
        id: 5,
        date: "2027-01-06T16:30",
        name: "Home meet: Beverly, Saugus and Winthrop",
        opponent: "Beverly, Saugus and Winthrop",
        home: true,
        league: true,
        site: "Danvers High School Field House, Danvers",
        field: ["Beverly", "Saugus", "Winthrop"],
        result: null,
        notes: ["Beverly, Saugus and Winthrop come to the Danvers field house"]
      },
      {
        id: 6,
        date: "2027-01-13T16:30",
        name: "NEC meet at Swampscott",
        opponent: "Swampscott and Peabody",
        home: false,
        league: true,
        site: "Swampscott High School, Swampscott",
        field: ["Swampscott", "Peabody"],
        result: null,
        notes: ["A conference meet with Swampscott and Peabody"]
      },
      {
        id: 7,
        date: "2027-01-20T16:30",
        opponent: "Gloucester",
        mascot: "Fishermen",
        home: false,
        league: true,
        site: "Gloucester High School, Gloucester",
        result: null,
        notes: ["A double dual at Gloucester: Danvers faces Gloucester while Winthrop faces Masconomet"]
      },
      {
        id: 8,
        date: "2027-01-27T16:30",
        name: "Home meet: Salem and Saugus",
        opponent: "Salem and Saugus",
        home: true,
        league: true,
        site: "Danvers High School Field House, Danvers",
        field: ["Salem", "Saugus"],
        result: null,
        notes: ["Salem and Saugus come to the Danvers field house"]
      },
      {
        id: 9,
        date: "2027-01-30T08:30",
        name: "NEC Championship Meet",
        opponent: "NEC Championship Meet",
        home: false,
        league: true,
        tournament: true,
        site: "Reggie Lewis Center, Boston",
        field: ["Beverly", "Gloucester", "Marblehead", "Masconomet", "Peabody", "Salem", "Saugus", "Swampscott", "Winthrop"],
        result: null,
        notes: ["The Northeastern Conference championship"]
      }
    ],
    players: [
      { name: "Benjamin Blum", pos: ["Throws"], grade: "Sr.", captain: false },
      { name: "Jason Rooney", pos: ["Distance"], grade: "Sr.", captain: true },
      { name: "Joshua Theriault", pos: ["Sprints"], grade: "Sr.", captain: false },
      { name: "Marcus Morais", pos: ["Distance"], grade: "Sr.", captain: false },
      { name: "Mason Agganis", pos: ["Throws"], grade: "Sr.", captain: false },
      { name: "Nathan Kounga", pos: ["Sprints"], grade: "Sr.", captain: false },
      { name: "Ryan Moore", pos: ["Throws"], grade: "Sr.", captain: false },
      { name: "Zachary Dunn", pos: ["Sprints"], grade: "Sr.", captain: false },
      { name: "Atharva Aher", pos: ["Middle distance"], grade: "Jr.", captain: false },
      { name: "Bennett Tenney", pos: ["Hurdles"], grade: "Jr.", captain: false },
      { name: "Brandon Weeks", pos: ["Jumps"], grade: "Jr.", captain: false },
      { name: "Calvin Bucco", pos: ["Sprints"], grade: "Jr.", captain: false },
      { name: "Cian McCarty", pos: ["Hurdles"], grade: "Jr.", captain: false },
      { name: "Colin Wilhelm", pos: ["Middle distance"], grade: "Jr.", captain: false },
      { name: "Grayson Haskell", pos: ["Throws"], grade: "Jr.", captain: false },
      { name: "Jefferson Seymour", pos: ["Throws"], grade: "Jr.", captain: false },
      { name: "John Mancini", pos: ["Throws"], grade: "Jr.", captain: false },
      { name: "Julian Capece", pos: ["Jumps"], grade: "Jr.", captain: false },
      { name: "Keshav Patel", pos: ["Sprints"], grade: "Jr.", captain: false },
      { name: "Stephan Makhlouta", pos: ["Hurdles"], grade: "Jr.", captain: false },
      { name: "Andrew Morse", pos: ["Middle distance", "Jumps"], grade: "So.", captain: false },
      { name: "Bradley Wilson", pos: ["Throws"], grade: "So.", captain: false },
      { name: "Brayden Eason", pos: ["Sprints"], grade: "So.", captain: false },
      { name: "Cullin Oak", pos: ["Throws"], grade: "So.", captain: false },
      { name: "Levi James", pos: ["Distance"], grade: "So.", captain: false },
      { name: "Matthew Makhlouta", pos: ["Sprints"], grade: "So.", captain: false },
      { name: "Miles Lamontagne", pos: ["Sprints"], grade: "So.", captain: false },
      { name: "Ethan Santiago", pos: ["Distance"], grade: "Fr.", captain: false },
      { name: "Brandon Cobb", pos: ["Throws"], grade: null, captain: false },
      { name: "Brayden Hinchion", pos: ["Middle distance"], grade: null, captain: false },
      { name: "Carden McLaughlin", pos: ["Sprints"], grade: null, captain: false },
      { name: "David Trueira", pos: ["Jumps"], grade: null, captain: false },
      { name: "Hayden Irgens", pos: ["Throws"], grade: null, captain: false },
      { name: "Johnny McGinnity", pos: ["Sprints", "Throws"], grade: null, captain: false },
      { name: "Riley Hinchion", pos: ["Middle distance"], grade: null, captain: false }
    ],
    pastIntro: "Past winters, meet by meet, plus every Danvers result at the MIAA state meets.",
    past: [
      {
        season: "2025–26",
        record: "3–6",
        coach: "Tom Walsh",
        captains: "Ben Wilhelm, Mason Ellsworth, Zach Dunn",
        allLeague: "Zach Dunn",
        allStars: "Julian Capece",
        games: [
          ["2025-12-12", 0, "Marblehead and eight more teams", "NEC", null, null, null, "Multi-team meet"],
          ["2025-12-17", 1, "Masconomet", "NEC", "L", 37, 49, "", "Masconomet won the relay and the mile, 300, 600, 1000 and 2-mile."],
          ["2025-12-29", 0, "NEC Freshman/Sophomore meet", "NEC", "2nd", "56 pts", null, "Gloucester High · 2nd; Peabody won with 62", "Bennett Tenney won the hurdles (9.7). Zach Fultz was second (7.10) and Julian Capece third in the dash, Capece was second in the high jump, and the 4x200 relay was second."],
          ["2026-01-07", 0, "Gloucester and one more team", "NEC", null, null, null, "Multi-team meet"],
          ["2026-01-14", 0, "Peabody", "NEC", null, null, null, "No score on file"],
          ["2026-01-22", 1, "Salem", "NEC", null, null, null, "No score on file"],
          ["2026-01-28", 0, "Marblehead", "NEC", "L", 37, 45, ""],
          ["2026-01-31", 0, "NEC Championship", "NEC", "7th", "34 pts", null, "Reggie Lewis Center, Roxbury · 7th of 10; Marblehead won with 93"],
          ["2026-02-05", 1, "Beverly", "NEC", "L", 39, 47, ""],
          ["2026-02-13", 0, "MIAA Division 4 Championship", "State", "13th", "13 pts", null, "The Track at New Balance, Boston", "Zach Dunn was second in the 55 dash (6.59), Julian Capece fifth in the high jump (6-0) and Jack Curcuru eighth in the dash (6.81)."]
        ],
        photo: { src: "../images/teams/boys-indoor-track.jpg", caption: "The 2025–26 Danvers boys indoor track team. Photo: Danvers High School Athletics" },
        tiles: [["Record", "3–6", "Coach Tom Walsh"], ["Division 4 meet", "13th", "13 points · The Track at New Balance"], ["MSTCA ranking", "Unranked", "Not in the Division 4 top 10 (Jan. 28)"]],
        note: "For multi-team meets, the result shows Danvers' place when it's known. Some duals have no score listed.",
        awards: "Salem News all-star: Zach Dunn"
      },
      {
        season: "2024–25",
        games: [
          ["2024-12-30", 0, "NEC Freshman/Sophomore meet", "NEC", "5th", "25 pts", null, "Gloucester High · 5th of 10; Swampscott won with 93"],
          ["2025-01-15", 0, "Marblehead", "NEC", "L", 21, 56, "A tri-meet at Swampscott"],
          ["2025-01-22", 0, "Salem", "NEC", "W", 64, 18, ""],
          ["2025-01-30", 1, "Beverly", "NEC", null, null, null, "No score on file"],
          ["2025-02-09", 0, "NEC Championship", "NEC", "5th", "35 pts", null, "Reggie Lewis Center, Roxbury · 5th of 9; Peabody won with 132"],
          ["2025-02-15", 0, "MIAA Division 4 Championship", "State", "7th", "19 pts", null, "Reggie Lewis Center, Boston"]
        ],
        tiles: [["Dual meets with scores", "1–1", "Of the meets on file"], ["NEC meet", "5th", "35 points · Reggie Lewis Center"], ["Division 4 meet", "7th", "19 points · Reggie Lewis Center"]],
        note: "For multi-team meets, the result shows Danvers' place when it's known. Some duals have no score listed.",
        awards: "Salem News all-star: Will Conklin"
      },
      {
        season: "2023–24",
        games: [
          ["2023-12-09", 0, "NEC Winter Invitational", "NEC", null, null, null, "The Track at New Balance · No team scoring; every Danvers result is below"],
          ["2023-12-13", 0, "Peabody and one more team", "NEC", null, null, null, "Multi-team meet"],
          ["2023-12-21", 0, "Beverly", "NEC", "L", 26, 60, "", "Tim Bowler won the shot put and Sean Moore the two-mile."],
          ["2024-01-04", 1, "Marblehead", "NEC", "L", 42, 44, ""],
          ["2024-01-10", 0, "Gloucester", "NEC", null, null, null, "No score on file"],
          ["2024-02-10", 0, "NEC Championship", "NEC", "36 pts", null, null, "Reggie Lewis Center, Roxbury · Peabody won with 117.5"],
          ["2024-02-18", 0, "MIAA Division 4 Championship", "State", "7th", "23 pts", null, "Reggie Lewis Center, Boston"]
        ],
        tiles: [["Dual meets with scores", "0–2", "Of the meets on file"], ["Division 4 meet", "7th", "23 points · Reggie Lewis Center"]],
        note: "For multi-team meets, the result shows Danvers' place when it's known. Some duals have no score listed.",
      }
    ],
    historyIntro: "Division 4 two-mile champions two winters running, Sean Moore in 2024 and Will Conklin in 2025, 7th-place teams at the Division 4 meet both years, and a sprinter who ran 6.59 in 2026.",
    banners: [],
    necTitles: [],
    seasons: [
      [2026, 3, 6, 0, "Tom Walsh", "7th at the NEC meet", "13th at the Division 4 meet"],
      [2025, null, null, null, "", "", "7th at the Division 4 meet"],
      [2024, null, null, null, "", "", "7th at the Division 4 meet"],
      [2023, null, null, null, "", "", "27th at the Division 2 meet"],
      [2022, 4, 2, 0, "", "", "11th at the Division 3 meet"],
      [2020, null, null, null, "Tom Walsh", "", ""],
      [2013, null, null, null, "John Norris", "Unbeaten in the NEC South (7–0)", ""]
    ],
    honors: [
      { year: 2026, captains: "Ben Wilhelm, Mason Ellsworth, Zach Dunn", allLeague: "Zach Dunn", note: "NEC All-Star: Julian Capece; Salem News all-star: Zach Dunn" },
      { year: 2025, captains: "", allLeague: "Owen Shanbar, Will Conklin", note: "Will Conklin, Division 4 two-mile champion; Meet of Champions: JJ Rooney (mile), Will Conklin (two-mile); Salem News all-stars: Will Conklin, JJ Rooney, Owen Shanbar" },
      { year: 2024, captains: "", allLeague: "", note: "Sean Moore, Division 4 two-mile champion and 8th at the Meet of Champions; Will Conklin 2nd in the Division 4 two-mile; Salem News all-stars: Sean Moore, JJ Rooney. Sean Moore: Moynihan Lumber Student-Athlete of the Month for May" },
      { year: 2023, captains: "", allLeague: "", note: "Will Conklin, 7th in the Division 2 two-mile as a sophomore; Chris McCrea, 8th in the 600" },
      { year: 2022, captains: "", allLeague: "", note: "Colin Kelter, NEC champion in the 300, an NEC Scholar Athlete and a Salem News all-star" },
      { year: 2021, captains: "", allLeague: "", note: "Salem News all-star: Luke Llewellyn; honorable mention: TJ Glowik (distance), Richard Poussard (high jump and 55 meters)" },
      { year: 2020, captains: "", allLeague: "", note: "NEC all-stars: JP Kelter, Tom Walfield; Tom Walsh: NEC Coach of the Year" },
      { year: 2019, captains: "", allLeague: "", note: "Anthony Spignese, Division 3 champion in the 300 (35.38)" },
      { year: 2018, captains: "", allLeague: "", note: "Salem News all-star: Anthony Spignese, for the second year in a row" },
      { year: 2017, captains: "", allLeague: "", note: "Anthony Spignese, 2nd in the 300 at the NEC meet as a sophomore (37.82) and a Salem News all-star" },
      { year: 2013, captains: "", allLeague: "", note: "NEC all-stars: James Bailey, Ryan Levesque, Joe Manson, Drew Piazza, Connor Rollins, John Thomas. John Norris, a Boston Globe Coach of the Year" }
    ],
    legendsNote: "Champions, record holders and the coach behind them.",
    legends: [
      {
        name: "Drew Piazza",
        role: "Class of 2013 · 600 and 1,000 meters",
        bio: "Still has the fastest 600 (1:23.16) and 1,000 (2:35.18) on the boys' list, both run in 2013. Piazza went on to New Hampshire and Virginia Tech, was second in the 800 at the NCAA indoor championships and placed fifth at the 2017 U.S. outdoor championships.",
        tags: ["1:23.16 for 600", "2:35.18 for 1,000", "First-team All-American"]
      },
      {
        name: "Anthony Spignese",
        role: "Division 3 champion 2019 · 300 meters",
        bio: "Won the Division 3 state title in the 300 in 35.38, more than a second faster than anyone else on the boys' list. Spignese then set the indoor 300 record at Assumption and was the NE10's Track Rookie of the Year.",
        tags: ["35.38 for 300", "State champion", "Assumption"]
      },
      {
        name: "Will Conklin",
        role: "Division 4 champion 2025 · Two-mile",
        bio: "Second in the Division 4 two-mile as a junior and first as a senior, in 9:32.79. Conklin's 4:20.95 mile and 9:23.13 two-mile, both from 2025, lead the boys' lists.",
        tags: ["4:20.95 mile", "9:23.13 two-mile"]
      },
      {
        name: "Sean Moore",
        role: "Division 4 champion 2024 · Two-mile",
        bio: "Won the Division 4 two-mile in 9:45.39, placed eighth at the Meet of Champions and ran 9:35.94 at the New England Championship, all in the winter of 2024.",
        tags: ["9:35.94 two-mile", "State champion"]
      },
      {
        name: "John Norris",
        role: "Head coach",
        bio: "Led the boys through an unbeaten 7–0 season in the NEC South in 2013, a 30th year of coaching, and was one of the Boston Globe's Coaches of the Year. Norris was NEC Coach of the Year 17 times between track and cross country.",
        tags: ["17× NEC Coach of the Year", "7–0 in 2013"]
      }
    ],
    milestones: [
      { year: "2013", text: "In his 30th year of coaching, John Norris leads the boys through an unbeaten NEC South season (7–0) and to 2nd at the Division 3 Coaches Relays, and the Boston Globe names him one of its Coaches of the Year. Between track and cross country he had been NEC Coach of the Year 17 times." },
      { year: "2019", text: "Anthony Spignese wins the Division 3 state title in the 300 meters in 35.38, still the fastest on the boys' list." },
      { year: "2022", text: "A 4–2 dual-meet winter, with wins over Gloucester, Swampscott, Masconomet and Beverly. Colin Kelter wins the NEC title in the 300." },
      { year: "2024", text: "Sean Moore wins the Division 4 two-mile in 9:45.39 with Will Conklin right behind him in 2nd, the 4x400 relay is 6th, and the Falcons place 7th with 23 points. Moore is 8th in the two-mile at the Meet of Champions." },
      { year: "2025", text: "Will Conklin wins the Division 4 two-mile in 9:32.79, JJ Rooney is 2nd in the mile and the Falcons place 7th at the Division 4 meet." },
      { year: "2026", text: "Zach Dunn runs 6.59 for 2nd in the Division 4 55 meters, and Julian Capece clears 6 feet for 5th in the high jump." }
    ],
    follow: [
      { kind: "Schedule", title: "Official schedule", text: "Every meet, time and change on the school's ArbiterLive page.", url: "https://www.arbiterlive.com/Teams?entityId=5538", go: "ArbiterLive" },
      { kind: "School", title: "Team page", text: "Coaches, program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/winter-track-and-field/", go: "danverspublicschools.org" },
      { kind: "Athletics", title: "Falcons Athletics", text: "The athletic department's site, with schedules for every level.", url: "https://www.danversfalconsathletics.com/", go: "danversfalconsathletics.com" },
      { kind: "Instagram", title: "@danverstrack", text: "The Danvers track team's own Instagram.", url: "https://www.instagram.com/danverstrack/", go: "Instagram" },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [
      { date: "2025", title: "Conklin claims gold at the Division 4 state meet", blurb: "Will Conklin's championship in the two-mile.", source: "Salem News", url: "https://www.salemnews.com/sports/weekend-area-roundup-danvers-conklin-claims-gold-medal-at-division-4-state-meet/article_7d0020ec-ebb1-11ef-a39e-d3c0a5da6cf8.html" },
      { date: "2022", title: "School records fall at the Division 3 state meet", blurb: "A record-breaking day for the Danvers boys.", source: "Salem News", url: "https://www.salemnews.com/sports/wednesdays-area-roundup-school-records-fall-as-danvers-boys-shine-at-division-3-state-meet/article_a608a56e-8f47-11ec-b639-636b22197344.html" },
      { date: "2019", title: "Spignese takes the Division 3 title at 300 meters", blurb: "Anthony Spignese wins the state championship in 35.38.", source: "Salem News", url: "https://www.salemnews.com/sports/weekend-area-roundup-danvers-sprinter-spignese-takes-d3-title-at-300-meters/article_6e6cf891-d642-54e4-8dd5-3c492b5925eb.html" }
    ],
    photos: [
      { src: "images/action/boys-shot-put.jpg", caption: "Winding up in the shot put", credit: "@danversfalconsathletics" },
      { src: "images/action/boys-side-by-side.jpg", caption: "Two Falcons racing side by side", credit: "@danversfalconsathletics" }
    ],
    returningNote: "Every Falcon who competed at last winter's state meets and is back this winter. The cards are written in js/athletes.js.",
    returningTitle: "Returning athletes to watch",
    division: "MIAA Division 4",
    historyNote: "The Record Book is the all-time top ten in every event (through Dec. 28, 2026), with the year and meet of each mark; \"h\" marks a hand-timed mark. Every Danvers result at the state meets in 2020 and since 2022, and at three NEC meets (December 2022, January 2023 and December 2023), is under Meet by Meet, with final marks rather than seed marks. Danvers ran in Division 3 in 2020 and 2022, Division 2 in 2023 and Division 4 since.",
    seasonsLabel: "on file",
    recordsNote: "A season is listed by the year it ended. A dash means too few meets on file have a score to give a record, and blank cells are details not on file.",
    honorsNote: "Captains aren't on file for these seasons.",
    champions: [["2025", "Will Conklin", "MIAA Division 4 champion, two-mile (9:32.79)"], ["2024", "Sean Moore", "MIAA Division 4 champion, two-mile (9:45.39)"]]
  },

  /* ================================ GIRLS ================================ */
  girls: {
    label: "Girls Indoor Track",
    short: "Girls",
    headCoach: "Erin St. Pierre",
    heroTitle: "Locilento and Conklin take fourth at the NEC Invitational",
    preview: "The Falcons opened 1–1 at Marblehead on Dec. 10, losing to Marblehead and beating Winthrop. On Dec. 17 they lost to Masconomet by half a point, 24.5–24, at Swampscott, where Tess Ryan won the 55, Flavia Locilento the 300 and Ella Stefanek the hurdles. At the NEC Invitational on Dec. 28, Locilento was fourth in the 300 and Grace Conklin fourth in the mile. The ninth and tenth graders tied for fifth of nine teams at their own conference championship in Gloucester on Dec. 29, where the 4x400 relay was second. Next is the first of two January home meets, with Beverly, Saugus and Winthrop on Wednesday, Jan. 6. The NEC Championship is Saturday, Jan. 30 at the Reggie Lewis Center.",
    stripTile: ["NEC Championship", "Jan 30", "Reggie Lewis Center, Boston"],
    scheduleNote: "The schedule can change. State divisional and All-State meets follow the conference championship for athletes who qualify.",
    links: { school: "https://danverspublicschools.org/dhs/athletics/winter-track-and-field/", schedule: "https://www.arbiterlive.com/Teams?entityId=5538" },
    staff: [["Head coach", "Erin St. Pierre"], ["Assistant coaches", "Philip Goudie, Annie Rose Carter, Pat Hennessey & Jeff Bartlett"]],
    about: [
      "Danvers runs winter track and field for boys and girls of every experience level. No background is needed, and many Falcons are multi-sport athletes trying the sport for the first time. Athletes are encouraged to try different events through the season.",
      "The Falcons compete in the Northeastern Conference against schools such as Marblehead, Peabody and Saugus, and the meets with Beverly and Swampscott are the most anticipated of the winter. Each year Danvers athletes qualify for the state divisional and All-State meets.",
      "Boys and girls home meets are held together in the Danvers High School field house, 60 Cabot Road."
    ],
    rosterNote: "The 2026–27 roster will be posted once the team is set.",
    schedule: [
      {
        id: 1,
        date: "2026-12-10T16:30",
        opponent: "Marblehead",
        mascot: "Magicians",
        home: false,
        league: true,
        site: "Marblehead High School, Marblehead",
        result: "L", us: 15, them: 71,
        summary: "Flavia Locilento (46.5) and Daniella Scarpaci (47.5) went one-two in the 300, and Grace Conklin was second in the mile in 6:07.4. Delia Smith (24-00) and Haley Roberts (23-08) were third and fourth in the shot put, and Ella Stefanek cleared 4-01 for third in the high jump.",
        notes: ["The season opener: a three-team conference meet at Marblehead, scored as two dual meets. The Falcons lost to Marblehead and beat Winthrop to start 1–1"],
        results: [
          ["50 meters", "Rylee Sullivan", "3rd of 10", "7.1"],
          ["50 meters", "Mary Margaret Andrews", "5th of 10", "7.4"],
          ["50 meters", "Shileigh Carpenter", "7th of 10", "8.1"],
          ["55 hurdles", "Amelia Baker", "4th of 6", "14.4"],
          ["55 hurdles", "Ella Stefanek", "6th of 6", "19.9"],
          ["300 meters", "Flavia Locilento", "1st of 7", "46.5"],
          ["300 meters", "Daniella Scarpaci", "2nd of 7", "47.5"],
          ["300 meters", "Brynn Sherman", "6th of 7", "51.2"],
          ["600 meters", "Margaret Lamar", "4th of 7", "1:59.6"],
          ["600 meters", "Olivia Henry", "6th of 7", "2:00.3"],
          ["600 meters", "Addison Moore", "7th of 7", "2:01.6"],
          ["Mile", "Grace Conklin", "2nd of 9", "6:07.4"],
          ["Mile", "Madyson Danish", "4th of 9", "6:23.2"],
          ["Mile", "Emily Sullivan", "5th of 9", "6:25.1"],
          ["2 miles", "Paige Sherman", "4th of 5", "14:48.6"],
          ["2 miles", "Kylie Walsh", "5th of 5", "14:48.9"],
          ["High jump", "Ella Stefanek", "3rd of 6", "4-01"],
          ["High jump", "Daniella Scarpaci", "6th of 6", "3-10"],
          ["Shot put", "Delia Smith", "3rd of 9", "24-00.00"],
          ["Shot put", "Haley Roberts", "4th of 9", "23-08.00"],
          ["Shot put", "Lydia Peabody", "8th of 9", "19-05.00"]
        ],
        resultsNote: "Relays not included: the 4x400 results will be added once they're confirmed. Places are out of the athletes who finished or cleared a height.",
        sources: [{ label: "Danvers' score (ArbiterLive)", url: "https://www.arbiterlive.com/Teams/Schedule/9558145?activeEntityId=5538" },
          { label: "Marblehead's score (ArbiterLive)", url: "https://www.arbiterlive.com/Teams/Schedule/9563461?activeEntityId=13789" }]
      },
      {
        id: 10,
        date: "2026-12-10T16:30",
        opponent: "Winthrop",
        mascot: "Vikings",
        home: false,
        neutral: true,
        league: true,
        site: "Marblehead High School, Marblehead",
        result: "W", us: null, them: null,
        resultNote: "Score not posted yet",
        headline: "Falcons split opening tri-meet, move to 1–1",
        unofficial: "Partial, unofficial count: Danvers 60, Winthrop 11 in the 8 individual events with posted results (dual-meet scoring: 5-3-1). Relays and the other events aren't counted yet, so this isn't the final score.",
        summary: "The Falcons lost to Marblehead and beat Winthrop in the season-opening tri-meet at Marblehead, for a 1–1 start. Their event-by-event results are with the Marblehead meet.",
        notes: ["Scores against Marblehead: Danvers 15–71, Winthrop 2–84. The Danvers–Winthrop score will be added when it's available."],
        sources: [{ label: "Winthrop's schedule (ArbiterLive)", url: "https://www.arbiterlive.com/Teams/Schedule/9563463?activeEntityId=26112" }]
      },
      {
        id: 2,
        date: "2026-12-17T16:30",
        opponent: "Masconomet",
        mascot: "Chieftains",
        home: false,
        neutral: true,
        league: true,
        site: "Swampscott High School, Swampscott",
        result: "L", us: 24, them: 24.5,
        headline: "Falcons fall to Masconomet by half a point, 24.5–24",
        summary: "Tess Ryan won the 55 meters in 7.49, Flavia Locilento won the 300 in 46.13, and Ella Stefanek won the 55-meter hurdles in a personal-best 9.78. Grace Conklin was second in the two-mile (12:44.67), Emily Sullivan was second in the mile (6:20.50), and the 4x400 relay took second in 4:56.15.",
        notes: ["Danvers was scored against Masconomet. Places are out of everyone in the event at Swampscott High School"],
        results: [
          ["55 meters", "Tess Ryan", "1st of 10", "7.49", "SB"],
          ["55 meters", "Rylee Sullivan", "3rd of 10", "8.54", "PR"],
          ["55 meters", "Mary Margaret Andrews", "8th of 10", "9.31", "PR"],
          ["55 hurdles", "Ella Stefanek", "1st of 7", "9.78", "PR"],
          ["55 hurdles", "Amelia Baker", "7th of 7", "12.50", "SB"],
          ["300 meters", "Flavia Locilento", "1st of 9", "46.13", "SB"],
          ["300 meters", "Daniella Scarpaci", "7th of 9", "48.15"],
          ["300 meters", "Brynn Sherman", "9th of 9", "50.01", "PR"],
          ["600 meters", "Addison Moore", "3rd of 10", "2:01.88"],
          ["600 meters", "Olivia Henry", "5th of 10", "2:02.24"],
          ["600 meters", "Margaret Lamar", "6th of 10", "2:03.22"],
          ["1000 meters", "Ella Cangiano", "3rd of 9", "4:20.00"],
          ["1000 meters", "Serena Magee", "4th of 9", "4:25.00"],
          ["Mile", "Emily Sullivan", "2nd of 10", "6:20.50", "SB"],
          ["Mile", "Paige Sherman", "5th of 10", "6:39.90", "SB"],
          ["Mile", "Kylie Walsh", "6th of 10", "6:40.44", "PR"],
          ["2 miles", "Grace Conklin", "2nd of 8", "12:44.67", "SB"],
          ["2 miles", "Madyson Danish", "7th of 8", "13:48.40", "SB"],
          ["4x400 relay", "Flavia Locilento, Daniella Scarpaci, Tess Ryan, Rylee Sullivan", "2nd of 3", "4:56.15"],
          ["High jump", "Daniella Scarpaci", "5th of 7 (tie)", "4-01", "PR"],
          ["High jump", "Ella Stefanek", "5th of 7 (tie)", "4-01"]
        ],
        resultsNote: "Places are out of every finisher from all four teams. PR: a personal best · SB: a season best. JV races are junior varsity.",
        sources: [{ label: "Official results (athletic.net)", url: "https://www.athletic.net/TrackAndField/meet/682277/results/all" },
          { label: "Danvers' schedule (ArbiterLive)", url: "https://www.arbiterlive.com/Teams/Schedule/9558145?activeEntityId=5538" }]
      },
      {
        id: 3,
        date: "2026-12-28T14:00",
        name: "NEC Invitational",
        opponent: "NEC Invitational",
        home: false,
        league: true,
        tournament: true,
        site: "The Track at New Balance, Brighton",
        field: ["Beverly", "Gloucester", "Marblehead", "Masconomet", "Peabody", "Salem", "Saugus", "Swampscott", "Winthrop"],
        result: null, resultNote: "No team scoring",
        headline: "Locilento and Conklin take fourth at the NEC Invitational",
        summary: "Flavia Locilento was fourth in the 300 meters in 44.03 and seventh in the 55 in 8.04, both personal bests, at the Track at New Balance, and Grace Conklin was fourth in the mile in 5:49.08. Daniella Scarpaci was seventh in both the long jump (14-8) and the high jump (4-4), and Olivia Henry was seventh in the 600 in 1:56.18. The girls set seven personal bests.",
        notes: ["Every Northeastern Conference team in one meet, with no team scoring"],
        results: [
          ["55 meters", "Flavia Locilento", "7th of 25", "8.04", "PR"],
          ["55 hurdles", "Ella Stefanek", "12th of 17", "10.68"],
          ["55 hurdles", "Amelia Baker", "16th of 17", "11.96", "PR"],
          ["300 meters", "Flavia Locilento", "4th of 24", "44.03", "PR"],
          ["300 meters", "Daniella Scarpaci", "10th of 24", "45.75", "PR"],
          ["300 meters", "Sabrina Stoney", "22nd of 24", "54.48", "SB"],
          ["600 meters", "Olivia Henry", "7th of 11", "1:56.18", "SB"],
          ["600 meters", "Addison Moore", "10th of 11", "1:58.48", "SB"],
          ["Mile", "Grace Conklin", "4th of 26", "5:49.08", "SB"],
          ["Mile", "Madyson Danish", "11th of 26", "6:18.23", "SB"],
          ["Mile", "Emily Sullivan", "12th of 26", "6:18.60", "SB"],
          ["Mile", "Paige Sherman", "21st of 26", "6:41.30"],
          ["High jump", "Daniella Scarpaci", "7th of 11", "4-04", "PR"],
          ["High jump", "Ella Stefanek", "8th of 11", "4-04", "SB"],
          ["Long jump", "Daniella Scarpaci", "7th of 13", "14-08.00", "PR"],
          ["Shot put", "Haley Roberts", "14th of 22", "22-04.50"],
          ["Shot put", "Lydia Peabody", "19th of 22", "19-08.50", "PR"],
          ["Shot put", "Delia Smith", "21st of 22", "18-05.00"]
        ],
        resultsNote: "Places are out of every finisher from all ten teams. PR: a personal best · SB: a season best.",
        sources: [{ label: "Official results (Lancer Timing)", url: "https://lancertiming.com/results/winter27/northeast1228-g.pdf" }, { label: "Order of events", url: "https://lancertiming.com/nec-hs/2026-2027%20NEC%20Winter%20Invitational.pdf" }]
      },
      {
        id: 4,
        date: "2026-12-29T09:30",
        name: "NEC Freshman/Sophomore Championship",
        opponent: "NEC Freshman/Sophomore Championship",
        home: false,
        league: true,
        tournament: true,
        site: "Gloucester High School, Gloucester",
        field: ["Beverly", "Gloucester", "Marblehead", "Peabody", "Salem", "Saugus", "Swampscott", "Winthrop"],
        result: null, place: "5th of 9 (tie)", score: "25 points",
        headline: "4x400 relay takes second at the NEC Freshman/Sophomore Championship",
        summary: "Ella Cangiano, Serena Magee, Margaret Lamar and Rylee Sullivan took second in the 4x400 relay in 4:56.99 in Gloucester. Magee was also fifth in the 1000 meters (3:36.92), and Sullivan (8.35 in the 55) and Kylie Walsh (6:34.54 in the mile) were each sixth, all in personal bests. The girls set eight personal bests.",
        notes: ["The conference championship for ninth and tenth graders", "Team scores: Peabody 103, Gloucester 98, Marblehead 79, Swampscott 26, Danvers 25, Saugus 25, Salem 16, Beverly 16, Winthrop 3"],
        results: [
          ["55 meters", "Rylee Sullivan", "6th of 41", "8.35", "PR"],
          ["55 meters", "Mary Margaret Andrews", "10th of 41", "8.65", "PR"],
          ["55 meters", "Shileigh Carpenter", "21st of 41", "9.16", "SB"],
          ["55 meters", "Penelope Tavilla", "30th of 41", "9.50", "PR"],
          ["55 meters", "Kamea Ancahas", "35th of 41", "10.09", "PR"],
          ["300 meters", "Brynn Sherman", "10th of 24", "51.45"],
          ["300 meters", "Brielle Tavella", "15th of 24", "53.32", "PR"],
          ["1000 meters", "Serena Magee", "5th of 14", "3:36.92", "PR"],
          ["1000 meters", "Ella Cangiano", "9th of 14", "3:51.46"],
          ["1000 meters", "Madelyn Shaffaval", "12th of 14", "4:08.78", "PR"],
          ["Mile", "Kylie Walsh", "6th of 10", "6:34.54", "PR"],
          ["4x200 relay", "Mary Margaret Andrews, Shileigh Carpenter, Brynn Sherman, Brielle Tavella", "5th of 6", "2:20.75"],
          ["4x400 relay", "Ella Cangiano, Serena Magee, Margaret Lamar, Rylee Sullivan", "2nd of 6", "4:56.99"]
        ],
        resultsNote: "Places are out of every finisher. The top eight in the 55 meters ran a final; the other 55 places are from the prelims. PR: a personal best · SB: a season best.",
        sources: [{ label: "Official results and team scores (athletic.net)", url: "https://www.athletic.net/team/19210/track-and-field-indoor" }]
      },
      {
        id: 5,
        date: "2027-01-06T16:30",
        name: "Home meet: Beverly, Saugus and Winthrop",
        opponent: "Beverly, Saugus and Winthrop",
        home: true,
        league: true,
        site: "Danvers High School Field House, Danvers",
        field: ["Beverly", "Saugus", "Winthrop"],
        result: null,
        notes: ["Beverly, Saugus and Winthrop come to the Danvers field house"]
      },
      {
        id: 6,
        date: "2027-01-13T16:30",
        name: "NEC meet at Swampscott",
        opponent: "Swampscott and Peabody",
        home: false,
        league: true,
        site: "Swampscott High School, Swampscott",
        field: ["Swampscott", "Peabody"],
        result: null,
        notes: ["A conference meet with Swampscott and Peabody"]
      },
      {
        id: 7,
        date: "2027-01-20T16:30",
        opponent: "Gloucester",
        mascot: "Fishermen",
        home: false,
        league: true,
        site: "Gloucester High School, Gloucester",
        result: null,
        notes: ["A double dual at Gloucester: Danvers faces Gloucester while Winthrop faces Masconomet"]
      },
      {
        id: 8,
        date: "2027-01-27T16:30",
        name: "Home meet: Salem and Saugus",
        opponent: "Salem and Saugus",
        home: true,
        league: true,
        site: "Danvers High School Field House, Danvers",
        field: ["Salem", "Saugus"],
        result: null,
        notes: ["Salem and Saugus come to the Danvers field house"]
      },
      {
        id: 9,
        date: "2027-01-30T08:30",
        name: "NEC Championship Meet",
        opponent: "NEC Championship Meet",
        home: false,
        league: true,
        tournament: true,
        site: "Reggie Lewis Center, Boston",
        field: ["Beverly", "Gloucester", "Marblehead", "Masconomet", "Peabody", "Salem", "Saugus", "Swampscott", "Winthrop"],
        result: null,
        notes: ["The Northeastern Conference championship"]
      }
    ],
    players: [
      { name: "Addison Moore", pos: ["Middle distance"], grade: "Sr.", captain: false },
      { name: "Delia Smith", pos: ["Throws"], grade: "Sr.", captain: false },
      { name: "Emily Sullivan", pos: ["Distance"], grade: "Sr.", captain: false },
      { name: "Grace Conklin", pos: ["Distance"], grade: "Sr.", captain: false },
      { name: "Olivia Henry", pos: ["Middle distance"], grade: "Sr.", captain: false },
      { name: "Tess Ryan", pos: ["Sprints"], grade: "Sr.", captain: false },
      { name: "Amelia Baker", pos: ["Hurdles"], grade: "Jr.", captain: false },
      { name: "Daniella Scarpaci", pos: ["Sprints", "Jumps"], grade: "Jr.", captain: false },
      { name: "Ella Stefanek", pos: ["Hurdles", "Jumps"], grade: "Jr.", captain: false },
      { name: "Flavia Locilento", pos: ["Sprints"], grade: "Jr.", captain: false },
      { name: "Haley Roberts", pos: ["Throws"], grade: "Jr.", captain: false },
      { name: "Madyson Danish", pos: ["Distance"], grade: "Jr.", captain: false },
      { name: "Paige Sherman", pos: ["Distance"], grade: "Jr.", captain: false },
      { name: "Sabrina Stoney", pos: ["Sprints"], grade: "Jr.", captain: false },
      { name: "Ella Cangiano", pos: ["Middle distance"], grade: "So.", captain: false },
      { name: "Kylie Walsh", pos: ["Distance"], grade: "So.", captain: false },
      { name: "Margaret Lamar", pos: ["Middle distance", "Jumps"], grade: "So.", captain: false },
      { name: "Rylee Sullivan", pos: ["Sprints"], grade: "So.", captain: false },
      { name: "Shileigh Carpenter", pos: ["Sprints"], grade: "So.", captain: false },
      { name: "Brielle Tavella", pos: ["Sprints"], grade: null, captain: false },
      { name: "Brynn Sherman", pos: ["Sprints"], grade: null, captain: false },
      { name: "Kamea Ancahas", pos: ["Sprints"], grade: null, captain: false },
      { name: "Lydia Peabody", pos: ["Throws"], grade: null, captain: false },
      { name: "Madelyn Shaffaval", pos: ["Middle distance"], grade: null, captain: false },
      { name: "Mary Margaret Andrews", pos: ["Sprints"], grade: null, captain: false },
      { name: "Penelope Tavilla", pos: ["Sprints"], grade: null, captain: false },
      { name: "Serena Magee", pos: ["Middle distance"], grade: null, captain: false }
    ],
    pastIntro: "Past winters, meet by meet, plus every Danvers result at the MIAA state meets.",
    past: [
      {
        season: "2025–26",
        record: "3–5–1",
        coach: "Erin St. Pierre",
        allLeague: "Tess Ryan",
        allStars: "Grace Conklin",
        games: [
          ["2025-12-12", 0, "Marblehead and eight more teams", "NEC", null, null, null, "Multi-team meet"],
          ["2025-12-17", 1, "Masconomet", "NEC", "L", 34, 52, ""],
          ["2025-12-29", 0, "NEC Freshman/Sophomore meet", "NEC", "4th", "34 pts", null, "Gloucester High · 4th; Peabody won with 113", "Ella Stefanek won the hurdles (10.3), Madyson Danish was second in the 1000 (3:28), and Flavia Locilento was third in the high jump and fourth in the 300 (47.28)."],
          ["2026-01-07", 0, "Gloucester and one more team", "NEC", null, null, null, "Multi-team meet"],
          ["2026-01-14", 0, "Peabody", "NEC", "L", 18, 68, "", "Ayanna Cirame won the 55-meter hurdles and the high jump for Peabody."],
          ["2026-01-22", 1, "Salem", "NEC", null, null, null, "No score on file"],
          ["2026-01-28", 0, "Marblehead", "NEC", "L", 32, 39, ""],
          ["2026-01-31", 0, "NEC Championship", "NEC", "6th", "43 pts", null, "Reggie Lewis Center, Roxbury · 6th of 10; Peabody won with 121"],
          ["2026-02-05", 0, "Beverly", "NEC", "L", 22, 64, "A meet with Gloucester and two more teams"],
          ["2026-02-14", 0, "MIAA Division 4 Championship", "State", "19th", "13 pts", null, "The Track at New Balance, Boston", "Tess Ryan was third in the 55 dash (7.30), the 4x200 relay fifth (1:50.63) and Grace Conklin sixth in the 2-mile (11:58.46)."]
        ],
        photo: { src: "../images/teams/girls-indoor-track.jpg", caption: "The 2025–26 Danvers girls indoor track team. Photo: Danvers High School Athletics" },
        tiles: [["Record", "3–5–1", "Coach Erin St. Pierre"], ["Division 4 meet", "19th", "13 points · The Track at New Balance"], ["MSTCA ranking", "Unranked", "Not in the Division 4 top 10 (Jan. 22)"]],
        note: "For multi-team meets, the result shows Danvers' place when it's known. Some duals have no score listed.",
      },
      {
        season: "2024–25",
        games: [["2024-12-30", 0, "NEC Freshman/Sophomore meet", "NEC", "4th", "49 pts", null, "Gloucester High · 4th of 10; Peabody won with 99"], ["2025-01-15", 1, "Peabody", "NEC", "L", 33, 48, ""], ["2025-01-15", 0, "Marblehead", "NEC", "L", 22, 55, "A tri-meet at Swampscott", "Sabina Sturgeon won the 300 and Grace Conklin the 2-mile."], ["2025-01-15", 0, "Swampscott", "NEC", "L", 29, 48, "A tri-meet at Swampscott", "Sabina Sturgeon won the 300, Grace Conklin the 2-mile and Ava Patch the 600."], ["2025-01-22", 0, "Salem", "NEC", "W", 70, 0, "", "Danvers won every event: Tess Ryan (dash), Ella Stefanek (hurdles), Sabina Sturgeon (300), Madyson Danish (600), Paige Sherman (1000), Emily Sullivan (2-mile), Flavia Locilento (high jump), Sabrina Stoney (shot put) and the 4x400 relay among them."], ["2025-01-30", 1, "Beverly", "NEC", null, null, null, "No score on file"], ["2025-02-09", 0, "NEC Championship", "NEC", "5th", "48 pts", null, "Reggie Lewis Center, Roxbury · 5th of 8; Peabody won with 80"], ["2025-02-15", 0, "MIAA Division 4 Championship", "State", "19th", "8 pts", null, "Reggie Lewis Center, Boston"]],
        tiles: [["Dual meets with scores", "1–1", "Of the meets on file"], ["NEC meet", "5th", "48 points · Reggie Lewis Center"], ["Division 4 meet", "19th", "8 points · Reggie Lewis Center"]],
        note: "For multi-team meets, the result shows Danvers' place when it's known. Some duals have no score listed.",
        awards: "Salem News all-star: Tess Ryan"
      },
      {
        season: "2023–24",
        games: [
          ["2023-12-09", 0, "NEC Winter Invitational", "NEC", null, null, null, "The Track at New Balance · No team scoring; every Danvers result is below"],
          ["2023-12-13", 0, "Peabody and one more team", "NEC", null, null, null, "Multi-team meet"],
          ["2023-12-21", 0, "Beverly", "NEC", "L", 15, 71, ""],
          ["2024-01-04", 1, "Marblehead", "NEC", "L", 26, 60, ""],
          ["2024-01-10", 0, "Gloucester", "NEC", null, null, null, "No score on file"],
          ["2024-02-10", 0, "NEC Championship", "NEC", "6th", "16 pts", null, "Reggie Lewis Center, Roxbury · 6th of 8; Marblehead won"],
          ["2024-02-18", 0, "MIAA Division 4 Championship", "State", "34th", "1 pt", null, "Reggie Lewis Center, Boston"]
        ],
        tiles: [["Dual meets with scores", "0–2", "Of the meets on file"], ["NEC meet", "6th", "16 points · Reggie Lewis Center"], ["Division 4 meet", "34th", "1 pt · Reggie Lewis Center"]],
        note: "For multi-team meets, the result shows Danvers' place when it's known. Some duals have no score listed.",
      }
    ],
    historyIntro: "State champions in 1978 and 1979 in the spring, and a sprinter and a distance runner scoring at the Division 4 meet the last two winters.",
    banners: [],
    necTitles: [],
    seasons: [
      [2026, 3, 5, 1, "Erin St. Pierre", "6th at the NEC meet", "19th at the Division 4 meet"],
      [2025, null, null, null, "", "", "19th at the Division 4 meet"],
      [2024, null, null, null, "", "", "34th at the Division 4 meet"],
      [2023, null, null, null, "", "", "13th at the Division 2 meet"],
      [2022, 3, 4, 0, "", "", "20th at the Division 3 meet"],
      [2020, null, null, null, "", "", "Tied for 20th at the Division 3 meet"]
    ],
    honors: [
      { year: 2026, captains: "", allLeague: "Tess Ryan", note: "NEC All-Star: Grace Conklin" },
      { year: 2025, captains: "", allLeague: "Tess Ryan, Jenea Cash, Flavia Locilento, Sabina Sturgeon", note: "Salem News all-star: Tess Ryan" },
      { year: 2024, captains: "", allLeague: "", note: "Bobbi Serino, 8th in the Division 4 mile and Moynihan Lumber Student-Athlete of the Month for April" },
      { year: 2023, captains: "", allLeague: "", note: "3rd at the Division 2 meet: Emma Eagan (two-mile, 11:41.42) and Cali Abbatessa (shot put, 33-6); both went on to the All-State meet. Salem News all-stars: Cali Abbatessa, Emma Eagan, Courtney Hinchion; honorable mention: Lily Delafano, Bobbi Serino, Olivia St. Pierre, Katie Walfield" },
      { year: 2022, captains: "", allLeague: "", note: "Arianna Bezanson, NEC champion in the 300, an NEC Scholar Athlete and a Salem News all-star; honorable mention: Emma Eagan" },
      { year: 2020, captains: "", allLeague: "", note: "NEC all-stars: Allison Kasprzak, Gabby Sherrick; Salem News all-stars: Jianna Durand (high jump and hurdles), Allison Kasprzak (middle distance), Gabby Sherrick (distance)" },
      { year: 2013, captains: "", allLeague: "", note: "NEC all-stars: Ashley Brooks, Meghan Kellard, Xanthi Pantazelos" },
      { year: 2012, captains: "", allLeague: "", note: "NEC all-stars: Samantha DiBella, Catreida Dominick, Xanthi Pantazelos" }
    ],
    legendsNote: "Names from the top of the record lists.",
    legends: [
      {
        name: "Heather Wilson",
        role: "Class of 2004 · Two-mile",
        bio: "The fastest two-mile on the girls' list, 11:14.45 at the 2004 New England Championships. Wilson went on to Amherst, placed 12th at the 2007 NCAA Division III cross country championships as the top finisher on the national championship team, and entered the Danvers High Hall of Fame in 2018.",
        tags: ["11:14.45 two-mile", "All-American", "Hall of Fame 2018"]
      },
      {
        name: "Catalina Dominick",
        role: "2012 · Distance",
        bio: "Leads the girls' list in the 1,000 with 3:01.70 at the 2012 All-State meet and is second in the two-mile at 11:17.81, from the same winter. The next year brought a Division 4 Eastern Mass. cross country title.",
        tags: ["3:01.70 for 1,000", "11:17.81 two-mile"]
      },
      {
        name: "Christina Kaczynski",
        role: "2007–2010 · 300 to 1,000 meters",
        bio: "On the girls' all-time lists at four distances: 43.53 for the 300, 1:40.85 for the 600, 2:28.74 for the 800 and 3:05.71 for the 1,000.",
        tags: ["43.53 for 300", "1:40.85 for 600"]
      },
      {
        name: "Arianna Bezanson",
        role: "NEC champion 2022 · 300 meters",
        bio: "Won the Northeastern Conference title in the 300 in 2022, the same school year as an All-American season in soccer, and was an NEC Scholar Athlete.",
        tags: ["NEC champion", "Two-sport star"]
      }
    ],
    milestones: [
      { year: "1978", text: "The Danvers girls win the MIAA state track championship, and repeat in 1979 (both in the spring season)." },
      { year: "2022", text: "Dual-meet wins over Winthrop, Gloucester and Swampscott, and an NEC title for Arianna Bezanson in the 300." },
      { year: "2023", text: "Seniors Emma Eagan (two-mile) and Cali Abbatessa (shot put) each take 3rd at the Division 2 meet and qualify for All-States; the girls score 14 points for 13th." },
      { year: "2025", text: "Grace Conklin is 4th in the Division 4 two-mile as a sophomore and Tess Ryan 7th in the 55 meters." },
      { year: "2026", text: "Tess Ryan takes 3rd in the Division 4 55 meters in 7.30, and Grace Conklin is 6th in the two-mile." }
    ],
    follow: [
      { kind: "Schedule", title: "Official schedule", text: "Every meet, time and change on the school's ArbiterLive page.", url: "https://www.arbiterlive.com/Teams?entityId=5538", go: "ArbiterLive" },
      { kind: "School", title: "Team page", text: "Coaches, program notes and announcements from Danvers High School.", url: "https://danverspublicschools.org/dhs/athletics/winter-track-and-field/", go: "danverspublicschools.org" },
      { kind: "Athletics", title: "Falcons Athletics", text: "The athletic department's site, with schedules for every level.", url: "https://www.danversfalconsathletics.com/", go: "danversfalconsathletics.com" },
      { kind: "Instagram", title: "@danverstrack", text: "The Danvers track team's own Instagram.", url: "https://www.instagram.com/danverstrack/", go: "Instagram" },
      { kind: "Instagram", title: "@danversfalconsathletics", text: "The Danvers High School athletic department's Instagram: game days, results and photos for every team.", url: "https://www.instagram.com/danversfalconsathletics/", go: "Instagram" }
    ],
    news: [],
    photos: [
      { src: "images/action/girls-high-jump.jpg", caption: "Clearing the bar in the high jump", credit: "@danversfalconsathletics" },
      { src: "images/action/girls-over-a-hurdle.jpg", caption: "Over a hurdle", credit: "@danversfalconsathletics" },
      { src: "images/action/girls-in-the-pack.jpg", caption: "Running in the pack", credit: "@danversfalconsathletics" },
      { src: "images/action/girls-mid-race.jpg", caption: "Mid-race on the track", credit: "@danversfalconsathletics" },
      { src: "images/action/girls-two-falcons.jpg", caption: "Two Falcons racing past the hurdles", credit: "@danversfalconsathletics" }
    ],
    returningNote: "Every Falcon who competed at last winter's state meets and is back this winter. The cards are written in js/athletes.js.",
    returningTitle: "Returning athletes to watch",
    division: "MIAA Division 4",
    historyNote: "The Record Book is the all-time top ten in every event (through Dec. 28, 2026), with the year and meet of each mark; \"h\" marks a hand-timed mark. Every Danvers result at the state meets in 2020 and since 2022, and at three NEC meets (December 2022, January 2023 and December 2023), is under Meet by Meet, with final marks rather than seed marks. Danvers ran in Division 3 in 2020 and 2022, Division 2 in 2023 and Division 4 since.",
    seasonsLabel: "on file",
    recordsNote: "A season is listed by the year it ended. A dash means too few meets on file have a score to give a record, and blank cells are details not on file.",
    honorsNote: "Captains aren't on file for these seasons."
  }
};
