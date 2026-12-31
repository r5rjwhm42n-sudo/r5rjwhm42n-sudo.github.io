/* =====================================================================
   Danvers Falcons team sites built on one engine (cheer, and the winter
   sports): page rendering. Each site's content lives in its own js/data.js:
     SPORT  what the sport calls things (game, start, periods, stats);
            compete: true for a sport scored by placings at competitions
            (cheer), not wins and losses
     SCHOOL the school
     TEAMS  one entry per team on the site (boys, girls); a site with
            one team shows no team switch
   Anything null or an empty list is left off the page until it's known.
   Loaded by <sport>/index.html after js/data.js and before the shared
   scripts (common.js, extras.js, search.js, fx.js).
   ===================================================================== */
(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const whole = (s) => esc(s).replace(/\d+–\d+/g, '<span class="nb">$&</span>').replace(/No\. (?=\d)/g, "No.&nbsp;");   // scores and seeds stay on one line
  const LOGO = "images/falcons-logo.png";
  const S = SPORT;

  /* ---------- Which team: ?team= in the address wins, then the last one viewed ---------- */
  const KEYS = Object.keys(TEAMS);
  const asked = new URLSearchParams(location.search).get("team");
  let saved = null;
  try { saved = localStorage.getItem(`dhs-${S.key}-team`); } catch (e) { /* storage blocked: fall through */ }
  const teamKey = TEAMS[asked] ? asked : TEAMS[saved] ? saved : KEYS[0];
  try { localStorage.setItem(`dhs-${S.key}-team`, teamKey); } catch (e) { /* fine without it */ }
  const T = TEAMS[teamKey];
  const MANY = KEYS.length > 1;
  document.body.dataset.team = teamKey;
  document.body.dataset.sportLabel = T.label;   // read by the shared share-a-result image
  const to = (href, key = teamKey) => (MANY ? `${href}?team=${key}` : href);
  /* tell search engines which address this page is: the boys and girls pages are different pages, and the bare
     folder (no ?team=) is the same page as the team it opens */
  if (!$('link[rel="canonical"]')) {
    const c = document.createElement("link");
    c.rel = "canonical";
    c.href = `https://danversfalconsathletics.org${location.pathname.replace(/index\.html$/, "")}${MANY ? `?team=${teamKey}` : ""}`;
    document.head.appendChild(c);
  }
  if (MANY) document.title = document.title.replace(S.name, T.label);
  $$("[data-t]").forEach((el) => { el.textContent = { label: T.label, season: S.season, intro: T.historyIntro || "", bygame: `${S.game} by ${S.game}`.replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(" By ", " by "), past: T.pastIntro || "Past winters, game by game, with each season's record, captains and honors.",
    statsH1: S.players === "players" ? "Player Stats" : S.players[0].toUpperCase() + S.players.slice(1),   // as fall names it ("Runners" on cross country)
    players: S.players === "players" ? "Players" : "Roster" }[el.dataset.t]; });
  const US = T.teamName || "Danvers";   // a co-op team plays under its own name

  /* the shared scripts (share image, forecast, game-day bar) read these */
  window.SCHEDULE = T.schedule;
  window.TEAM = { ...T, links: { ...(T.links || {}) } };
  window.PHOTOS = T.photos || [];

  const GAMES = T.schedule.filter((g) => !g.scrimmage);
  const PRESEASON = T.schedule.filter((g) => g.scrimmage);
  const COMPETE = !!S.compete;   // placings and scores at competitions instead of wins and losses
  const played = GAMES.filter((g) => g.result || (COMPETE && g.place));
  const NOW = Date.now();
  const awaiting = (g) => !g.result && !g.place && !g.cancelled && !g.dateTbd && new Date(g.date) < NOW - 3 * 36e5;
  const upcoming = GAMES.filter((g) => !g.result && !g.place && !g.cancelled);
  const next = upcoming.find((g) => !awaiting(g));
  const count = (list, r) => list.filter((g) => g.result === r).length;
  const TIES = S.ties !== false;
  const wlt = (w, l, t) => `${w}–${l}${TIES || t ? `–${t}` : ""}`;
  const rec = (f = () => true) => { const g = played.filter(f); return wlt(count(g, "W"), count(g, "L"), count(g, "T")); };
  const record = rec();
  /* a result can be known before its score is posted (us/them left null): it counts in the record, not the totals */
  const scored = (g) => typeof g.us === "number" && typeof g.them === "number";
  const scoreOf = (g) => (scored(g) ? `${g.us}–${g.them}` : "");
  const withScore = played.filter(scored);
  const pf = +withScore.reduce((n, g) => n + g.us, 0).toFixed(2);   // gymnastics and swim scores have decimals
  const pa = +withScore.reduce((n, g) => n + g.them, 0).toFixed(2);

  const fmt = (iso, opts) => new Date(iso).toLocaleString("en-US", opts);
  const dateLong = (iso) => fmt(iso, { weekday: "long", month: "long", day: "numeric" });
  const dateShort = (iso) => fmt(iso, { weekday: "short", month: "short", day: "numeric" });
  const timeOf = (iso) => fmt(iso, { hour: "numeric", minute: "2-digit" });
  const dayOf = (g, f) => (g.dateTbd ? g.dates : f(g.date));
  const startOf = (g) => (g.dateTbd || g.timeTbd ? "" : timeOf(g.date));
  const multi = (g) => !!g.name;   // a tournament or multi-team meet goes by its own name
  const vs = (g) => (multi(g) ? "" : g.home || g.neutral ? "vs" : "at");
  /* headlines keep a date on one line ("Dec. 10", not "Dec." at the end of one line and "10" on the next) */
  const keepDate = (s) => s.replace(/\b(Jan|Feb|Mar|Apr|May|June|July|Aug|Sept?|Oct|Nov|Dec)\. (\d)/g, "$1.\u00a0$2")
    .replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2")    // and a score or record ("0–4") too
    .replace(/\b([A-Za-z]+)\/([A-Za-z]+)\b/g, (m, a, b) => (m.length <= 14 ? `${a}\u2060/\u2060${b}` : m));   // and a short co-op name ("Saugus/Peabody"); longer ones may still wrap at the slash so they fit a phone
  /* the schedule strip has room for a few words: "Game at Gloucester: opponent to be announced" reads "at Gloucester · TBA" */
  const stripWho = (g) => {
    const w = who(g) || "", m = w.match(/^(home game|game (?:at|vs) [^:]+):\s*opponent to be announced$/i);
    return m ? `${/^home/i.test(m[1]) ? "Home" : m[1].replace(/^game /i, "")} · TBA` : w;
  };
  const who = (g) => (multi(g) ? g.name : g.opponent);
  const LEAGUE = T.leagueShort || "NEC";   // the girls hockey co-op plays in its own league (NEHL)
  const kind = (g) => g.kind || (g.scrimmage ? "Scrimmage" : g.postseason ? `MIAA ${g.round || "tournament"}` : g.tournament ? "Tournament" : g.league ? LEAGUE : "Non-league");
  const outcome = { W: "Win", L: "Loss", T: "Tie" };
  /* Watching a game. watch: the game's own stream page (an NFHS Network event, a Hudl broadcast, a local TV
     channel's YouTube); watchBy names the channel when the address doesn't. The same page carries the replay once
     the game is over, unless replay: (and replayBy:) points somewhere else. */
  const host = (url) => (/youtu/.test(url || "") ? "YouTube" : /nfhsnetwork/.test(url || "") ? "the NFHS Network" : /hudl/.test(url || "") ? "Hudl" : "the stream page");
  const watchBy = (g) => g.watchBy || host(g.watch);
  const paid = (url) => /nfhsnetwork/.test(url || "");   // Hudl and YouTube are free to watch; the NFHS Network needs a subscription
  const free = (url) => /hudl|youtu/.test(url || "");
  const isOver = (g) => !!(g.result || g.place);
  const streams = (g) => !!g.watch && !g.cancelled && !isOver(g);
  /* a hockey or basketball game is done about two hours after it starts, a meet about three: from then until its score
     is in, the buttons say Watch, not Watch live */
  const LIVE_FOR = (/^(hockey|basketball)$/.test(S.key) ? 2 : 3) * 36e5;
  const wrapped = (g) => !g.timeTbd && Date.now() > new Date(g.date).getTime() + LIVE_FOR;
  const watchVerb = (g) => (wrapped(g) ? "Watch" : "Watch live");
  const replayOf = (g) => (g.replay ? { url: g.replay, by: g.replayBy || host(g.replay) } : g.watch && isOver(g) ? { url: g.watch, by: watchBy(g) } : null);
  /* highlights: a short recap video of the game (Hudl), beside or instead of a full replay */
  const clipOf = (g) => (g.highlights && !g.cancelled ? { url: g.highlights, by: host(g.highlights) } : null);
  const sameDay = (g) => new Date(g.date).toDateString() === new Date().toDateString();
  const placing = (g) => `${g.place}${g.score != null ? ` · ${g.score}` : ""}`;
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : word.endsWith("s") ? "es" : "s"}`;
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const slash = (name) => esc(name).replace(/\//g, "/<wbr>");   // a co-op name may wrap after its slashes
  const last = (name) => name.split(" ").slice(1).join(" ") || name;
  const initials = (name) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const tile = ([k, v, d]) => `<div class="card tile"><div class="k">${k}</div><div class="v count ${String(v).length > 8 ? "long" : ""}">${v}</div><div class="d">${String(d).replace(/([A-Za-z])\/([A-Za-z])/g, "$1/<wbr>$2")}</div></div>`;   // a co-op name ("Hamilton-Wenham/Manchester Essex") may wrap after its slash
  /* a winter season is listed by the year it ended: 2026 reads "2025–26" */
  const span = (year) => (S.spanYears && /^\d{4}$/.test(String(year)) ? `${year - 1}–${String(year).slice(2)}` : String(year));
  /* a conference finish from the record book ("4th in Lynch", "NEC Champs") as a big word and a small line */
  const finishOf = (text) => {
    const t = String(text || "").trim();
    const m = t.match(/^(\d+(?:st|nd|rd|th))(?:\s+in)?\s*(Lynch|Dunn|North|South)?$/i);
    if (m) return [m[1], m[2] ? `NEC ${m[2]} Division` : "Northeastern Conference"];
    if (/champ/i.test(t)) return ["Champions", t.replace(/champs?(ions)?/i, "").trim() || "Northeastern Conference"];
    return [t, ""];
  };
  const finishLine = (text) => { const [big, small] = finishOf(text); return big && small ? (big === "Champions" ? `${small} champions` : `${big} in the ${small}`) : big; };
  const hide = (el, yes) => { const sec = el && el.closest("section"); if (sec) sec.hidden = yes; };

  /* ---------- Player numbers, added up from each game's stats in data.js ----------
     a game's stats: { "Player Name": { pts: 18 }, ... } using the keys in SPORT.stats; a player who played without
     a stat is listed with {}.
     A meet sport (no SPORT.stats) adds up its athletes' event results instead, as the cross country site does:
     results: [[event, athlete (a relay lists its athletes, comma-separated), place ("1st of 12"), mark, flag ("PR"/"SB")]] */
  const placeNo = (place) => { const m = String(place || "").match(/^(\d+)(?:st|nd|rd|th)\b/); return m ? +m[1] : null; };
  const MEETS = GAMES.filter((g) => g.results?.length);   // a meet's results can be posted before its team score
  const MEET = !(S.stats || []).length && MEETS.length > 0;
  /* [key, title, word, short label for a card's stat box] */
  const STATS = MEET ? [["wins", "Event wins", "event win", "Wins"], ["top3", "Top-3 finishes", "top-3 finish", "Top 3"], ["pr", "Personal bests", "personal best", "PRs"]] : S.stats || [];
  const tally = {};
  played.forEach((g) => Object.entries(g.stats || {}).forEach(([name, line]) => {
    const t = (tally[name] ??= { totals: {}, games: {} });
    t.games[g.id] = line;
    STATS.forEach(([key]) => { if (line[key]) t.totals[key] = (t.totals[key] || 0) + line[key]; });
  }));
  const entered = (name, who) => String(who).split(/\s*,\s*/).includes(name);
  const varsity = (event) => !/\bJV\b/.test(event);   // junior varsity races are in an athlete's log but not the wins and top-3 counts
  const PLAYERS = (T.players || []).map((p) => {
    const t = tally[p.name] || { totals: {}, games: {} };
    const totals = { ...t.totals };   // a player's own totals (from games without a box score) add to the games' numbers
    Object.entries(p.totals || {}).forEach(([key, n]) => { totals[key] = (totals[key] || 0) + n; });
    /* a meet athlete's log: [meet, [their result rows]] for every meet they competed in */
    const log = MEET ? MEETS.map((g) => [g, g.results.filter(([, who]) => entered(p.name, who))]).filter(([, rows]) => rows.length) : [];
    log.forEach(([, rows]) => rows.forEach(([event, , place, , flag]) => {
      const n = varsity(event) ? placeNo(place) : null;
      if (n === 1) totals.wins = (totals.wins || 0) + 1;
      if (n && n <= 3) totals.top3 = (totals.top3 || 0) + 1;
      if (/^P[RB]$/i.test(flag || "")) totals.pr = (totals.pr || 0) + 1;
    }));
    return { ...p, pos: p.pos || [], totals, games: t.games, log };
  });
  // "two 3-pointers", not "2 3-pointers": spell out a count that sits next to a word starting with a digit
  const NUMWORD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const logLine = (line) => STATS.filter(([key]) => line[key]).map(([key, , word]) => {
    const s = plural(line[key], word);
    return /^\d/.test(word) && NUMWORD[line[key]] ? s.replace(/^\d+/, NUMWORD[line[key]]) : s;
  }).join(", ") || "Played";
  const hasStats = PLAYERS.some((p) => Object.keys(p.totals).length);

  /* ---------- Basketball's season stat sheet (a team's sheet: in data.js), as on the volleyball page ---------- */
  const SHEET = (() => {
    const K = ["gp", "fgm", "fga", "tpm", "tpa", "ftm", "fta", "oreb", "dreb", "ast", "stl", "blk", "to"];
    const d = T.sheet;
    const rows = Object.entries(d?.rows || {}).map(([name, r]) => ({ name, num: PLAYERS.find((p) => p.name === name)?.num ?? "", ...Object.fromEntries(K.map((k, i) => [k, r[i]])) }));
    const pts = (x) => 2 * x.fgm + x.tpm + x.ftm, reb = (x) => x.oreb + x.dreb;
    const pct = (m, a) => (a ? `${Math.round((m / a) * 100)}%` : "—");
    const share = (m, a) => (a ? m / a : -1);
    const COLS = [   // key, heading, value to sort by, what the cell shows
      ["num", "#", (x) => x.num], ["name", "Player", (x) => x.name], ["gp", "GP", (x) => x.gp], ["pts", "PTS", pts],
      ["ppg", "PPG", (x) => pts(x) / x.gp, (x) => (pts(x) / x.gp).toFixed(1)],
      ["fg", "FG", (x) => x.fgm, (x) => `${x.fgm}–${x.fga}`], ["fgp", "FG%", (x) => share(x.fgm, x.fga), (x) => pct(x.fgm, x.fga)],
      ["tp", "3PT", (x) => x.tpm, (x) => `${x.tpm}–${x.tpa}`], ["tpp", "3P%", (x) => share(x.tpm, x.tpa), (x) => pct(x.tpm, x.tpa)],
      ["ft", "FT", (x) => x.ftm, (x) => `${x.ftm}–${x.fta}`], ["ftp", "FT%", (x) => share(x.ftm, x.fta), (x) => pct(x.ftm, x.fta)],
      ["oreb", "OREB", (x) => x.oreb], ["dreb", "DREB", (x) => x.dreb], ["reb", "REB", reb],
      ["rpg", "RPG", (x) => reb(x) / x.gp, (x) => (reb(x) / x.gp).toFixed(1)],
      ["ast", "AST", (x) => x.ast], ["stl", "STL", (x) => x.stl], ["blk", "BLK", (x) => x.blk], ["to", "TO", (x) => x.to]
    ];
    const cell = (c, x) => esc((c[3] || c[2])(x));
    const current = () => d && d.games >= played.filter((g) => g.stats).length;   // a card's shooting line waits for the sheet to catch up with a new box score
    let key = "pts", dir = -1;
    const draw = () => {
      const col = COLS.find((c) => c[0] === key);
      const list = [...rows].sort((a, b) => {
        const x = col[2](a), y = col[2](b);
        return (key === "name" ? x.localeCompare(y) : x - y) * dir || pts(b) - pts(a);
      });
      const team = { name: "Player totals", num: "", ...Object.fromEntries(K.map((k) => [k, k === "gp" ? d.games : rows.reduce((n, x) => n + x[k], 0)])) };
      $("#sheet").innerHTML = `<table class="box sheet">
        <thead><tr>${COLS.map((c) => `<th aria-sort="${c[0] === key ? (dir < 0 ? "descending" : "ascending") : "none"}"><button data-sort="${c[0]}" class="${c[0] === key ? (dir < 0 ? "down" : "up") : ""}">${c[1]}</button></th>`).join("")}</tr></thead>
        <tbody>${list.map((x) => `<tr>${COLS.map((c) => `<td>${cell(c, x)}</td>`).join("")}</tr>`).join("")}</tbody>
        <tfoot><tr class="tot">${COLS.map((c) => `<td>${cell(c, team)}</td>`).join("")}</tr></tfoot>
      </table>`;
    };
    return {
      gp: (name) => rows.find((x) => x.name === name)?.gp || 0,
      line: (name) => {
        const x = current() && rows.find((r) => r.name === name);
        const part = (m, a, w) => (a ? `<span class="nw">${m}–${a} ${w}</span>` : "");
        return x ? [part(x.fgm, x.fga, "FG"), part(x.tpm, x.tpa, "3PT"), part(x.ftm, x.fta, "FT"), x.to ? `<span class="nw">${plural(x.to, "turnover")}</span>` : ""].filter(Boolean).join(" · ") : "";
      },
      show: () => {
        const el = $("#sheet");
        if (!el) return;
        hide(el, !rows.length);
        if (!rows.length) return;
        $("#sheet-asof").textContent = `Through ${plural(d.games, S.game)} · tap a heading to sort`;
        el.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-sort]");
          if (!btn) return;
          dir = btn.dataset.sort === key ? -dir : ["num", "name"].includes(btn.dataset.sort) ? 1 : -1;
          key = btn.dataset.sort;
          draw();
          el.querySelector(`[data-sort="${key}"]`).focus({ preventScroll: true });
        });
        draw();
      }
    };
  })();

  /* ---------- Basketball's full box scores (a game's box: in data.js): the game popup, the player cards,
     the single-game highs and the team's numbers game by game ---------- */
  const BOX = (() => {
    const K = ["fgm", "fga", "tpm", "tpa", "ftm", "fta", "oreb", "dreb", "to", "pf", "defl"];
    const rowsOf = (g) => Object.entries(g.box || {}).map(([name, r]) => {
      const st = g.stats?.[name] || {};
      return { name, ...Object.fromEntries(K.map((k, i) => [k, r[i] ?? null])), ast: st.ast || 0, stl: st.stl || 0, blk: st.blk || 0 };
    });
    const pts = (x) => 2 * x.fgm + x.tpm + x.ftm, reb = (x) => x.oreb + x.dreb;
    const add = (list, name) => ({ name, ...Object.fromEntries([...K, "ast", "stl", "blk"].map((k) => [k, list.some((x) => x[k] == null) ? null : list.reduce((n, x) => n + x[k], 0)])) });
    const made = (m, a) => (a ? `${m}–${a}` : "0–0"), pct = (m, a) => (a ? `${Math.round((m / a) * 100)}%` : "—"), val = (v) => v ?? "—";
    const games = played.filter((g) => g.box);
    const table = (head, body, foot) => `<table class="box full"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>${body.map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody>
        <tfoot><tr class="tot">${foot.map((v) => `<td>${v}</td>`).join("")}</tr></tfoot></table>`;
    return {
      games,
      /* the popup's box score */
      popup: (g) => {
        const rows = rowsOf(g).sort((a, b) => pts(b) - pts(a) || reb(b) - reb(a));
        const fouls = rows.some((x) => x.pf != null), defl = rows.some((x) => x.defl != null);
        const line = (x) => [esc(x.name), pts(x), made(x.fgm, x.fga), made(x.tpm, x.tpa), made(x.ftm, x.fta), reb(x), `${x.oreb}–${x.dreb}`, x.ast, x.stl, x.blk, x.to, ...(fouls ? [val(x.pf)] : []), ...(defl ? [val(x.defl)] : [])];
        const team = add(rows, "Player totals");
        return `<div class="table-scroll">${table(["Player", "PTS", "FG", "3PT", "FT", "REB", "O–D", "AST", "STL", "BLK", "TO", ...(fouls ? ["PF"] : []), ...(defl ? ["DFL"] : [])], rows.map(line), line(team))}</div>
          <p class="fine box-key">Shooting: ${[["field goals", team.fgm, team.fga], ["3-pointers", team.tpm, team.tpa], ["free throws", team.ftm, team.fta]].map(([w, m, a]) => `${pct(m, a)} on ${w}`).join(", ")}. O–D is offensive and defensive rebounds, TO turnovers${fouls ? ", PF fouls" : ""}${defl ? ", DFL deflections" : ""}.${g.boxNote ? ` ${esc(g.boxNote)}` : ""}</p>`;
      },
      /* a player card's second line for a game */
      line: (g, name) => {
        const x = rowsOf(g).find((r) => r.name === name);
        const part = (m, a, w) => (a ? `<span class="nw">${m}–${a} ${w}</span>` : "");
        return x ? [part(x.fgm, x.fga, "FG"), part(x.tpm, x.tpa, "3PT"), part(x.ftm, x.fta, "FT"), x.to ? `<span class="nw">${plural(x.to, "turnover")}</span>` : ""].filter(Boolean).join(" · ") : "";
      },
      show: () => {
        const highs = $("#highs"), team = $("#team-games");
        if (highs) {
          const all = played.flatMap((g) => Object.entries(g.stats || {}).map(([name, s]) => ({ g, name, ...s, ...(rowsOf(g).find((x) => x.name === name) || {}) })));
          const CATS = [["Points", (x) => x.pts], ["Rebounds", (x) => x.reb], ["Assists", (x) => x.ast], ["Steals", (x) => x.stl], ["3-pointers", (x) => x.tpm], ["Free throws made", (x) => x.ftm], ["Blocks", (x) => x.blk], ...(all.every((x) => x.defl != null) ? [["Deflections", (x) => x.defl]] : [])];   // deflections only once every game lists them
          const list = CATS.map(([title, f]) => {
            const best = Math.max(0, ...all.map((x) => f(x) || 0)), top = all.filter((x) => best && f(x) === best);
            const at = (x) => `${esc(x.name)}, ${vs(x.g)} ${esc(x.g.opponent)}`;
            return best && !(best === 1 && top.length > 2) ? tile([title, best, top.length > 2 ? `${plural(top.length, "time")}: ${[...new Set(top.map((x) => x.name))].map((n) => [n, top.filter((x) => x.name === n).length]).sort((a, b) => b[1] - a[1]).map(([n, k]) => `<span class="nw">${esc(last(n))}${k > 1 ? ` (${k})` : ""}</span>`).join(", ")}` : top.map((x) => `<span class="holder">${at(x)}</span>`).join("")]) : "";
          }).filter(Boolean);
          hide(highs, !list.length);
          highs.innerHTML = list.join("");
        }
        if (team) {
          hide(team, !games.length);
          if (!games.length) return;
          const sums = games.map((g) => add(rowsOf(g), g));
          const line = (x) => [made(x.fgm, x.fga), pct(x.fgm, x.fga), made(x.tpm, x.tpa), pct(x.tpm, x.tpa), made(x.ftm, x.fta), pct(x.ftm, x.fta), x.oreb, x.dreb, reb(x), x.ast, x.stl, x.blk, x.to];
          const us = games.reduce((n, g) => n + g.us, 0), them = games.reduce((n, g) => n + g.them, 0);
          team.innerHTML = table(["Opponent", "Score", "FG", "FG%", "3PT", "3P%", "FT", "FT%", "OREB", "DREB", "REB", "AST", "STL", "BLK", "TO"],
            sums.map((x) => [`<button class="linkish" data-game="${x.name.id}">${vs(x.name)} ${esc(x.name.opponent)}</button>`, `<span class="nw">${x.name.result} ${x.name.us}–${x.name.them}</span>`, ...line(x)]),
            ["Season", `${us}–${them}`, ...line(add(sums, ""))]);
          $("#team-games-asof").textContent = `Through ${plural(games.length, S.game)} · tap a game for its box score`;
        }
      }
    };
  })();

  /* ---------- Top bar, header, schedule strip ---------- */
  const NAV = [["index.html", "Home"], ["schedule.html", "Schedule"], ["stats.html", "Stats"],
               ["history.html", "History"], ["media.html", "Media"]]   // past seasons are a section of History, as on the fall sites
    .filter(([href]) => href !== "history.html" || (T.seasons || []).length || (T.banners || []).length || (T.milestones || []).length);   // no History link for a team with none on file
  const header = $("#site-header");
  header.insertAdjacentHTML("beforebegin", `
    <div class="topbar"><div class="wrap">
      ${MANY ? `<div class="teamswitch" role="group" aria-label="Choose a team">
        ${KEYS.map((key) => `<a href="${to("./", key)}" class="${key === teamKey ? "on" : ""}"${key === teamKey ? ' aria-current="true"' : ""}>${esc(TEAMS[key].short)}</a>`).join("")}
      </div>` : ""}
      <span class="tb-info">${esc([SCHOOL.school, T.league || SCHOOL.conference, T.division].filter(Boolean).join(" · "))}</span>
      <span class="tb-links">${T.links?.school ? `<a href="${T.links.school}" target="_blank" rel="noopener">DHS ${esc(T.label)}</a>` : ""}<a href="${SCHOOL.athletics}" target="_blank" rel="noopener">Falcons Athletics</a><a href="${S.season.includes("–") ? "../" : "../fall.html"}">All Sports</a></span>
    </div></div>`);
  header.innerHTML = `
    <div class="wrap hbar">
      <a class="brand" href="${to("./")}">
        <span class="badge"><img src="${LOGO}" alt="Danvers Falcons logo"></span>
        <span class="brand-text">Danvers Falcons<small>${esc(T.label)}</small></span>
      </a>
      <button class="nav-toggle" aria-label="Menu" aria-expanded="false">Menu</button>
      <nav class="nav" aria-label="Main">
        ${NAV.map(([href, label], i) => `<a href="${to(href)}" class="${i ? "" : "active"}">${label}</a>`).join("")}
      </nav>
    </div>`;
  if (GAMES.length) {
    header.insertAdjacentHTML("afterend", `
      <div class="scores"><div class="wrap">
        <div class="scores-label">${esc(S.season)}<br>Schedule</div>
        <div class="scores-track">${GAMES.map((g) => `
          <button class="sc ${g === next ? "next" : ""}" data-game="${g.id}">
            <div class="when">${esc(dayOf(g, dateShort))}${g.result ? " · Final" : ""}</div>
            <div class="who">${vs(g)} ${esc(stripWho(g))}</div>
            <div class="res ${g.cancelled ? "cx" : g.result || (g.place ? "pl" : awaiting(g) ? "cx" : "up")}">${g.cancelled ? "Cancelled" : g.result ? `${g.result} ${scoreOf(g)}`.trim() : g.place ? esc(placing(g)) : awaiting(g) ? esc(g.resultNote || "") : startOf(g) || esc(g.round || "Time TBA")}</div>
          </button>`).join("")}</div>
      </div></div>`);
    const track = $(".scores-track"), focus = $(".sc.next", track) || $(".sc:last-child", track);
    /* bring the next game into view, with the last result peeking in on its left (on a phone the strip is narrow,
       so this matters: measured from the strip itself, not from the page) */
    if (focus) {   /* whole games only, so none is cut in half at the strip's left edge */
      const at = (el) => el.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
      const prev = focus.previousElementSibling;
      let moved = false;
      const snap = () => { if (!moved) track.scrollLeft = prev && at(focus) + focus.offsetWidth - at(prev) <= track.clientWidth ? at(prev) : at(focus); };
      snap();
      /* the web font changes every game's width once it loads, so snap again then (unless the reader has scrolled) */
      ["pointerdown", "wheel", "keydown"].forEach((ev) => track.addEventListener(ev, () => (moved = true), { once: true, passive: true }));
      if (document.fonts?.ready) document.fonts.ready.then(snap);
    }
  }
  $(".nav-toggle").addEventListener("click", (e) => {
    const open = $(".nav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });

  /* ---------- Pieces reused across sections ---------- */
  function gameRow(g) {
    const d = new Date(g.date);
    const res = g.cancelled
      ? `<div class="result cancelled">Cancelled</div>`
      : g.result
      ? `<div class="result"><span class="wl ${g.result}">${g.result}</span>${scoreOf(g)}</div>`
      : g.place ? `<div class="result placed">${esc(g.place)}${g.score != null ? `<small>${esc(g.score)}</small>` : ""}</div>`
      : awaiting(g) ? `<div class="result cancelled pending">${esc(g.resultNote || (g.scrimmage ? "Scrimmage" : ""))}</div>`
      : `<div class="result upcoming">${startOf(g) || "Time TBA"}</div>`;
    return `
      <button class="game ${g.cancelled ? "is-cancelled" : ""}" data-game="${g.id}">
        <div class="datebox">
          <div class="m">${fmt(g.date, { month: "short" })}</div>
          <div class="d">${g.dateTbd ? esc(g.dates.replace(/^\D+/, "")) : d.getDate()}</div>
          <div class="w">${g.dateTbd ? "&nbsp;" : fmt(g.date, { weekday: "short" })}</div>
        </div>
        <div>
          <div class="opp">${vs(g) ? `<small>${vs(g).toUpperCase()}</small>` : ""}${esc(who(g))}</div>
          <div class="meta">
            ${COMPETE ? "" : `<span class="tag ${g.home ? "home" : ""}">${g.home ? "Home" : g.neutral ? "Neutral" : "Away"}</span>`}
            <span class="tag">${kind(g)}</span>
            ${g.tag ? `<span class="tag">${esc(g.tag)}</span>` : ""}
            ${g.spotlight && !isOver(g) && !g.cancelled ? `<span class="tag big">${esc(g.spotlight.kicker || "Big game")}</span>` : ""}
            ${streams(g) ? `<span class="tag watch" title="${wrapped(g) ? "Video" : "Live"} on ${esc(watchBy(g))}"><span aria-hidden="true">▶</span> ${wrapped(g) ? "Video" : "Live stream"}</span>` : replayOf(g) ? `<span class="tag watch" title="Replay on ${esc(replayOf(g).by)}"><span aria-hidden="true">▶</span> Replay</span>` : clipOf(g) ? `<span class="tag watch" title="Highlights on ${esc(clipOf(g).by)}"><span aria-hidden="true">▶</span> Highlights</span>` : ""}
            <span>${esc(g.site || "")}</span>
          </div>
        </div>
        ${res}
        <div class="chev" aria-hidden="true">›</div>
      </button>`;
  }

  function gameModal(g) {
    const head = g.result && scored(g)
      ? `<div class="scoreline">
           <div class="team"><img src="${LOGO}" alt=""><span>${slash(US)}</span></div>
           <div class="nums">${g.us}<i>–</i>${g.them}</div>
           <div class="team"><span>${slash(g.opponent)}</span></div>
         </div>`
      : `<h2>${vs(g)} ${slash(who(g))} ${esc(multi(g) ? "" : g.mascot || "")}</h2>`;
    let body = "";
    if (g.result && !scored(g)) body += `<h4>Result</h4><p>${outcome[g.result]}${g.resultNote ? ` · ${esc(g.resultNote)}` : ""}</p>${g.unofficial ? `<p class="unofficial">${esc(g.unofficial)}</p>` : ""}`;
    if (g.summary) body += `<h4>Recap</h4><p>${esc(g.summary)}</p>`;
    if (g.cancelled) body += `<h4>Cancelled</h4><p>Originally scheduled for ${dateLong(g.date)} at ${timeOf(g.date)}${g.site ? `, ${esc(g.site)}` : ""}.</p>`;
    else if (!g.place && g.resultNote && awaiting(g)) body += `<h4>Result</h4><p>${esc(g.resultNote)}${g.site ? `<br>${esc(g.site)}` : ""}</p>${g.unofficial ? `<p class="unofficial">${esc(g.unofficial)}</p>` : ""}`;
    else if (g.place) body += `<h4>Result</h4><p>${esc(g.place)}${g.score != null ? ` · ${typeof g.score === "number" ? "score " : ""}${esc(g.score)}` : ""}${g.division ? `<br>${esc(g.division)}` : ""}${g.site ? `<br>${esc(g.site)}` : ""}</p>`;
    else if (!g.result) body += `<h4>${g.scrimmage ? "Scrimmage" : esc(S.start)}</h4><p>${esc([dayOf(g, dateLong), startOf(g) || "Time to be announced"].filter(Boolean).join(" · "))}${g.site ? `<br>${esc(g.site)}` : ""}</p>`;
    if (g.spotlight?.blurb && !isOver(g) && !g.cancelled) body += `<h4>${esc(g.spotlight.kicker || "Preview")}</h4><p>${esc(g.spotlight.blurb)}</p>`;
    /* the stream (or, once it's over, the replay) gets a button of its own, as on the fall sites */
    const rp = replayOf(g), clip = clipOf(g);
    if (streams(g)) {
      const note = g.watchNote || `The stream opens a few minutes before the start.${paid(g.watch) ? " The NFHS Network needs a subscription." : free(g.watch) ? " It's free to watch." : ""}`;
      body += `<h4>Watch</h4><p class="watch-row"><a class="btn btn-watch" href="${esc(g.watch)}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span> ${watchVerb(g)} on ${esc(watchBy(g))}</a><small>${esc(note)}</small></p>`;
    }
    else if ((rp || clip) && !g.cancelled) body += `<h4>Watch</h4><p class="watch-row">${[
      rp && `<a class="btn btn-watch" href="${esc(rp.url)}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span> Full replay on ${esc(rp.by)}${paid(rp.url) ? " (subscription)" : ""}</a>`,
      clip && `<a class="btn btn-watch" href="${esc(clip.url)}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span> Highlights on ${esc(clip.by)}</a>`].filter(Boolean).sort((a, b) => paid(a) - paid(b)).join(" ")}</p>`;   // the free one first
    /* tickets: { label, note, url } on a game that sells them */
    if (g.tickets && !isOver(g) && !g.cancelled) body += `<h4>Tickets</h4><p class="watch-row"><a class="btn btn-watch" href="${esc(g.tickets.url)}" target="_blank" rel="noopener">${esc(g.tickets.label || "Buy tickets")}</a>${g.tickets.note ? `<small>${esc(g.tickets.note)}</small>` : ""}</p>`;
    if (g.field?.length) body += `<h4>The Field</h4><div class="srcs">${g.field.map((n) => `<span class="tag">${esc(n)}</span>`).join("")}</div>`;
    if (g.result && g.line) {
      body += `<h4>${esc(S.lineTitle)}</h4><table class="line"><tr><th></th>${g.line.us.map((_, i) => `<th>${S.periods[i] || "OT"}</th>`).join("")}<th>F</th></tr>
          <tr><td>${esc(US)}</td>${g.line.us.map((n) => `<td>${n}</td>`).join("")}<td>${g.us}</td></tr>
          <tr><td>${esc(g.opponent)}</td>${g.line.them.map((n) => `<td>${n}</td>`).join("")}<td>${g.them}</td></tr></table>`;
    }
    /* goals: [[period, time into it, "us" | "them", scorer, assists], ...] with the running score, Danvers first */
    if (g.goals?.length) {
      let us = 0, them = 0;
      body += `<h4>Goals</h4><div class="plays goal-list">${g.goals.map(([per, at, side, who, from]) => {
        if (side === "us") us++; else them++;
        return `<div class="row"><span class="q">${esc(per)}<small>${esc(at)}</small></span><span class="by"><b>${esc(who)}</b><small>${esc(side === "us" ? US : g.opponent)}${from ? ` · ${from.includes(",") ? "Assists" : "Assist"}: ${esc(from)}` : ""}</small></span><span class="run">${us}–${them}</span></div>`;
      }).join("")}</div>`;
    }
    const lines = Object.entries(g.stats || {});
    if (g.box) body += `<h4>${esc(US)} ${esc(S.boxTitle)}</h4>${BOX.popup(g)}`;
    else if (lines.length) {
      const first = STATS[0][0];
      body += `<h4>${esc(US)} ${esc(S.boxTitle)}</h4><div class="perf">${lines.sort((a, b) => (b[1][first] || 0) - (a[1][first] || 0)).map(([name, line]) =>
        `<div class="row"><span class="n">${esc(name)}</span><span>${esc(logLine(line))}</span></div>`).join("")}</div>`;
    }
    if (g.bouts?.length) {
      body += `<h4>Bout by Bout</h4><div class="plays">${g.bouts.map(([weight, name, res, how]) =>
        `<div class="row"><span class="q">${esc(weight)}</span><span>${esc(name)}${how ? ` · ${esc(how)}` : ""}</span><span class="sc">${esc(res)}</span></div>`).join("")}</div>`;
    }
    /* results: [[event, athlete, place, mark], ...] a meet's Falcons results, in the History section's results table */
    if (g.results?.length) {
      body += `<h4>${esc(US)} ${esc(S.boxTitle || "Results")}</h4><div class="table-scroll modal-results"><table class="records results">
          <thead><tr>${["Event", "Athlete", "Place", S.markTitle || "Mark"].map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>${g.results.map(([e, a, p, mk, flag]) => `<tr><td>${esc(e)}</td><td>${esc(a)}</td><td class="yr">${esc(p)}</td><td class="yr">${esc(mk)}${flag ? ` <small class="flag" title="${/^S/i.test(flag) ? "Season best" : "Personal best"}">${esc(flag)}</small>` : ""}</td></tr>`).join("")}</tbody>
        </table></div>${g.resultsNote ? `<p class="fine">${esc(g.resultsNote)}</p>` : ""}`;
    }
    if (g.notes?.length) body += `<h4>Notes</h4><ul>${g.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>`;
    let srcs = [
      ...(streams(g) ? [{ label: `${watchVerb(g)} on ${watchBy(g)}${paid(g.watch) ? " (subscription)" : ""}`, url: g.watch }] : []),
      ...(rp && !g.cancelled ? [{ label: `Full replay on ${rp.by}${paid(rp.url) ? " (subscription)" : ""}`, url: rp.url }] : []),
      ...(clip ? [{ label: `Highlights on ${clip.by}`, url: clip.url }] : []),
      ...(g.sources || []),
    ];
    srcs = (window.dfaLinks || ((l) => l))(srcs);
    if (srcs.length) body += `<h4>Links</h4><div class="srcs">${srcs.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div>`;

    return `
      <button class="modal-close pinned" aria-label="Close">✕</button>
      <div class="modal-head">
        <div class="eyebrow">${esc(dayOf(g, dateLong))} · ${COMPETE ? "" : `${g.home ? "Home" : g.neutral ? "Neutral site" : "Away"} · `}${kind(g)}${g.cancelled ? " · Cancelled" : g.result ? ` · ${outcome[g.result]}` : ""}</div>
        ${head}
      </div>
      <div class="modal-body">${body}</div>`;
  }

  /* Any element with data-game (schedule rows, the top strip, the hero) opens the game popup */
  const dlg = document.createElement("dialog");
  dlg.className = "modal";
  document.body.appendChild(dlg);
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest(".modal-close")) dlg.close(); });
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-game]");
    if (!btn) return;
    dlg.innerHTML = gameModal(T.schedule.find((g) => g.id === +btn.dataset.game));
    dlg.showModal();
  });

  /* a tie for a lead, by last name so it fits on a phone: captains first, players who share a last name grouped
     ("Stewart, D. & I. McMahon"), and "& 2 more" only past three names */
  const lastName = (n) => n.trim().split(/\s+/).pop();
  const shortName = (n) => (PLAYERS.filter((p) => lastName(p.name) === lastName(n)).length > 1 ? `${n.trim()[0]}.\u00a0${lastName(n)}` : lastName(n));
  const tied = (list) => {
    if (list.length === 1) return list[0].name;
    const names = [...list].sort((a, b) => !!b.captain - !!a.captain).map((p) => p.name);
    if (names.length > 3) return `${names.slice(0, 2).map(shortName).join(", ")} &\u00a0${names.length - 2}\u00a0more`;
    const groups = [];
    names.forEach((n) => { const g = groups.find(([l]) => l === lastName(n)); g ? g[1].push(n) : groups.push([lastName(n), [n]]); });
    const parts = groups.map(([l, ns]) => (ns.length > 1 ? `${ns.map((n) => `${n.trim()[0]}.`).join("\u00a0&\u00a0")}\u00a0${l}` : shortName(ns[0])));
    return groups.some(([, ns]) => ns.length > 1) ? parts.join(", ") : `${parts.slice(0, -1).join(", ")} & ${parts[parts.length - 1]}`;
  };
  function leaders() {
    const bestOf = (key) => Math.max(...PLAYERS.map((p) => p.totals[key] || 0), 0);
    /* categories nobody has yet stay off, and so does one where a crowd shares a single (a dozen athletes with one PR) */
    return STATS.filter(([key]) => bestOf(key) && !(bestOf(key) === 1 && PLAYERS.filter((p) => p.totals[key] === 1).length > 3)).slice(0, S.leaderCount || 3).map(([key, title]) => {
      const best = Math.max(...PLAYERS.map((p) => p.totals[key] || 0), 0);
      const top = PLAYERS.filter((p) => best && p.totals[key] === best);
      const shown = top.length ? tied(top) : "";
      return `<div class="card leader"><div class="big count">${best}</div><div><div class="cat">${title}</div><div class="who">${esc(shown) || "—"}</div></div></div>`;
    }).join("");
  }

  /* ---------- HOME ---------- */
  function home() {
    const prev = COMPETE ? null : played[played.length - 1];
    const lastYear = (T.past || [])[0];
    const row = (name, right, win, logo) => `
      <div class="sb-row ${win ? "win" : ""}">
        ${logo ? `<img src="${LOGO}" alt="">` : `<span class="dot">${esc(name[0])}</span>`}
        <span class="nm">${esc(name).replace(/\//g, "/<wbr>")}</span><span class="${typeof right === "number" ? "pts" : "rec"}">${right}</span>
      </div>`;

    /* today's game, if it streams: its Watch button goes in the hero whatever else is there */
    const todayStream = GAMES.concat(PRESEASON).find((g) => streams(g) && sameDay(g));
    /* the button names its game ("Watch live vs Winthrop"), since the hero above it is about another one */
    const watchBtn = (g, cls = "btn-primary") => (g && streams(g) ? `<a class="btn ${cls}" href="${esc(g.watch)}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span> ${watchVerb(g)} ${esc(`${vs(g)} ${stripWho(g)}`.trim())}</a>` : "");

    if (prev) {
      const headline = prev.headline ? esc(prev.headline) : {   // headline: a game's own, for a result the formula can't word
        W: `Falcons beat ${esc(prev.opponent)}${scored(prev) ? ` ${prev.us}–${prev.them}` : ""}, move to ${record}`,
        L: `Falcons fall to ${esc(prev.opponent)}${scored(prev) ? `, ${prev.them}–${prev.us}` : ""}`,
        T: `Falcons and ${esc(prev.opponent)} ${scored(prev) ? `skate to a ${prev.us}–${prev.them} tie` : "tie"}`
      }[prev.result];
      $("#hero-story").innerHTML = `
        <div class="eyebrow">Final · ${dateShort(prev.date)}</div>
        <h1>${keepDate(headline)}</h1>
        <p>${esc(prev.summary || `The Falcons are ${record} through ${plural(played.length, S.game)}.`)}</p>
        <div class="btn-row">
          ${watchBtn(todayStream)}
          <button class="btn ${todayStream ? "btn-ghost" : "btn-primary"}" data-game="${prev.id}">${todayStream ? `Last ${S.game} recap` : `${cap(S.game)} recap`}</button>
          ${todayStream ? "" : replayOf(prev) && !(clipOf(prev) && paid(replayOf(prev).url)) ? `<a class="btn btn-ghost" href="${esc(replayOf(prev).url)}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span> Replay</a>` : clipOf(prev) ? `<a class="btn btn-ghost" href="${esc(clipOf(prev).url)}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span> Highlights</a>` : `<a class="btn btn-ghost" href="#schedule">Full schedule</a>`}
        </div>`;
      /* a result posted before its score shows W / L in place of the points */
      const mark = (r) => ({ W: "W", L: "L", T: "T" }[r] || "");
      const dan = scored(prev) ? row(US, prev.us, prev.us >= prev.them, true) : row(US, mark(prev.result), prev.result !== "L", true);
      const opp = scored(prev) ? row(prev.opponent, prev.them, prev.them >= prev.us, false) : row(prev.opponent, mark({ W: "L", L: "W", T: "T" }[prev.result]), prev.result !== "W", false);
      $("#scoreboard").innerHTML = `
        <button class="card scoreboard" data-game="${prev.id}" aria-label="Last ${S.game} details">
          <div class="sb-top"><span>Final${scored(prev) ? "" : " · Score not posted"}</span><span>${prev.home ? "Home" : prev.neutral ? "Neutral site" : "Away"} · ${kind(prev)}</span></div>
          ${prev.home ? opp + dan : dan + opp}
          <div class="sb-foot"><span>${esc(prev.site || "")}</span><b>${cap(S.game)} details ›</b></div>
        </button>`;
    } else {
      /* before the first game: the season ahead, with the opener on the board */
      $("#hero-story").innerHTML = `
        <div class="eyebrow">${esc(S.season)} season${next ? ` · ${COMPETE && played.length ? "Next" : "Opens"} ${esc(dayOf(next, dateShort))}` : ""}</div>
        <h1>${keepDate(esc(T.heroTitle || `${SCHOOL.name} ${T.label}`))}</h1>
        <p>${esc(T.preview || "")}</p>
        <div class="btn-row">
          ${watchBtn(todayStream)}
          <a class="btn ${todayStream ? "btn-ghost" : "btn-primary"}" href="#schedule">Full schedule</a>
          <a class="btn btn-ghost" href="#stats">Meet the team</a>
        </div>`;
      if (next) {
        /* no numbers beside the names before a game (last season's record there read like a score): the countdown
           goes on the board instead, so the opener shows once at the top instead of three times */
        const dan = row(US, T.boardTag ? esc(T.boardTag) : "", false, true);
        const opp = row(who(next), "", false, false);
        $("#scoreboard").innerHTML = `
          <button class="card scoreboard spot-board" data-game="${next.id}" aria-label="${played.length ? `Next ${S.game}` : "Season opener"} details">
            <div class="sb-top"><span>${played.length ? `Next ${S.game}` : "Season opener"}</span><span>${esc(dayOf(next, dateShort))}</span></div>
            ${next.home ? opp + dan : dan + opp}
            ${startOf(next) ? `<div class="countdown sb-count" id="countdown"></div>` : ""}
            <div class="sb-foot"><span>${esc([next.site, startOf(next)].filter(Boolean).join(" · "))}</span><b>Details ›</b></div>
          </button>`;
      }
    }

    const n = withScore.length || 1;
    const live = (g) => !g.cancelled && !g.result && !g.place && new Date(g.date) > NOW - 3 * 36e5;
    const firstHome = GAMES.find((g) => g.home && live(g));
    const count = (f) => GAMES.filter((g) => !g.cancelled && f(g)).length;
    $("#scorestrip").innerHTML = !played.length && next && $("#countdown")   // the opener's countdown is already on the board
      ? tile([`${cap(S.games)} this winter`, count(() => true), `${count((g) => g.home)} at home · ${count((g) => !g.home)} away`]) +
        (firstHome ? tile([firstHome === next ? "Opener at home" : "Home opener", esc(dayOf(firstHome, (iso) => fmt(iso, { month: "short", day: "numeric" }))), `${vs(firstHome)} ${esc(stripWho(firstHome))}${startOf(firstHome) ? ` · ${esc(startOf(firstHome))}` : ""}`])
          : T.stripTile ? tile(T.stripTile) : "") +
        (lastYear ? tile(["Last winter", esc(lastYear.record), esc(finishLine(lastYear.finish) || lastYear.post || "")]) : "")
      : (COMPETE && played.length ? tile(["Latest", esc(played[played.length - 1].place), esc(who(played[played.length - 1]))])
        : played.length ? tile(["Record", record, `${T.noLeague ? esc(T.league || "") : `${LEAGUE} ${rec((g) => g.league)}`}${played.some((g) => g.home) && played.some((g) => !g.home) ? `${T.noLeague && !T.league ? "" : " · "}Home ${rec((g) => g.home)} · Away ${rec((g) => !g.home)}` : ""}`])
        : lastYear ? tile(["Last season", esc(lastYear.record), esc(finishLine(lastYear.finish) || lastYear.post || "")]) : "") +
      (next ? `<button class="card next-game" data-game="${next.id}">
        <div>
          <div class="k">${played.length ? `Next ${S.game}` : "Season opener"}</div>
          <h3>${vs(next)} ${esc(who(next)).replace(/\//g, "/<wbr>")}</h3>
          <div class="meta">${esc([dayOf(next, dateLong), startOf(next), next.site].filter(Boolean).join(" · "))}</div>
          ${streams(next) ? `<div class="meta live-on"><span aria-hidden="true">▶</span> ${wrapped(next) ? "Watch" : "Live"} on ${esc(watchBy(next))}</div>` : ""}
        </div>
        <div class="countdown" id="countdown"></div>
      </button>` : GAMES.length ? `<div class="card next-game"><div><div class="k">Regular season complete</div><h3>Final record ${record}</h3></div></div>` : "") +
      (withScore.length && !COMPETE ? tile([S.scoreWord, `${pf}–${pa}`, `${(pf / n).toFixed(1)} scored · ${(pa / n).toFixed(1)} allowed per ${S.game}`])
        : T.stripTile ? tile(T.stripTile) : "");

    if (next && startOf(next) && $("#countdown")) {   // (no countdown box when the big-game board already counts down to it)
      const tick = () => {
        const ms = Math.max(0, new Date(next.date) - new Date());
        const parts = [["Days", ms / 864e5], ["Hrs", (ms / 36e5) % 24], ["Min", (ms / 6e4) % 60]];
        $("#countdown").innerHTML = ms
          ? parts.map(([l, v]) => `<div><b>${String(Math.floor(v)).padStart(2, "0")}</b><span>${l}</span></div>`).join("")
          : `<div><b>${cap(S.game)} day</b><span>Go Falcons</span></div>`;
      };
      tick();
      setInterval(tick, 30000);
    }
  }

  /* ---------- SCHEDULE ---------- */
  function schedule() {
    const homeN = GAMES.filter((g) => g.home).length;
    $("#sched-tiles").innerHTML = (COMPETE ? [
      [cap(S.games), GAMES.length, `${GAMES.length - upcoming.filter((g) => !awaiting(g)).length} done · ${upcoming.filter((g) => !awaiting(g)).length} to go`],
      ...(T.schedTiles || []),
      ...(next ? [["Next", fmt(next.date, { month: "short", day: "numeric" }), esc(who(next))]] : [])
    ] : [
      ["Overall", record, played.length ? `Home ${rec((g) => g.home)} · Away ${rec((g) => !g.home)}` : `Opens ${next ? esc(dayOf(next, dateShort)) : "soon"}`],
      ...(T.noLeague ? [] : [[LEAGUE, rec((g) => g.league), `${GAMES.filter((g) => g.league).length} ${T.leagueShort ? "league" : "conference"} ${S.games}`]]),
      [cap(S.games), GAMES.length, `${homeN} home · ${GAMES.length - homeN} away${T.scheduleNote ? "" : ""}`],
      ...(played.length ? [[S.scoreWord, `${pf}–${pa}`, `${plural(played.length, S.game)} played${withScore.length < played.length ? ` · ${withScore.length} with a posted score` : ""}`]]
        : next ? [["Opener", fmt(next.date, { month: "short", day: "numeric" }), esc(`${vs(next)} ${who(next)}${startOf(next) ? ` · ${startOf(next)}` : ""}`.trim())]] : [])
    ]).map(tile).join("");
    $("#sched-tiles").hidden = !T.schedule.length;   // nothing to count until the schedule is posted
    const done = GAMES.filter((g) => g.result || g.place || g.cancelled || awaiting(g));
    const ahead = GAMES.filter((g) => !done.includes(g));
    $("#upcoming").innerHTML = ahead.length ? ahead.map(gameRow).join("") : `<div class="empty">${GAMES.length ? "Regular season complete." : esc(T.noScheduleNote || "The schedule hasn't been posted yet.")}</div>`;
    $("#results").innerHTML = [...done].reverse().map(gameRow).join("");
    $("#results").dataset.cap = "3";   // fx.js shows the latest three, then "Show all"
    hide($("#results"), !done.length);
    $("#preseason").innerHTML = PRESEASON.map(gameRow).join("");
    hide($("#preseason"), !PRESEASON.length);
    const note = $("#schedule-note");
    note.textContent = T.scheduleNote || "";
    note.hidden = !T.scheduleNote;
    standings();
  }

  /* Conference standings (js/standings.js, written by tools/standings.py): Danvers' division first */
  function standings() {
    const box = $("#standings"), sport = location.pathname.replace(/index\.html$/, "").split("/").filter(Boolean).pop();
    if (!box) return;
    const table = ((window.STANDINGS || {})[sport] || {})[teamKey];
    hide(box, !table);
    if (!table) return;
    const goals = sport === "hockey", dash = (r) => esc(r).replace(/-/g, "–");
    const named = table.groups.some((g) => g.name);
    box.innerHTML = `
      <thead><tr><th>Team</th><th>${LEAGUE}</th><th>Overall</th><th>${goals ? "GF" : "PPG"}</th><th>${goals ? "GA" : "Opp."}</th></tr></thead>
      <tbody>${table.groups.map((g) => `${named ? `<tr class="grp"><th colspan="5" scope="colgroup">${esc(g.name)} Division</th></tr>` : ""}${g.rows.map(([team, lg, all, f, a]) => `<tr class="${/Danvers/.test(team) ? "us" : ""}">
        <td>${esc(team)}</td><td>${dash(lg)}</td><td>${dash(all)}</td><td>${esc(f)}</td><td>${esc(a)}</td></tr>`).join("")}`).join("")}</tbody>`;
    $("#standings-asof").textContent = `As of ${table.asOf}`;
    $("#standings-note").textContent = LEAGUE === "NEC" ? "Conference records here can include tournament and non-league games between conference teams." : "";
  }

  /* ---------- TEAM ---------- */
  function team() {
    /* the coaches in one line under the Team tiles, as on the fall sites: "Head coach X (fourth season). Assistants: A, B (JV)." */
    const staff = T.staff || [], lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
    const headCoach = staff.find(([role]) => /^head/i.test(role));
    const helpers = staff.filter((x) => x !== headCoach).flatMap(([role, names, note]) => {
      const r = role.replace(/\s*coach(es)?$/i, "").trim(), what = /^assistant/i.test(r) || !r ? "" : /^jv$/i.test(r) ? "JV" : lower(r);
      const tag = [what, note && lower(note)].filter(Boolean).join(" · ");
      return names.split(/\s*(?:,|&|\band\b)\s*/).filter(Boolean).map((n) => `${n}${tag ? ` (${tag})` : ""}`);
    });
    const coachLine = [headCoach && `Head coach ${headCoach[1]}${headCoach[2] ? ` (${lower(headCoach[2])})` : ""}.`,
      helpers.length && `${helpers.length > 1 ? "Assistants" : "Assistant"}: ${helpers.join(", ")}.`].filter(Boolean).join(" ");
    const coachP = $("#coach-line");
    if (coachP) { coachP.textContent = coachLine; coachP.hidden = !coachLine; }
    $("#about").innerHTML = (T.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
    hide($("#about"), !(T.about || []).length);

    /* ---------- the season in numbers, as on the fall sites' Player Stats page ---------- */
    const apDay = (iso) => { const d = new Date(iso); return `${["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."][d.getMonth()]} ${d.getDate()}`; };
    const lastIn = (list) => (list.length ? apDay(list[list.length - 1].date) : "");
    const counted = MEET ? MEETS : played.filter((g) => g.stats);
    /* the team's numbers cover every game played; a line under the tiles says so when the players' numbers don't yet */
    const done = GAMES.filter((g) => played.includes(g) || counted.includes(g))
      .filter((g, i, all) => !MEET || all.findIndex((x) => x.date === g.date && x.site === g.site) === i);   // a tri-meet's two scores are one meet
    const asOf = T.statsAsOf || (counted.length ? `Through ${plural(done.length, S.game)} (${lastIn(done)})` : "");
    const gap = counted.length && counted.length < done.length
      ? `${MEET ? "Individual results are" : "Player scoring is"} on file for ${counted.length} of ${plural(done.length, S.game)} so far.` : "";
    $("#stats-asof").textContent = asOf;
    $("#stats-asof").hidden = !asOf;
    const tiles = $("#team-tiles");
    if (tiles) {
      const n = withScore.length, diff = pf - pa;
      const rows = MEETS.flatMap((g) => g.results);
      const athletes = new Set(rows.flatMap(([, who]) => String(who).split(/\s*,\s*/)));
      const recTile = ["Record", record, T.noLeague ? plural(played.length, S.game) : `${LEAGUE} ${rec((g) => g.league)}`];
      tiles.innerHTML = (MEET ? [
        recTile,
        ["Event wins", rows.filter(([e, , pl]) => varsity(e) && placeNo(pl) === 1).length, `in ${plural(MEETS.length, S.game)}${rows.some(([e]) => /relay/i.test(e)) ? ", relays included" : ""}`],
        ["Top-3 finishes", rows.filter(([e, , pl]) => varsity(e) && placeNo(pl) && placeNo(pl) <= 3).length, rows.some(([e]) => !varsity(e)) ? "varsity 1st, 2nd and 3rd places" : "1st, 2nd and 3rd places"],
        rows.some((r) => r[4]) ? ["Personal bests", rows.filter((r) => /^P[RB]$/i.test(r[4] || "")).length, "personal records set"] : ["Athletes", athletes.size, "with a posted result"]
      ] : n ? [
        recTile,
        [`${S.scoreWord} per ${S.game}`, (pf / n).toFixed(1), `${pf} in ${plural(n, S.game)}`],
        ["Allowed per " + S.game, (pa / n).toFixed(1), `${pa} allowed`],
        ["Average margin", (diff > 0 ? "+" : diff < 0 ? "−" : "") + Math.abs(diff / n).toFixed(1), `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${Math.abs(diff)} for the season`]
      ] : []).map(tile).join("");
      const note = $("#stats-note");
      if (note) { note.textContent = T.statsNote || gap; note.hidden = !note.textContent; }
      hide(tiles, !tiles.innerHTML);
    }
    $("#leaders").innerHTML = hasStats ? leaders() : "";
    hide($("#leaders"), !hasStats);

    /* ---------- the chart: each player's numbers as a bar, split in two like the fall sites' scoring chart ---------- */
    const chart = $("#chart");
    if (chart) {
      const has = (k) => STATS.some(([key]) => key === k);
      const v = (p, k) => p.totals[k] || 0;
      const gp = (p) => Object.keys(p.games).length || 1;
      const spec = MEET ? { title: "Top-3 finishes", pill: "Wins + 2nd and 3rd places", parts: [["Event wins", (p) => v(p, "wins")], ["2nd or 3rd", (p) => v(p, "top3") - v(p, "wins")]], total: (p) => v(p, "top3"), small: (p) => (v(p, "wins") ? plural(v(p, "wins"), "win") : ""), empty: "No top-3 finishes yet." }
        : has("pts") ? { title: "Scoring", pill: "Points per player", parts: [["From 3-pointers", (p) => 3 * v(p, "tpm")], ["2-pointers and free throws", (p) => v(p, "pts") - 3 * v(p, "tpm")]], total: (p) => v(p, "pts"), small: (p) => `${(v(p, "pts") / gp(p)).toFixed(1)} per ${S.game}`, empty: "No points on file yet." }
        : has("g") ? { title: "Scoring", pill: "Goals + assists = points", parts: [["Goals", (p) => v(p, "g")], ["Assists", (p) => v(p, "a")]], total: (p) => v(p, "g") + v(p, "a"), small: (p) => `${v(p, "g")} G · ${v(p, "a")} A`, empty: "No goals or assists on file yet; they'll be added once box scores are posted." }
        : has("w") ? { title: "Wins", pill: "Pins and other wins", parts: [["Pins", (p) => v(p, "pin")], ["Other wins", (p) => Math.max(0, v(p, "w") - v(p, "pin"))]], total: (p) => v(p, "w"), small: (p) => plural(v(p, "pin"), "pin"), empty: "No individual wins on file yet." }
        : null;
      /* a split nobody has a number for yet (pins aren't on file) leaves the chart one color */
      if (spec && !PLAYERS.some((p) => spec.parts[0][1](p) > 0)) { spec.parts = [[spec.title, spec.total]]; spec.small = () => ""; spec.pill = `${cap(S.players)} with a ${spec.title.toLowerCase().replace(/s$/, "")}`; }
      const list = spec ? PLAYERS.filter((p) => spec.total(p) > 0).sort((a, b) => spec.total(b) - spec.total(a) || spec.parts[0][1](b) - spec.parts[0][1](a)) : [];
      const max = Math.max(1, ...list.map(spec ? spec.total : () => 0));
      if (spec) {
        $("#chart-title").textContent = spec.title;
        $("#chart-pill").textContent = spec.pill;
        chart.innerHTML = list.length ? `
          <div class="legend-row">${spec.parts.map(([label], i) => `<span><i class="${i ? "s4" : "s2"}"></i>${esc(label)}</span>`).join("")}</div>
          ${list.map((p) => `<div class="bar-row">
            <div class="nm">${esc(p.name)}<small>${esc([p.pos.join(" / "), p.grade].filter(Boolean).join(" · "))}</small></div>
            <div class="bar-track"><div class="bar-fill" style="--w:${(spec.total(p) / max * 100).toFixed(1)}%">
              ${spec.parts.map(([label, f], i) => (f(p) > 0 ? `<span class="${i ? "s4" : "s2"}" style="flex:${f(p)}" title="${esc(`${label}: ${f(p)}`)}">${f(p)}</span>` : "")).join("")}
            </div></div>
            <div class="tot">${spec.total(p)}<small>${esc(spec.small(p))}</small></div>
          </div>`).join("")}` : `<div class="empty">${esc(spec.empty)}</div>`;
      }
      hide(chart, !spec || !(played.length || MEETS.length));
    }
    SHEET.show();
    BOX.show();

    /* a table of last winter's scorers who are back: players with last: { g, a, rows } */
    const lastPts = (p) => p.last.pts ?? p.last.g + p.last.a;   // pts: a point that isn't known to be a goal or an assist
    const back = PLAYERS.filter((p) => p.last && (p.last.g != null || p.last.pts)).sort((x, y) => lastPts(y) - lastPts(x) || (y.last.g || 0) - (x.last.g || 0));
    if (back.length > 1 && !$("#returners")) {
      $("#filters").insertAdjacentHTML("beforebegin", `<div class="returning" id="returners">
        <h3 class="keys-h">Back from last winter</h3>
        <div class="card table-scroll"><table class="records back"><thead><tr><th>Player</th><th>Goals</th><th>Assists</th><th>Points</th><th>Best game</th></tr></thead>
          <tbody>${back.map((p) => { const top = p.last.rows.find(([, text]) => /2 goals|hat trick|2 assists/.test(text)) || p.last.rows[p.last.rows.length - 1]; return `<tr><td><b>${esc(p.name)}</b>${p.grade ? ` <small>${esc(p.grade)}</small>` : ""}</td><td class="yr">${p.last.g ?? "–"}</td><td class="yr">${p.last.a ?? "–"}</td><td class="yr">${lastPts(p)}</td><td>${esc(top[1].split(" · ")[0])} vs ${esc(top[0])}</td></tr>`; }).join("")}</tbody></table></div>
        ${T.returnersNote ? `<p class="sub fine">${esc(T.returnersNote)}</p>` : ""}</div>`);
    }

    /* until this winter's roster is out, last winter's returning standouts: returning: [{ name, grade, note }] */
    if ((T.returning || []).length && !$("#returning")) {
      $("#filters").insertAdjacentHTML("beforebegin", `<div class="returning" id="returning">
        <h3 class="keys-h">${esc(T.returningTitle || "Returning players to watch")}</h3>
        <div class="grid g3">${T.returning.map((p) => `
          <article class="card kp"><h4>${esc(p.name)}${p.grade ? ` <span>${esc(p.grade)}</span>` : ""}</h4><p>${esc(p.note)}</p></article>`).join("")}</div>
        ${T.returningNote ? `<p class="sub fine">${esc(T.returningNote)}</p>` : ""}</div>`);
    }

    const box = $("#players");
    if (!PLAYERS.length) {
      box.innerHTML = `<div class="empty card" style="grid-column:1/-1">${esc(T.rosterNote || "The roster will be posted once the team is set.")}</div>`;
      $("#filters").hidden = true;
      return;
    }
    /* filter chips, as on the fall sites: position groups (SPORT.groups: { "Guards": ["PG", "SG", "G"], ... }, or each
       position on the roster when it's a word, not a weight class), then Captains */
    const GROUPS = S.groups || null;
    const groupOf = (p) => (GROUPS ? Object.keys(GROUPS).filter((grp) => p.pos.some((x) => GROUPS[grp].includes(x))) : p.pos.filter((x) => !/^\d/.test(x)));
    const counts = {};
    PLAYERS.forEach((p) => groupOf(p).forEach((grp) => { counts[grp] = (counts[grp] || 0) + 1; }));
    const order = GROUPS ? Object.keys(GROUPS).filter((grp) => counts[grp]) : Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    const chips = [...(order.length > 1 ? order : []), ...(PLAYERS.some((p) => p.captain) ? ["Captains"] : [])];
    let q = "", active = "All";
    /* the chips sit in one row that swipes sideways on a phone, so the roster still starts on the first screen */
    $("#filters").innerHTML = (chips.length ? `<div class="chip-row ${chips.length < 6 ? "fold" : ""}">${["All", ...chips].map((grp) => `<button class="chip" aria-pressed="${grp === "All"}" data-group="${esc(grp)}">${esc(grp)}</button>`).join("")}</div>` : "")
      + `<input class="search" type="search" placeholder="Search ${esc(S.players)}…" aria-label="Search ${esc(S.players)}">`;
    const gamesOf = (p) => Math.max(Object.keys(p.games).length, SHEET.gp(p.name));
    const boxes = (p) => [
      ...(MEET && p.log.length ? [[cap(p.log.length === 1 ? S.game : S.games), p.log.length]] : !MEET && S.gamesBox !== false && gamesOf(p) ? [[cap(gamesOf(p) === 1 ? S.game : S.games), gamesOf(p)]] : []),
      ...STATS.filter(([key]) => p.totals[key]).map(([key, title, one, short]) => [short || (p.totals[key] === 1 && one ? cap(one) : title), p.totals[key]])
    ].slice(0, 5);   // one row of boxes, as on the fall cards; every number is still in the game-by-game log
    const meetLine = (rows) => rows.map(([event, , place, mark, flag]) =>   // a mark ("41-06.50 PR") never splits across lines
      `${esc(event)}: ${[esc(place), mark ? `<span class="nw">${esc([mark, flag].filter(Boolean).join(" "))}</span>` : ""].filter(Boolean).join(" · ")}`).join("<br>");
    const draw = () => {
      const list = PLAYERS.filter((p) => p.name.toLowerCase().includes(q) &&
        (active === "All" || (active === "Captains" ? p.captain : groupOf(p).includes(active))));
      const whole = (s) => String(s).replace(/\d+(?:–\d+)+/g, '<span class="nw">$&</span>');   // a record or score ("5–0") never splits across lines
      /* once some players have numbers, the rest are short rows under them instead of cards with nothing in them */
      const full = (p) => boxes(p).length || (p.lines || []).length || p.log.length || p.last;
      const rest = PLAYERS.some(full) ? list.filter((p) => !full(p)) : [];
      box.innerHTML = list.length ? list.filter((p) => !rest.includes(p)).map((p) => `
        <article class="card player">
          <div class="player-top">
            <div class="jersey ${p.num == null ? "unknown" : ""}">${p.num ?? esc(initials(p.name))}</div>
            <div>
              <h3>${esc(p.name)}</h3>
              <div class="posline">
                ${p.pos.map((x) => `<span class="pos">${esc(x)}</span>`).join("")}
                ${p.grade ? `<span>${esc(p.grade)}</span>` : ""}
                ${p.captain ? `<span class="cap">CAPTAIN</span>` : ""}
              </div>
            </div>
          </div>
          ${boxes(p).length ? `<div class="player-stats">${boxes(p).map(([k, n]) => `<div><b>${n}</b><span>${esc(k)}</span></div>`).join("")}</div>` : ""}
          ${(p.lines || []).length ? `<div class="player-log">
            ${p.lines.map(([label, text]) => `<div class="row"><span class="opp">${esc(label)}</span><span>${whole(esc(text))}</span></div>`).join("")}
          </div>` : p.log.length ? `<div class="player-log">
            ${p.log.map(([g, rows]) => `<div class="row"><span class="opp">${vs(g)} ${esc(who(g))}</span><span>${whole(meetLine(rows))}</span></div>`).join("")}
          </div>` : played.some((g) => p.games[g.id]) ? `<div class="player-log">
            ${SHEET.line(p.name) ? `<div class="row"><span class="opp">Season shooting</span><span>${whole(SHEET.line(p.name))}</span></div>` : ""}
            ${played.filter((g) => p.games[g.id]).map((g) =>
              `<div class="row"><span class="opp">${vs(g)} ${esc(g.opponent)}</span><span>${esc(logLine(p.games[g.id]))}${BOX.line(g, p.name) ? `<small class="shoot">${whole(BOX.line(g, p.name))}</small>` : ""}</span></div>`).join("")}
          </div>` : S.logNote && boxes(p).length ? `<div class="player-log"><div class="row"><span class="note">${esc(S.logNote)}</span></div></div>` : ""}
          ${p.last ? `<div class="player-log last"><h4>${esc(p.last.title || "Last winter")}</h4>
            ${p.last.rows.map(([label, text]) => `<div class="row"><span class="opp">${esc(label).replace(/\//g, "/<wbr>")}</span><span>${whole(esc(text))}</span></div>`).join("")}
          </div>` : ""}
        </article>`).join("") + (rest.length ? `<div class="also" data-count="${rest.length}">
          <h3 class="keys-h">${list.length > rest.length ? "Also on the roster" : "On the roster"}</h3>
          <ul>${rest.map((p) => `<li class="card">${p.num == null ? "" : `<b class="n">${p.num}</b>`}<span class="who">${esc(p.name)}</span><span class="meta">${[...p.pos, p.grade, p.captain ? "Captain" : ""].filter(Boolean).map(esc).join(" · ")}</span></li>`).join("")}</ul></div>` : "")
        : `<div class="empty card" style="grid-column:1/-1">No ${esc(S.players)} match.</div>`;
    };
    $("#filters").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      active = chip.dataset.group;
      $$("#filters .chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
      const row = chip.parentElement, inset = 16;   // bring the chosen chip fully into view, clear of the faded edge
      if (row.scrollWidth > row.clientWidth) {
        const l = chip.offsetLeft - row.offsetLeft, r = l + chip.offsetWidth;
        if (l - inset < row.scrollLeft) row.scrollTo({ left: l - inset, behavior: "smooth" });
        else if (r + inset + 28 > row.scrollLeft + row.clientWidth) row.scrollTo({ left: r + inset + 28 - row.clientWidth, behavior: "smooth" });
      }
      draw();
    });
    $("#filters").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
    draw();
    if (T.rosterMore && !$("#roster-more")) box.insertAdjacentHTML("afterend", `<p class="sub fine" id="roster-more">${esc(T.rosterMore)}</p>`);
  }

  /* ---------- PAST SEASONS: the last few winters, game by game ----------
     a past game: [date, home (1/0), opponent, type, result, us, them, note, recap]
       recap (optional): a short game story, shown when the row is opened
     a season can also carry keyPlayers: [{ name, grade, note }], the standouts of that winter */
  function seasons() {
    const past = T.past || [];
    const chapter = $("#seasons");
    if (!past.length) { chapter.hidden = true; return; }
    let active = 0;
    $("#season-tabs").innerHTML = past.map((s, i) => `<button class="chip" role="tab" aria-selected="${!i}" data-i="${i}">${esc(s.season)}</button>`).join("");
    /* the same table as the fall sites' Game by Game (js/pastgames.js): league games carry no tag there,
       so only tournament and state games are tagged here */
    const MON = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
    const DAY = ["Sun.", "Mon.", "Tue.", "Wed.", "Thu.", "Fri.", "Sat."];
    const when = (iso) => { if (!/^\d{4}-\d\d-\d\d$/.test(iso)) return /^\d{4}-\d\d$/.test(iso) ? MON[+iso.slice(5) - 1] : "—";   // only the month is on file, or no date at all
      const d = new Date(`${iso}T12:00`); return `<span class="pg-dow">${DAY[d.getDay()]} </span>${MON[d.getMonth()]} ${d.getDate()}`; };
    let storyN = 0;
    const pastRow = ([date, isHome, opp, type, result, us, them, note, recap]) => {
      const sid = recap ? `pg-story-${++storyN}` : "";
      const res = ["W", "L", "T"].includes(result) ? `<b class="pg-res pg-${result.toLowerCase()}">${result}</b>${us == null ? ' <span class="sub fine">no score</span>' : ` ${us}–${them}`}`
        : result ? `<b class="pg-res">${esc(result)}</b>${us != null ? ` ${esc(us)}` : ""}`   // a placing, with its score
        : '<span class="pg-none">—</span>';
      const tag = type && !/^(NEC|Non-league|League)$/i.test(type) ? type : "";
      return `<tr>
        <td>${when(date)}</td>
        <td>${res}</td>
        <td>${COMPETE || isHome == null ? "" : `<span class="pg-va">${isHome ? "vs" : "at"}</span> `}${esc(opp)}${tag ? ` <span class="pg-tag">${esc(tag)}</span>` : ""}${note && note.toLowerCase() !== String(type || "").toLowerCase() ? `<span class="pg-note">${esc(note)}</span>` : ""}${recap ? `<button class="pg-story-btn" type="button" aria-expanded="false" aria-controls="${sid}">Game story</button>` : ""}</td>
      </tr>${recap ? `<tr class="pg-story" id="${sid}" hidden><td colspan="3"><p>${esc(recap)}</p></td></tr>` : ""}`;
    };
    /* "Division 3 quarterfinals as the No. 8 seed: beat …" → the round in big type, the seed and scores under it */
    const postTile = (post) => {
      const [, round, seed, rest] = post.match(/^(.*?)(?: as the (No\. \d+ seed))?: (.+)$/) || [];
      return ["Postseason", `<span class="words">${esc(round || post)}</span>`, round ? esc(seed ? `${seed}: ${rest}` : rest[0].toUpperCase() + rest.slice(1)) : "MIAA state tournament"];
    };
    const draw = () => {
      const s = past[active];
      const games = s.games || [];
      const done = games.filter((g) => ["W", "L", "T"].includes(g[4]) && g[5] != null);
      const us = +done.reduce((n, g) => n + g[5], 0).toFixed(2), them = +done.reduce((n, g) => n + g[6], 0).toFixed(2);
      const whole = done.length === (String(s.record || "").match(/\d+/g) || []).reduce((n, x) => n + +x, 0);   // false when some of the season's games aren't listed
      $("#season-tiles").innerHTML = (s.tiles ? s.tiles.map(([k, v, d]) => [esc(k), /^[A-Za-z][A-Za-z ]{5,}$/.test(v) ? `<span class="words">${esc(v)}</span>` : esc(v), esc(d || "")]) : [
        ["Record", esc(s.record), esc(s.coach ? `Coach ${s.coach}` : "")],
        ...(s.finish ? [["Conference", finishOf(s.finish)[0].length > 5 ? `<span class="words">${esc(finishOf(s.finish)[0])}</span>` : esc(finishOf(s.finish)[0]), esc(finishOf(s.finish)[1] || T.league || SCHOOL.conference)]] : []),
        ...(s.post ? [postTile(s.post)] : []),
        ...(done.length ? [[S.scoreWord, `${us}–${them}`, `${(us / done.length).toFixed(1)} scored · ${(them / done.length).toFixed(1)} allowed per ${whole ? "" : "listed "}${S.game}`]] : [])
      ]).map(tile).join("");
      $("#season-honors").innerHTML = [
        s.captains && ["Captains", s.captains], s.allLeague && ["All-conference", s.allLeague], s.allStars && ["NEC All-Stars", s.allStars], s.awards && ["Awards", s.awards], s.roster && [s.rosterTitle || "Team", s.roster]
      ].filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
      $("#season-honors").hidden = !$("#season-honors").innerHTML;
      let keys = $("#season-keys");
      if (!keys) { $("#season-honors").insertAdjacentHTML("afterend", '<div class="season-keys" id="season-keys"></div>'); keys = $("#season-keys"); }
      keys.innerHTML = (s.keyPlayers || []).length ? `<h3 class="keys-h">Key players</h3><div class="grid g3">${s.keyPlayers.map((p) => `
        <article class="card kp"><h4>${esc(p.name)}${p.grade ? ` <span>${esc(p.grade)}</span>` : ""}</h4><p>${esc(p.note)}</p></article>`).join("")}</div>` : "";
      keys.hidden = !(s.keyPlayers || []).length;
      /* when the rows and the record don't add up, say why: cancelled games, meets scored as placings, games with no score */
      const other = games.filter((g) => !["W", "L", "T"].includes(g[4]));
      const cx = other.filter((g) => !g[4] && /cancel/i.test(g[7] || "")).length, placed = other.filter((g) => g[4]).length;
      const why = [cx && `${cx} cancelled`, placed && plural(placed, "team placing"), other.length - cx - placed && `${other.length - cx - placed} without a score`].filter(Boolean).join(" · ");
      $("#season-sum").innerHTML = games.length ? `<b>${esc(s.season)}</b> · ${plural(games.length, S.game)} on file${s.record ? S.game === "meet" ? ` · ${esc(s.record)} in duals` : ` · ${whole || !/^\d+–\d+/.test(s.record) ? "results" : "season record"} ${esc(s.record)}` : ""}${why ? ` · ${why}` : ""}` : "";   // a meet's record counts duals, and one meet can hold several
      $("#season-sum").hidden = !games.length;
      $("#season-games").innerHTML = games.length ? games.map(pastRow).join("") : `<tr><td colspan="3" class="pg-none">${esc(s.gamesNote || "Game-by-game results for this season aren't on file.")}</td></tr>`;
      /* results (optional): a season's state meets, athlete by athlete —
         [{ meet, date, team, rows: [[event, athlete, place, mark]] }]
         head: other column names (wrestling: Weight, Wrestler, Place, Note); notes: true when the last column is text */
      const tied = (s) => esc(s).replace(/\(?T-\d+\w*\)?/g, '<span style="white-space:nowrap">$&</span>');   // a tie mark ("T-14th") stays on one line
      let res = $("#season-results");
      if (!res) { $("#season-table").insertAdjacentHTML("afterend", '<div class="season-results" id="season-results"></div>'); res = $("#season-results"); }
      res.innerHTML = (s.results || []).map((m) => `
        <h3 class="keys-h">${esc(m.meet)}${m.date ? ` <span>${esc(m.date)}</span>` : ""}</h3>
        ${m.team ? `<p class="sub fine">${esc(m.team)}</p>` : ""}
        <div class="card table-scroll"><table class="records results${m.notes ? " with-notes" : ""}">
          <thead><tr>${(m.head || ["Event", "Athlete", "Place", S.markTitle || "Mark"]).map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${m.rows.map(([e, a, p, mk]) => `<tr><td>${esc(e)}</td><td>${esc(a)}</td><td class="yr">${tied(p)}</td><td class="${m.notes ? "res-note" : "yr"}">${tied(mk)}</td></tr>`).join("")}</tbody>
        </table></div>`).join("");
      res.hidden = !(s.results || []).length;
      $("#season-note").textContent = s.note || "";
      $("#season-note").hidden = !s.note;
      $("#season-photo").innerHTML = s.photo ? `<img src="${esc(s.photo.src)}" alt="${esc(s.photo.caption)}" loading="lazy"><figcaption>${esc(s.photo.caption)}</figcaption>` : "";
      $("#season-photo").hidden = !s.photo;
    };
    $("#season-games").addEventListener("click", (e) => {
      const btn = e.target.closest(".pg-story-btn");
      if (!btn) return;
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
    });
    $("#season-tabs").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      active = +chip.dataset.i;
      $$("#season-tabs .chip").forEach((c) => c.setAttribute("aria-selected", c === chip));
      draw();
      fitTiles();
    });
    draw();
  }

  /* ---------- HISTORY ---------- */
  const SEASONS = (T.seasons || []).map(([year, w, l, t, coach, finish, post]) => ({ year, w, l, t: t || 0, coach, finish, post }));
  const pct = (s) => (s.w + s.t / 2) / ((s.w + s.l + s.t) || 1);
  const TITLES = T.necTitles || [];
  const isTitle = (s) => TITLES.includes(s.year);
  const hwlt = (w, l, t) => `${w}–${l}${(TIES && SEASONS.some((s) => s.t)) || t ? `–${t}` : ""}`;   // history shows ties only for a team that has had one

  function winChart(data) {
    const W = 900, H = 290, L = 34, R = 18, T0 = 24, B = 36;
    const top = Math.max(10, Math.ceil(Math.max(...data.map((s) => s.w)) / 5) * 5);
    const x = (i) => L + i * (W - L - R) / (data.length - 1);
    const y = (w) => T0 + (1 - w / top) * (H - T0 - B);
    const pts = data.map((s, i) => [x(i), y(s.w)]);
    const path = pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`).join(" ");
    const grid = []; for (let v = 0; v <= top; v += 5) grid.push(v);
    return `
      <div class="key"><span><i></i>Wins per season</span>${data.some(isTitle) ? `<span><i class="t"></i>${esc(T.titleYear || "NEC title year")}</span>` : ""}</div>
      <div class="table-scroll"><svg viewBox="0 0 ${W} ${H}" style="min-width:720px" role="img" aria-label="Wins per season, ${data[0].year} to ${data[data.length - 1].year}">
        ${grid.map((v) => `<line class="gridl" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 10}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("")}
        <path class="area" d="${path} L${x(data.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z"/>
        <path class="ln" pathLength="1" d="${path}"/>
        ${data.map((s, i) => `
          <circle class="pt ${isTitle(s) ? "title" : ""}" cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="${isTitle(s) ? 5.5 : 3.5}"><title>${span(s.year)}: ${hwlt(s.w, s.l, s.t)}${s.finish ? " · " + esc(s.finish) : ""}${s.post ? " · " + esc(s.post) : ""}</title></circle>
          ${s.year % 5 === 0 || data.length <= 10 ? `<text x="${pts[i][0].toFixed(1)}" y="${H - 10}" text-anchor="middle">${s.year}</text>` : ""}`).join("")}
      </svg></div>`;
  }

  function history() {
    const chapter = $("#history");
    const full = SEASONS.filter((s) => s.w != null);
    if (!SEASONS.length && !(T.banners || []).length && !(T.milestones || []).length) { chapter.hidden = true; return; }

    $("#banners").innerHTML = (T.banners || []).map((b) => `<div class="banner"><img src="${LOGO}" alt=""><div class="y">${b.year}</div><div class="l">${esc(b.label)}</div></div>`).join("");
    $("#banners").hidden = !(T.banners || []).length;
    $("#nec-titles").innerHTML = TITLES.length ? `
      <div><div class="big count">${TITLES.length}</div><div class="cat">${esc(T.titlesLabel || "Northeastern Conference titles")}</div></div>
      <div class="years">${TITLES.map((yr) => `<span>${yr}</span>`).join("")}</div>` : "";
    $("#nec-titles").hidden = !TITLES.length;
    $("#history-note").textContent = T.historyNote || "";
    const noBanners = !(T.banners || []).length && !TITLES.length;   // the note sits with the banners, so move it under the records table
    if ((T.recordsNote || (noBanners && T.historyNote)) && $("#records-note"))
      $("#records-note").textContent = [noBanners ? T.historyNote : "", T.recordsNote || ""].filter(Boolean).join(" ");
    if (T.honorsNote && $("#honors-note")) $("#honors-note").textContent = T.honorsNote;
    hide($("#banners"), !(T.banners || []).length && !TITLES.length);

    const chartData = full.filter((s) => s.w + s.l + s.t > 0).reverse();
    if (chartData.length > 2) {
      $("#chart-span").textContent = `${span(chartData[0].year)} to ${span(chartData[chartData.length - 1].year)}`;
      $("#win-chart").innerHTML = winChart(chartData);
    }
    hide($("#win-chart"), chartData.length <= 2);

    if (full.length) {
      const sum = (k) => full.reduce((n, s) => n + s[k], 0);
      const best = [...full].sort((a, b) => pct(b) - pct(a) || b.w - a.w)[0];
      $("#history-tiles").innerHTML = [
        ...(TITLES.length ? [[T.titlesShort || "NEC titles", TITLES.length, TITLES.length === 1 ? `Won in ${TITLES[0]}` : `First in ${TITLES[0]} · latest in ${TITLES[TITLES.length - 1]}`]] : []),
        ["Record on file", hwlt(sum("w"), sum("l"), sum("t")), `${full.length} seasons ${T.seasonsLabel || "on record"}`],
        ["Best season", hwlt(best.w, best.l, best.t), `${span(best.year)}${best.coach ? " · " + esc(best.coach) : ""}`],
        ...(T.historyTile ? [T.historyTile] : [])
      ].map(tile).join("");
    }
    if (!full.length && T.historyTiles) $("#history-tiles").innerHTML = T.historyTiles.map(([k, v, d]) => tile([esc(k), esc(v), esc(d || "")])).join("");
    hide($("#history-tiles"), !full.length && !T.historyTiles);

    $("#legends").innerHTML = (T.legends || []).map((p, i) => `
      <article class="card legend">
        <div class="top">
          <div><h3>${esc(p.name)}</h3><div class="role">${esc(p.role)}</div></div>
          <div class="rank">${i + 1}</div>
        </div>
        <div class="body">
          <p>${esc(p.bio)}</p>
          <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>
      </article>`).join("");
    hide($("#legends"), !(T.legends || []).length);
    $("#legends-sub").textContent = T.legendsNote || "";

    $("#champions").innerHTML = (T.champions || []).map(([year, name, what]) => `<tr><td class="yr">${esc(year)}</td><td><b>${esc(name)}</b></td><td>${esc(what)}</td></tr>`).join("");
    hide($("#champions"), !(T.champions || []).length);

    /* a record book: a card per event, its top five showing ("Show all" for the rest), or, for a long book in "pick"
       mode, a row of event buttons and one event's whole list at a time */
    const RB = window.RB_MODE || "fold", TOP = 5;   // every event as a card, its top five showing (the site owner's pick, Nov. 30, 2026)
    /* a hand-timed mark ("6.5h"): the h is spelled out for screen readers, so it isn't read as hours */
    const mark = (num) => (/^[\d:.]+h$/.test(num) ? `${esc(num.slice(0, -1))}<abbr title="hand-timed">h</abbr><span class="vh"> hand-timed</span>` : esc(num));
    const entry = ([name, num, when], i) => `<li${RB === "fold" && i >= TOP ? ' class="rb-more" hidden' : ""}><b>${mark(num)}</b><span>${esc(name)}${when ? `<small>${esc(when)}</small>` : ""}</span></li>`;
    const card = ([cat, rows], i, pick, first = 0) => `
        <div class="card book"${pick ? ` data-i="${i}"${i !== first ? " hidden" : ""}` : ""}><div class="k">${esc(cat)}</div><ol>${rows.map(entry).join("")}</ol>${
          !pick && RB === "fold" && rows.length > TOP ? `<button type="button" class="rb-all" aria-expanded="false">Show all ${rows.length}</button>` : ""}</div>`;
    const book = (title, lists) => {
      const ents = Object.entries(lists), pick = RB === "pick" && ents.length > 3;
      const first = Math.max(0, ents.findIndex(([cat]) => /^55 meters$/i.test(cat)));   // open on the event most runners know
      return `<h3 class="book-head">${title}</h3>` + (pick
        ? `<div class="filters book-pick" role="tablist" aria-label="Choose an event">${ents.map(([cat], i) => `<button type="button" class="chip" role="tab" aria-selected="${i === first}" data-i="${i}">${esc(cat)}</button>`).join("")}</div>
           <div class="book-one">${ents.map((e, i) => card(e, i, true, first)).join("")}</div>`
        : `<div class="grid g4">${ents.map((e, i) => card(e, i, false)).join("")}</div>`);
    };
    $("#record-book").innerHTML = T.records ? Object.entries(T.records).map(([title, lists]) => book(esc(title), lists)).join("") : "";
    /* the open event's button in view in a row that scrolls */
    const seat = () => $$("#record-book .book-pick").forEach((w) => {
      const on = w.querySelector('[aria-selected="true"]');
      if (!on || w.scrollWidth <= w.clientWidth + 2) return;
      const r = on.getBoundingClientRect(), wr = w.getBoundingClientRect();
      if (r.left >= wr.left && r.right <= wr.right - 28) return;   // already fully in view
      w.scrollLeft += r.left - wr.left - 16;   // the page's own 16px inset
    });
    seat();
    document.fonts?.ready.then(seat);   // button widths change once the fonts arrive
    addEventListener("load", seat, { once: true });
    $("#record-book").addEventListener("click", (e) => {
      const all = e.target.closest(".rb-all");
      if (all) { all.closest(".book").querySelectorAll(".rb-more").forEach((li) => { li.hidden = false; }); all.remove(); return; }
      const chip = e.target.closest(".book-pick .chip");
      if (!chip) return;
      const wrap = chip.closest(".book-pick");
      wrap.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-selected", String(c === chip)));
      wrap.nextElementSibling.querySelectorAll(".book").forEach((c) => { c.hidden = c.dataset.i !== chip.dataset.i; });
    });
    hide($("#record-book"), !T.records);
    if (T.links?.recordBook) $("#record-book-link").href = T.links.recordBook; else $("#record-book-link").hidden = true;

    const SHOWN = 15;
    $("#records").innerHTML = SEASONS.map((s, i) => `<tr${i >= SHOWN ? ' class="older" hidden' : ""}>
        <td class="yr">${esc(span(s.year))}</td>
        <td class="rec">${s.w == null ? "–" : hwlt(s.w, s.l, s.t)}</td>
        <td>${s.w == null ? "" : `<div class="bar" title="${(pct(s) * 100).toFixed(0)}%${TIES ? " (ties count as half a win)" : ""}"><i style="width:${pct(s) * 100}%"></i></div>`}</td>
        <td>${esc(s.coach || "")}</td>
        <td>${/Champ/i.test(s.finish || "") ? `<span class="note-pill">${esc(s.finish)}</span>` : esc(s.finish || "")}</td>
        <td class="post">${whole(s.post)}</td>
      </tr>`).join("");
    hide($("#records"), !SEASONS.length);

    /* head to head (pages with a #h2h table): every opponent played three or more times in the seasons on file,
       from the games with a score. A past games row: [date, home, opponent, type, result, us, them, …] */
    const h2h = $("#h2h");
    if (h2h) {
      const games = (T.past || []).flatMap((p) => (p.games || []).map((g) => ({ season: p.season, date: g[0], opp: g[2], res: g[4], us: g[5], them: g[6] })))
        .filter((g) => /^[WLT]$/.test(g.res || "") && typeof g.us === "number" && typeof g.them === "number");
      const by = {};
      for (const g of games) (by[g.opp] = by[g.opp] || []).push(g);
      const rows = Object.entries(by).filter(([, gs]) => gs.length >= 3).map(([opp, gs]) => {
        gs.sort((a, b) => a.date.localeCompare(b.date));
        const w = gs.filter((g) => g.res === "W").length, l = gs.filter((g) => g.res === "L").length, t = gs.filter((g) => g.res === "T").length;
        return { opp, gs, w, l, t, f: gs.reduce((n, g) => n + g.us, 0) / gs.length, a: gs.reduce((n, g) => n + g.them, 0) / gs.length, last: gs[gs.length - 1] };
      }).sort((a, b) => b.gs.length - a.gs.length || a.opp.localeCompare(b.opp));
      h2h.innerHTML = rows.map((r, i) => `<tr${i >= SHOWN ? ' class="older" hidden' : ""}>
          <td><b>${esc(r.opp)}</b></td>
          <td class="yr">${r.gs.length}</td>
          <td class="rec">${wlt(r.w, r.l, r.t)}</td>
          <td><div class="bar" title="${(pct(r) * 100).toFixed(0)}%${TIES ? " (ties count as half a win)" : ""}"><i style="width:${pct(r) * 100}%"></i></div></td>
          <td>${r.f.toFixed(1)}–${r.a.toFixed(1)}</td>
          <td>${esc(r.last.res)} ${r.last.us}–${r.last.them}, ${esc(r.last.date.length === 10 ? fmt(r.last.date + "T12:00", { month: "short", day: "numeric", year: "numeric" }) : r.last.date.slice(0, 4))}</td>
        </tr>`).join("");
      hide(h2h, !rows.length);
      const seasons = [...new Set(games.map((g) => g.season))].sort();
      const note = $("#h2h-note");
      if (note && seasons.length) note.textContent = `Every game on this site with a score, ${seasons[0]} to ${seasons[seasons.length - 1]} (${seasons.length} season${seasons.length === 1 ? "" : "s"}), against the teams the Falcons played three or more times. The average score is ${S.scoreWord ? S.scoreWord.toLowerCase() : "points"} for and against a game.`;
      const moreH = $("#h2h-more");
      if (moreH) {
        moreH.textContent = `Show all ${rows.length} opponents`;
        moreH.hidden = rows.length <= SHOWN;
        moreH.addEventListener("click", () => { $$("#h2h .older").forEach((tr) => { tr.hidden = false; }); moreH.hidden = true; });
      }
    }

    const HON = T.honors || [];
    $("#honors").innerHTML = HON.map((h, i) => `<tr${i >= SHOWN ? ' class="older" hidden' : ""}>
        <td class="yr">${esc(span(h.year))}</td>
        <td data-label="Captains">${esc(h.captains || "")}</td>
        <td data-label="All-League">${esc(h.allLeague || "")}</td>
        <td data-label="Notes">${esc(h.note || "")}</td>
      </tr>`).join("");
    hide($("#honors"), !HON.length);

    $("#timeline").innerHTML = (T.milestones || []).map((m) => `<div class="item"><div class="y">${esc(m.year)}</div><p>${esc(m.text)}</p></div>`).join("");
    hide($("#timeline"), !(T.milestones || []).length);
  }

  /* ---------- MEDIA ---------- */
  function media() {
    /* Watch Live: every upcoming game with a stream, soonest first. Game Film: each played game's replay, newest first,
       then the team's videos: [{ title, sub, season: "2025–26", len: "Replay" | "Highlights", url, by }] */
    const all = GAMES.concat(PRESEASON);
    const onNow = (g) => NOW >= new Date(g.date).getTime() - 10 * 6e4 && NOW <= new Date(g.date).getTime() + LIVE_FOR;
    const ahead = all.filter((g) => streams(g) && new Date(g.date).getTime() > NOW - 3 * 36e5).sort((a, b) => new Date(a.date) - new Date(b.date));
    const film = [
      ...all.filter((g) => (replayOf(g) || clipOf(g)) && !g.cancelled).sort((a, b) => new Date(b.date) - new Date(a.date)).flatMap((g) => {
        const card = { title: multi(g) ? who(g) : `${US} ${vs(g)} ${g.opponent}`, season: S.season };
        const when = `${dayOf(g, dateShort)}${g.result ? ` · ${outcome[g.result]} ${scoreOf(g)}`.trimEnd() : ""}`;
        return [
          replayOf(g) && { ...card, len: "Replay", ...replayOf(g), sub: `${g.scrimmage ? "Scrimmage" : `Full ${S.game}`} replay · ${when}` },
          clipOf(g) && { ...card, len: "Highlights", ...clipOf(g), sub: when }].filter(Boolean).sort((a, b) => paid(a.url) - paid(b.url));   // the free one first
      }),
      ...(T.videos || [])
    ];
    const watchHtml = `
      <section class="block" id="watch-live"><div class="wrap">
        <div class="section-head"><h2>Watch Live</h2></div>
        <p class="sub">${esc(T.watchNote || `Upcoming ${S.games} streamed live. Each button opens that ${S.game}'s own stream page.`)}</p>
        <div class="grid g3" id="streams">${ahead.map((g) => `
          <a class="card lift news stream ${onNow(g) ? "on" : ""}" href="${esc(g.watch)}" target="_blank" rel="noopener">
            <span class="when">${onNow(g) ? `<i class="dot-live"></i>Live now` : esc([dayOf(g, dateShort), startOf(g)].filter(Boolean).join(" · "))}</span>
            <h3>${multi(g) ? esc(who(g)) : `${vs(g)} ${esc(g.opponent)}`}</h3>
            <p>${esc([COMPETE ? "" : g.home ? "Home" : "Away", kind(g), g.site].filter(Boolean).join(" · "))}</p>
            <span class="go"><span aria-hidden="true">▶</span> Watch ${free(g.watch) ? "free " : ""}on ${esc(watchBy(g))}${paid(g.watch) ? " (subscription)" : ""} <span aria-hidden="true">↗</span></span>
          </a>`).join("")}</div>
      </div></section>
      <section class="block" id="game-film"><div class="wrap">
        <div class="section-head"><h2>Highlights</h2></div>
        <p class="sub">Full-${esc(S.game)} replays and highlights. Each card opens the video where it lives. Hudl and YouTube are free; the NFHS Network needs a subscription.</p>
        <div class="filters" id="video-filters"></div>
        <div class="grid g3" id="videos"></div>
      </div></section>`;
    $("#follow").closest("section").insertAdjacentHTML("beforebegin", watchHtml);
    /* basketball and hockey use fall's Game Film banner, and promise film only where there is some */
    if ($("#media-h1")) {
      $("#media-h1").textContent = film.length ? "Game Film" : "Highlights";
      $("#media-intro").textContent = film.length ? "Recaps, highlights and full-game replays." : "Recaps, highlights and live streams.";
    }
    $("#watch-live").hidden = !ahead.length;
    $("#game-film").hidden = !film.length;
    if (film.length) {
      const seasons = [...new Set(film.map((v) => v.season))];
      let active = film.length > 24 ? seasons[0] : "All";   // a long list opens on the latest season
      $("#video-filters").innerHTML = seasons.length > 1 ? ["All", ...seasons].map((s) => `<button class="chip" aria-pressed="${s === active}" data-season="${esc(s)}">${esc(s)}</button>`).join("") : "";
      const draw = () => {
        $("#videos").innerHTML = film.filter((v) => active === "All" || v.season === active).map((v) => `
          <a class="card lift video" href="${esc(v.url)}" target="_blank" rel="noopener">
            <div class="thumb"><img src="${LOGO}" alt=""><span class="yr">${esc(v.season)}</span><span class="play"></span><span class="len">${esc(v.len || "Video")}</span></div>
            <div class="cap-txt"><h3>${esc(v.title)}</h3><span>${esc(v.sub || "")} · Watch on ${esc(v.by || host(v.url))}${paid(v.url) ? " (subscription)" : ""}&nbsp;<span aria-hidden="true">↗</span></span></div>
          </a>`).join("");
      };
      $("#video-filters").addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        active = chip.dataset.season;
        $$("#video-filters .chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
        draw();
      });
      draw();
    }

    $("#follow").innerHTML = (T.follow || []).map((f) => `
      <a class="card lift news" href="${f.url}" target="_blank" rel="noopener">
        <span class="when">${esc(f.kind)}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p><span class="go">${esc(f.go || "Open")} <span aria-hidden="true">↗</span></span>
      </a>`).join("");
    hide($("#follow"), !(T.follow || []).length);
    $("#news").innerHTML = (T.news || []).map((n) => `
      <a class="card lift news" href="${n.url}" target="_blank" rel="noopener">
        <span class="when">${esc(n.date)}</span><h3>${esc(n.title)}</h3><p>${esc(n.blurb)}</p><span class="go">${esc(n.source)} <span aria-hidden="true">↗</span></span>
      </a>`).join("");
    hide($("#news"), !(T.news || []).length);
    const photos = T.photos || [];
    $("#photos").innerHTML = photos.map((p) => `<figure class="photo has-img"><img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy"><figcaption>${esc(p.caption)}</figcaption></figure>`).join("");
    hide($("#photos"), !photos.length);
  }

  /* one long page: every part fills its own section (a problem in one doesn't stop the rest) */
  for (const part of [home, schedule, team, seasons, history, media]) {
    try { part(); } catch (e) { console.error(e); }
  }
  /* a link to #g=<id> (the hub's big-game banner, a shared link) opens that game's popup */
  const deep = location.hash.match(/^#g=(\d+)$/);
  const linked = deep && T.schedule.find((g) => g.id === +deep[1]);
  if (linked) { dlg.innerHTML = gameModal(linked); dlg.showModal(); }

  /* ---------- Light motion: sections fade in, big numbers count up once ---------- */
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function countUp(el) {
    const m = el.textContent.trim().match(/^(\+?)(\d+(?:\.\d+)?)$/);
    if (!m || still) return;
    const end = +m[2], dec = (m[2].split(".")[1] || "").length, t0 = performance.now(), dur = 800;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = m[1] + (end * e).toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const show = (s) => { s.classList.add("in"); $$(".count", s).forEach(countUp); };
  const blocks = $$("section.block");
  if ("IntersectionObserver" in window && !still) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    blocks.forEach((s) => { s.classList.add("reveal"); io.observe(s); });
  } else {
    blocks.forEach(show);
  }

  /* a long number in a tile ("619–410–125") shrinks until it fits on one line, instead of running past its tile or
     splitting after a dash on a narrow phone; a tile written out in words still wraps, but shrinks until its longest
     word fits ("CHAMPIONS", "SHAWSHEEN" on a 320px phone) rather than splitting it */
  function fitTiles() { $$(".strip > .tile .v").forEach((v) => {
    const el = v.querySelector(".words") || v, words = el !== v;
    el.style.fontSize = "";
    if (words) el.style.overflowWrap = "normal";
    for (let n = parseFloat(getComputedStyle(el).fontSize); el.clientWidth && el.scrollWidth > el.clientWidth && n > (words ? 14 : 16); n -= 1) el.style.fontSize = `${n - 1}px`;
    if (words) { el.style.hyphens = el.scrollWidth > el.clientWidth ? "auto" : ""; el.style.overflowWrap = ""; }
  }); }
  /* a hero scoreboard too wide for a phone ("MASCONOMET" beside "24.5"): the team names shrink first, all rows alike,
     down to 20px; then the scores, since the score is the main number; then the names again as a last resort */
  const fitBoard = () => {
    const rows = $$("#scoreboard .sb-row");
    const names = rows.map((r) => $(".nm", r)), scores = rows.map((r) => $(".pts", r)).filter(Boolean);
    [...names, ...scores].forEach((e) => (e.style.fontSize = ""));
    const over = () => names.some((nm) => nm.clientWidth && nm.scrollWidth > nm.clientWidth);
    const shrink = (els, floor) => {
      for (let n = els.length ? parseFloat(getComputedStyle(els[0]).fontSize) : 0; over() && n > floor; ) { n -= 1; els.forEach((e) => (e.style.fontSize = `${n}px`)); }
    };
    shrink(names, 20);
    shrink(scores, 36);
    shrink(names, 16);
  };
  const fit = () => { fitTiles(); fitBoard(); };
  fit();
  if (document.fonts?.ready) document.fonts.ready.then(fit);
  let fitWait;
  addEventListener("resize", () => { clearTimeout(fitWait); fitWait = setTimeout(fit, 150); });
})();
