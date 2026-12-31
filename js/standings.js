/* Conference standings on the basketball and hockey pages.
   Written by tools/standings.py. Don't edit by hand: run python3 tools/standings.py
   Each row: team, league record, overall record, scored, allowed (per game in basketball, total in hockey). */
window.STANDINGS = {
 "basketball": {
  "boys": {
   "asOf": "Dec. 31",
   "groups": [
    {
     "name": "Dunn",
     "rows": [
      ["Masconomet", "2-0", "5-0", "57.6", "44.8"],
      ["Marblehead", "3-0", "4-1", "57.0", "44.4"],
      ["Danvers", "1-2", "3-3", "46.7", "46.5"],
      ["Beverly", "0-2", "3-3", "57.8", "55.7"],
      ["Peabody", "0-2", "2-3", "56.8", "56.6"]
     ]
    },
    {
     "name": "Lynch",
     "rows": [
      ["Swampscott", "3-0", "5-0", "58.8", "39.6"],
      ["Salem", "3-0", "3-0", "69.7", "40.3"],
      ["Saugus", "1-2", "2-3", "50.4", "64.0"],
      ["Gloucester", "1-2", "2-4", "50.2", "56.8"],
      ["Winthrop", "0-4", "0-6", "35.2", "58.8"]
     ]
    }
   ]
  },
  "girls": {
   "asOf": "Dec. 31",
   "groups": [
    {
     "name": "Dunn",
     "rows": [
      ["Beverly", "2-0", "5-0", "69.0", "42.0"],
      ["Danvers", "2-0", "4-1", "50.8", "37.0"],
      ["Masconomet", "1-1", "1-4", "37.8", "50.6"],
      ["Marblehead", "1-2", "2-3", "32.4", "42.2"],
      ["Peabody", "1-2", "1-5", "37.3", "45.0"]
     ]
    },
    {
     "name": "Lynch",
     "rows": [
      ["Swampscott", "3-0", "4-2", "44.5", "36.3"],
      ["Gloucester", "2-2", "3-3", "38.0", "43.5"],
      ["Winthrop", "1-3", "1-3", "31.0", "43.8"],
      ["Saugus", "0-1", "2-3", "41.2", "45.2"],
      ["Salem", "0-2", "1-5", "25.7", "48.7"]
     ]
    }
   ]
  }
 },
 "hockey": {
  "boys": {
   "asOf": "Dec. 31",
   "groups": [
    {
     "name": "",
     "rows": [
      ["Winthrop", "2-0-0", "4-2-0", "15", "12"],
      ["Masconomet", "2-0-0", "2-2-1", "19", "18"],
      ["Danvers", "2-2-0", "2-4-1", "15", "25"],
      ["Saugus", "1-0-0", "5-2-0", "32", "28"],
      ["Gloucester", "0-0-0", "3-2-0", "17", "15"],
      ["Beverly", "0-1-0", "2-4-0", "8", "18"],
      ["Swampscott", "0-2-0", "1-3-0", "10", "15"],
      ["Marblehead", "0-2-0", "0-5-0", "5", "20"]
     ]
    }
   ]
  },
  "girls": {
   "asOf": "Dec. 31",
   "groups": [
    {
     "name": "North",
     "rows": [
      ["Beverly/Danvers", "3-0-0", "4-2-0", "19", "13"],
      ["Peabody", "2-1-0", "2-4-0", "11", "14"],
      ["Winthrop", "1-1-0", "3-3-0", "24", "23"],
      ["Medford", "1-1-0", "2-2-1", "12", "10"]
     ]
    },
    {
     "name": "South",
     "rows": [
      ["Gloucester", "1-1-0", "3-3-0", "14", "13"],
      ["Masconomet", "1-1-0", "2-3-0", "4", "13"],
      ["Marblehead", "0-1-0", "1-5-0", "8", "25"],
      ["Newburyport", "0-3-0", "0-6-0", "9", "32"]
     ]
    }
   ]
  }
 }
};
