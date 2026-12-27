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


def load(sport, league, folder_season, where):
    req = urllib.request.Request(URL.format(folder_season, sport), headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        page = r.read().decode("utf-8", "ignore")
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
