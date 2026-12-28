/* Conference standings on the basketball and hockey pages.
   Written by tools/standings.py. Don't edit by hand: run python3 tools/standings.py
   Each row: team, league record, overall record, scored, allowed (per game in basketball, total in hockey). */
window.STANDINGS = {
 "basketball": {
  "boys": {
   "asOf": "Dec. 28",
   "groups": [
    {
     "name": "Dunn",
     "rows": [
      ["Masconomet", "2-0", "5-0", "57.6", "44.8"],
      ["Marblehead", "3-0", "4-1", "57.0", "44.4"],
      ["Danvers", "1-1", "2-2", "43.5", "46.8"],
      ["Beverly", "0-2", "2-2", "54.0", "48.5"],
      ["Peabody", "0-2", "0-3", "51.7", "61.3"]
     ]
    },
    {
     "name": "Lynch",
     "rows": [
      ["Swampscott", "3-0", "3-0", "59.7", "42.3"],
      ["Salem", "3-0", "3-0", "69.7", "40.3"],
      ["Saugus", "0-2", "1-2", "49.0", "66.7"],
      ["Gloucester", "0-2", "0-4", "47.8", "64.0"],
      ["Winthrop", "0-3", "0-4", "36.0", "58.5"]
     ]
    }
   ]
  },
  "girls": {
   "asOf": "Dec. 28",
   "groups": [
    {
     "name": "Dunn",
     "rows": [
      ["Beverly", "2-0", "4-0", "68.0", "38.8"],
      ["Danvers", "2-0", "2-1", "52.3", "36.0"],
      ["Masconomet", "1-1", "1-4", "37.8", "50.6"],
      ["Marblehead", "1-2", "2-3", "32.4", "42.2"],
      ["Peabody", "1-2", "1-3", "38.8", "45.8"]
     ]
    },
    {
     "name": "Lynch",
     "rows": [
      ["Swampscott", "3-0", "4-1", "47.4", "34.0"],
      ["Saugus", "0-1", "2-2", "40.8", "43.5"],
      ["Gloucester", "0-2", "2-2", "41.5", "44.3"],
      ["Winthrop", "0-2", "0-2", "23.5", "56.0"],
      ["Salem", "0-0", "1-2", "25.7", "42.3"]
     ]
    }
   ]
  }
 },
 "hockey": {
  "boys": {
   "asOf": "Dec. 28",
   "groups": [
    {
     "name": "",
     "rows": [
      ["Winthrop", "2-0-0", "3-1-0", "11", "7"],
      ["Masconomet", "2-0-0", "2-1-1", "16", "13"],
      ["Saugus", "1-0-0", "4-2-0", "27", "24"],
      ["Danvers", "1-2-0", "1-4-1", "10", "24"],
      ["Gloucester", "0-0-0", "3-2-0", "17", "15"],
      ["Swampscott", "0-1-0", "1-2-0", "9", "10"],
      ["Beverly", "0-1-0", "1-3-0", "4", "11"],
      ["Marblehead", "0-2-0", "0-5-0", "5", "20"]
     ]
    }
   ]
  },
  "girls": {
   "asOf": "Dec. 28",
   "groups": [
    {
     "name": "North",
     "rows": [
      ["Beverly/Danvers", "3-0-0", "4-1-0", "17", "7"],
      ["Medford", "1-0-0", "2-1-1", "12", "9"],
      ["Peabody", "1-1-0", "1-3-0", "9", "11"],
      ["Winthrop", "0-1-0", "2-3-0", "14", "19"]
     ]
    },
    {
     "name": "South",
     "rows": [
      ["Gloucester", "1-1-0", "2-2-0", "11", "7"],
      ["Masconomet", "1-1-0", "1-2-0", "2", "8"],
      ["Marblehead", "0-1-0", "1-4-0", "8", "18"],
      ["Newburyport", "0-2-0", "0-5-0", "5", "22"]
     ]
    }
   ]
  }
 }
};
