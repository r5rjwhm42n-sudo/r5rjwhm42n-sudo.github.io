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
})();
