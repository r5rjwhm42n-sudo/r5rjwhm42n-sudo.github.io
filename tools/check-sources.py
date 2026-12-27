#!/usr/bin/env python3
"""Check the winter team sites against the school's own sources and print what differs.

    python3 tools/check-sources.py            everything
    python3 tools/check-sources.py hockey     one sport (folder name)

It only reads: nothing on the site changes. For each winter team it compares
  - the school's ArbiterLive team page (schedule, times, home/away, league or not,
    scrimmages, cancellations, final scores, roster and coaches) with <sport>/js/data.js
  - the school's athletics team page (coaching staff and "Achievements") with data.js
  - High School on SI (boys and girls basketball) as a second source for times and scores
  - the conference standings on the basketball and hockey pages (js/standings.js) with the live ones;
    if they're behind, python3 tools/standings.py brings them up to date
Every request is a plain page load, the same as opening the page in a browser.
Needs node (to read data.js).
"""
import html
import json
import os
import re
import subprocess
import sys
import urllib.request

import standings

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"
ARB = "https://www.arbiterlive.com/Teams/Schedule/{}?activeEntityId=5538"
SCHOOL = "https://danverspublicschools.org/dhs/athletics/{}/"
SI = "https://www.si.com/high-school/stats/massachusetts/{}/teams/{}-danvers-falcons/games"
# (sport folder, team key in TEAMS, ArbiterLive team id, school page slug, SI path or None)
TEAMS = [
    ("basketball", "boys", 3843030, "boys-basketball", ("basketball", 172766)),
    ("basketball", "girls", 7679703, "94341-2", ("girls-basketball", 172769)),
    ("hockey", "boys", 7773219, "boys-hockey", None),
    ("hockey", "girls", 11393446, "girls-hockey", None),
    ("wrestling", "varsity", 7691283, "wrestling", None),
    ("indoor-track", "boys", 9558142, "winter-track-and-field", None),
    ("indoor-track", "girls", 9558145, "winter-track-and-field", None),
    ("swim-dive", "varsity", 8615841, "swimming-and-diving", None),
    ("gymnastics", "varsity", 7659166, "gymnastics", None),
]
# Differences the site keeps on purpose, so they aren't reported every day:
#   "league": ArbiterLive tags this team's games "L" more broadly than the site's NEC flag
#             (the girls co-op plays in the Northeast Hockey League; out-of-league gymnastics and wrestling meets)
#   dates:    games the site has from another source (MyHockeyLive; for boys basketball, the Dec. 12
#             Markowitz consolation game, played but since dropped from ArbiterLive) that ArbiterLive doesn't list
KNOWN = {
    ("hockey", "girls"): {"league"},
    ("basketball", "boys"): {"2026-12-12"},
    ("wrestling", "varsity"): {"league"},
    ("gymnastics", "varsity"): {"league"},
}
MON = {"Nov": 11, "Dec": 12, "Jan": 1, "Feb": 2, "Mar": 3}
GRADE = {"Senior": "Sr.", "Junior": "Jr.", "Sophomore": "So.", "Freshman": "Fr.", "8th Grade": "8th gr."}
_cache = {}


def get(url):
    if url not in _cache:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                _cache[url] = r.read().decode("utf-8", "ignore")
        except Exception as e:                      # a site that's down or refuses: say so and carry on
            _cache[url] = ""
            print(f"  !! could not load {url}: {e}")
    return _cache[url]


def text(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def cells(row):
    return [text(x) for x in re.findall(r"<td[^>]*>(.*?)</td>", row, re.S)]


def tab(page, tid):
    i = page.find(f'id="{tid}"')
    if i < 0:
        return ""
    seg = page[i:i + 40000]
    j = seg.find('class="tab-pane', 40)
    return seg[:j] if j > 0 else seg[:15000]


def season_start():
    """The fall year of the winter season on the site (2026 for 2026-27)."""
    src = open(os.path.join(ROOT, "basketball", "js", "data.js"), encoding="utf-8").read()
    m = re.search(r'season: "(\d{4})', src)
    return int(m.group(1)) if m else 2026


def arbiter(team_id, y0):
    page = get(ARB.format(team_id))
    sel = re.search(r'<option selected="selected" value="\d+">([^<]*)', page)
    games = []
    for r in re.findall(r"<tr[^>]*>(.*?)</tr>", page, re.S):
        c = cells(r)
        if len(c) < 4:
            continue
        m = re.match(r"\w+ (\w+) (\d+)(?: (\d+):(\d+) (AM|PM)| TBA)?", c[0])
        if not m or m.group(1) not in MON:
            continue
        mo = MON[m.group(1)]
        t = "TBA"
        if m.group(3):
            t = f"{int(m.group(3)) % 12 + (12 if m.group(5) == 'PM' else 0):02d}:{m.group(4)}"
        res = re.match(r"([WLT])\s*\|?\s*([\d.]+)\s*-\s*([\d.]+)", c[4] if len(c) > 4 else "")
        flags = " ".join(c[4:])
        kind = next((x for x in reversed(c[4:]) if x in ("L", "N", "S", "T")), "")
        games.append({"date": f"{y0 if mo >= 8 else y0 + 1}-{mo:02d}-{int(m.group(2)):02d}", "time": t, "home": c[1] == "vs",
                      "opp": c[2], "site": c[3], "kind": kind, "flags": flags,
                      "res": (res.group(1), float(res.group(2)), float(res.group(3))) if res else None})
    roster = []
    for r in re.findall(r"<tr[^>]*>(.*?)</tr>", tab(page, "tabTeamRoster"), re.S):
        c = cells(r)
        if len(c) >= 3 and c[1]:
            last, _, first = c[1].partition(", ")
            roster.append({"num": c[0], "name": f"{first} {last}".strip(), "grade": GRADE.get(c[2], c[2]), "pos": c[3] if len(c) > 3 else ""})
    coaches = [" — ".join(c[:2]) for c in (cells(r) for r in re.findall(r"<tr[^>]*>(.*?)</tr>", tab(page, "tabCoaches"), re.S)) if c and c[0]]
    return {"season": sel.group(1) if sel else "?", "games": games, "roster": roster, "coaches": coaches}


def site(folder, key):
    js = ("const fs=require('fs');const src=fs.readFileSync(process.argv[1],'utf8');"
          "const T=new Function('window','document',src+';return TEAMS')({},{});const t=T[process.argv[2]];"
          "console.log(JSON.stringify({schedule:t.schedule||[],players:(t.players||[]).map(p=>({name:p.name,num:p.num,grade:p.grade})),staff:t.staff||[]}))")
    out = subprocess.run(["node", "-e", js, os.path.join(ROOT, folder, "js", "data.js"), key], capture_output=True, text=True)
    if out.returncode:
        sys.exit(f"Couldn't read {folder}/js/data.js: {out.stderr.strip()[:300]}")
    return json.loads(out.stdout)


def norm(n):
    return re.sub(r"[^a-z]", "", n.lower())


def same_person(a, b):
    """Same last name and the same first initial (Zach/Zachary, Maddie/Madeleine)."""
    a, b = a.split(), b.split()
    return len(a) > 1 and len(b) > 1 and norm(a[-1]) == norm(b[-1]) and norm(a[0])[:1] == norm(b[0])[:1]


def short(n):
    return re.sub(r"\s+(Veterans Memorial|Regional|Memorial|High School|Middle High School|Charter School|Vocational Technical Institute)\b.*$", "", n).strip()


def school_section(slug):
    page = get(SCHOOL.format(slug))
    page = re.sub(r"(?is)<(script|style|nav|header|footer)[^>]*>.*?</\1>", " ", page)
    t = text(page)
    i = t.find("Athletics > ")
    end = re.search(r"Athletics (?:[A-Z][\w/&' -]+? )?Athletic Fees", t[i:]) if i >= 0 else None
    body = t[i:i + end.start()] if end else t[i:i + 6000] if i >= 0 else ""
    m = re.search(r"COACHING STAFF|Coaching Staff|Coaches Head|Coach Information", body)
    staff = body[m.start():m.start() + 450] if m else ""
    staff = re.split(r"\d{4}\s*[–-]\s*\d{4}\s+Achievements|\d{4}\s+Achievements", staff)[0]
    staff = re.sub(r"\S+@\S+|Tel no:[^A-Z]*|ex\.\s*\d+", "", staff)     # no emails or phone numbers in the report
    a = re.search(r"(\d{4}\s*[–-]?\s*\d{0,4}\s*Achievements.*?)(?:Instagram|X Athletics|Athletics [A-Z][a-z]+ Athletic Fees|$)", body)
    return staff.strip(), (a.group(1).strip()[:600] if a else "")


def si_games(path):
    page = get(SI.format(*path))
    m = re.search(r'data-react-class="teams/Games" data-react-props="([^"]*)"', page)
    if not m:
        return {}
    out = {}
    for n in ((json.loads(html.unescape(m.group(1)))["query"]["team"].get("games") or {}).get("nodes") or []):
        ft = n.get("featured") or {}
        try:
            from datetime import datetime
            from zoneinfo import ZoneInfo
            et = datetime.fromisoformat(n["date"].replace("Z", "+00:00")).astimezone(ZoneInfo("America/New_York"))
            when = et.strftime("%-I:%M %p ET")
        except Exception:
            when = n.get("shortStatusText")
        status = n.get("shortStatusText") if ft.get("result") else when
        out[n["date"][:10]] = {"label": n.get("gameTypeLabel"), "status": status, "res": ft.get("result"),
                               "score": f"{ft.get('scoreText')}-{(n.get('opponent') or {}).get('scoreText')}"}
    return out


def check(folder, key, tid, slug, si_path, y0):
    print(f"\n===== {folder} / {key}")
    known = KNOWN.get((folder, key), set())
    a, s = arbiter(tid, y0), site(folder, key)
    print(f"  ArbiterLive season {a['season']}: {len(a['games'])} games, {len(a['roster'])} on the roster, coaches: {', '.join(a['coaches']) or 'none listed'}")
    sd = {}
    for g in s["schedule"]:
        sd.setdefault(g["date"][:10], []).append(g)
    si = si_games(si_path) if si_path else {}
    seen = set()
    for g in a["games"]:
        d = g["date"]
        mine = [x for x in sd.get(d, []) if not x.get("cancelled")] or sd.get(d, [])
        if not mine:
            if not re.match(r"(@ )?TBA", g["opp"]):
                print(f"  NEW GAME     {d} {g['time']} {'vs' if g['home'] else '@'} {short(g['opp'])} | {g['site']} | type {g['kind'] or '?'}"
                      + (f" | SI: {si[d]['label']} {si[d]['status']}" if d in si else ""))
            continue
        seen.add(d)
        if len(mine) > 1:
            continue
        h = mine[0]
        st = h["date"][11:16]
        if g["time"] != "TBA" and st and st != g["time"]:
            print(f"  TIME         {d} {h.get('opponent')}: site {st}, ArbiterLive {g['time']}" + (f" (SI {si[d]['status']})" if d in si else ""))
        if bool(h.get("home")) != g["home"] and not h.get("neutral"):
            print(f"  HOME/AWAY    {d} {h.get('opponent')}: site {'home' if h.get('home') else 'away'}, ArbiterLive {'vs' if g['home'] else '@'}")
        if g["kind"] == "S" and not h.get("scrimmage"):
            print(f"  SCRIMMAGE?   {d} {h.get('opponent')}: ArbiterLive marks it a scrimmage")
        if "league" not in known and g["kind"] in ("L", "N") and not h.get("scrimmage") and not h.get("tournament") and bool(h.get("league")) != (g["kind"] == "L"):
            print(f"  LEAGUE       {d} {h.get('opponent')}: site league={bool(h.get('league'))}, ArbiterLive type {g['kind']}")
        if re.search(r"Cancel|Postpon", g["flags"], re.I) and not h.get("cancelled"):
            print(f"  STATUS       {d} {h.get('opponent')}: ArbiterLive says {g['flags']}")
        if g["res"]:
            r, us, them = g["res"]
            have = (h.get("result"), h.get("us"), h.get("them"))
            if have[0] is None:
                print(f"  NEW SCORE    {d} {h.get('opponent')}: {r} {us:g}-{them:g}" + (f" (SI {si[d]['res']} {si[d]['score']})" if d in si and si[d]['res'] else ""))
            elif have[0] != r or (have[1] is not None and float(have[1]) != us) or (have[2] is not None and float(have[2]) != them):
                print(f"  SCORE DIFFERS {d} {h.get('opponent')}: site {have[0]} {have[1]}-{have[2]}, ArbiterLive {r} {us:g}-{them:g}")
    for d, mine in sorted(sd.items()):
        if d not in seen and d not in known and not all(x.get("cancelled") for x in mine) and not any(g["date"] == d for g in a["games"]):
            print(f"  ONLY ON SITE {d} {mine[0].get('opponent') or mine[0].get('name')}")
    # roster
    if a["roster"]:
        names = [p["name"] for p in s["players"]]
        for p in a["roster"]:
            # an exact name first, so two players with one last name and first initial (Jack and Joseph Moreschi) don't trade places
            m = next((x for x in s["players"] if norm(x["name"]) == norm(p["name"])), None) or \
                next((x for x in s["players"] if same_person(x["name"], p["name"]) and not any(norm(x["name"]) == norm(q["name"]) for q in a["roster"])), None)
            if not m:
                print(f"  ROSTER ADD   {p['num'] or '-':>3} {p['name']} ({p['grade']}{', ' + p['pos'] if p['pos'] else ''})")
            elif (p["num"] and str(m.get("num")) != p["num"]) or (p["grade"] and m.get("grade") != p["grade"]):
                print(f"  ROSTER FIX   {m['name']}: site #{m.get('num')} {m.get('grade')}, ArbiterLive #{p['num'] or '-'} {p['grade']}")
        for n in names:
            if not any(norm(n) == norm(p["name"]) or same_person(n, p["name"]) for p in a["roster"]):
                print(f"  NOT ON ARBITERLIVE ROSTER  {n}")
    elif not s["players"]:
        print("  (no roster posted yet on ArbiterLive or the site)")
    # coaches: ArbiterLive's tab and the school page's staff list, against the site's staff
    staff_txt = " ".join(" ".join(x) for x in s["staff"])
    for c in a["coaches"]:
        nm = c.split(" — ")[0]
        if nm and nm.split()[-1] not in staff_txt:
            print(f"  COACH (ArbiterLive) not on site: {c}")
    staff, ach = school_section(slug)
    whole = open(os.path.join(ROOT, folder, "js", "data.js"), encoding="utf-8").read()   # one school page can cover both teams (track)
    for nm in re.findall(r"(?<![A-Za-z])([A-Z][a-z'’]+(?: St\. [A-Z][a-z]+| Mc[A-Z][a-z]+| [A-Z][a-z]+-[A-Z][a-z]+| [A-Z][a-z'’]+)+)", staff):
        title = r"^(COACHING STAFF|Coaching Staff|Coaches|Coach Information|Varsity|Junior Varsity|Middle School|Girls|Boys|Head|Assistant|JV2?|Freshman|Coach(?:es)?)\s+"
        while re.match(title, nm):                       # peel off every title word: "Coaching Staff Head Coach Jen Habeeb" -> "Jen Habeeb"
            nm = re.sub(title, "", nm)
        nm = nm.strip()
        if len(nm.split()) >= 2 and not re.search(r"Coach|Staff|Varsity|School|Schedule|Record Book|Basketball|Hockey|Track|Wrestling|Gymnastics|Swim", nm) and nm.split()[-1] not in whole:
            print(f"  COACH (school page) not on site: {nm}")
    print(f"  school page staff: {staff[:300]}")
    if ach:
        print(f"  school page: {ach}")


def main(args):
    y0 = season_start()
    for folder, key, tid, slug, si_path in TEAMS:
        if args and folder not in args:
            continue
        check(folder, key, tid, slug, si_path, y0)
    if not args or set(args) & {"basketball", "hockey"}:
        late = [x for x in standings.behind() if not args or x.split()[0] in args]
        print("\n=== standings\n" + ("\n".join(f"  {x}" for x in late) or "  up to date"))


if __name__ == "__main__":
    main(sys.argv[1:])
