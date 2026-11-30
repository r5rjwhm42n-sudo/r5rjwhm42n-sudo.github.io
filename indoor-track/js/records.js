/* Boys indoor track all-time lists: athletic.net's top ten in each event for Danvers (as of Nov. 30, 2026), copied
   from the team's athletic.net records page. Loaded after results.js; it replaces the boys "best marks on file".
   Left out as athletic.net glitches: two shot puts of 111 feet and a 16-foot high jump entered under the team's name,
   three 50-yard dash times of 9 to 10 seconds that belong to the hurdlers, and second listings of the same athlete
   under another spelling (each athlete is listed once, with his best). "h" is a hand-timed mark. A name athletic.net
   cuts short is given as a first name and initial until the full name is confirmed. */
(function () {
  const R = "Relay (runners not listed)";
  const relay = (...names) => names.join(", ").replace(/, ([^,]+)$/, " and $1");
  const B = {
    "45 yard dash": [["Zachary Dunn", "5.1h"], ["Anish Patel", "5.2h"], ["Julian Capece", "5.6h"]],
    "50 yard dash": [["Zachary Dunn", "5.8h"], ["Owen Shanbar", "5.9h"], ["Anish Patel", "6.4h"]],
    "55 meters": [["Zachary Dunn", "6.5h"], ["Anish Patel", "6.5h"], ["John Thomas", "6.56"], ["Owen Shanbar", "6.6h"], ["Jack Curcuru", "6.75"],
      ["Connor Rollins", "6.79"], ["Justin Curtis", "6.89"], ["Bryce Kassiotis", "6.9h"], ["Kaio Borghardt", "6.9h"], ["Derek Ryan", "6.91"]],
    "200 meters": [["Jacob Reardon", "24.14"], ["JP Kelter", "24.64"]],
    "300 meters": [["Anthony Spignese", "35.38"], ["John Thomas", "36.54"], ["Colin Kelter", "37.74"], ["Bryce Kassiotis", "37.86"], ["Colin Lynch", "38.18"],
      ["Brandon Hyde", "38.30"], ["JP Kelter", "38.40"], ["Carter Dunkerly", "38.41"], ["Michael Rinella", "38.51"], ["Nicholas A.", "38.61"]],
    "600 meters": [["Drew Piazza", "1:23.16"], ["Charles (Chuck) Garlin", "1:25.68"], ["Luke Llewellyn", "1:25.75"], ["Colin Lynch", "1:26.94"], ["Chris McCrea", "1:28.82"],
      ["Will Sheehan", "1:29.82"], ["Kevin Jordan", "1:30.78"], ["Thomas B.", "1:30.86"], ["Nick P.", "1:31.10"], ["Ben Pasquariello", "1:31.14"]],
    "1000 meters": [["Drew Piazza", "2:35.18"], ["Luke Llewellyn", "2:37.35"], ["Mike Rockett", "2:40.73"], ["Mekonnen Eon", "2:40.85"], ["Jeremy Hilton", "2:43.81"],
      ["Charles (Chuck) Garlin", "2:44.22"], ["Jonathan Rooney", "2:46.0h"], ["Andrew Moriarty", "2:46.75"], ["Thomas B.", "2:47.20"], ["Zachary P.", "2:47.88"]],
    "1600 meters": [["Rick Sargent", "4:43.9h"]],
    "Mile": [["William Conklin", "4:20.95"], ["Jonathan Rooney", "4:24.87"], ["Sean Moore", "4:27.06"], ["Mekonnen Eon", "4:27.33"], ["Charles (Chuck) Garlin", "4:35.52"],
      ["Drew Piazza", "4:36.53"], ["James Bailey", "4:39.49"], ["Cameron Swirke", "4:40.40"], ["Liam Breen", "4:41.41"]],
    "Two-mile": [["William Conklin", "9:23.13"], ["Sean Moore", "9:35.94"], ["Jonathan Rooney", "9:39.45"], ["Kevin Rogers", "9:50.36"], ["Liam Breen", "9:54.37"],
      ["TJ Glowik", "9:59.88"], ["Brian Hebert", "10:12.19"], ["Chris Chapruet", "10:17.20"], ["Will Dumont", "10:28.80"]],
    "45 yard hurdles": [["Bennett Tenney", "6.5h"], ["Chris Davis", "6.6h"], ["Calvin Bucco", "7.5h"]],
    "55 hurdles (39 in.)": [["Zachary Persson", "8.15"], ["Brandon Ruta", "8.25"], ["Ryan Levesque", "8.42"], ["Alexan K.", "8.52"], ["Matt Dabrieo", "8.56"],
      ["Kyle Sullivan", "8.58"], ["Steven Hennessey", "8.62"], ["Nicholas C.", "8.63"], ["Jack Brown", "8.77"]],
    "55 hurdles (33 in.)": [["Chris Davis", "10.91"]],
    "Shot put (12 lb)": [["Joseph Manson", "53-0¼"], ["Michael Lima", "45-8½"], ["Zach Ryan", "43-9"], ["Bruno A.", "43-6½"], ["Tim Bowler", "42-0½"],
      ["Lance L.", "42-0"], ["Kelvin Ramirez", "41-11½"], ["Christian V.", "41-11½"]],
    "High jump": [["Ben Pasquariello", "6-2"], ["Kevin Gabel", "6-1"], ["Julian Capece", "6-0"], ["Connor Rollins", "6-0"]],
    "4x50 yard shuttle relay": [[relay("Anish Patel", "Jack Curcuru", "Julian Capece", "Zachary Dunn"), "22.77"], [R, "22.93"], [R, "23.11"], [R, "23.13"], [R, "23.34"],
      [R, "23.50"], [R, "23.53"], [R, "23.85"], [R, "24.18"], [R, "24.28"]],
    "4x200 relay": [[relay("Aidan Smith", "Colin Kelter", "Owen Gasinowski", "Luke Llewellyn"), "1:35.41"], [relay("Julian Capece", "Jack Curcuru", "Braylon Al-Nabulsi", "Zachary Dunn"), "1:35.89"],
      [R, "1:36.20"], [R, "1:36.51"], [R, "1:36.73"], [R, "1:36.76"], [relay("Chris McCrea", "Bryce Kassiotis", "Nick Figuerido", "Michael Rinella"), "1:37.88"],
      [R, "1:38.05"], [R, "1:38.14"], [relay("Jacob Reardon", "JP Kelter", "Dillon M.", "William Flynn"), "1:38.25"]],
    "4x400 relay": [[R, "3:25.86"], [relay("John Thomas", "Brandon Hyde", "Matt Hogan", "Drew Piazza"), "3:36.18"], [R, "3:36.97"], [R, "3:36.98"], [R, "3:37.53"], [R, "3:38.15"],
      [relay("Bryce Kassiotis", "Chris McCrea", "Nick Figuerido", "Michael Rinella"), "3:38.76"], [relay("Jeremy Hilton", "Carter Dunkerly", "Kevin Jordan", "Anthony Spignese"), "3:39.52"],
      [relay("William Conklin", "Jonathan Rooney", "Charles (Chuck) Garlin", "Bradley Piscitello"), "3:41.39"], [R, "3:44.01"]],
    "4x800 relay": [[R, "8:23.59"], [R, "8:42.93"], [R, "8:47.77"], [relay("Sean Moore", "William Conklin", "Charles (Chuck) Garlin", "Gianluca Locilento"), "8:50.27"],
      [relay("Luke Llewellyn", "Liam Breen", "Kevin Jordan", "Jeremy Hilton"), "8:52.99"], [R, "8:57.73"], [R, "9:00.85"], [R, "9:09.45"], [R, "9:17.50"], [R, "9:18.64"]],
    "4xMile relay": [[relay("Jonathan Rooney", "William Conklin", "Charles (Chuck) Garlin", "Sean Moore"), "18:14.09"]],
    "Sprint medley (1600 m)": [[R, "3:41.92"], [R, "3:43.49"], [R, "3:53.12"], [relay("Christopher Chapruet", "Michael Harris", "Eric Burgos", "Ben Pasquariello"), "3:56.60"], [R, "4:01.69"], [R, "4:07.93"]],
    "Distance medley (4000 m)": [[relay("Jonathan Rooney", "Michael Rinella", "Charles (Chuck) Garlin", "William Conklin"), "10:41.82"], [R, "11:00.19"], [R, "11:05.37"], [R, "11:15.22"],
      [R, "11:27.90"], [R, "11:30.81"], [R, "11:44.98"], [R, "11:45.97"], [R, "11:51.80"], [R, "11:58.61"]],
    "4x50 shuttle hurdles": [[R, "27.10"], [R, "27.22"], [relay("Ryan Levesque", "Zachary Persson", "Nick Calderone", "Kyle Sullivan"), "27.84"], [R, "28.44"], [R, "29.88"],
      [R, "29.93"], [R, "30.35"], [R, "30.48"], [R, "30.58"], [relay("Craig Wilson", "Nicholas C.", "Kyle Sullivan", "Anthony Garron"), "31.64"]]
  };
  if (TEAMS.boys) {
    TEAMS.boys.records = { "All-time top ten (athletic.net)": B };
    TEAMS.boys.links = { ...(TEAMS.boys.links || {}), recordBook: "https://www.athletic.net/team/19210/track-and-field-indoor/records" };
  }

  /* Girls: athletic.net's all-time top ten (desktop view, with each mark's year and meet) for the events sent so far.
     Left out as glitches: two shot puts of 72 and 74 feet entered under the team's name at relay meets. The other events
     keep the best marks on file until their athletic.net lists are added (the 4x400's first place wasn't in view). */
  const at = (year, meet) => `${year} · ${meet}`;
  const G = {
    "4x800 relay": [[R, "10:26.89", at(2000, "New England Boys and Girls Indoor Championships")], [R, "10:42.01", at(2008, "Division 3 State Relays")],
      [R, "10:42.98", at(2020, "MSTCA Division 3 State Relays")], [relay("Gabby Sherrick", "Samantha Tenney", "Allison Kasprzak", "Haley Murphy"), "10:50.36", at(2020, "MIAA D3 Championship")],
      [R, "11:02.11", at(2010, "MSTCA Div 3 State Relays")], [relay("Ava Patch", "Olivia Henry", "Addison Moore", "Lila Doucette"), "11:04.83", at(2026, "MSTCA Kalperis Relays, Division 4")],
      [R, "11:13.95", at(2019, "MSTCA D3 Relays")], [R, "11:16.97", at(2012, "MSTCA Div III Relays")], [R, "11:18.31", at(1997, "21st Annual MSTCA Girls' Invitational")],
      [relay("Grace Conklin", "Addison Lamar", "Emily Sullivan", "Ava Patch"), "11:21.44", at(2025, "MIAA Division 4 Championship")]],
    "Sprint medley (1600 m)": [[R, "4:24.96", at(2008, "Division 3 State Relays")], [relay("Christina Kaczynski", "Maria Pantazelos", "Lauren Sundquist", "Rachel Kaczynski"), "4:28.80", at(2010, "McIntyre Elite Relays")],
      [relay("Haley Dyer", "Amanda Caldarone", "Lauren Sundquist", "Corinne Previte"), "4:42.47", at(2011, "Division 3 Relays")], [R, "4:43.17", at(2018, "MSTCA Division 3 State Relays")],
      [R, "4:43.64", at(2006, "Class C Relays")], [relay("Erin Barker", "Lexy Bean", "Renee' Pohle", "Emily Behem"), "4:44.94", at(2011, "Division 3 Relays")],
      [R, "4:47.61", at(2013, "State Coaches Relays D3")], [R, "4:50.53", at(2014, "MSTCA Division 4 Relays")], [R, "4:53.57", at(2007, "Division 3 State Relays")],
      [relay("Claudia Drakos", "Jenea Cash", "Flavia Locilento", "Emily Sullivan"), "4:56.74", at(2026, "MSTCA Kalperis Relays, Division 4")]],
    "Distance medley (4000 m)": [[R, "13:07.73", at(2007, "Division 3 State Relays")], [relay("Christina Kaczynski", "Megan Taylor", "Kaitlyn Hartnett"), "13:14.51", at(2007, "McIntyre Elite Relays")],
      [R, "13:19.81", at(2012, "MSTCA Div III Relays")], [relay("Rachel Kaczynski", "Megan Taylor", "Christina Kaczynski", "Haley Dyer"), "13:34.55", at(2010, "MSTCA Div 3 State Relays")],
      [R, "13:36.97", at(2022, "MSTCA D3 State Relays")], [relay("Grace Conklin", "Sabina Sturgeon", "Madyson Danish", "Addison Lamar"), "13:40.42", at(2026, "MSTCA Kalperis Relays, Division 4")],
      [R, "13:53.73", at(2016, "MSTCA Division 4 Relays")], [R, "13:54.51", at(2019, "MSTCA D3 Relays")], [R, "13:59.76", at(2017, "MSTCA Division 4 Relays")],
      [relay("Hailey O'Connor", "Sabina Sturgeon", "Ava Patch", "Grace Conklin"), "14:01.74", at(2025, "MSTCA Division 4 James Kalperis Relays")]],
    "4x50 shuttle hurdles (33 in.)": [[R, "35.21", at(2017, "MSTCA Division 4 Relays")], [R, "35.73", at(2018, "MSTCA Division 3 State Relays")],
      [relay("Katrina Staaf", "Jennifer Bottari", "Gracie Ingraham"), "35.76", at(2011, "Division 3 Relays")], [R, "38.03", at(2008, "Division 3 State Relays")]],
    "Shot put (4 kg)": [["Rhiannon Amor", "36-8", at(2000, "New England Boys and Girls Indoor Championships")], ["Olivia Bryan", "35-2¾", at(2016, "NEC Championship")],
      ["Karen Hovey", "34-3¼", at(2015, "MIAA Division 4 State Championship")], ["Meghan Kellard", "33-11½", at(2013, "NEC Championship")],
      ["Cali Abbatessa", "33-6", at(2023, "MIAA Division 3 Championship")], ["Marle Christenson", "33-4½", at(2010, "Danvers vs Marblehead")],
      ["Carson Garvin", "33-1", at(2011, "Beverly vs Danvers")], ["Samantha DiBella", "32-6", at(2012, "MIAA Division 3 Championship")]],
    "High jump": [["Kara Pydynkowski", "5-3", at(2004, "New England Championships")], ["Ashley Brooks", "5-2", at(2013, "NEC Championship")],
      ["Elizabeth Burgess", "4-10½", at(2009, "MSTCA Invitational")], ["Megan Taylor", "4-10", at(2010, "Northeast Conference Meet")], ["Xanthi Pantazelos", "4-10", at(2013, "Coaches Invitational Meet")],
      ["Courtney Godfrey", "4-10", at(2009, "Winter Festival, Small Schools")], ["Katie MacDonald", "4-10", at(1997, "21st Annual MSTCA Girls' Invitational")],
      ["Allison Kasprzak", "4-8", at(2020, "Northeast Conference Championships")], ["Amanda Caldarone", "4-8", at(2009, "Winter Festival, Small Schools")],
      ["Devon Sigman", "4-8", at(1997, "21st Annual MSTCA Girls' Invitational")]],
    "Long jump": [["Angela Caldarone", "17-0¼", at(2015, "MSTCA Invitational")], ["Erin St. Pierre", "16-5¼", at(2014, "MSTCA Speed Classic")],
      ["Maria Pantazelos", "14-11½", at(2010, "MSTCA Team Pentathlon")], ["Jennifer Bottari", "14-0½", at(2011, "Division 3 Relays")], ["Jordan Turcotte", "13-4½", at(2022, "NEC Meet #1")],
      ["Kelsey O'Brien", "13-4¼", at(2010, "MSTCA Team Pentathlon")], ["Amanda Caldarone", "13-4", at(2011, "Division 3 Relays")],
      ["Shileigh Carpenter", "13-3½", at(2026, "NEC Week #6, Gloucester, Swampscott, Danvers and Beverly")], ["Claudia Drakos", "13-0¾", at(2023, "NEC Championship")],
      ["Emily Behem", "12-10½", at(2012, "NEC Championship")]]
  };
  if (TEAMS.girls) {
    const old = Object.values(TEAMS.girls.records || {})[0] || {};
    const OLD = { "4x800 relay": 1, "High jump": 1, "Long jump": 1, "Shot put": 1 };   // now on the athletic.net list
    const rest = Object.fromEntries(Object.entries(old).filter(([ev]) => !OLD[ev]));
    TEAMS.girls.records = { "All-time top ten (athletic.net)": G, ...(Object.keys(rest).length ? { "Best marks on file, 2022–2026 (until athletic.net's list for these events is added)": rest } : {}) };
    TEAMS.girls.links = { ...(TEAMS.girls.links || {}), recordBook: "https://www.athletic.net/team/19210/track-and-field-indoor/records" };
  }
})();
