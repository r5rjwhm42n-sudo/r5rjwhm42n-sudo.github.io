#!/usr/bin/env python3
"""Update the conference standings on the basketball and hockey pages.

    python3 tools/standings.py            write js/standings.js
    python3 tools/standings.py --check    only say which tables are behind (check-sources.py runs this)

The standings come from the Boston Globe's high school pages. js/standings.js is written
whole each time, so don't edit it by hand.
"""
import html
import json
import os
import re
import sys
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "js", "standings.js")
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"
URL = "https://www.bostonglobe.com/partners/data-high-school-sports-services/prd/{}/standings/{}.js"
# (sport folder, team key, the Globe's name for the sport, league heading there)
TABLES = [
    ("basketball", "boys", "boys-basketball", "Northeastern"),
    ("basketball", "girls", "girls-basketball", "Northeastern"),
    ("hockey", "boys", "boys-hockey", "Northeastern"),
    ("hockey", "girls", "girls-hockey", "Northeast"),
]
SPELLING = {"Swampcott": "Swampscott"}
# The Globe has these two in each other's division. Danvers plays Beverly, Marblehead, Masconomet and Peabody
# twice, and the Winthrop Sun Transcript (Dec. 10, 2026) lists Danvers in the Dunn and Salem in the Lynch.
DIVISION = {"basketball": {"Danvers": "Dunn", "Salem": "Lynch"}}
# Finals the Globe has wrong, so its goal totals are off: the headline on its game page, and the goals each team is short.
# A fix stops by itself once that headline changes. Remove it then.
GAME = "https://www.bostonglobe.com/partners/data-high-school-sports-services/prd/{}/story/{}.js"
FIXES = {
    "boys-hockey": [("boys-hockey/20261227-1-danvers-gloucester", "Gloucester 4, Danvers 0", {"Gloucester": 2, "Danvers": 1})],   # it was 6-1
}
# Basketball games the Globe is missing or has wrong: (a team's page there, what that page says while it is still wrong,
# and what to add to each team's row: league wins, league losses, wins, losses, points scored, points allowed).
# A fix stops by itself once the Globe's page changes. Remove it then.
SCHOOL = "https://www.bostonglobe.com/partners/data-high-school-sports-services/prd/{}/school/{}/{}.js"
RESULTS = {
    "girls-basketball": [
        # Gloucester 49, Salem 28 (Dec. 22): filed under Salem, N.J.
        ("gloucester", r"Dec\. 22 Salem \(N\.J\.\) W, 49-28", {"Gloucester": (1, 0, 0, 0, 0, 0), "Salem": (0, 1, 0, 1, 28, 49)}),
        # Winthrop 49, Salem 24 (Dec. 21): not there
        ("winthrop", r"^(?!.*Dec\. 21 at Salem)", {"Winthrop": (1, 0, 1, 0, 49, 24), "Salem": (0, 1, 0, 1, 24, 49)}),
        # Amesbury 47, Swampscott 35 (Dec. 22): there as a Swampscott win
        ("swampscott", r"Dec\. 22 at Amesbury W, 47-35", {"Swampscott": (0, 0, -1, 1, -12, 12)}),
    ],
}
HEAD = """/* Conference standings on the basketball and hockey pages.
   Written by tools/standings.py. Don't edit by hand: run python3 tools/standings.py
   Each row: team, league record, overall record, scored, allowed (per game in basketball, total in hockey). */
"""


def season():
    src = open(os.path.join(ROOT, "basketball", "js", "data.js"), encoding="utf-8").read()
    y = int(re.search(r'season: "(\d{4})', src).group(1))
    return f"{y}{(y + 1) % 100:02d}"


def pct(record):
    w, l, t = (list(map(int, record.split("-"))) + [0])[:3]
    return (w + t / 2) / (w + l + t) if w + l + t else -1      # no games yet: last


def move(groups, where):
    """Put teams in the right division, then sort each division by league record, then overall."""
    byname = {g["name"]: g["rows"] for g in groups}
    for team, name in where.items():
        row = next((r for g in groups for r in g["rows"] if r[0] == team), None)
        if row and name in byname and row not in byname[name]:
            for g in groups:
                g["rows"] = [r for r in g["rows"] if r is not row]
            next(g for g in groups if g["name"] == name)["rows"].append(row)
            byname = {g["name"]: g["rows"] for g in groups}
    for g in groups:
        g["rows"].sort(key=lambda r: (-pct(r[1]), -pct(r[2])))


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode("utf-8", "ignore")


def fix_results(groups, sport, folder_season):
    """Put right the games in RESULTS: records, and the points per game worked out again from the new totals."""
    rows = {r[0]: r for g in groups for r in g["rows"]}
    for school, wrong, change in RESULTS.get(sport, []):
        page = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", fetch(SCHOOL.format(folder_season, school, sport)))))
        if "Schedule and results" not in page or not re.search(wrong, page):
            continue
        for team, (lw, ll, w, l, pf, pa) in change.items():
            r = rows[team]
            league, overall = [list(map(int, x.split("-"))) for x in r[1:3]]
            played = sum(overall)
            scored, allowed = [round(float(x) * played) for x in r[3:5]]
            league, overall = [league[0] + lw, league[1] + ll], [overall[0] + w, overall[1] + l]
            r[1:] = ["{}-{}".format(*league), "{}-{}".format(*overall), f"{(scored + pf) / sum(overall):.1f}", f"{(allowed + pa) / sum(overall):.1f}"]


def fix(groups, sport, folder_season):
    """Add the goals a wrong Globe final left out: each team's own to its scored, the other team's to its allowed."""
    rows = {r[0]: r for g in groups for r in g["rows"]}
    for game, wrong, short in FIXES.get(sport, []):
        if f">{wrong}<" not in fetch(GAME.format(folder_season, game)):
            continue
        for team, n in short.items():
            other = next(v for t, v in short.items() if t != team)
            rows[team][3], rows[team][4] = str(int(rows[team][3]) + n), str(int(rows[team][4]) + other)


def load(sport, league, folder_season, where):
    page = fetch(URL.format(folder_season, sport))
    when = re.search(r"update: \w+\.?, (\w+\.? \d+), \d{4}", html.unescape(page))
    groups, on, name = [], False, ""
    for row in re.findall(r"<tr[^>]*>(.*?)</tr>", page, re.S):
        c = [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", x))).strip() for x in re.findall(r"<td[^>]*>(.*?)</td>", row, re.S)]
        if 'class="ds-grouping"' in row:
            on, name = c[0] == league, ""
        elif not on:
            continue
        elif 'class="ds-subgrouping"' in row:
            name = c[0]
        elif "ds-hdr" not in row and len(c) >= 7 and re.match(r"\d", c[2]):   # a team with no games yet shows "--"
            if not groups or groups[-1]["name"] != name:
                groups.append({"name": name, "rows": []})
            groups[-1]["rows"].append([SPELLING.get(c[0], c[0]), c[1], c[2], c[5], c[6]])
    fix(groups, sport, folder_season)
    fix_results(groups, sport, folder_season)
    if where:
        move(groups, where)
    groups.sort(key=lambda g: not any("Danvers" in r[0] for r in g["rows"]))   # Danvers' division first
    if not when or not any("Danvers" in r[0] for g in groups for r in g["rows"]):
        raise ValueError("Danvers isn't in the table")
    return {"asOf": when.group(1), "groups": groups}


def current():
    try:
        return json.loads(open(OUT, encoding="utf-8").read().split("window.STANDINGS = ", 1)[1].rstrip().rstrip(";"))
    except (OSError, IndexError, ValueError):
        return {}


def latest():
    """The live tables, and a line for each one that couldn't be read (its old table is kept)."""
    new, problems, s = {}, [], season()
    for folder, key, sport, league in TABLES:
        try:
            new.setdefault(folder, {})[key] = load(sport, league, s, DIVISION.get(folder))
        except Exception as e:
            problems.append(f"{folder} {key}: could not read the standings ({e})")
    return new, problems


def behind():
    """What check-sources.py prints: tables on the site whose numbers have changed since."""
    old, (new, out) = current(), latest()
    for folder, key, *_ in TABLES:
        n, o = new.get(folder, {}).get(key), old.get(folder, {}).get(key)
        if n and (not o or n["groups"] != o["groups"]):
            out.append(f"{folder} {key}: standings are behind (site {o['asOf'] if o else 'none'}, now {n['asOf']}). Run python3 tools/standings.py")
    return out


def main():
    if "--check" in sys.argv:
        print("\n".join(behind()) or "Standings are up to date.")
        return
    tables = current()
    new, problems = latest()
    for folder in new:
        tables.setdefault(folder, {}).update(new[folder])
    body = json.dumps(tables, ensure_ascii=False, indent=1)
    body = re.sub(r"\[\s+(\"[^\[\]]*?\")\s+\]", lambda m: "[" + re.sub(r"\s*\n\s*", " ", m.group(1)) + "]", body)   # one team per line
    open(OUT, "w", encoding="utf-8").write(f"{HEAD}window.STANDINGS = {body};\n")
    print("\n".join(problems + [f"Wrote {os.path.relpath(OUT, ROOT)}"]))


if __name__ == "__main__":
    main()
