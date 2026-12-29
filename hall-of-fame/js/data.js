/* =====================================================================
   Danvers High Blue & White Club Hall of Fame.
   Each class: { year, partial: note or "", people: [...] }, newest first.
   Each person or team: { name, grad: class year or "", what: sport or role,
   sports: [site folders it belongs to], why: one line, team: true for teams }
   Add only names that are confirmed; where each class came from is in
   tools/source-notes.md. The page draws itself from this list (js/hall.js).
   ===================================================================== */
const CLASSES = [
  { year: 2025, partial: "Partial list. A dozen athletes and a coach from this class will be added.", people: [
    { name: "2012 boys basketball team", team: true, what: "Division 3 state champions", sports: ["basketball"], why: "21–4, the first 20-win season and the first state title in program history." },
    { name: "2013 boys basketball team", team: true, what: "Division 3 state champions", sports: ["basketball"], why: "Went back-to-back, beating Smith Academy 66–50 in the final." },
    { name: "2015 boys basketball team", team: true, what: "Division 2 state champions", sports: ["basketball"], why: "A perfect 27–0, with a 52–49 win over Marlborough in the final." }
  ] },
  { year: 2023, partial: "", people: [
    { name: "Lindsay Williamson", grad: "2002", what: "Girls soccer", sports: ["soccer"], why: "Scored 31 goals in 1999, still third on the single-season list." },
    { name: "Nicole Theberge", grad: "2004", what: "Girls soccer", sports: ["soccer"], why: "A captain of the 2003 team that won the North and Eastern Mass. championships." },
    { name: "Jacki Lapointe", grad: "2005", what: "Field hockey and ice hockey", sports: ["field-hockey", "hockey"], why: "The conference's field hockey Player of the Year in 2004, with 28 goals." },
    { name: "Eric Oxford", grad: "2007", what: "Baseball and boys soccer", sports: ["soccer"], why: "A captain of the 2006 soccer team." },
    { name: "Brian Robertson", grad: "1995", what: "Tennis", sports: [], why: "" },
    { name: "Suzanne Chavis Paulin", grad: "", what: "Gymnastics and track and field", sports: ["gymnastics"], why: "" },
    { name: "Jean Ellsworth", grad: "", what: "", sports: [], why: "Inducted posthumously." },
    { name: "Roger Day", grad: "", what: "Baseball coach, assistant football coach", sports: ["football"], why: "31 seasons running the baseball team, more than 500 wins and the 2001 state championship." },
    { name: "Gerry Hills", grad: "", what: "Coach", sports: ["soccer"], why: "Coached the girls soccer team to its first conference title in 1995 and a 20–0–1 regular season in 1996." },
    { name: "Bob Brinkley", grad: "", what: "Coach", sports: [], why: "" },
    { name: "Doug Woods", grad: "", what: "Special contributor", sports: [], why: "" }
  ] },
  { year: 2018, partial: "One team honoree to be added.", people: [
    { name: "Bob Bolduc", grad: "1966", what: "Football, hockey and baseball", sports: ["football", "hockey"], why: "" },
    { name: "Scott Pike", grad: "1980", what: "Football, basketball and baseball", sports: ["football", "basketball"], why: "" },
    { name: "Jeff McGonagle", grad: "1996", what: "Hockey", sports: ["hockey"], why: "The program's career points leader with 169, and a 1994 state champion." },
    { name: "Bryan Duggan", grad: "2002", what: "Hockey", sports: ["hockey"], why: "Scored the winning goal in the 2001 state final and finished with 142 points." },
    { name: "Becky Macdonald", grad: "2003", what: "Girls soccer", sports: ["soccer"], why: "A captain of the 2002 North champions." },
    { name: "Heather Wilson", grad: "2004", what: "Cross country and track", sports: ["cross-country", "indoor-track"], why: "Ran the fastest two-mile on the girls' indoor list, then helped Amherst win a national team championship." },
    { name: "Chris Small", grad: "2005", what: "Football and basketball", sports: ["football", "basketball"], why: "A captain of the 2004 football team, the school's first league champion in 63 years." },
    { name: "Kayla Corbett", grad: "2007", what: "Soccer, basketball and softball", sports: ["soccer", "basketball"], why: "The first Danvers athlete picked for the Agganis all-star games in three sports." },
    { name: "Ashley Burnham Macdonald", grad: "2008", what: "Softball", sports: [], why: "Went on to James Madison and was the first player to win the CAA's Player of the Year award twice." },
    { name: "Jim, Dickie and Phil Morse", grad: "1954, 1956 and 1959", what: "The Morse brothers", sports: [], why: "Three brothers inducted together." },
    { name: "1991 softball team", team: true, what: "State finalists", sports: [], why: "Undefeated until the state championship game." }
  ] },
  { year: 2014, partial: "Partial list. Five more athletes from this class will be added.", people: [
    { name: "Anne Flynn Michalski", grad: "1959", what: "", sports: [], why: "" },
    { name: "L.J. DeMaino", grad: "", what: "Baseball", sports: [], why: "" },
    { name: "Phil Sullivan", grad: "", what: "Coach", sports: ["soccer"], why: "Coached boys soccer from 1989 to 2002, including the 1993 Division 2 North and Eastern Mass. champions." },
    { name: "2001 baseball team", team: true, what: "Division 2 state champions", sports: [], why: "Coached by Roger Day, a Hall of Famer himself." }
  ] },
  { year: 2012, partial: "", people: [
    { name: "Bob Parsons", grad: "1947", what: "Football, basketball and track", sports: ["football", "basketball"], why: "" },
    { name: "Len Elwin", grad: "1966", what: "Basketball", sports: ["basketball"], why: "Averaged 19 points a game and was the first Danvers player on the Record American's All-Scholastic team." },
    { name: "Joanne Lavender", grad: "1980", what: "Field hockey", sports: ["field-hockey"], why: "All-league in 1978 and 1979, on teams that won the conference." },
    { name: "Brian Thibodeau", grad: "1991", what: "Hockey", sports: ["hockey"], why: "The conference MVP in 1991 and a 104-point career scorer." },
    { name: "Amy Papamechail Barth", grad: "1992", what: "Softball", sports: [], why: "" },
    { name: "Mike Moroney", grad: "1993", what: "Baseball and basketball", sports: ["basketball"], why: "Struck out 202 batters as a pitcher, and was an all-league basketball captain in 1993." }
  ] },
  { year: 2010, partial: "", people: [
    { name: "Jack Flynn", grad: "1956", what: "", sports: [], why: "Went on to coach South Portland High football in Maine for 19 seasons, and is also in the Maine Sports Hall of Fame." },
    { name: "Shawn Hills", grad: "1986", what: "Boys soccer", sports: ["soccer"], why: "A captain of the 1985 boys soccer team." },
    { name: "Steve Baldassare", grad: "1991", what: "Hockey", sports: ["hockey"], why: "Scored 101 points for Danvers and later coached the team." },
    { name: "Liz Flood", grad: "1999", what: "Field hockey", sports: ["field-hockey"], why: "Holds the single-season record with 34 goals." },
    { name: "Brian Marshall", grad: "2000", what: "", sports: [], why: "" },
    { name: "Cyrus J. Newbegin", grad: "2000", what: "", sports: [], why: "" },
    { name: "Barbara Damon", grad: "", what: "Field hockey, swimming and softball coach", sports: ["field-hockey", "swim-dive"], why: "Won 251 field hockey games and 87 straight in the conference." },
    { name: "Paul Coleman Sr.", grad: "", what: "Principal", sports: [], why: "" },
    { name: "1993–94 hockey team", team: true, what: "Division 2 state champions", sports: ["hockey"], why: "20–3–1, with a 5–4 overtime win over Taunton in the final." }
  ] }
];
