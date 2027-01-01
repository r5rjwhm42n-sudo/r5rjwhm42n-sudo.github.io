# Source notes taken off the site pages

In December 2026 the site stopped showing where its information comes from. Every sentence that was removed or reworded is kept here, with the file it came from, so each fact can still be checked.

Still in the data files, but not shown on the pages:
- each game's `sources` list (the popups show only stories, recaps, box scores and replays)
- the `source` line in each fall sport's `pastgames.js`
- athletic.net's team-records link in `cross-country/js/data.js` (`ALL_TIME_SOURCE`)


## basketball/index.html

- Was: From the school's record book. A season is listed by the year it ended, and blank cells are details the book doesn't have.
  Now: A season is listed by the year it ended, and blank cells are details not on file.
- Was: From the record book. Seasons it has nothing for are left out.
  Now: Seasons with nothing on file are left out.

## basketball/js/archive.js

- Was: Every game on the school's ArbiterLive schedule, checked against High School on SI.
  Now: (removed)
- Was: Every game on the school's ArbiterLive schedule, plus 5 more from High School on SI.
  Now: (removed)
- Was: Every game on the school's ArbiterLive schedule, checked against High School on SI.
  Now: (removed)
- Was: Every game on the school's ArbiterLive schedule, plus 2 more from High School on SI.
  Now: (removed)
- Was: "Score from High School on SI"
  Now: ""
- Was: "Score from High School on SI"
  Now: ""
- Was: "Score from High School on SI"
  Now: ""
- Was: "Score from High School on SI"
  Now: ""
- Was: "Score from High School on SI"
  Now: ""
- Was: "Score from High School on SI"
  Now: ""
- Was: "Score from High School on SI"
  Now: ""
- Was: The 2–18 record is from the school record book; the results on file add up to 2–16.
  Now: The games listed add up to 2–16.
- Was: The 6–14 record is from the school record book; the results on file add up to 5–11.
  Now: The games listed add up to 5–11.
- Was: "note": "The results on file add up to 5–15."
  Now: "note": ""
- Was: "note": "The results on file add up to 5–15."
  Now: "note": ""

## basketball/js/data.js

- Was: Score from ArbiterLive; High School on SI has the same score (2 places)
  Now: (removed)
- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: , linked from the school's team page.
  Now: .
- Was: , linked from the school's team page.
  Now: .
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: scheduleNote: "Dates, times and gyms are from the school's ArbiterLive schedule for 2026–27 and can change; it has the latest." (2 places)
  Now: scheduleNote: "Dates, times and gyms can change."
- Was: statsNote: "Box scores from the stats the team posts on MaxPreps." (2 places)
  Now: statsNote: ""
- Was: Tournament name and round from the Boston Globe's scoreboard and The Daily Item
  Now: (removed)
- Was: Final score from Salem Academy athletics, High School on SI and ArbiterLive
  Now: (removed)
- Was: The team's MaxPreps box score adds up to 49 of Danvers' 50 points, so one point isn't credited to a player
  Now: One of Danvers' 50 points isn't credited to a player in the box score
- Was: Changed from Peabody: Danvers' and Salem Academy's ArbiterLive schedules and the NFHS Network all list Salem Academy
  Now: Opponent changed from Peabody to Salem Academy
- Was: Changed from Salem Academy, which has its own home game that afternoon. Peabody's ArbiterLive and the NFHS Network list Peabody; Danvers' ArbiterLive still says Salem Academy
  Now: Opponent changed from Salem Academy, which has its own home game that afternoon. Check before you go
- Was: The record book lists this season as 8–12; one game isn't in the results on file.
  Now: The season record was 8–12; one game's score isn't available.
- Was: historyNote: "Title years follow the school's team page. The record book also marks 1970 and 2011 as NEC championship seasons and has no entry for 1964. Tournament scores and seeds since 1998 are from the MIAA's bracket archive, with the state semifinals and finals checked against Patch, ESPN Boston and CBS Boston; where the record book understated a run (2011, 2014), the bracket is used."
  Now: historyNote: ""
- Was: historyNote: "Title years are the seasons the record book marks as NEC champions. Tournament seeds and scores for every year since 1996 are from the MIAA's bracket archive. In a few years (1996, 2001–2003, 2007, 2009, 2011, 2013, 2016) the record book's season record is one or two games off the MIAA's pre-tournament record plus the tournament games; the record book's figure is shown."
  Now: historyNote: ""
- Was: also a Salem News all-star (Blue and White Hall of Fame)
  Now: also a Salem News all-star
- Was: legendsNote: "From the program's record book."
  Now: legendsNote: ""
- Was: won six straight conference titles in the record book and
  Now: won six straight conference titles and
- Was: has won five conference titles in the record book and
  Now: has won five conference titles and
- Was: The NFHS Network lists this stream at 6:30, an hour after the 5:30 start on the school's schedule.
  Now: The stream is listed for 6:30, an hour after the 5:30 start.
- Was: (MIAA bracket; the record book lists a second-round loss)
  Now: (removed)
- Was: (MIAA bracket; the record book lists a loss to Lynn)
  Now: (removed)
- Was: (the record book calls it the quarterfinals)
  Now: (removed)
- Was: The program's 1,000-point scorers, from the record book.
  Now: The program's 1,000-point scorers.

## cross-country/index.html

- Was: The 20 fastest 5,000-meter times by Danvers runners, from <a id="alltime-src" target="_blank" rel="noopener">athletic.net's team records</a> (results back to about 2000).
  Now: The 20 fastest 5,000-meter times by Danvers runners, with results back to about 2000.
- Was: Dual-meet records. 2025 per the DHS athletics page.
  Now: Dual-meet records.
- Was: Meet write-ups and results from around the web.
  Now: Meet write-ups and results.

## cross-country/js/data.js

- Was: (from the Boston Globe's All-Scholastics)
  Now: (removed)
- Was: by a Danvers girl on athletic.net's all-time list
  Now: by a Danvers girl on the all-time list
- Was: "Times from the team's results sheet"
  Now: ""
- Was: "Times from the team's results sheet"
  Now: ""

## cross-country/js/site.js

- Was: $("#alltime-src").href = ALL_TIME_SOURCE;
  Now: (removed)
- Was: const srcs =
  Now: let srcs =
- Was: if (srcs.length) body += `<h4>Links</h4>
  Now: srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4>

## css/fx.css

- Was: 
  Now: main p.sub.fine:empty, main p.fine:empty, p.credit:empty { display: none; }

## esports/index.html

- Was: From the MSAA's list of past champions. Underlined schools
  Now: Underlined schools
- Was: Team information from the school, and standings and champions from the state league.
  Now: The team page, plus league standings and past state champions.

## esports/js/site.js

- Was: From the MSAA standings on PlayVS, as the team sent them. Opp. win %
  Now: Opp. win %
- Was: const srcs =
  Now: let srcs =
- Was: body += `<h4>Links</h4>
  Now: srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4>

## fall.html

- Was: Team photos from the Danvers High School athletics pages (Danvers Public Schools).
  Now: Team photos: Danvers High School Athletics.

## field-hockey/index.html

- Was: Replays and highlights from the Falcons' Hudl page.
  Now: Replays and highlights.
- Was: Award winners, record holders and the coach who built the program, from the school's record book.
  Now: Award winners, record holders and the coach who built the program.
- Was: Records are W–L–T, from the school's record book. Blank cells are seasons the book doesn't have details for, and its individual records list only what is on file.
  Now: Records are W–L–T. Blank cells are seasons with no details on file.
- Was: From the record book's Team Records tab. POY = NEC Player of the Year. "…" marks a name cut off in the book, and seasons it has nothing for are left out.
  Now: POY = NEC Player of the Year. "…" marks an incomplete name, and seasons with nothing on file are left out.

## field-hockey/js/data.js

- Was: The earliest season in the record book:
  Now: The earliest season on record:
- Was: Abell's four goals match the single-game mark listed in the program's record book
  Now: Abell's four goals match the program's single-game record
- Was: const HISTORY_NOTE = "Title years follow the school's athletics page. The record book doesn't mark 1971 or 1986 as title seasons, and it has no win–loss record on file for 1975–77, 1981 or 1998."
  Now: const HISTORY_NOTE = ""
- Was: A 9–0–3 team is not scored on, according to the record book, and
  Now: A 9–0–3 team is not scored on, and
- Was: The career leader in goals (36) and points (66) in the record book,
  Now: The career leader in goals (36) and points (66),

## field-hockey/js/pastgames.js

- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "The scores on file add up to 11–1–1; the record book has 16–3–3 for the season, so 9 results are missing from the school's schedule."
  Now: "The season record was 16–3–3; scores for 9 of those games aren't available."
- Was: "The scores on file add up to 11–1–2; the record book has 15–2–4 for the season, so 7 results are missing from the school's schedule."
  Now: "The season record was 15–2–4; scores for 7 of those games aren't available."

## field-hockey/js/site.js

- Was: Official 2026 varsity roster from the school's schedule site. C = captain.
  Now: 2026 varsity roster. C = captain.
- Was: As of ${esc(STANDINGS_AS_OF)}, from the <a href="${T.links.standings}" target="_blank" rel="noopener">MaxPreps league standings ↗</a>. Ties count as half a win.
  Now: As of ${esc(STANDINGS_AS_OF)}. Ties count as half a win. <a href="${T.links.standings}" target="_blank" rel="noopener">Full NEC standings ↗</a>
- Was: ${full.length} seasons in the record book
  Now: ${full.length} seasons on record
- Was: <h4>Links &amp; Sources</h4>
  Now: <h4>Links</h4>
- Was: const srcs =
  Now: let srcs =
- Was: if (srcs.length) body += `<h4>Links</h4>
  Now: srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4>

## football/index.html

- Was: Records are W–L–T, from the Danvers Football Record Book, which goes back to 1902. League records from 2004 on are from MaxPreps. Title years follow the school's athletics page; the record book doesn't mark 2005 or 2013 as NEC title seasons.
  Now: Records are W–L–T, back to 1902.
- Was: From the record book. "…" marks a list the book doesn't finish, and seasons it has nothing for are left out.
  Now: "…" marks an incomplete list, and seasons with nothing on file are left out.
- Was: Recaps, highlights and full-game replays from the Falcons' Hudl page.
  Now: Recaps, highlights and full-game replays.

## football/js/data.js

- Was: (NEC all-stars, from the Boston Globe's All-Scholastics)
  Now: (NEC all-stars)
- Was: The earliest season in the record book:
  Now: The earliest season on record:
- Was: The Globe has Gloucester leading the all-time series 48–28–2
  Now: Gloucester leads the all-time series 48–28–2

## football/js/pastgames.js

- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "The scores on file add up to 2–4; the record book has 5–6 for the season, so 5 results are missing from the school's schedule."
  Now: "The season record was 5–6; scores for 5 of those games aren't available."
- Was: "Score from the Boston Globe; the school's schedule has none"
  Now: ""

## football/js/site.js

- Was: ${x.source ? ` · ${x.source}` : ""}
  Now: (removed)
- Was: const srcs =
  Now: let srcs =
- Was: if (srcs.length) body += `<h4>Links</h4>
  Now: srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4>

## golf/index.html

- Was: Title years are from the Danvers High athletics golf page. The 2018 sectional and state results are from newspaper coverage that fall.
  Now: (removed)
- Was: Regular-season records for 2021–2026 from the school's schedule page.
  Now: Regular-season records for 2021–2026.
- Was: Tee times, courses and scores, straight from the school.
  Now: Tee times, courses and scores.

## golf/js/data.js

- Was: (from the Boston Globe's All-Scholastics)
  Now: (removed)

## golf/js/pastgames.js

- Was: "source": "From the school
  Now: "legend": "Scores are match-play points unless a match says stroke play.",
  "source": "From the school

## golf/js/site.js

- Was: const srcs =
  Now: let srcs =
- Was: body += `<h4>Links</h4>
  Now: srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4>

## gymnastics/index.html

- Was: From the school's record book. A season is listed by the year it ended, and blank cells are details the book doesn't have.
  Now: A season is listed by the year it ended, and blank cells are details not on file.
- Was: From the record book. Seasons it has nothing for are left out.
  Now: Seasons with nothing on file are left out.

## gymnastics/js/archive.js

- Was: ; score from Masconomet's results page
  Now: (removed)
- Was: ; score from Masconomet's results page
  Now: (removed)
- Was: "Score from Masconomet's results page"
  Now: ""
- Was: · from Local Headline News
  Now: (removed)
- Was: Every meet on the school's ArbiterLive schedule, with Masconomet's scores from its own results page. The results on file add up to 4–1.
  Now: (removed)
- Was: Every meet on the school's ArbiterLive schedule, with Masconomet's scores from its own results page. The results on file add up to 2–4.
  Now: (removed)

## gymnastics/js/data.js

- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: Program information from the school's team page.
  Now: (removed)
- Was: The schedule is from the Falcons athletics site and can change. The school's team page lists home meets at Yellow Jackets Gymnastics,
  Now: The schedule can change. Home meets are at Yellow Jackets Gymnastics,
- Was: Scores from Beverly's ArbiterLive schedule and the Salem News
  Now: (removed)
- Was: Every meet on the school's ArbiterLive schedule, with scores from ArbiterLive and the Boston Globe; the season record is from the school's team page. A meet
  Now: A meet
- Was: "From the school's team page"
  Now: "Regular season"
- Was: "Entered on the schedule as a 127.3–141.6 loss; the Salem News reported Masconomet as the season's only loss"
  Now: ""
- Was: A win (the Salem News reported a 6–1 season); no score on file
  Now: A win; no score on file
- Was: Every meet on the school's ArbiterLive schedule, with scores from ArbiterLive and the Boston Globe. The 6–1 record, the captains and the honors are from the Salem News, the Boston Globe and Local Headline News; the season high,
  Now: The season high,
- Was: Regular season, per the Salem News
  Now: Regular season
- Was: ; score from Masconomet's results page
  Now: (removed)
- Was: note: "Every meet on the school's ArbiterLive schedule, with the scores entered there and Masconomet's score from its own results page. Postseason results are from the Salem News."
  Now: note: ""
- Was: historyNote: "State and sectional titles from the MIAA's all-time gymnastics champions list. State and North sectional finishes since 2015 from the MIAA's official results (Danvers didn't reach the state meet in 2017, 2018, 2022 or 2026); captains and honors from Salem News and Boston Globe stories reprinted on Masconomet gymnastics' site. Every Danvers gymnast's scores at the sectional and state meets since 2022–23 are under Meet by Meet, and the Record Book lists the best Danvers scores at those meets since 2016."
  Now: historyNote: "Danvers didn\'t reach the state meet in 2017, 2018, 2022 or 2026. Every Danvers gymnast's scores at the sectional and state meets since 2022–23 are under Meet by Meet, and the Record Book lists the best Danvers scores at those meets since 2016."
- Was: recordsNote: "A season is listed by the year it ended. Records count the meets with a score on the school's ArbiterLive schedule, Masconomet's results page and Local Headline News; 2024–25 (6–1) is from the Salem News and 2025–26 from the school's team page. Two scores were entered the wrong way round on the schedule and are counted as wins: Marblehead/Swampscott in 2025 (the Salem News reported Masconomet as the only loss) and Beverly in 2023, entered as 127.15–145.55 when Danvers scored 146 or more in every other meet that month."
  Now: recordsNote: "A season is listed by the year it ended."
- Was: honorsNote: "Captains, NEC/CAL all-stars and Salem News all-stars from the Salem News; 2026 from the school's team page; 2015 from the MIAA's state meet results; 2012 and 2013 from the Boston Globe's All-Scholastic archive."
  Now: honorsNote: ""

## hockey/index.html

- Was: From the school's record book. A season is listed by the year it ended, and blank cells are details the book doesn't have.
  Now: A season is listed by the year it ended, and blank cells are details not on file.
- Was: From the record book. Seasons it has nothing for are left out.
  Now: Seasons with nothing on file are left out.

## hockey/js/archive.js

- Was: Every game on MyHockeyLive's 2022–23 season page, which lists Kevin Fessette as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2021–22 season page, which lists Kevin Fessette as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2020–21 season page, which lists Steve Baldassare as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2019–20 season page, which lists Steve Baldassare as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2018–19 season page, which lists Steve Baldassare as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2017–18 season page, which lists Steve Baldassare as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2016–17 season page, which lists Steve Baldassare as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2015–16 season page, which lists Steve Baldassare as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2014–15 season page, which lists Kevin Brown as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2022–23 season page, which lists Matt Lampert as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2021–22 season page, which lists Matt Lampert as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2020–21 season page, which lists Danielle Finocchiaro as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2019–20 season page, which lists Danielle Finocchiaro as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2018–19 season page, which lists Danielle Finocchiaro as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2017–18 season page, which lists Brian Seabury as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2016–17 season page, which lists Brian Seabury as head coach.
  Now: (removed)
- Was: Every game on MyHockeyLive's 2014–15 season page, which lists Brian Seabury as head coach.
  Now: (removed)
- Was: The 9–7–4 record is from the school's record book; the results on file add up to 12–7–4.
  Now: The games listed add up to 12–7–4.
- Was: The 6–7–0 record is from the school's record book; the results on file add up to 5–7–0.
  Now: The games listed add up to 5–7–0.
- Was: The 9–10–2 record is from the school's record book; the results on file add up to 9–9–3.
  Now: The games listed add up to 9–9–3.
- Was: The 12–9–2 record is from the school's record book; the results on file add up to 12–10–2.
  Now: The games listed add up to 12–10–2.
- Was: The 15–4–2 record is from the school's record book; the results on file add up to 15–5–2.
  Now: The games listed add up to 15–5–2.
- Was: The 7–10–3 record is from the school's record book; the results on file add up to 7–11–3.
  Now: The games listed add up to 7–11–3.
- Was: The 11–7–4 record is from the school's record book; the results on file add up to 11–7–3.
  Now: The games listed add up to 11–7–3.
- Was: The 9–9–2 record is from the season records in this site's history; the results on file add up to 9–10–2.
  Now: The games listed add up to 9–10–2.
- Was: The 5–9–1 record is from the season records in this site's history; the results on file add up to 4–8–1.
  Now: The games listed add up to 4–8–1.
- Was: The 14–6–1 record is from the season records in this site's history; the results on file add up to 11–6–1.
  Now: The games listed add up to 11–6–1.
- Was: "note": "The results add up to 6–12–3."
  Now: "note": ""
- Was: "note": "The results add up to 16–5–1."
  Now: "note": ""
- Was: "note": "The results add up to 10–10–2."
  Now: "note": ""
- Was: "note": "The results add up to 6–12–2."
  Now: "note": ""
- Was: "note": "The results add up to 6–13–0."
  Now: "note": ""
- Was: "note": "The results add up to 4–15–1."
  Now: "note": ""
- Was: "note": "The results add up to 17–2–3."
  Now: "note": ""
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: "Roster (MyHockeyLive)"
  Now: "Roster"
- Was: Every winter since 2014–15 that MyHockeyLive has, game by game,
  Now: Every winter since 2014–15, game by game,

## hockey/js/data.js

- Was: Score from ArbiterLive; the Boston Globe's scoreboard has the same score (2 places)
  Now: (removed)
- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: The 2026–27 schedule and rinks are from the school's ArbiterLive page and can change; it has the latest.
  Now: Dates, times and rinks can change.
- Was: ArbiterLive lists the championship or consolation game the same day, time to be announced
  Now: The championship or consolation game is the same day, time to be announced
- Was: ArbiterLive moved it from Wednesday, Feb. 17 to Monday, Feb. 15;
  Now: Moved from Wednesday, Feb. 17 to Monday, Feb. 15;
- Was: historyNote: "Title years follow the school's team page. The 1991 team was the first in NEC history to go 16–0–0 in the conference. The 1994 state final and 1997 North final scores are from the MIAA's champions list. Tournament seeds and scores for every year since 1998 are from the MIAA's bracket archive, and they match the record book's results; the record book adds that the 2003 semifinal went to overtime."
  Now: historyNote: "The 1991 team was the first in NEC history to go 16–0–0 in the conference, and the 2003 semifinal went to overtime."
- Was: , per his Blue and White Hall of Fame bio; the record book lists 35 assists that season
  Now: (removed)
- Was: Record holders and championship builders from the program's record book.
  Now: Record holders and championship builders.
- Was: The co-op team's schedule is from MyHockeyLive and can change.
  Now: The co-op team's schedule can change.
- Was: Information from the Danvers High School team page.
  Now: (removed)
- Was: Score from ArbiterLive, The Daily Item and the Boston Globe's scoreboard
  Now: (removed)
- Was: historyNote: "No girls hockey record book is posted. Records for 2011–2017 are the regular-season records in the MIAA's tournament brackets plus the tournament games (a shootout counts as a loss); 2018–2025 are from MyHockeyLive and 2025–26 from the school's team page. Brian Seabury's six seasons add up to the 87–35–10 the Salem News reported. Head coaches from MyHockeyLive and the Salem News. Tournament seeds and scores are from the MIAA's bracket archive, which has no girls bracket posted for 2024 or 2026."
  Now: historyNote: "In the season records, a shootout counts as a loss."
- Was: The NEC column is the team's conference record where MyHockeyLive has one, and blank cells are details not on file.
  Now: Blank cells are details not on file.
- Was: League and MIAA honors from the school's team page and the DHS Blue and White Hall of Fame. Captains aren't posted for these seasons.
  Now: Captains aren't on file for these seasons.
- Was: The league's award list and the Globe name all five; the school's team page lists only Freitas.
  Now: (removed)

## index.html

- Was: Team photos from the Danvers High School athletics pages (Danvers Public Schools).
  Now: Team photos: Danvers High School Athletics.

## indoor-track/index.html

- Was: From the school's record book. A season is listed by the year it ended, and blank cells are details the book doesn't have.
  Now: A season is listed by the year it ended, and blank cells are details not on file.
- Was: From the record book. Seasons it has nothing for are left out.
  Now: Seasons with nothing on file are left out.

## indoor-track/js/archive.js

- Was: · official team scoring from Lancer Timing (the school's ArbiterLive schedule has 25–61)
  Now: (removed)
- Was: · official team scoring from Lancer Timing
  Now: (removed)
- Was: · official team scoring from Lancer Timing
  Now: (removed)
- Was: · official team scoring from Lancer Timing (the school's ArbiterLive schedule lists a 29–57 loss to Beverly instead)
  Now: (removed)
- Was: · official team scoring from Lancer Timing
  Now: (removed)
- Was: · official team scoring from Lancer Timing (the school's schedule lists the meet at Swampscott)
  Now: (removed)
- Was: ; score from the Marblehead Weekly News
  Now: (removed)
- Was: ; score from the Marblehead Weekly News
  Now: (removed)
- Was: "note": "Every meet on the school's ArbiterLive schedule; multi-team meets are scored by place. The results on file add up to 2–3–0: the two NEC meets at The Track at New Balance are scored from Lancer Timing's official results, and the Marblehead score is from the Marblehead Weekly News. Division 2 places and points from the MIAA's official results."
  Now: "note": "Multi-team meets are scored by place."
- Was: "note": "Every meet on the school's ArbiterLive schedule; multi-team meets are scored by place. The results on file add up to 4–2–0."
  Now: "note": "Multi-team meets are scored by place."
- Was: "note": "Every meet on the school's ArbiterLive schedule; multi-team meets are scored by place. The results on file add up to 1–4–0: the two NEC meets at The Track at New Balance are scored from Lancer Timing's official results, and the Marblehead score is from the Marblehead Weekly News. Division 2 places and points from the MIAA's official results."
  Now: "note": "Multi-team meets are scored by place."
- Was: "note": "Every meet on the school's ArbiterLive schedule; multi-team meets are scored by place. The results on file add up to 2–4–0."
  Now: "note": "Multi-team meets are scored by place."

## indoor-track/js/data.js

- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: Program information from the school's team page.
  Now: (removed)
- Was: Program information from the school's team page.
  Now: (removed)
- Was: , linked from the school's team page.
  Now: .
- Was: , linked from the school's team page.
  Now: .
- Was: The schedule is from the school's ArbiterLive page and the Falcons athletics site, and can change. (2 places)
  Now: The schedule can change.
- Was: Event results from the meet's official results on athletic.net (2 places)
  Now: (removed)
- Was: Team scores and event results from the official results on athletic.net (2 places)
  Now: (removed)
- Was: ArbiterLive posts only each team's score against Marblehead (Danvers 22–56, Winthrop 8–56); the Danvers–Winthrop score will be added once it's posted
  Now: Scores against Marblehead: Danvers 22–56, Winthrop 8–56. The Danvers–Winthrop score will be added when it's available
- Was: ArbiterLive posts only each team's score against Marblehead (Danvers 15–71, Winthrop 2–71); the Danvers–Winthrop score will be added once it's posted
  Now: Scores against Marblehead: Danvers 15–71, Winthrop 2–71. The Danvers–Winthrop score will be added when it's available
- Was: PR: a personal best · SB: a season best, as athletic.net marks them. (2 places)
  Now: PR: a personal best · SB: a season best.
- Was: Every meet on the school's ArbiterLive schedule for the season, with scores from ArbiterLive and the Boston Globe; multi-team meets are scored by place, and some duals have no score on file. Division 4 places and points from the meet's official results. The season record is from the school's team page.
  Now: Multi-team meets are scored by place, and some duals have no score on file.
- Was: Every meet on the school's ArbiterLive schedule for the season, with scores from ArbiterLive and the Boston Globe; multi-team meets are scored by place, and some duals have no score on file. Division 4 places and points from the meet's official results. NEC meet standings, the Freshman/Sophomore meet and the Marblehead tri-meet from the Marblehead Current. Peabody Weekly News also reports a 53.5–27.5 loss to Peabody in a dual meet it doesn't date.
  Now: Multi-team meets are scored by place, and some duals have no score on file.
- Was: Every meet on the school's ArbiterLive schedule for the season, with scores from ArbiterLive and the Boston Globe; multi-team meets are scored by place, and some duals have no score on file. Division 4 places and points from the meet's official results. The Marblehead meet and the NEC meet standings are from the Marblehead Current; its list of the boys' standings skips two places, so Danvers's place isn't shown.
  Now: Multi-team meets are scored by place, and some duals have no score on file.
- Was: Every meet on the school's ArbiterLive schedule for the season, with scores from ArbiterLive and the Boston Globe; multi-team meets are scored by place, and some duals have no score on file. Division 4 places and points from the meet's official results. The season record is from the school's team page.
  Now: Multi-team meets are scored by place, and some duals have no score on file.
- Was: Every meet on the school's ArbiterLive schedule for the season, with scores from ArbiterLive and the Boston Globe; multi-team meets are scored by place, and some duals have no score on file. Division 4 places and points from the meet's official results. NEC meet standings and the Freshman/Sophomore meet from the Marblehead Current, which also reports a 55–22 loss to Marblehead in a tri-meet with Swampscott. It dates that meet Jan. 15, the day the school's schedule and the Globe have the girls at home against Peabody, so the date is left off here.
  Now: Multi-team meets are scored by place, and some duals have no score on file.
- Was: Every meet on the school's ArbiterLive schedule for the season, with scores from ArbiterLive and the Boston Globe; multi-team meets are scored by place, and some duals have no score on file. Division 4 places and points from the meet's official results. The Marblehead meet and the NEC meet standings are from the Marblehead Current.
  Now: Multi-team meets are scored by place, and some duals have no score on file.
- Was: "A tri-meet at Swampscott; score from the Marblehead Current (the Swampscott score isn't on file)"
  Now: "A tri-meet at Swampscott"
- Was: "The school's schedule lists this home meet with Masconomet and two more teams; the Marblehead Current has the 44–42 Marblehead win"
  Now: ""
- Was: "Score as reported to the Boston Globe"
  Now: ""
- Was: "Score from the Marblehead Current"
  Now: ""
- Was: historyNote: "The Record Book is athletic.net's all-time top ten in every event (as of Nov. 30, 2026), with the year and meet of each mark; its glitches are left out (team-name entries, hurdle times filed as dash times, and the same athlete listed twice), and \"h\" marks a hand-timed mark. Every Danvers result at the state meets since 2023, and at the three NEC meets Lancer Timing posted (December 2022, January 2023 and December 2023), is under Meet by Meet, with final marks rather than seed marks. Records are from the school's team page (2025–26) and the dual meets scored on ArbiterLive (2021–22); divisional and Meet of Champions results since 2023 from the MIAA's official results (Danvers ran in Division 2 in 2023 and Division 4 since)."
  Now: historyNote: "The Record Book is the all-time top ten in every event (as of Nov. 30, 2026), with the year and meet of each mark; \"h\" marks a hand-timed mark. Every Danvers result at the state meets since 2023, and at three NEC meets (December 2022, January 2023 and December 2023), is under Meet by Meet, with final marks rather than seed marks. Danvers ran in Division 2 in 2023 and Division 4 since."
- Was: historyNote: "The Record Book is athletic.net's all-time top ten in every event (as of Nov. 30, 2026), with the year and meet of each mark; its glitches are left out (team-name entries, hurdle times filed as dash times, and the same athlete listed twice), and \"h\" marks a hand-timed mark. Every Danvers result at the state meets since 2023, and at the three NEC meets Lancer Timing posted (December 2022, January 2023 and December 2023), is under Meet by Meet, with final marks rather than seed marks. Records are from the school's team page (2025–26) and the dual meets scored on ArbiterLive (2021–22); divisional and Meet of Champions results since 2023 from the MIAA's official results (Danvers ran in Division 2 in 2023 and Division 4 since)."
  Now: historyNote: "The Record Book is the all-time top ten in every event (as of Nov. 30, 2026), with the year and meet of each mark; \"h\" marks a hand-timed mark. Every Danvers result at the state meets since 2023, and at three NEC meets (December 2022, January 2023 and December 2023), is under Meet by Meet, with final marks rather than seed marks. Danvers ran in Division 2 in 2023 and Division 4 since."
- Was: honorsNote: "NEC All-Conference picks and state honors from the school's team pages and the MIAA; 2012 and 2013 from the Boston Globe's All-Scholastic archive, which printed each league's all-star list. Captains aren't posted for these seasons."
  Now: honorsNote: "Captains aren't on file for these seasons."
- Was: honorsNote: "NEC All-Conference picks and state honors from the school's team pages and the MIAA; 2012 and 2013 from the Boston Globe's All-Scholastic archive, which printed each league's all-star list. Captains aren't posted for these seasons."
  Now: honorsNote: "Captains aren't on file for these seasons."

## indoor-track/js/records.js

- Was: All-time top ten (athletic.net)
  Now: All-time top ten

## js/extras.js

- Was: ${esc(c)}</a> on Instagram` : esc(c)).join(", ")}</p>`
  Now: ${esc(c)}</a>` : esc(c)).join(", ")}</p>`

## js/fx.js

- Was: /* ---------- Long source notes: two lines, then "How we checked this" for the rest ---------- */
  Now: /* ---------- Long notes: two lines, then "Show more" for the rest ---------- */
- Was: btn.textContent = "How we checked this";
  Now: btn.textContent = "Show more";
        const head = el.closest("section")?.querySelector("h2")?.textContent.trim();
        if (head) btn.setAttribute("aria-label", `Show more: ${head} notes`);
- Was: btn.textContent = open ? "Show less" : "How we checked this";
  Now: btn.textContent = open ? "Show less" : "Show more";
          if (btn.hasAttribute("aria-label")) btn.setAttribute("aria-label", btn.getAttribute("aria-label").replace(/^Show (more|less)/, open ? "Show less" : "Show more"));
- Was: /* ---------- Long notes: two lines, then "Show more" for the rest ---------- */
  Now: /* ---------- Game popups' links: stories, recaps, box scores and replays, not the pages a fact was checked on ---------- */
  window.dfaLinks = (list) => list.map((s) => {
    let l = String(s.label || "");
    if (/box score/i.test(l)) l = "Box score";
    else if (/\(team stats\)/i.test(l)) l = "Team stats";
    else if (/^MaxPreps recap$/i.test(l)) l = "Game recap";
    else if (/^MaxPreps game preview$/i.test(l)) l = "Game preview";
    else if (/^Results on athletic\.net$/i.test(l)) l = "Full results";
    l = l.replace(/^Boston Globe scoreboard and recap/i, "Boston Globe recap").replace(/^Roundup \(The Daily Item\)/i, "Daily Item roundup")
      .replace(/\s*\((?:athletic\.net|Golf Genius|final score)\)/gi, "");
    if (/arbiter ?live|\bscoreboard\b|\bon X$|\bpost on X$|\bupdates? on X$|on Instagram$|\(MaxPreps\)$|^MaxPreps (final|game page)$|Good Morning Gloucester|^(School schedule|Falcons Athletics schedule|MIAA cross country schedule \(PDF\))$/i.test(l)) return null;
    return { ...s, label: l };
  }).filter(Boolean);

  /* ---------- Long notes: two lines, then "Show more" for the rest ---------- */

## js/home.js

- Was: ${esc(c)}</a> on Instagram` : esc(c)).join(", ")}.`
  Now: ${esc(c)}</a>` : esc(c)).join(", ")}.`

## js/pastgames.js

- Was: [S.note, D.source].filter(Boolean)
  Now: [S.note, D.legend].filter(Boolean)

## js/tracker.js

- Was: ${tour ? "Brackets and seeds from the MIAA. " : ""}${ranked ? `Rankings as of ${esc(asOf)} from the ${RULE}` : ""}
  Now: ${ranked ? RULE.replace("MIAA power rankings.", `MIAA power rankings as of ${esc(asOf)}.`) : ""}

## js/winter.js

- Was: "PRs, as athletic.net marks them"
  Now: "personal records set"
- Was: T.seasonsLabel || "in the record book"
  Now: T.seasonsLabel || "on record"
- Was: ...(!g.result && !g.cancelled && T.links?.schedule ? [{ label: "Official schedule (ArbiterLive)", url: T.links.schedule }] : [])
  Now: (removed)
- Was: <h4>Links &amp; Sources</h4>
  Now: <h4>Links</h4>
- Was: const srcs =
  Now: let srcs =
- Was: if (srcs.length) body += `<h4>Links</h4>
  Now: srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4>

## soccer/index.html

- Was: Recaps, highlights and full-game replays from the Falcons' Hudl page.
  Now: Recaps, highlights and full-game replays.
- Was: Award winners and record holders from the program's record book.
  Now: Award winners and record holders.
- Was: Records are W–L–T, from the school's record book. Blank cells are seasons the book doesn't have details for.
  Now: Records are W–L–T. Blank cells are seasons with no details on file.
- Was: From the record book's Team Records tab. MVP = NEC MVP, POY = NEC Player of the Year. "…" marks a name the book doesn't finish, and seasons it has nothing for are left out.
  Now: MVP = NEC MVP, POY = NEC Player of the Year. "…" marks an incomplete name, and seasons with nothing on file are left out.

## soccer/js/data.js

- Was: The earliest season in the record book:
  Now: The earliest season on record:
- Was: historyNote: "Title years follow the school's athletics page. The record book also lists the unbeaten 2020 season as an NEC title."
  Now: historyNote: ""
- Was: historyNote: "Title years follow the school's athletics page; the season notes follow the record book, and the two don't always agree (the record book also credits 2009)."
  Now: historyNote: ""
- Was: Her 61 career assists are second in the record book,
  Now: Her 61 career assists are second in program history,
- Was: The Globe calls him the NEC South MVP, where the record book lists Eric Martin as Player of the Year
  Now: (removed)
- Was: The earliest season with a record in the record book:
  Now: The earliest season with a record on file:

## soccer/js/pastgames.js

- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "note": "The scores match the Boston Globe's results, except for Newburyport (noted on the game)."
  Now: "note": ""
- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "The scores on file add up to 5–2–2; the record book has 11–4–2 for the season, so 8 results are missing from the school's schedule."
  Now: "The season record was 11–4–2; scores for 8 of those games aren't available."
- Was: "The scores on file add up to 9–2–2, but the record book has 13–2–1 for the season; the two sources disagree, and some games are missing from the school's schedule."
  Now: "The season record was 13–2–1."
- Was: "The scores on file add up to 5–12–2, but the record book has 4–12–2 for the season; the two sources disagree."
  Now: "The season record was 4–12–2."
- Was: "The scores on file add up to 2–5–1; the record book has 3–14–1 for the season, so 10 results are missing from the school's schedule."
  Now: "The season record was 3–14–1; scores for 10 of those games aren't available."
- Was: "The scores on file add up to 3–5–4; the record book has 6–7–5 for the season, so 6 results are missing from the school's schedule."
  Now: "The season record was 6–7–5; scores for 6 of those games aren't available."
- Was: "The Boston Globe has W 3–0"
  Now: ""

## soccer/js/site.js

- Was: ${full.length} seasons in the record book
  Now: ${full.length} seasons on record
- Was: <h4>Links &amp; Sources</h4>
  Now: <h4>Links</h4>
- Was: const srcs =
  Now: let srcs =
- Was: if (srcs.length) body += `<h4>Links</h4>
  Now: srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4>

## swim-dive/index.html

- Was: From the school's record book. A season is listed by the year it ended, and blank cells are details the book doesn't have.
  Now: A season is listed by the year it ended, and blank cells are details not on file.
- Was: From the record book. Seasons it has nothing for are left out.
  Now: Seasons with nothing on file are left out.

## swim-dive/js/archive.js

- Was: "note": "Every meet on the school's ArbiterLive schedule. The results on file add up to 1–2."
  Now: "note": ""
- Was: Every meet on the school's ArbiterLive schedule. The 4–3 record is from the history table; the results on file add up to 2–1.
  Now: The meets listed add up to 2–1.

## swim-dive/js/data.js

- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: Program information from the school's team page.
  Now: (removed)
- Was: , linked from the school's team page.
  Now: .
- Was: (Marblehead Current)
  Now: (removed)
- Was: (Marblehead Current)
  Now: (removed)
- Was: The schedule is from the school's ArbiterLive page and can change.
  Now: The schedule can change.
- Was: Score from coach Meghan Beaulieu's recap; the Boston Globe's scoreboard has the same score
  Now: (removed)
- Was: Listed as the NEC diving meet in the Peabody Weekly News schedule; ArbiterLive lists it as a seven-team meet
  Now: (removed)
- Was: A seven-team Northeastern Conference meet on the school's ArbiterLive schedule (2 places)
  Now: A seven-team Northeastern Conference meet
- Was: Every meet on the school's ArbiterLive schedule, with the scores entered there; two duals have no score on file. The season record is from the school's team page. State and sectional places and times from the MIAA's official results.
  Now: Two duals have no score on file.
- Was: Every meet on the school's ArbiterLive schedule, with the scores entered there; the record counts the meets with a score. Honors from the school's team page.
  Now: The record counts the meets with a score.
- Was: Every meet on the school's ArbiterLive schedule, with the scores entered there; the record counts the meets with a score.
  Now: The record counts the meets with a score.
- Was: (class of 2029 in the MIAA's results; a sophomore this winter, per his coach).
  Now: ; a sophomore this winter.
- Was: historyNote: "No swim and dive record book is posted. The NEC title is from the school's team page; season records since 2021–22 count the dual meets with a score on ArbiterLive, except 2021–22 (4–3), from the Salem News, and 2025–26, from the school's team page."
  Now: historyNote: ""
- Was: NEC All-Stars (Boston Globe's league list):
  Now: NEC All-Stars:
- Was: honorsNote: "NEC awards from the Daily Item and the Salem News, 2025 picks from the school's team page and state qualifiers from the MIAA's meet program. Captains aren't posted for these seasons."
  Now: honorsNote: "Captains aren't on file for these seasons."

## volleyball/index.html

- Was: Replays and highlights from the Falcons' Hudl page.
  Now: Replays and highlights.
- Was: Award winners, record holders and the coach who built the program, from the school's record book.
  Now: Award winners, record holders and the coach who built the program.
- Was: Records are W–L (2021 includes one tie), from the school's record book, which starts in 2013. Blank NEC cells are seasons the book doesn't list a finish for.
  Now: Records are W–L (2021 includes one tie), starting in 2013. Blank NEC cells are seasons with no finish on file.
- Was: From the record book's Team Records tab. POY = NEC Player of the Year. "…" marks a name the book doesn't finish, and seasons it has nothing for are left out.
  Now: POY = NEC Player of the Year. "…" marks an incomplete name, and seasons with nothing on file are left out.

## volleyball/js/data.js

- Was: The earliest season in the record book:
  Now: The earliest season on record:
- Was: Lindeman's 37 digs are ten more than the single-match record of 27 listed in the program's record book
  Now: Lindeman's 37 digs are ten more than the program's single-match record of 27
- Was: const HISTORY_NOTE = "Title years follow the school's athletics page. The record book lists 2015 as a shared title (co-champions) and 2016–20 as NEC North championships."
  Now: const HISTORY_NOTE = ""

## volleyball/js/pastgames.js

- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "note": "The scores match the Boston Globe's results."
  Now: "note": ""
- Was: "The scores on file add up to 5–8; the record book has 8–14 for the season, so 9 results are missing from the school's schedule."
  Now: "The season record was 8–14; scores for 9 of those games aren't available."
- Was: "The scores on file add up to 6–12; the record book has 7–15–1 for the season, so 5 results are missing from the school's schedule."
  Now: "The season record was 7–15–1; scores for 5 of those games aren't available."
- Was: "source": "From the school
  Now: "legend": "Scores are sets won.",
  "source": "From the school

## volleyball/js/site.js

- Was: ${full.length} seasons in the record book
  Now: ${full.length} seasons on record
- Was: <h4>Links &amp; Sources</h4>
  Now: <h4>Links</h4>
- Was: const srcs =
  Now: let srcs =
- Was: if (srcs.length) body += `<h4>Links</h4>
  Now: srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4>

## wrestling/index.html

- Was: From the school's record book. A season is listed by the year it ended, and blank cells are details the book doesn't have.
  Now: A season is listed by the year it ended, and blank cells are details not on file.
- Was: From the record book. Seasons it has nothing for are left out.
  Now: Seasons with nothing on file are left out.

## wrestling/js/archive.js

- Was: Every meet on the school's ArbiterLive schedule. The 3–6 record is from the school record book; the results on file add up to 2–3.
  Now: (removed)
- Was: Every meet on the school's ArbiterLive schedule. The 10–1 record is from the school record book; the results on file add up to 3–1.
  Now: (removed)

## wrestling/js/data.js

- Was: Score from head coach Tom Savage's results email; the Boston Globe's scoreboard has the same score (3 places)
  Now: (removed)
- Was: Scores and highlights from head coach Tom Savage's results email; the Boston Globe's scoreboard lists the same scores (4 places)
  Now: (removed)
- Was: Individual records from the team's Instagram recap (4 places)
  Now: (removed)
- Was: . Photo from the Danvers High School athletics page.
  Now: . Photo: Danvers High School Athletics.
- Was: Program information from the school's team page.
  Now: (removed)
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: Game stories from the Boston Globe's high school scoreboard.
  Now: (removed)
- Was: (Marblehead Weekly News)
  Now: (removed)
- Was: The 2026–27 meets from the school's ArbiterLive schedule. Tournaments are added as they're announced, and times can change; ArbiterLive has the latest.
  Now: Tournaments are added as they're announced, and times can change.
- Was: Final score from ArbiterLive and the Boston Globe (first reported as 63–12)
  Now: (removed)
- Was: Ian McMahon's pin and record from head coach Tom Savage's results email
  Now: (removed)
- Was: Co-op from ArbiterLive's Saugus–Peabody team listing and the Boston Globe's schedule; the MIAA lists Saugus as a co-op program for 2025–26 and 2026–27
  Now: (removed)
- Was: Essex Tech and Masconomet wrestle as one co-op team: the MIAA lists Essex Tech as a co-op program for 2025–26 and 2026–27, and the Boston Globe's schedule names the team Essex Tech/Masco
  Now: Essex Tech and Masconomet wrestle as one co-op team
- Was: Added to ArbiterLive Dec. 16; the time hasn't been set
  Now: Added Dec. 16; the time hasn't been set
- Was: Every meet on the school's ArbiterLive schedule for the season. Scores come from ArbiterLive and the Boston Globe; tournaments
  Now: Tournaments
- Was: Every meet on the school's ArbiterLive schedule for the season. Scores come from ArbiterLive and the Boston Globe; tournaments
  Now: Tournaments
- Was: Every meet on the school's ArbiterLive schedule for the season. Scores come from ArbiterLive and the Boston Globe; tournaments
  Now: Tournaments
- Was: The season record is from the school's record book.
  Now: (removed)
- Was: The season record is from the school's record book.
  Now: (removed)
- Was: The season record is from the school's record book.
  Now: (removed)
- Was: Title seasons follow the record book, listed by the year each season ended. The school's team page lists NEC championships in 2014, 2015, 2016 and 2018.
  Now: Title seasons are listed by the year each season ended.
- Was: State champions and record holders from the school's team page and record book.
  Now: State champions and record holders.
- Was: the program's first NEC championship in the record book,
  Now: the program's first NEC championship,

## wrestling/js/results.js

- Was: No team scores in the MIAA's results
  Now: No team score
- Was: Tournament places below are from the MIAA's official brackets.
  Now: (removed)

## basketball/js/data.js (second pass)

- Was: On the school's schedule for Tuesday, Dec. 29 at (2 places)
  Now: Scheduled for Tuesday, Dec. 29 at
- Was: averaging 19 points a game (Blue and White Hall of Fame)
  Now: averaging 19 points a game

## golf/index.html (second pass)

- Was: <span class="pill">Reported matches</span>
  Now: <span class="pill">Matches with results</span>

## golf/js/data.js (second pass)

- Was: the first clean sweep by a Falcon in a reported match this season
  Now: the first clean sweep by a Falcon in a match with full results this season

## gymnastics/js/archive.js (second pass)

- Was: "Entered on the schedule as a 127.15–145.55 loss; Danvers scored 146 or more in every other meet that month"
  Now: ""

## hockey/js/data.js (second pass)

- Was: watchNote: "Gloucester's NFHS Network page lists this 4 p.m. girls game with the opponent as \"Away\". The NFHS Network needs a subscription."
  Now: watchNote: "The NFHS Network needs a subscription."

## indoor-track/js/data.js (second pass)

- Was: every meet on the school's schedule, the MIAA Division 4 championship (2 places)
  Now: every meet, the MIAA Division 4 championship
- Was: No team scoring; every Danvers result is below, from Lancer Timing (2 places)
  Now: No team scoring; every Danvers result is below
- Was: "Of the meets on the school's schedule"
  Now: "Of the meets on file"

## wrestling/js/data.js (second pass)

- Was: The school's schedule has changed this meet more than once: it was listed at Marblehead, then at Triton, and is back at Marblehead
  Now: This meet has moved more than once, from Marblehead to Triton and back to Marblehead. Check before you go

## Dec. 21, 2026 update

- basketball/js/data.js (boys, Dec. 28 Excel Academy):
  - Was: "...host Gloucester plays Salem Academy at 6 p.m. (Gloucester's NFHS Network schedule)"
  - Now: "...host Gloucester plays Salem Academy at 6 p.m."
  - Also on Gloucester's MaxPreps schedule (Dec. 28, 6 p.m. vs Salem Academy Charter).
- hockey/js/data.js (boys, Dec. 26 Cape Ann Savings Bank Holiday Tournament):
  - Was: "Host Gloucester plays Medfield in the other first-round game at 6 p.m. (Gloucester's NFHS Network schedule)"
  - Now: "Host Gloucester plays Medfield in the other first-round game at 6 p.m."
  - Also on Gloucester's MaxPreps schedule (Dec. 26, 6 p.m. vs Medfield).
- New facts and where they came from:
  - Boys basketball Dec. 18 at Winthrop, per-player box score: the MaxPreps box score, which the team entered. The season totals match the MaxPreps season stats page.
  - Girls basketball Dec. 18 vs Winthrop: the game page has no box score, so each line is the MaxPreps season total (3 games, printable team stats) minus the Dec. 11 and Dec. 14 box scores. The lines add up to the 59 points, 28 rebounds and 17 assists MaxPreps lists for the game, and match every player number it published (Boyd 17 points, 5 steals; Murphy 13 points, 6 steals; Moroney 7 rebounds, 4 assists). If a box score is posted later, check it against these.
  - Boys hockey Dec. 19 at Saugus, goals by period (2-1-0 vs 2-1-2): the MaxPreps game page, with the score entered by Saugus.

## Dec. 22, 2026 update (individual stats, every sport)

- football/js/data.js:
  - Carries, rushing, passing and receiving totals: the Salem News table "UPDATED DANVERS STATS" in its semifinal preview, nine games, through the Nov. 13 quarterfinal. Fultz's 1,047 yards match the Globe's 653 through six games plus 96, 137 and 161.
  - Tim Nikiforov: that table has 1 catch for 21 yards. The Globe box score has his 8-yard touchdown catch on Nov. 13, so the site keeps 2 catches, 29 yards.
  - Game lines for Sept. 25 (Reading) and Oct. 30 (Peabody): the Salem News box scores. Houston at Reading is 136 yards there and 135 in the Globe. The site uses 136, from the box score that also has his 22 carries.
  - Still in conflict: Medeiros's punt return at Peabody is 66 yards in the Globe (used) and 60 in the Salem News; Fultz's touchdown run there is 4 yards in the Globe (used) and 5 in the Salem News.
  - Extra points by game: the Globe scoring summaries that name Colby Medeiros. The five against Salem name no kicker, so there is no season total on the site.
  - Tantasqua scoring plays: the Globe box score, plus Houston's 22-yard catch from the Salem News. The Globe leaves that touchdown out. It has to be in the 4th quarter (Danvers had 21 after three and the other 4th-quarter scores add up to 13), but its place in the order isn't known, so the running scores in that quarter are blank until the last one. Don't fill them in without a source for the order.
  - Not found: yardage for the Tewksbury and Thanksgiving games, and who scored Danvers' 3rd-quarter touchdown against Salem.
- field-hockey/js/data.js:
  - Oct. 20 at Saugus (sixth goal) and Oct. 30 at Masconomet (scorers, saves): Globe box scores. The Globe gives Selaya-Mendez 120 saves for the season; the games with a posted number add up to 105.
  - Not found: Danvers' second goal at Ipswich on Sept. 21; saves on Oct. 20, 21 and 27 and in the Nov. 5 playoff game.
- volleyball/js/data.js: season totals and serving numbers are the final MaxPreps stats page (Nov. 12). They differ from the sum of the match box scores by up to four on a few numbers.
- basketball/js/data.js: sheet: is the MaxPreps printable team stats (Dec. 19). Every player's points and rebounds, worked out from the makes, match the box scores. The boys' player points add up to 173 of 174: the Essex Tech box score is one point short of the final. Fouls are left off, since the girls' player fouls add up to 42 and the team line says 45.
- gymnastics/js/data.js: Delainy Murphy's Dec. 20 scores are from the Falcons' results post. The four events add up to her 36.95.
- wrestling/js/data.js: records at Barnstable are from the coach's results; Ian McMahon's Dec. 16 pin is from the coach's results email and the Salem News.
- hockey/js/data.js (girls):
  - Dec. 19 goals and assists: the Globe box score and its Dec. 20 leaders list. It spells the name "Janine Medeiros"; the Salem News has "Jeanine" (used). Confirm with the team.
  - League games: marked on ArbiterLive, and they match the co-op's 2-0 league record on MyHockeyLive.
  - Not found: scorers on Dec. 11 and Dec. 16, and the third goal on Dec. 19.
- hockey/js/data.js (boys), not found: the second goal against Somerville, all three Danvers goals at Saugus, and every goalie's saves. ArbiterLive has the Winthrop game on Dec. 23 (used); MyHockeyLive has it on Jan. 8.
- soccer/js/data.js (girls), not found: three of the seven goals and the assists at Gloucester on Oct. 28; no goalie saves were published for either team.
- Checked again on Dec. 22: basketball (21 players) and volleyball (15 players) against the stat pages, every column; football, field hockey and girls hockey against the Globe box scores. No differences.
- Not reachable from the update sessions: the soccer boosters' site (danversfalconsoccer.com), which has posted goalie saves in past seasons, and the Saugus Advocate's weekly roundups (advocatenews.net).
- Football passing section: Nate Wise's season line (28 of 38, 460, 9 TD, 2 INT) is the Salem News table before the semifinal, so it runs through Nov. 13. All nine touchdown passes are in the scoring plays. Tewksbury picked off two more passes on Nov. 20; no source names who threw them.
- 2025 lines: Wise 20 of 38, 403 yards, 5 TD and Zach Fultz 200 carries, 1,120 yards, 16 TD are the "returning leaders" in the Salem News 2026 preview. Its opener story gives Fultz's 1,120 as "a year ago". No 2025 interception number was found.
- Opener: Tim Nikiforov's 21 yards and Matt Nikiforov's 8 add up to Wise's 29. Three of the 28 completions (17 yards) have no named receiver.
- The rushing chart and the season story's rushing bars use season totals only. Not every game has a published yardage line, so don't go back to per-game bars.
- Basketball box scores (box: in basketball/js/data.js, Dec. 22): each game's "Stats" tab on MaxPreps, which the team enters. Shooting, offensive and defensive rebounds, turnovers, fouls, deflections.
  - Checked: each player's makes give the points on file, offensive plus defensive rebounds give the rebounds on file, each game's players add up to its team line, and the games add up to the season sheet (590 comparisons, no differences).
  - Girls Dec. 18 vs Winthrop: the Stats tab says "No Stats", so the line is the season sheet minus Dec. 11 and Dec. 14. Fouls and deflections for that game aren't known, so the girls have no deflections high.
  - Kendall Murphy's fouls are blank on Dec. 11 and Dec. 14, so they show as a dash.
  - Not listed anywhere: quarter scores, minutes.
- Last winter's numbers on player cards (last: in data.js, Dec. 22):
  - Hockey: only goals and assists named in a 2025-26 Boston Globe game report or a Salem News story; the site says they aren't season totals. Salem News only: Dembowski's assist Jan. 7, Hockney's goal Jan. 3, Sheehan's, DeDominicis' and Brady Swanton's Feb. 16 lines, Abell's assist Feb. 11, Medeiros' Jan. 21 goal as the game-winner. Cody Standring's 19 saves: Salem News and Gloucester Times box score, Jan. 29, 2025.
  - Lucas Silva's first career point (Feb. 5): the report doesn't say whether it was a goal or an assist.
  - Girls: Keough 11 G 7 A, LeBlanc 11 A, Tibbetts 2 G 1 A are counts from the Globe reports, so "at least".
  - Basketball: MaxPreps team stats, 2025-26. Each player's makes match the points and OREB + DREB match the rebounds. The 2024-25 girls page doesn't add up for some players, so it wasn't used.
- Owen Swanton isn't on the 2026-27 boys hockey team (the site owner says he changed schools). Don't list him as returning; his 2025-26 results and honors stay.
- Hockey player stats checked on Dec. 22 and not posted anywhere: MaxPreps (Danvers, Saugus, Beverly: "Player Stats Not Entered"), MyHockeyLive (the stat columns are blank for all 13 seasons of both teams), Globe game reports and daily leaders, The Daily Item.
- "Late flurry not enough as GHS girls fall to Beverly" is the 7-5 game of Dec. 13, 2025, not the Dec. 11, 2026 opener.
- Boys hockey at Essex Tech, Dec. 16: goals, times, assists, period scores and Prifti's 12 saves are from the Neutral Zone box score (neutralzone.com/masshs-boys/box-score/?game_id=9509). MyHockeyLive's team sheet says 5-1; the Boston Globe and Neutral Zone both have 8-0, so 8-0 stays. Danvers' own goalie saves aren't listed. Neutral Zone has no Danvers scorers for 2026-27 yet and asks automated readers to wait five minutes between pages.
- masshshockey.com's robots.txt turns away automated readers, so it isn't used. YouTube asks for a bot check from here.
- Local papers (checked Dec. 27, 2026):
  - advocatenews.net (Saugus, Revere, Everett, Malden): its robots.txt turns Claude away, so don't open it. Use what a web search shows from it, and link the story.
  - itemlive.com (The Daily Item): asks for ten minutes between pages. Search first, then open one page at most.
  - winthroptranscript.com: fine, with ten seconds between pages. It comes out on Thursdays; the Dec. 31 paper should have the Dec. 23 hockey game at Bourque Arena.
- js/standings.js (tools/standings.py): the Globe has Danvers in the Lynch and Salem in the Dunn for basketball. Danvers plays Beverly, Marblehead, Masconomet and Peabody twice, and the Winthrop paper of Dec. 10 lists the Falcons in the Dunn, so the tool swaps them.
  - Only basketball and hockey have a table. The Globe is missing Danvers results in track, gymnastics, wrestling and swimming.
- Indoor track, Dec. 17 at Swampscott: the site owner says Danvers was only scored against Masconomet, so the page has one result for the day (boys 22-29, girls 24-24.5). Don't add Swampscott or Salem as opponents. The Globe counts all four teams (boys Swampscott 34, Masconomet 29, Danvers 22, Salem 1; girls Swampscott 28.5, Masconomet 24.5, Danvers 24), so its standings differ from the site's record.
- Checked again on the evening of Dec. 27, 2026:
  - Every Danvers and co-op score the Globe scoreboard lists from Dec. 17 on matches the site, apart from the Dec. 17 track meet above. The Globe doesn't have every wrestling, swimming and gymnastics result. Basketball leaders match the MaxPreps team pages. MyHockeyLive's scores match too.
  - Boys hockey at Saugus, Dec. 19: all five Saugus goals (O'Leary 2, Kelley, Morello, Cronin) are from two Advocate stories, as shown by a web search. The stories spell one name two ways (Kelley, Kelly), so the recap names only O'Leary. Danvers' scorers aren't named. One story credits Kelley and Morello with three assists each; not used, since the other doesn't.
  - Opponents' results in the notes for the next games: Swampscott and Woburn from their MyHockeyLive team sheets; Wakefield, Medfield, Masconomet and Malden Catholic from the Globe scoreboard.
  - Left out because only the Globe has them: Thomas Denton's points for Masconomet, and Savannah Powers' and Aislin Grammer's goals for Woburn.
  - Not posted: Danvers scorers at Saugus, the girls' scorers on Dec. 16 and Dec. 26, wrestling results by weight on Dec. 19, the Dec. 19 diving meet, and individual swimming results on Dec. 23.
  - Waiting for the site owner: the Globe's football notebook of Oct. 26, 2026 says Colby Medeiros is headed to Hamilton. No second source, so it isn't on the site.
  - Girls soccer honors: the coaches' official 2026 list (emgsca.org/2026-emgsca-awards.html, a Google Doc inside the page) has Mia St. Pierre on the first team and Ali Doucette on the second team, as the site says. Neither is listed as All-State or All-New England.
  - highschoolsports.masslive.com: its robots.txt turns Claude away, so don't open it. Search snippets only.
- theflyingonion.org (Danvers High's student newspaper): fine to read, with six seconds between pages. No 2026-27 winter sports stories as of Dec. 27, 2026.
  - "Danvers' stars of the ice" (March 20, 2026) has the 2025-26 boys hockey totals: Dunham 21 G 16 A, Godfried 3 G 17 A (both already on the site from another source), Owen Swanton 9 G 12 A, Evan Morey 8 wins, 2.45 GAA, .90 saves, 2 shutouts. The paper doesn't say whether these include the playoffs, so the site doesn't either. Its 20 points for Ashley Freitas doesn't match its own 3 goals and 10 assists, so only the goals and assists are used.
  - A Nov. 9, 2026 profile calls Jason Rooney captain of "cross country and track". The site owner confirmed Dec. 27 that this includes 2026-27 winter track, so the roster marks it.
- NFHS Network streams, checked Dec. 27: every Danvers winter game on the Danvers, Gloucester, Beverly, Marblehead, Masconomet, Peabody, Saugus, Swampscott and Winthrop pages is linked. The Dec. 29 boys basketball listing at Danvers looks like a placeholder, since that tournament is at Gloucester High.
- MSTCA Boston Holiday Challenge, Dec. 27, 2026 (lancertiming.com mstca-b.pdf and mstca-g.pdf, final results): no Danvers athletes in either file. The NEC Invitational files (ne-conference-b.pdf and -g.pdf) were placeholders that night; results go there after the Dec. 28 meet.
- CONFLICT, Dec. 27, 2026 boys hockey final at Gloucester: the Boston Globe (marked final, updated 7:59 p.m.) has Gloucester 4, Danvers 0; MyHockeyLive has Gloucester 6, Danvers 1. Both have Gloucester winning. ArbiterLive does not list the game and MaxPreps had no result. No score goes on the site until a second source or the owner settles it. Rechecked every five minutes until 10:07 p.m. ET: no change at either. The loss is posted with "Final score to come". Held back with the score: Jackson Harnish's two goals and an assist (Globe only). The standings table's goal totals (9 for, 22 against) are the Globe's and count its 4-0.
- RESOLVED, Dec. 28: Gloucester 6, Danvers 1. The Salem News/Gloucester Times photo captions (free text on the story pages) give "6-1 win", matching MyHockeyLive. The captions also have Harnish's two goals and Trey Marrone's 15 saves and tournament MVP. Harnish's assist (Globe only) and the Danvers goal scorer (not in any free text) are left off. The standings table still has the Globe's goal totals from its 4-0 final; tools/standings.py picks up the correction if the Globe makes one.
- Golf, Oct. 8, 2025 at Salem: the Salem News had Danvers winning with 41½ points. ArbiterLive scores golf low-wins and shows a loss. With the win, the season adds up to the school's 8-9-1.
- Wrestling, Dec. 23, 2026: the Salem News names Alejandro Ruiz at 190 pounds; the ArbiterLive roster has Heudys Ruiz Del Jesus. Ask the team if they're the same wrestler.
- Score check, Dec. 28, 2026: every 2026-27 result on the site was matched by date and opponent with ArbiterLive, the Globe's team schedules and scoreboards, and MyHockeyLive. 104 Globe scores agree. Differences: the Dec. 27 Gloucester final (Globe 4-0; it was 6-1) and boys hockey at Essex Tech on Dec. 16 (MyHockeyLive 5-1; ArbiterLive, the Globe and Neutral Zone have 8-0, so 8-0 stays). MyHockeyLive also lists the Dec. 26 win over Marblehead twice, once labeled a consolation game at 6 p.m.; it was one game, at 3 p.m.
- Boys hockey standings: tools/standings.py adds the goals the Globe's 4-0 left out (Danvers 10-24, Gloucester 17-15, the same as adding up each team's games). It stops when the Globe's game page changes.
- Excel Academy boys basketball, before Dec. 28: MaxPreps has 3-1 with a 65-35 win over Pioneer Charter II; the Globe has that game 62-37 and also lists a 59-32 loss to Revere on Dec. 23 that MaxPreps doesn't have.
- Masconomet boys basketball: 4-0 (Globe). MaxPreps shows 5-0 because it lists the Dec. 27 win over Burke twice.

## Dec. 28, 2026 deep search (history, records, legends, Hall of Fame)
How sites may be read (robots.txt, checked Dec. 28): www.bostonglobe.com, www.maxpreps.com, www.gloucestertimes.com, patch.com, marbleheadweeklynews.com and peabodyweeklynews.com name Anthropic's crawlers; archive.boston.com turns every crawler away. For all of these use web search results only and don't open pages. tools/standings.py and the daily update still read the Globe's data files: waiting for the site owner to decide.

hall-of-fame/js/data.js
- 2010, 2012, 2018, 2023 and 2025 classes: Salem News stories, read as web search text. 2018 also in a Patch list. 2025: story of Nov. 26, 2025 (three state champion boys basketball teams, a dozen athletes, one coach); the athletes and the coach aren't named in the text a search shows.
- 2014: the preview (seven athletes, coach Phil Sullivan, 2001 baseball team, "Nov. 25") dates to October 2014, and Nov. 25, 2014 was a Tuesday like every other gala. The August 2015 Salem News profile of Anne Flynn Michalski (age 74, Class of 1959) says "last November".
- Jack Flynn: South Portland head coach 1966-1984 and Maine Sports Hall of Fame (South Portland's hall of fame class of 2023 in the Press Herald, and the 2026 obituary). The obituary alone has the football, basketball and track letters at Holten. The Salem News profile alone has Anne Flynn Michalski's sports (field hockey, softball), so neither is on the page.
- Jean Ellsworth: the paper prints the maiden name Sparkas, the funeral home Spakas, so it is left out. The obituary's Class of 1959 is left out too.
- Held back until a second source turns up: Rodger Budgell (2024 obituary), Brian Forster (obituary: elected 2008), Ryan Hayes (Top Gun Hockey post of November 2025, which would make it the 2025 class).
- Becky Macdonald: Class of 2003 (Salem News, and a 2002 soccer captain); Patch prints 1998. Jeff McGonagle: 1996 (Salem News) or 1997 (Patch). Bob Bolduc: 1966 (Salem News, obituary); Patch prints 1965. Nicole Theberge: the paper drops the last e; the school record book has it.
- Hall established in 1992: the school's Hall of Fame application form.
- 2001 baseball title: MIAA champions list (Division 2). Don't call it the program's first: the paper also wrote about an earlier Class B championship team.

football/js/data.js
- Northeastern Conference founding: the conference bylaws as quoted by the Salem News (1931: principal Cornelius Dunn, faculty manager Lewis Crosby, coach Charlie Vye); a 1973 Danvers yearbook tribute to Vye says 1933, so the milestone says 1930s. 1932 season scoring (243-19, tie with Salem): Salem News history of Danvers football.
- Ken St. Pierre: the old card (mid 1980s, Rhode Island) was wrong. Fullback 1967-69, captain 1969, 1,450 yards in 1969, Indiana football and baseball (Salem News "Fantastic Five", obituary, Sports-Reference for 1,301 yards in 1971-73).
- 61-12 at Gloucester, Thanksgiving 2019, and 26-13 over unbeaten Gloucester in 2004: Salem News.
basketball/js/data.js
- John Walsh: 123-24 with tournament games, five straight NEC titles (Gary Larrabee, Salem News). The season rows for 2011 and 2016 leave tournament games out, so they don't add up to it.
- Dana Skinner: UMass Lowell release, Salem News, RealGM (1978, round 3, No. 50). Wikipedia's 1,746 college points has no second source and isn't used. Vinny Clifford's "952 points" is a garbled line: don't use it.
hockey/js/data.js
- Championship details for 1994 and 2001, Bryan Duggan, Brian Thibodeau: Salem News and the school record book. Cobblestone Cup 2021 and 2022: Salem News, Globe.
- Kristen McCarthy: 154 points (Globe, Dec. 10, 2024; Endicott). Caitlin McBride: 121 points and NEC Player of the Year (Salem News 2015; Merrimack softball bio). McKinley Karpa: 155 points (another count has 153); the assists don't add up in the story, so only goals and points are used.
- "Joe Stangie" corrected to Joe Strangie.
field-hockey/js/data.js, soccer/js/data.js: tournament finals from the MIAA champions lists (www.miaa.net PDFs). The 1991 Division 1 North field hockey title (Danvers 2, Reading 1) isn't on the school's page.
soccer/js/data.js: Jimmy Hinchion's 400th win, Oct. 2, 2024 (Salem News, Globe). The paper counts 10 NEC titles, the record book more. Arianna Bezanson: Gatorade story (Salem News, Item), Globe, Colgate bio; the paper's 86 career goals aren't in the record book, so they aren't used.
golf/js/data.js: Jared Mscisz's 71 in 2018 is one over par in one paper and one under in another, so the site gives no par.
wrestling/js/data.js: Max Leete (National Wrestling Hall of Fame bio, American University), Chris Behen (Salem News, school page).
indoor-track/js/data.js, cross-country/js/data.js: Drew Piazza (Virginia Tech and New Hampshire athletics), Anthony Spignese (Salem News, Assumption), Heather Wilson (Amherst roster, 2007 NCAA champions), Catalina Dominick, Steve Perkins and Bob Cosgrove (MIAA champions lists). Bezanson's 43.14 for 300 meters in 2022 is faster than the listed record of 43.53; ask the coach.
swim-dive/js/data.js: Barbara Damon coached swimming 1990-2016 (obituary, Patch, Salem State Hall of Fame bio; the Eastern Mass YMCA league's Barbara Damon District Championships). Jared Casey's 57.06 (Salem News, January 2019). gymnastics/js/data.js: Salem News all-decade team, MIAA lists. Kaylee Wescott is committed to Arizona according to the school newsletter; a fan site says Arizona State.
volleyball/js/data.js: 2019 final, five sets, to Canton (MIAA). Goodhue: MAVCA All-State 2019 and 2020-21, Assumption.

## Dec. 28, 2026, second search round (yearly all-star and all-decade teams, story cards)
Everything here was read as web search text; the Salem News pages themselves weren't opened. The paper is the official source for its own all-star teams. In its articles a player with a profile or photo is an all-star, and "Name, Yr., position" in a school list is honorable mention.
- Rows and bios added from the paper's yearly teams (2012 to 2025) in basketball, hockey, wrestling, indoor track, swimming, gymnastics, football, volleyball, field hockey, soccer, golf and cross country. NEC all-star lists: 2014, 2015 and 2019 basketball, 2022 to 2024 boys hockey, spring 2021 football.
- Spelling fixed: Trevor McNeill (son of Sean McNeill, captain in 1994), Matt Taylor, Gabby Chisholm, Logan and Luke Metivier (Salem News and MaxPreps; the school's basketball page has Meteivier).
- Volleyball: Angela Saggese is NEC Player of the Year in 2016. The story names Brynn O'Neil, Julia McNulty and Grace Leete as all-stars and George LeVasseur as Coach of the Year, which match the school's 2016 list. The paper also spells the name Sagase.
- Wrestling: Colby Holland's 160 wins stood as the record until Leete's 207. Leete was runner-up at the New Englands in 2019 and won in 2020. The paper calls 2021 a "third" and a "fourth" straight NEC Wrestler of the Year; the site uses three (2019-2021).
- Hinchion's 400th win: Monday, Sept. 30, 2024, 3-1 over Beverly (story of Oct. 2). The Sept. 6 game was also 3-1 over Beverly.
- Story cards ("In the News") link to the paper's own pages. Years come from the season or the date in the link; stories without a sure year say Feature, Honors, Milestone or similar.
- Held back: Mike Papamechail as "reigning Salem News Player of the Year" in golf (the 2019 list names Alex Landry); Tess Vontzalides and Maxine Lapine as 2021 volleyball all-stars; Jack Anderson as a 2016 wrestling all-star; Kevin Jordan's 2018 soccer totals (two versions); Thibodeau's 102 field hockey points (the record book has 66); a girls indoor track name printed as Georgia Wilson; goalie lines from 2018-19 hockey (garbled table).
- Ask the team: is the 2023-24 basketball captain "Michal Kazprzak" (school page) the football player "Mike Kasprzyk" (Salem News)? The paper prints three spellings.
- Not on the site on purpose: coverage of the 2021 hockey misconduct case.

### Dec. 28, 2026, panel corrections before publishing the second round
- Quintin Holland "100 career wins" removed: the Salem News had Holland 115–30 before the senior season and 41–7 in it; Colby Holland broke that program record in 2018 with 160. The 2016 linebacker feature is about Quintin, not Colby.
- Gabby Chisholm: NEC all-star in 2019 and 2022 (2020 and 2021 not found on a list; one story says "third year in a row"). Say only 2019 and 2022.
- Cheyenne Nessinger: 304 points, 157 rebounds, 65 blocks (Salem News). The 14.7 average does not divide evenly into 304, so only totals are shown.
- Emma Thibodeau 2018 season line (10 G, 19 A) left out: with 2019's 19 and 12 it would pass the record book's career 36 G, 66 points.
- Volleyball spellings: Brynn O'Neill and Tess Vontzalids (Salem News lists and the record book), Alexia Simpson.
- Spencer Keyes 2022: NEC Dunn Division All-Star, from the conference's own list (MSO News Sports, Nov. 8, 2022). Girls soccer 2022 All-Conference: Prouty, Shaffaval; Dunn All-Stars: Goddard, St. Pierre. Field hockey 2022 All-Stars: Sadie Papamechail, Moy; Coach of the Year: Kristen McCarthy (same list).
- Boys hockey 2023–24 captains: Nick Robinson and Ty Langlais (team post in MSO News Sports, March 30, 2023; Salem News captain Q&A). The site had "Nick Anderson".
- Indoor track 2020: NEC all-stars Kelter, Walfield, Kasprzak, Sherrick and Coach of the Year Tom Walsh (NEC announcement in MSO, March 2020); Salem News girls all-stars Durand, Kasprzak, Sherrick.
- Wrestling 2017: Tim Rich was the head coach; 2nd in the NEC, 2nd in the Division 3 North sectional, 4th in Division 3 (MSO, March 29, 2017). That story says 13–6; the record book's 12–7–1 stays.
- The three claims a reviewer questioned are supported by earlier Salem News results: Leete's 2020 New England title, Canova's 2019 and 2020 state titles, and "first Danvers High athlete" to win the Gatorade award.

## Dec. 28, 2026, third search round (game stories, missing scores)
How it was read: MSO News Sports pages directly (msonewsports.com, robots.txt allows every crawler; its daily posts reprint team posts and box scores and usually run one day behind, so a post dated Sept. 22 has Sept. 21 games). Salem News stories as web search text only. A story is used only where its opponent and score match a game already on file, or two places agree.
- Football 2022 is now complete: at Winthrop 13–22, Swampscott 35–7, at Masconomet 21–27 (OT), Salem 34–18 (Thursday, Nov. 10) and at Gloucester 28–0 come from MSO, and make 5–6.
- Football 2021: the paper's box scores print "Max Gasinowski", its scoring list and all-star team Owen. No first name is given for those plays on the site; ask the team. The punt return for a touchdown at Masconomet in 2022 is Voisine's in MSO's scoring list and Gasinowski's in a photo caption, so it isn't mentioned.
- Field hockey 2021: 15–3–4 (final story, Nov. 11, 2021). The school's record book has 15–2–4, but three losses are documented: Manchester Essex, Masconomet (Oct. 20) and Westwood. Dartmouth is 4–2 on the school's schedule and 3–1 in the paper; the schedule's score stays.
- Field hockey 2022: added Masconomet 2–2, Gloucester 0–1 and the Reading quarterfinal, 2–1 (Nov. 12).
- Girls soccer 2022: Wilmington 2–0 (MassLive bracket; the paper has 2–0 at halftime and a shutout), at Fenwick 4–0, Brookline 1–3 (Saturday, Oct. 8, at home: DCAT's replay title). The paper gave 12–4–3 after Wilmington; the record book's 11–4–2 stays.
- Boys soccer 2022: at Winthrop 4–1. Volleyball 2022: Salem 3–0, Peabody 1–3 (site unknown).
- A row's home flag can be null in js/pastgames.js when the site isn't known: the page then shows the opponent without "vs" or "at".
- Golf: the Aug. 30, 2022 match at Fenwick was a points match, 164–148 (team post; the seven players' points add up to 164). The schedule had 152–164. The Aug. 28 and Sept. 11, 2023 wins had the lower number first (137–150, 143–176) and were labeled stroke play; totals that low can't be a team's stroke-play score, so they are shown as points matches, 150–137 and 176–143.
- Boys basketball 2023–24: "Salem 53–54" on Dec. 8 was the Salem Academy game listed twice; removed, and the list now adds up to 8–12.
- Girls hockey 2022–23: "Medfield 5–0" on Jan. 11 at LoConte Rink in Medford was the Medford/Malden game listed twice; removed. The school's 10–10–2 stays, and the note gives the 9–10–2 the list adds up to. The coach had the team at 10–5–1 on Feb. 14.
- Boys hockey 2020–21: added the 4–1 win over Marblehead in Lynn on Feb. 19, 2021, which completes 6–7–0.
- Swimming 2022–23: 4–3 (school post, Feb. 2, 2023). The site had 1–2, from the only meets with scores.
- Girls basketball 2023–24 captain: Aundrea Gaudino (coach's roster, Dec. 11, 2023, and a team lacrosse post). The school page's "Guadino" is a typo.
- Girls basketball at Manchester Essex, Dec. 18, 2025: the coach's own line has Djoko with 17 points and 15 rebounds; the site keeps 15 and 17. Ask the coach.
- Volleyball: the four-set win over Masconomet in the "Serve's Up" story is from March 4, 2021, not September 2021.
- Football 2019: the 31–28 win over Marblehead on Oct. 25 is in the Salem News, the Daily Item and Boston 25 (search text). The winning kick is 21 yards in one and 20 in another, so no distance is given.
- Not used: scores from January 2020 basketball (sites unknown), the postgame part of the Jan. 17, 2022 hockey story, and players' health details.
- Football 2020 season (played March 12 to April 23, 2021): all seven scores from MSO scoreboards, and they make the 3–4 in the record book. Stories: Salem News and Globe search text. The March 20 and 26 games were both against Beverly. The Peabody game was at Peabody (title of Peabody TV's replay).
- Boys hockey, Jan. 2, 2016: Salem News story of the Clifford Memorial game (3–1, Bourque Arena).
- Danvers–Gloucester football: Danvers won seven straight from Nov. 22, 2018 to 2024 (the April 23, 2021 game counts). The Gloucester Times called the fourth, in November 2021, a first for Danvers, so seven is the program's longest run. Thanksgiving scores found so far for the years before the game-by-game tables: 2019 W 61–12, 2017 L 28–40, 2016 W 41–27, 2015 L 7–14, 2014 W 20–7, 2013 L 22–49, 2004 W 26–13, 1994 W 35–0, 1974 L 14–21. The paper prints the full list every year ("Gloucester vs. Danvers All-Time Thanksgiving Series"); a screenshot of it would complete the series.
- The Nov. 25, 2021 game was in Danvers (MSO schedule, Salem News box score). Cape Ann LIVE!'s replay title says "at Gloucester", so the card's title was changed.
- Past-game sites were checked against the titles of 200 replays in the media lists.
- Swimming 2022–23: the last meet was a 51–50 loss to Masconomet on Jan. 31, 2023 (school post, MSO, Feb. 2).
- Bruce Rich: elected to the Massachusetts State Football Coaches Hall of Fame (Danvers Football post, MSO, Feb. 3, 2025, "led the Falcons offense … for multiple years"). His role and years aren't given.
- Georgia Prouty's 50 points for 2023 and 100 for a career, on one assist: Salem News story of the 6–1 St. Mary's game. The 77-match volleyball streak ending Sept. 17, 2021: Salem News. Cross country's "schools first ever D2 State Championship": Danvers Falcons post, MSO, Nov. 18, 2023.
- Golf 2021: the listed results make 8–9 and the school's record is 9–8. The 35–36 loss to Lynn Classical adds up to 71 points instead of 72, so it's the likeliest mix-up; ask the coach.
- Ellie, Elle and Eliana Anderson are one player; the site uses Eliana.
- The December tournament at the Tsongas Center in 2021 and 2022 has several names on schedules; the site says Cobblestone Cup.
- Swimming 2021–22 and 2022–23: Beverly 40–54 (Dec. 9, 2021), Gloucester 100–83 (Jan. 25, 2022, "now 3-3") and the Swampscott, Marblehead and Masconomet stories are Salem News roundups, dated from their article ids. 2021–22 finished 4–3 after an 0–3 start; the Marblehead and Salem scores are still missing. Sites of the added meets aren't confirmed, so the rows show no "vs" or "at" (js/winter.js now accepts null there, like the fall table).
- Wrestling 2021–22: the paper had Danvers at 9–1 after Triton (Feb. 3) and 11–1 after beating Salem 36–24 in the last dual (Feb. 9). The school's page says 10–1, which stays; ask the coach.
- Girls indoor track, Dec. 15, 2021: 62–18 over Winthrop (Salem News), which makes the season's scored duals 3–4.
- Boys hockey 2021–22: 9–7–4 is the regular season (the paper had 11–7–4 after the second tournament win).
- Girls soccer 2021: the games on file show two ties and the paper had 15–2–3 after Holliston; the record book's 13–2–1 is the regular season as the school lists it. Ask the coach.
- Boys hockey, Dec. 30, 2021: the schedule has the Lions Cup consolation game at the Tsongas Center, though the first round was at the Chelmsford Forum.

## Dec. 28, 2026, fourth search round (basketball, 2011–12 to 2016–17)
How it was read: Gary Larrabee's posts on www.garylarrabee.com (first-hand reports of Danvers games, 2012 to 2017; robots.txt allows everything except /wp-admin/, 10 seconds between pages), about 150 of them, checked against each other's running records, the state brackets, and Boston Globe, Salem News, Item, Patch, ESPN Boston and Winthrop Transcript text. Injuries and illnesses in the posts were left off the site.
- In js/archive.js a row's date can be a month ("2013-01") or "" when the posts don't give the day. The page shows the month, or a dash. Scores can be null.
- Boys 2014–15: all 27 games. Boys 2015–16: all 23. Boys 2011–12: the five state games only. The rest are partial, and each season's note gives the total the listed games add up to.
- Season records changed: 2011 is 13–10 (was 11–9), 2013 is 24–2 (21–2), 2014 is 20–3 (19–3) and 2016 is 18–5 (16–4). The old numbers left out some tournament games. Six seasons now add up to John Walsh's 123–24, the total in both the posts and the Salem News. For 2014 the Globe and the school's list have 19–3; the posts say 20–3 five times.
- 2012 tournament: "beat No. 10 Stoneham 64–54" was removed. Danvers had a first-round bye; that was Pentucket's win over Stoneham.
- 2011 "NEC Champs" was removed: the school's title list starts the run in 2012, and so do the posts.
- 1970 NEC title added to the list, which now has eight: the school's season table already had 14–2 and "NEC Champs", and three posts name 1964, 1970 and 1975 as the only titles before 2012. The school's list of title years leaves 1970 out. Ask to check the gym banner.
- Devan Harris: Globe All-Scholastic in 2014 and 2015 (Globe lists and the posts). Career points are 936 in one post and 952 in another, so no total is shown.
- Scores that disagree (the site's choice first): Winthrop Dec. 16, 2014, 62–28 in three posts, one written to correct the Globe's "59–37"; the Winthrop Transcript has 62–26. Revere Jan. 20, 2015, 94–49 (Globe) or 94–47. Beverly Jan. 5, 2016, 51–47 or 53–49. Salem Jan. 8, 2016, 69–63 (Item) or 68–63. Gloucester Jan. 19, 2016, 48–23 or 47–23. Masconomet Feb. 21, 2016, 80–51 or 80–49, with Devonn Allen on 21 or 23. Greater Lawrence 2013, 78–41 (ESPN, Patch), 78–31 or 79–41. Minuteman 2013, 81–42 or 82–41. Pentucket 2012, 65–45 (bracket) or 75–45.
- Brighton, Feb. 17, 2013: 66–58 and 74–66 are both in print, so the score is blank.
- Winthrop, early February 2015: one post says Monday night and the schedule said Tuesday; the site uses Tuesday, Feb. 3. Belmont 2014: March 4 or 5; the site uses the 5th, from the March 6 post.
- Home win streak that ended March 5, 2016: the posts have 26, 29 and 30, and the home games on file allow 28 at most, so no number is shown.
- 2012 Wayland details (down 57–47 with 1:28 left, the three with 6.9 seconds left, Merry's 23 and Connors's 17), Eric Martin's 19 in the first half against Pentucket and George Merry's 40 and 24 against Revere are from Salem News and Patch text, not from the posts.
- George Merry's 20 or 22 points against Saugus in 2012 is left out for the same reason.
- Girls 2012–13: the record book has 12–9 and the posts reach 13–8 before the tournament. Not changed; ask the coach. Girls 2016–17 opener at Lynn English: the day isn't given, so only the month shows.
- Football: the 24–21 win at Beverly is 2017 (Zach Dillon was captain, the team was 5–1 and Matt McCarthy a junior); the 28–14 opener over Masconomet is 2018 (McCarthy a senior). Salem News and MSO search text.
- Lydia Runnals: 2018 winner on the Salem News Student-Athlete Award's own list of winners.

## Dec. 28, 2026, evening check
- danversgirlsbasketball.org (the boosters' site; robots.txt allows everything): its varsity schedule matches ours game for game. New from there: Senior Night on Feb. 5, 2027, Tuesday's bracket times in the holiday tournament, and the JV scores. It has no player photos yet.
- Indoor track, Dec. 10: Marblehead beat Winthrop 70–8 (boys) and 84–2 (girls) in the Marblehead Current, Dec. 28. Those add up to the same totals as the Danvers meets (78 and 86 points); the 56–8 and 71–2 on ArbiterLive don't, so the paper's scores are used.
- Boys hockey, Dec. 26: the Marblehead Current has the first two goals unassisted in the second period and shots 36–32 for Marblehead. Danvers and the Globe have Foster Bittner with 18 saves, which stays; ask the team which is right.

## Dec. 28, 2026, season leaders and team stats (js/statbook.js and each site's js/leaders.js)
How it was read: search-result text only for the Salem News and Gloucester Times lists (their pages were not opened). Leader lists and all-star write-ups are compiled by the papers from the coaches' reports. MaxPreps numbers are the teams' own entries. "–" on the page is a number not on file.
- Football scoring. 2021: the paper's complete table and its list after Thanksgiving 2021; the lines add up to 203 of the 208 points Danvers scored. 2022: complete table; every point is accounted for (233). 2023: table of Nov. 27, 2023, after the last game; every point is accounted for (235). 2024: table of Nov. 18, before Thanksgiving (141 of 147). 2025: complete table of Dec. 8 (205 of 223). 2017 Tahg Coakley: 2017 all-star write-up.
- Football rushing, passing, receiving. 2017, 2018 and 2019 come from the paper's team-by-team stats pages (2019 was printed at 8–2, before Thanksgiving; Rich Canova's 1,325 yards and 20 touchdowns are the final numbers, from the All-State story). Justin Mullaney 1,279 yards, 11 touchdowns, 54 percent and the 419-yard game: 2017 all-star write-up and the Thanksgiving story. 2020: the "top returning" lines in the 2021 preview. 2021: Kelter and Xerras from the all-star write-ups. 2022 Gasinowski: stats update of Nov. 23, 2022. 2025: the 2026 preview.
- Travis Voisine's passing. 68 of 155, 1,147 yards and 9 touchdowns was printed Sept. 7, 2022, before that season's opener, so it is the 2021 final (the same week's column says "more than 1,100 yards last season"). 56 of 123, 732 yards and 9 touchdowns was printed Oct. 17, 2022, so it is 2022 through six games. The dates are in the article IDs.
- Football before 2017. Ken St. Pierre 1968 and 1969, Duke St. Pierre 1982 and 1983, Chris Small 2004 (about 1,100 yards), Matt Andreas 2016 (1,207 yards) and Matt McCarthy 2018 (23 touchdowns, 140 points): the Salem News "History Lesson" on Danvers football and its "Fantastic Five" story; the Globe also has McCarthy's 23. Nick Valles 2011: UMass bio and release, MassLive. Alex Valles and Alex Grant 2012: the Salem News list of early November 2012. Alex Valles career: Georgetown bio (the Salem News has "more than 2,000 yards and 30 touchdowns"). Nick Andreas 2014 and Matt Andreas 2014 and 2015: ESPN Boston; Matt Andreas career: Stetson bio. Russ Canova's 300 tackles: 2019 all-star write-up. Owen Gasinowski, Oct. 13, 2023: Boston Globe players of the week. 2021 rushing: the Sept. 7, 2022 list and the 2021 all-star write-ups.
- Owen Gasinowski: 2023 is 1,120 rushing yards and 18 total touchdowns (Gloucester Times/CNHI and Salem News Thanksgiving stories; the preview had 1,005 yards, 13 touchdowns and 29 catches for 362 yards going in, and 115 yards and five touchdowns that day make the totals). The same 1,120 as Zach Fultz in 2025 is a coincidence: Fultz's is in the Salem News 2025 all-star team. 2022 is 547 yards through 10 games (Salem News updated statistics, Nov. 22) plus 32 for 191 on Thanksgiving (Gloucester Times, Thanksgiving Football Blitz), which also has Voisine 11 of 19 for 136 and three touchdowns.
- 2024 team: more than 2,000 rushing yards after Thanksgiving (Salem News, Gridiron Hidden Gems on Aidan Perry). Owen Shanbar and Michael Albano both scored that day; no box score found.
- Gabby Chisholm: 67 assists (4.5 a game) and 61 steals (4.1) in 2021–22 (Salem News all-stars); triple-double at Peabody on Jan. 4, 2022 (Salem News game story).
- Feb. 19, 2025 hockey final against Norwell: Standring 18 saves, second straight shutout and tournament MVP; Medeiros one goal, Dunham two (Salem News roundup).
- Volleyball: Audrey Lapine's 10 kills and three blocks against Peabody (Oct. 18, 2023): Salem News game story. Left out: Ava Newton's aces and kills against Salem (Sept. 15, 2022), because one reading of the story has 12 aces and 16 service points and another has eight service points.
- Arianna Bezanson: the paper's November 2024 all-time table has 86–36–122, which matches the four seasons on the page (22, 20, 22, 22) and its own 64–24 through three seasons. The record book still leaves her off and Colgate has 85–33–118, so the career list stays as it is until the coach answers.
- Gymnastics places (results.js): recomputed on Dec. 28, 2026 from the scores in the MIAA's result files (miaa.net/sites/default/files/2026-08/results-gymnastics-YEAR.pdf). The printout numbers tied gymnasts one after another (14T, 15T), so a tied place is now always the first number of the run. 39 places changed; every other printed place matched. Kaylee Wescott's 9.650 on floor at the 2025 state meet is a tie for first.
- Chris Small 2004 (threw for 1,100 yards, 22 total touchdowns) and Brian Forster's years (1980–82, so 1982 is the senior season): the Salem News History Lesson and Fantastic Five.
- 2026 yardage: the Salem News table through Nov. 13, plus its box score of the Nov. 20 semifinal (read as search text from the CNHI copy): Fultz 18–151, Wise 3–7–27–0–2, and one catch each for Fultz (12), Tim Nikiforov (12) and Houston (3), which add up to the 27. The story's 1,198 yards for Fultz is 1,047 plus 151. The other backs' carries that night and the Thanksgiving box score weren't found.
- Corrections: Brian Forster's senior season is 32 catches for 700 yards and 10 touchdowns (Salem News "Fantastic Five" and obituary), not 22 for 600. "The single-season school record at the time" was taken off Randy Dinsmore's 1998 season, because Ken St. Pierre ran for 1,450 in 1969.
- Boys hockey. 2018–19, 2019–20 and 2021–22 are the paper's final lists and all-star write-ups; 2022–23 is the list of Feb. 22, 2023; 2023–24 is the DeLisio, Langlais and Dunham write-ups; 2025–26 is the regular season. The paper's 2021–22 record for Brayden Holt is 11–8–4. It fits 9–7–4 plus a 2–1 state tournament, while the games on file add up to 12–7–4, so one regular-season result on the schedule may be wrong. The page shows only the 11 wins. Ask the coach.
- Girls hockey (the co-op with Beverly). 2021–22: the paper's complete list, points only, because its goal columns disagree. 2022–23: final list. 2025–26 Meredith Johnston: list of Feb. 19, 2026. Evan Morey's and Owen Swanton's lines are from the school paper (The Flying Onion, March 20, 2026), which doesn't say whether Morey's includes the tournament. Its line for Ashley Freitas (3 goals, 10 assists, 20 points) doesn't add up, so Freitas was taken out of the table. 2024–25 Asuka Keough: already on the site.
- Girls soccer. Georgia Prouty's four seasons (10–13, 17–10, 26–26 and the record book's 30–14) add up to the record book's career 83–63–146; the paper's 2024 list had 28–14. Arianna Bezanson: 22 goals in 2018 and 20 in 2019 (Salem News season wrap-up), 22 in 2020 (Player of the Year write-up) and 22–12–34 in 2021 (final list). Colgate's bio has 85 goals, 33 assists and 118 points for a career, and the paper had 64 goals and 24 assists through three seasons, so the seasons agree within a goal. The record book's career list has Georgia Prouty third with 83 goals and doesn't name Bezanson, so that list was left alone; ask the coach. Bezanson's 2019 assists differ (20 in the record book, nine in the paper), so the 2019 row shows goals only. 2021 Eliana (Ellie) Anderson: final list. 2022 Anderson and Olivia St. Pierre: the Nov. 7 tournament story. 1999 and 2009 assists are points minus goals. The page shows Bezanson's 2021 goals only, because the paper and Colgate disagree on assists.
- Boys soccer. Jay McPherson 2017: Salem News (August 2018 and Player of the Year); 68 goals and 60 assists for a career: UMass bio. 2021 Prouty and Ouellette: final list.
- Field hockey. 2018, 2021 and 2022 are the all-star write-ups and final lists. 2021 Katherine Purcell: 12 assists and 15 points, so three goals. 2023 Serino and Griffin-Fetsch: list of Nov. 1, 2023. Emma Thibodeau's 2018 write-up has 10 goals and 19 assists, but with 12 assists in 2019 that is one more than the record book's career 30 (66 points, 36 goals), so only the 10 goals show. Megan McGinnity's six shutouts in 2022 are left out, since 12, 6 and 10 would be one more than the record book's 27 for a career. Bobbi Serino's 2023 line is 16 goals and 21 points; 8, 10 and 16 goals add up to the record book's 34 for a career.
- Volleyball: the record book, plus Lily Eldridge's 2020 season (played in spring 2021) from the Player of the Year write-up. This fall's rows are read from PLAYERS.
- Golf: all-star write-ups, 2019, 2020 and 2023, match records included.
- Gymnastics: each gymnast's best score at the MIAA North sectional and state meet (official results, results.js), 2014–15, 2015–16, 2018–19, 2019–20 and 2022–23 to 2024–25. Kaylee Wescott's 39.225 and 9.75 vault at the 2025 State Individuals: Boston Globe. Maddie Wescott's 36.138: NEC/CAL all-star list, chosen by season average. Jessica Mandri 2020, Julia Valenti 2014 and Roni Levine: Salem News all-decade team. 2015: Salem News and MIAA. This season: the Falcons' results posts. The MIAA printout numbers tied gymnasts in order (14T, 15T), so three ranks were changed to the shared place: Kaylee Wescott T-2nd at the 2023 state meet (the paper agrees), Allie Taylor T-14th in 2019 and Sophia Catinazzo T-15th on vault in 2025. "Madison Wescott" in the 2025 results is Maddie Wescott, so the record book's second line for the same gymnast was removed.
- Gymnastics 2014–15 (results.js): both 2015 meets, from miaa.net/sites/default/files/2026-08/results-gymnastics-2015.pdf. Every all-around total was checked against its events. The file spells three names differently from the paper and the 2016 file: Jacquelyn Veatch (Jackie), Emily Mcpheron (Emily McPherson) and Alexa Galuppo (Alex). The 2017, 2018, 2022 and 2026 files have no Danvers gymnasts. Seasons with meet results but no list of dual meets are added to Meet by Meet in results.js.
- Swimming: MIAA results, dual-meet stories and the 2015–16 Salem News all-star write-up. Jared Casey's 57.06 has no season because the story doesn't date the race.
- Basketball. Boys 2018–19 and 2019–20: all-star write-up and final leaders; 2020–21 Jared Berry: a February 2021 column; 2022–23 Deryn Lanphere: January 2023 leaders; 2021–22 Quinton Shairs: final list; 2025–26: MaxPreps and the season's notes. Girls 2018–19 Autumn James: season leaders; 2019–20 and 2021–22: all-star write-ups; 2025–26 Angie Djoko: MaxPreps (21 games). Cheyenne Nessinger's 304 points and 157 rebounds don't fit the 14.7 and 7.7 a game printed with them, so the totals are shown. Nessinger's 25-point game: Salem News, Feb. 2020.
- Big games: 104 of them were checked by script against the date, score, result and story of the same game already on the site.
- Team stats are worked out by js/statbook.js from the games on file, so a corrected score changes them. A season shows only when its games add up to its record in Year by Year, with or without the state tournament. That leaves out boys hockey 2015–16, 2018–19, 2019–20 and 2021–22, boys soccer 2023 (the list has one more win than the record book's 4–12–2) and volleyball 2021 (five matches missing). Fall 2021 and 2022 are skipped by hand for soccer and field hockey, and 2022 for volleyball. Gymnastics 2025–26 is skipped because its meets had two opponents at a time.
- Year by Year, 2026 rows for soccer, field hockey and volleyball: counted from the schedules on this site (league games are the ones marked league: true) and the MIAA brackets in each data.js. Field hockey's tie for third with Masconomet is the standings table of Oct. 31.
- Wrestling. Max Leete: 40–12 in eighth grade (2016–17) and 8–0 in 2021 are from Leete's National Wrestling Hall of Fame bio; 52–3 as a freshman (2017–18) is from the Boston Globe. The Globe's 122–16 in January 2019, 30–1 into that season, is the sum of the three. The Hall's totals make 210 career wins (40, then 162–5 over three years, then 8) and the school lists 207, which stays; ask the coach. The Holland records are the paper's all-star write-ups. The school's single-season list has only Leete (57, year not given) and Adam Guzofski (36, year not given), so "second on the single-season list" was removed: Quintin Holland's 41 and Colby Holland's 40 are higher. The record book's "Wins in a season" shows only Leete's 57, the school's own mark. Chris Behen's 131–25: Salem News, 2015 North sectional.
- Lila Doucette (girls soccer): spelled "Lilla" in three honors lists; the captains list, the game stories and the Salem News have Lila.
- Dec. 28, 2026 basketball. Boys 62–31 over Excel Academy: ArbiterLive, the Globe and MaxPreps, which first had 62–41. Girls 37–33 over Hamilton-Wenham: ArbiterLive and the Globe. Gloucester 49–41 over Salem Academy: SI and the Globe. Revere 44–40 over Essex Tech: the Globe; ArbiterLive has Revere as the opponent in the girls final.
- NEC Invitational, Dec. 28, 2026: official results are at lancertiming.com/results/winter27/northeast1228-b.pdf and -g.pdf. The ne-conference files are gone. Relay runners are the first four names listed.
- Bobby Fish, 2023 Division 2 North golf sectional: 75, tied for 4th, in the MIAA results (the page had 74).
- Gymnastics, 2025 state meet: Callie Donovan, Maddie Wescott (printed Madison) and Ollie Marshall (printed Olivia) were missing and are now listed. Every meet on the page was then checked name by name against the MIAA files.

## Dec. 28–29, 2026, fourth search round (official state meet results and tournament brackets)
Read straight from miaa.net, which allows it: result PDFs named `results-SPORT-YEAR.pdf` and bracket PDFs named `brackets-SPORT-YEAR.pdf`, linked from each sport page and kept in dated folders under https://www.miaa.net/sites/default/files/ (2024-11 to 2026-11).

### Result files
- Cross country (js/leaders.js and the state meet dates in data.js): divisional and state meets, 2016 to 2026. The 2021 boys file isn't posted, and the 2019 girls file has no state meet. Through 2019 the divisional race was the Eastern Massachusetts championship.
- Olivia Viel: three MIAA files spell it Viel, so the page does too (it had Veil).
- Grace Conklin, 2026 state meet: 34th in 20:44.17 in the MIAA's results. The newsletter says 35th.
- Golf: North sectional 2019 and 2021 to 2025, state final 2019, 2023 and 2024.
- Indoor track 2019–20 and 2021–22. The 2022 file prints "Aidann Smith" (No. 1965, grade 12) in the 55 hurdles prelims, 29th in 9.18, and "Aidan Smith" (No. 1964, grade 11) on the relay. They may be two people, so the hurdles result is left off until a coach confirms.
- Swimming 2018–19 and 2019–20. Jack O'Neill is printed John. The third leg of the 2019 state medley relay is blank in the file.
- Wrestling 2019–20: Division 2 North sectional, Division 2 state meet and All-State. Max Leete is printed Maximillian and was 52–0 after the All-State final; Russ Canova was 50–2. Leete's record 57-win season is probably this one, but nothing says so.
- Names cut short in the files and written in full on the site: Catherine Nemeskal, Gabby Sherrick, the Lauretti-Pereira entry.

### Brackets (the postseason column in Year by Year)
- Boys and girls soccer 1998 on, field hockey 1997 on (the 2000 file is a scan, read by eye), volleyball 2014 on, boys hockey 1989 to 1997, girls hockey 2011 to 2017, boys basketball 1992 and 1993, girls basketball 1990, 1992 and 1993, and the 2021 wrestling team tournament. Seeds are the numbers in the seed list.
- In a printed bracket each box is one game: team, score, team. The winner is the team in the next box.
- Boys hockey 1994 and 1996. The site had 20–1–3 and 19–1–2, from the school's record book. The MIAA seed lists have Danvers at 16–3–1 and 17–2–1 going into those tournaments, so there were already three and two losses. With the four wins in 1994 and the two wins and a loss in 1996 that makes 20–3–1 and 19–3–1. The book's numbers can't include every loss: in both years Danvers had more losses before the tournament or during it than the book shows.
- Boys basketball 1992 and 1993: 14–6 and 8–12 in the seed lists (full 20-game schedules), plus the tournament games.
- Field hockey 1998: 11–0–1 is the seed list's record, so the row says regular season only.
- Scores left out because two sources disagree: 2015 girls soccer North semifinal (5–0 on the bracket, 5–1 in the record book), 2021 field hockey against Dartmouth (3–1 on the bracket and in the paper, 4–2 on the school's schedule, which the games list still uses). The 2016 field hockey score against Acton-Boxborough is misprinted on the bracket, and the 2004 girls soccer semifinal has none.
- Records that differ from the seed lists and were left as they were: boys hockey 1989 (14–3–1 going in, 13–4–3 on the site) and 1990 (12–2–2 going in), boys soccer 2007 (10–7–1, 11–8 on the site), field hockey 2002 (12–3–0, 10–2 on the site) and 2016 (11–5–2, 10–5–2 on the site). Ask the coaches.
- Two scores that were missing from the games lists: field hockey beat Notre Dame Academy (Hingham) 3–1 in 2022, and volleyball beat Agawam 3–2 in 2021.
- Boys soccer 2004 North final: 2–1 in the record book and in the MIAA's championship history, 2–0 on the bracket. The page uses 2–1.
- The MIAA's championship histories (miaa.net/SPORT-history and the state champions PDFs) list Danvers in 35 or so state and sectional finals from 1981 to 2024 in soccer, field hockey, basketball, football and hockey. Every score on the site matches them. The All-State wrestling list has Max Leete in 2018, 2019 and 2020 and Russ Canova in 2020.
- JJ Rooney (track) and Jonathan Rooney (cross country) are the same runner: same grades in every MIAA file. Each page uses the name its own results use.
- Nick Figuerido is the spelling in the MIAA's 2023 and 2024 track files, Nick Figueiredo in the 2023 golf results and the paper. Both left as printed; ask the coaches.
- "Regular season only" in Year by Year: the record on that row is exactly the one in the MIAA seed list, so the tournament games in the same row aren't counted in it.
- Girls soccer 2003: 15–1–2 in the seed list, then five wins and the state final loss, so 20–2–2. The record book's 17–1–3 can't be right with two losses that year. Wrestling 2021: 3–4–1 in the seed list, then the loss to North Andover, so 3–5–1.
- Soccer records that match neither the seed list nor the seed list plus the tournament, left as the record book has them. Ask the coaches. Girls 2004 (15–4–3; seed list 12–3–3) and 2022 (11–4–2; 11–4–3). Boys 2005 (11–3–1; 11–5–2), 2008 (8–7–4; 8–7–3), 2009 (15–3–4; 13–2–3), 2011 (16–4–2; 14–2–2), 2013 (12–3–6; 11–1–6), 2014 (8–8–2; 8–6–2) and 2017 (12–4–4; 11–3–3).
- Indoor track Record Book, Dec. 29, 2026: this winter's marks were added to athletic.net's Nov. 30 lists by hand from the official Dec. 17 and Dec. 28 files (Tenney 8.38, Weeks 16-11, Capece 41-1¾ in the triple jump, Locilento 8.04 and 44.03, Scarpaci 45.75 and 14-8, Stefanek 9.78). Years in the lists are calendar years. Triple jump wasn't in athletic.net's lists, so Capece's mark is the first one on file, not a claimed school record. Left out: Benjamin Blum's 41-6½ shot put on Dec. 17, because the boys' shot list lost two glitch rows and its real ninth and tenth marks aren't known; and Tenney's hand-timed 8.2 on Dec. 10, because the dash that day was 50 meters and the hurdles may have been too (ask the coach).
- Elite Prospects (www.eliteprospects.com) answers with a "Just a moment" bot check, so its pages aren't read. Search text only.
- MyHockeyLive lists Danvers boys hockey at 2–3–1 (Dec. 29, 2026). It counts the Dec. 26 Marblehead win twice, has no Dec. 23 Winthrop game and gives Essex Tech 5–1. The site's 1–4–1 matches ArbiterLive and the box scores.
- Same reason as Blum: other lists with fewer than ten names (boys mile, two-mile, high jump; both shot puts) only take a mark that beats their last listed one. Woburn girls hockey 5–0 and 6–1 at Andover: MyHockeyLive, Dec. 29. Masconomet boys basketball: MaxPreps recaps (56–46 over Brookline, Dec. 28) and the Globe (62–56 over Holland Tech, Dec. 27); their win totals differ, both have no losses.

## Dec. 29, 2026, Falcons in College (js/college.js)
Read through search results for each college's own pages. A name goes in only when the Danvers High link is clear (the college bio's high school, or the player on this site's own rosters and honors).
- Soccer. Bezanson: Colgate bio, Nov. 6, 2025 semifinal story, 2025 statistics (74 games is the program record; the 30 goals are listed as 9th and tied for 9th, so the rank is left out). Livvi (Olivia) Anderson: Colgate bio, Aug. 8 and Nov. 1, 2024 releases; Boston Herald, Jan. 14, 2021. Prouty: Boston University bio, Aug. 18, 2025 release, Nov. 7, 2026 preview (Third Team). Not used: the final 2026 goals (not found) and a late winner against Navy (one search result only). St. Pierre: Columbia bio (first year, 2026), which also has 12 goals and 20 assists as a sophomore at Danvers, used in the 2023 season leaders. Its 10 assists for 2022 don't match the 13 here, so 2022 is unchanged. Zamejtis: Salem State roster, MASCAC weekly report Sept. 15, 2025. DiGilio: Saint Anselm, Nov. 13, 2024 and Jan. 23, 2025. Hanas: Davidson 2026 roster, Drexel bios. McPherson: UMass bio and Sept. 17, 2019 story. Eric Martin: UMass Lowell 2014 roster.
- Field hockey. McCarthy: Endicott record book (29 and 23 goals), bios, Dec. 5, 2019 release; Salem News. Wilichoski, Serino, Brinkley: Endicott, Union and Assumption rosters. Grace Morey at Salem State is left out: a Grace Morey from Danvers went to Bishop Fenwick.
- Football. Xerras: Saint Anselm bio, 2026 statistics (no captains list found; the captaincy in the bio is Danvers High's). Shanbar: Endicott 2026 roster. Burke: Curry 2026 roster. Chronis: Hamilton bio. Alex Valles: Georgetown bio (its 2,500 yards and 31 touchdowns are for high school). Nick Valles: UMass bio. The Andreas brothers: Stetson bios (one summary also mentions Sacred Heart, not used). Moriarty: Framingham State bio.
- Class of 2025 signings (13 athletes): Patch, May 2025. Only the sports on this site are listed. The article's signings at Division I schools: Prouty, Conklin, Rooney.
- Basketball. Allen: Amherst bio and Nov. 13, 2021 preview (it gives 14 points in the 2019 title game, the student paper 11, so neither is used). Clifford: Endicott bio. McKenna: Springfield 2013-14 roster. Merry: WPI 2012-13 roster. Powers: Bowdoin obituaries. Skinner: see above. Djoko: Trinity 2026-27 roster. Walsh: Trinity bio and March 5, 2020 story.
- Running. Conklin: UMass Lowell, Oct. 31, 2025 and Oct. 30, 2026. Rooney: UMass Lowell, May 9, 2026 (steeplechase confirmed by the race list on TFRRS search results). Hinchion and Llewellyn: Merrimack bios. Abbatessa: Elon bio. Spignese: Assumption bio, records page and the 2020 NE10 results. Piazza: Virginia Tech, March 11, 2017, and its record book; NCAA outdoor results 2017. Wilson: Amherst, March 15, 2008.
- Volleyball. Goodhue: Assumption bios (the 2024 total wasn't found). Eldridge: WPI 2023 statistics; Babson, Oct. 15, 2024.
- Wrestling bio. Leete: American bio and March 7, 2026 story. The career record isn't used: American's pages have 57-35, 69 wins and 76 wins.
- Not used: James Carmilia at Merrimack (one outside site, not on the rosters found), Ethan Keyes at Wheaton in Illinois (the Danvers swimmer there is listed as homeschooled), Dominic Baez at Curry (2023 roster only), Brett Baldassare at Assumption (hockey, four games in 2025-26; one name isn't a section), Cambria Cloutier at Towson (signing only).
- Held back: Kevin Ahearn's 10.9 points a game in 2023–24 (207 in 19 games, MaxPreps' state scoring list). Seen in one search result only, and the team played 20 games. Check the MaxPreps 2023–24 team page by hand.
- Hockey: Alison Butler's 199 career points were for St. Mary's of Lynn, so they're not on the site. Dec. 10 track scores (56–22 and 71–15) match the Marblehead Current, Dec. 28, 2026.
- Moynihan Lumber Student-Athletes of the Month (a program of the North Shore papers, sponsored by Moynihan Lumber): Kaylee Wescott, February 2025 (Salem News; BVM Sports, March 24, 2025), Sean Moore, May 2024, Bobbi Serino, April 2024 (Salem News; Itemlive, May 16, 2024), Drew Godfried, May 2026 (Gloucester Times and Newburyport News, June 2026), Will Conklin, November 2024 (Itemlive, Dec. 19, 2024; the MIAA's 2025 banquet program calls it the December award), Jared Casey, January 2019 (Salem News, March 2019), Conor Purtell (Newburyport News, April 2018, month not given; Itemlive, April 5, 2018, has the 51 points, 31 assists and 119 career points, so 20 goals). The record book prints Connor; the papers and the captains list have Conor. Not used because the year isn't clear: Grace Leete (an October) and Carly Goodhue (a November).
- Kaylee and Maddie Wescott: the Globe and the MIAA's result files print Wescott, the Salem News prints Westcott. The site uses Wescott.
- Barbara Damon: Salem State's Athletic Hall of Fame lists the class of 1959, inducted in 1990, for basketball, field hockey, soccer and swimming.

## Dec. 29, 2026 (evening): girls hockey leaders, basketball and wrestling lines
All Salem News, Globe and Gloucester Times items below were read as search-result text only.
- Girls basketball, Dec. 28, 2026 (Hamilton-Wenham 37–33): Annabel Boyd's steal count removed. The two versions of the MaxPreps recap say 5 and 6.
- Girls hockey, 2016–17: Karpa 35–38–73, Primack 34–39–73, Foster 20–30–50 (Salem News 2016–17 all-stars, Kick Saves "Plenty of reasons to cheer", Elite Prospects season page). 2015–16: Primack 32 points (Salem News, "'White' line stays hot"), Karpa 24 goals (Globe 2016 All-Scholastics). 2014–15: McBride 10–23–33, O'Neill 25 assists (Salem News 2014–15 all-stars). 2013–14: Woods 70 points and McCarthy 41 assists (Kick Saves "A Perfect '10s"). 2012–13: Woods 46 points, McBride 6–27–33 (Salem News 2013 all-stars).
- Girls hockey, 2019–20: Jamie Dupont 10–8–18, Cayla Greenleaf 4–4–8 (Salem News 2019–20 all-stars). 2021–22: H. Greenleaf 21–13–34, Dupont 15–18–33, Crowell 15–9–24, Nemeskal 8–12–20, Arnold 7–9–16, Papamechail 4–5–9, McGinnity 344 saves, Dupont in goal 2 wins, 1.61, .919 (2021–22 all-stars and the complete season leaders). 2022–23: Clara Cary 13–9–22 (2022–23 leaders: the points, goals and assists tables; a Kick Saves column that winter had Cary, an eighth grader, leading the team with 8–9–17).
- Girls hockey greats: Nicole Woods (Globe, Jan. 30, 2014; Salem News; Louisville and USA Field Hockey), Izzy Primack (the 2016–17 sources above).
- Not used: McKinley Karpa "32–11–43 in 2014–15" (a Marblehead player's line); Kristen McCarthy "15 assists, 34 points in 2014–15" (one unclear line).
- Boys basketball, 2020–21: Jared Berry 22.4 points, 7 rebounds, 3 assists as a junior (Trinity College roster bio) replaces the February 2021 column's 21.6 and 6.7.
- Girls basketball, 2020–21: Julia Vaillancourt 136 points (9.1), 84 rebounds (5.6), 41 steals (Salem News 2021 all-star team). This replaces "14 points and 6 rebounds a game". 136 points at 9.1 a game is 15 games, the 7–8 record on file.
- Wrestling: 2023 NEC all-stars (Salem News, March 2023: "Beverly's Comeau, Gloucester's Toppan top NEC wrestling awards"); 2021–22 and 2021 honorable mentions (Salem News all-star lists). The paper spells the 2022 sectional champion both Ambliotis and Ambeliotis; the site keeps Ambliotis.
- Boys hockey, 2018 honors: Matt Taylor, 17–53–70 for a career (Salem News "Teams of the Decade", three searches; the same list has Mento 79–58–137 and Strangie 54–60–114, which match the record book).
- Field hockey, 2016: Rhianna Leslie, captain, 5 goals and 6 assists (Salem News 2016 all-stars, two searches).
- Held, one source each: Julia Nearis 37–24–61 in 2013–14 (Globe, July 5, 2014); Izzy Primack's 123 career points; Maddy Jalbert's 65 wins, 1.89 and 18½ shutouts (one Kick Saves column, and its five varsity seasons don't fit the freshman 2014–15 season on file). Megan McGinnity's six 2022 field hockey shutouts stay out (28 against the record book's 27).
- Held: Kevin Jordan's 2018 boys soccer totals now come back three ways (11–12, 16–11, 32–9).

## Dec. 29, 2026 (night): basketball finals and full Dec. 28 box score
MaxPreps and the Globe were read directly at the owner's request, a few seconds between pages.
- Boys, Dec. 29: Gloucester 61, Danvers 44. MaxPreps game page and team page (quarters 11-15-21-14 and 6-16-14-8 add up) and the NFHS event's final score. SI, ArbiterLive and the Globe hadn't posted it at 8:12 p.m. MaxPreps and the NFHS Network have the same owner, so check it against SI or ArbiterLive in the morning.
- NFHS event scores aren't used alone: they have 62–41 and 5–0 for the two Dec. 28 games (62–31 and 37–33 are right).
- Boys, Dec. 28 quarters: MaxPreps (27-5-17-13, Excel 10-3-6-12). Its boys player stats still stop at Dec. 18, so the 13, 13 and 12 points stay in the summary only (Globe).
- Girls, Dec. 28: full MaxPreps box score (game page, tab=Stats, entered by the coaches). Checked against each player's season totals minus the first three games: every number the same. Boyd had 5 steals; one recap's 6 is wrong.
- Girls, Dec. 18: fouls and deflections are now on the MaxPreps box score and were added. This replaces "the Stats tab says No Stats".
- Girls sheet: each player's own MaxPreps page, through four games. Godfried and DeCristoforo each have one more game played than box scores.
- MaxPreps has no player stats for wrestling, boys hockey or the Beverly/Danvers girls, and no pages for Danvers gymnastics, swimming or indoor track. The Globe's hockey story pages have a headline and a total, no scoring table.
- Its printable stat sheet (/print/) is closed to automated readers; use the player pages.
- Girls, Dec. 29: Danvers 60, Revere 44, on the school's ArbiterLive schedule ("W 60-44"), posted about 8:11 p.m. MaxPreps, NFHS, SI and the Globe hadn't posted it yet. No quarter scores or player stats yet; look on MaxPreps (game page, tab=Stats).
- athletic.net, Dec. 29, 2026: its robots.txt allows Claude-User on team and meet pages, but the server answers with a "Just a moment" bot check (403), so nothing was read. The freshman/sophomore meet needs a PDF or screenshots from the owner, like Dec. 17. The Dec. 28 NEC Invitational results on the site are from the official Lancer Timing files.
- NEC Winter Invitational, Dec. 28: the owner's athletic.net screenshots (official results). All 39 Danvers results match the Lancer Timing files. The personal-best and season-best marks (boys 10 and 5, girls 7 and 7) are from the screenshots.
- Sabrina Stoney added to the girls' indoor roster (grade 11 in the Dec. 28 timing file and on athletic.net). Colin Wilhelm: the same two have grade 8, but the owner confirmed junior (Dec. 29, 2026). Keep junior on both rosters.
- NEC Freshman-Sophomore Championship, Dec. 29 (Gloucester): the owner's athletic.net screenshots, official results and team scores. Nine teams, no Masconomet. Boys 6th (29), girls tied for 5th (25). Scoring 10-8-6-5-4-3-2-1 with two scorers per team reproduces both Danvers totals from the results listed. Levi James (mile) did not start.
- The owner (Dec. 29): the NEC Invitational and the freshman/sophomore meet do not count for the record. Only dual meets do. Keep `result: null` on both and use `place` for a team finish.
- Grades filled from the fall rosters: Ella Cangiano sophomore (girls soccer), Ethan Santiago freshman (cross country).

## Dec. 30, 2026: Hudl videos and livestreams
The owner asked for every livestream and highlight on the school's Hudl fan page, because NFHS Network videos need a subscription.
- Where: https://fan.hudl.com/usa/ma/danvers/organization/17204/danvers-high-school. The page's own public data service lists every public video (449 highlights) and every broadcast. fan.hudl.com and www.hudl.com allow automated reading (robots.txt); vcloud.hudl.com, the video player, does not, so don't open it. Private videos stay private.
- Highlight link: the team's page + `/watch?ot=TEAM&oi=<team number>&hr=<video id>`. Stream or replay link: the HOST school's team page + `/watch?b=<broadcast id>`. Hudl hides the visitors' copy of a road game when it ends, so a link on Danvers' own page breaks. Four fall replays were broken that way (girls soccer at Peabody, boys soccer at Peabody, volleyball at Barnstable and at Peabody) and now use the host's page.
- Free: Hudl lists every one of these broadcasts as public with no login and no pass. The NFHS Network needs a subscription; the pages now say so next to its links.
- Checked: 59 schools' Hudl pages for games with Danvers since Aug. 20, 2026. Home games in the Danvers gym and field house stream only on the NFHS Network.
- Dates and home or road for older clips: matched to js/pastgames.js. The clips named "Lynn Classical" and "Belmont" (football, 2019) and all of football's 2013 to 2015 clips have no date on the card.
- Hudl names the opponent of one Dec. 12, 2025 boys basketball clip "Salem Academy"; Danvers played Marblehead that day at the Markowitz Memorial, so the card names the tournament only. "Burnt Hills" (boys hockey, Dec. 6, 2025) isn't on the season's schedule; the card gives only the name and date.
- Left out: 61 entries with no video behind them, six pregame previews, a camera test, five second copies of a video already here, a 15-second Haverhill clip dated before the game, and the lacrosse videos (no lacrosse page).
- Dec. 30, 4:25 a.m.: the Globe's Dec. 29 scoreboard has Gloucester 61, Danvers 44 (boys), a second source for that final, and Danvers 60, Revere 44 (girls), listed as the Danvers Holiday Tournament championship. MaxPreps still has no player stats for either Dec. 29 final and no girls' score.

## Dec. 30, 2026 (morning): winter previews
- Preview notes for the next basketball and hockey games. Each opponent's scores are from MaxPreps schedules and the Globe's team pages (through Dec. 21); the totals match the Globe standings' scoring averages for the same teams (Masconomet, Marblehead and Wakefield basketball, Newton North hockey). Gloucester boys hockey: the five scores make 17–15; the Globe's raw page has 15–14 because it lists the Dec. 27 final as 4–0 instead of 6–1. Gloucester's own schedule has the Woburn and Medfield scores.
- MaxPreps errors not used: Newton North "L 5–3" to North Reading (the Globe has a 5–3 win, and its 21–13 goal totals need it); Masconomet boys' Dec. 27 game listed twice; Marblehead girls' 54–18 over Minuteman on Dec. 8 (preseason, not in the Globe's 2–3); Wakefield girls' Woburn loss listed twice.
- Checked again, nothing new for Danvers: MaxPreps game and stat pages for both Dec. 29 finals, the Globe's Dec. 29 and 30 roundups, players of the week, photos and stat leaders, ArbiterLive for all six sports, and searches for the Dec. 19 and 27 hockey scorers, the Dec. 12 to 23 wrestling bouts and the Dec. 23 swim winners.
- localheadlinenews.com has the Dec. 19 girls hockey game behind a subscription; not read.

## Dec. 30, 2026 (noon): girls basketball final, all-tournament team, DCAT
- Dec. 29 vs Revere: the MaxPreps game page still says "No Stats", but the coaches' season totals moved to five games. Each line is the player's own season total minus the first four box scores. The ten lines add up to exactly 60 points (23 field goals, nine 3-pointers, 5 free throws). Kendall Murphy's fouls aren't known, because two earlier box scores don't list them.
- All-tournament team and MVP: the school's Instagram post (@danversfalconsathletics, Dec. 29), from the user's screenshots. The post spells the Revere player "Oliviers"; Revere's MaxPreps roster and local papers have Allyson Ollivierra, used here.
- Photo `basketball/images/action/girls-all-tournament.jpg`: the same post, cropped to leave out Instagram's buttons, nothing else changed. Players named from their jersey numbers (12 and 20), the plaques and the post. It sits second, so last winter's photo stays behind the headline (the user's choice).
- Boys hockey Dec. 30 vs Swampscott: the user says it's on DCAT's YouTube channel. The link is the channel's live page until the game's own video link is known; replace it then.
- Boys, Dec. 28 vs Excel Academy: same method. The game page says "No Stats", but the coaches' season totals moved to five games. The eleven lines add up to exactly 62 points (26 field goals, six 3-pointers, 4 free throws) and match the known 13 points each for Mendez Moreno and Camden Sillars. They make Bourote 14 points and 7 rebounds; the Globe's roundup had 12 and 6, so the team's numbers replace it.
- Boys, Dec. 29 at Gloucester: still no player stats anywhere (MaxPreps has the quarters only). When the boys' totals reach six games, subtract the five box scores.

## Dec. 30, 2026 (afternoon): stat sheets and standings
- The user's MaxPreps printouts (boys and girls stats by player, printed Dec. 30, 12:09 and 12:10 p.m.) match both season sheets on the site: 21 players, every column, no differences. The boys' sheet still has five of six games; the Dec. 29 final isn't in it.
- Girls standings, three games the Globe has wrong, now corrected in `tools/standings.py` (RESULTS):
  - Dec. 22, Gloucester 49, Salem 28: the Globe files it under Salem, N.J. (its Gloucester page has the score); MaxPreps has it for Salem, Mass.
  - Dec. 21, Winthrop 49, Salem 24: not on the Globe; MaxPreps and SI both have it.
  - Dec. 22, Amesbury 47, Swampscott 35: the Globe has it as a Swampscott win; Amesbury's MaxPreps page and SI both have Amesbury winning at Swampscott.
- The new Salem row agrees with the user's MaxPreps standings (1–4, 129 points for, 225 against).
- Kept as they were: Masconomet boys 5–0 (MaxPreps' 6–0 lists the Dec. 27 game with Holland Tech twice) and Peabody girls 1–4 (MaxPreps doesn't have the Dec. 29 loss at Waltham yet). MaxPreps' league records count only its five "Large" schools; the site's count every conference opponent.
- Not used, one source only: Ipswich 49, Winthrop 25 (Dec. 29, SI).

## Dec. 30, 2026 (2 p.m.): update of every sport
- Boys hockey: Danvers 5, Swampscott 1, on the school's ArbiterLive schedule ("W 5-1") about two hours after the noon start. No second source or goal scorers yet; look at the Globe, MyHockeyLive and the Salem News roundup. The preview notes on Swampscott came off with the result.
- Girls hockey vs Woburn started at 2 p.m.; no result yet.
- Beverly girls basketball is 5–0 on the Globe (standings rerun).
- Fall: the Salem News 2026 all-star picks for football, girls soccer, golf, volleyball, field hockey and cross country were already on the site. The boys soccer list was not found.
- The Globe's gymnastics season preview (Dec. 26) and Dec. 30 Schools Insider don't mention Danvers.

## Dec. 30, 2026 (8 p.m.): quick update of every sport
- Girls hockey: Woburn 6, co-op 2 (MyHockeyLive schedule). The Globe's standings moved from 4-1, 17-7 to 4-2, 19-13 the same day, which is the same 6-2. ArbiterLive and the Globe's team page don't have it yet. No scorers yet.
- Boys hockey 5-1 over Swampscott: MyHockeyLive agrees with ArbiterLive. No scorers yet.
- Standings rerun for basketball and hockey. MaxPreps basketball stats still stop before the boys' Dec. 29 final.

## Dec. 31, 2026 (2 p.m.): update of every sport
- Nothing new since the morning update: ArbiterLive (all six sports), the Globe's scoreboard, team pages, standings and Dec. 31 stories, MaxPreps stats (boys still without the Dec. 29 final), the Winthrop Sun Transcript and Salem News searches.
- The Dec. 30 Globe note on Danvers 5, Swampscott 1 names only Colby Medeiros and Austin Patuto (a goal and an assist each). The other three goals have no scorer yet.
- Hockey standings: the Globe's conference column counts Danvers' tournament win over Marblehead and the Swampscott game, but not Gloucester's 6-1 tournament win over Danvers (Gloucester is 0-0-0) or Saugus' 8-5 win over Masconomet on Dec. 23 (Masconomet is 2-0-0). The numbers are kept as the Globe has them; the line under the tables no longer says every game counts.
- Wrestling, Jan. 2: the Globe lists only Foxborough at Danvers, so the quad's fourth team is still unknown.

## Dec. 31, 2026 (5:30 p.m.): update of every sport
- Hockey standings rerun: Beverly boys 2-4-0 and Peabody girls 2-4-0 on the Globe. No other changes: ArbiterLive, the Globe's scoreboard and MyHockeyLive have no new Danvers results, and MaxPreps still has no boys stats for Dec. 29 and nothing for hockey or wrestling.

## Jan. 1, 2027 (4:30 p.m.): deep update of every winter sport
- No Danvers games since Dec. 30 (ArbiterLive, the Globe's scoreboard for all sports through Jan. 1). Standings rerun; no record changed.
- New Hudl recaps added: Gloucester's recap of the boys' Dec. 29 final and Danvers' recap of the girls' Dec. 29 final with Revere (both posted Dec. 30). Also linked the host schools' recaps of Salem Academy (boys, Dec. 12) and Winthrop (boys and girls, Dec. 18). Checked 20 schools on Hudl; no other Danvers videos since Dec. 10 that the site doesn't have.
- MaxPreps basketball audit: all 11 boys and 10 girls with stats match the site on points, rebounds, assists, steals, blocks and 3-pointers. Only difference: MaxPreps credits Emma DeCristoforo and Courtney Godfried with 3 games and the site shows 2; the third game has no stats and MaxPreps doesn't say which it was, so it's left alone. The boys' Dec. 29 final still has no player stats there (Danvers or Gloucester).
- MaxPreps hockey: no player stats for Danvers, Winthrop, Gloucester or Marblehead, and no scorers on the Dec. 14 to Dec. 30 game pages. Wrestling has none. Indoor track, swimming and gymnastics have no Danvers page (404).
- MaxPreps computer ranking, Dec. 31: boys basketball 145th in Massachusetts, 37th in Division 2. Girls not ranked yet. Not on the site because it changes twice a week.
- MIAA power rankings page: no winter 2026-27 rankings yet.
- Swimming, Dec. 23: the Item's Dec. 28-30 roundup ("Busy weekend on the ice") covers Marblehead 97, Danvers 78. Only search text could be read (newsbreak.com isn't an allowed host), and the swimmers it names look like Marblehead's. No Danvers names seen.
- The boys basketball (Dec. 29) and boys hockey (Dec. 27) tournament finals were marked as neutral-site games. Both were against Gloucester on its own court and rink (MaxPreps lists both "@ Gloucester"), so they now read Away.
- Opponent notes: records and scores through Dec. 31 from the Globe's team pages plus its live scoreboard; last winter's meetings from the site's own season lists. Wakefield girls hockey is a co-op with Wilmington (Globe; North Shore Night Out weekend report).
- The Globe labels the Jan. 6 wrestling opponent "Salem (N.J.)"; it is Salem, Mass. (MaxPreps, ArbiterLive).
- Still not posted anywhere found: boys hockey scorers for Dec. 19, Dec. 27 and three of the five goals on Dec. 30; girls hockey scorers for Dec. 26 and Dec. 30; wrestling individuals; Danvers swim places on Dec. 23; Dec. 19 diving results.

## Jan. 1, 2027 (6 p.m.): second deep search, aimed at the missing scorers
- JV and freshman results, from the school's ArbiterLive team pages (boys JV basketball 3843056, boys freshman 7679700, girls JV 7679702, JV hockey 7957884): boys JV 2-1, freshmen 1-3, girls JV 4-1 (the boosters' site has the same five scores), JV hockey 2-1. They're in each team's About text, worded so the line stays true after the next game. Boys JV also has Dec. 7 (Mystic Valley) and Dec. 16 (Essex Tech) listed with no score, so that line gives no count of games. JV and freshman players' names and averages are on ArbiterLive but left off the site.
- Wrestling, Dec. 23: Marshfield's free Hudl stream of its meet with Danvers is now the replay on the Marshfield dual. It's titled for that dual only, so it isn't on the other four.
- Boys basketball, Dec. 16: Essex Tech has a second Hudl broadcast with the same title that starts at 8:26 p.m., after the first one ends. Not added; it isn't clear what it shows.
- Saugus 5, Danvers 3 (boys hockey, Dec. 19): the Advocate's stories name only Saugus and Everett scorers.
- No Danvers scorers or individual results in: Neutral Zone (its Danvers page has one game and no player stats), Masconomet girls hockey's site (the Dec. 26 score isn't even posted), the Salem News, Globe and Item searches, FloWrestling, Hudl pages of 14 more opponents.
- Neutral Zone's box score for Dec. 16 (Essex Tech 8, Danvers 0) matches the site's goals, assists, periods and 12 saves exactly.
- The Item's own Dec. 27 roundup (the original of the Dec. 23 swim story) is for subscribers after the first lines; not read further. Danvers' swim places for Dec. 23 are still missing.
