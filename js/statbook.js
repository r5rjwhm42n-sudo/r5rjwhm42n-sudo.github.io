/* The stat book — shared by the fall and winter team sites, on the history page.
   1. Season Leaders: each site's js/leaders.js sets window.STAT_LEADERS (one set, or one per team for sites with girls
      and boys), a list of tables picked with a row of buttons. A stats table: { cols: ["G", "A"], rows: [[season, name, …]] },
      where "" is a number that isn't known. A big-games table: { games: [[date, name, the line, the game]] }
      ("line" and "last" rename the headings over the last two).
   2. Team Stats: every season whose games on file add up to its record in Year by Year, worked out from the games
      themselves, this season's included.
      window.STAT_TEAM sets the sport's words. Nothing here is typed in by hand.
   Load it after the site's own scripts and after pastgames.js. */
(function () {
  const anchor = document.getElementById("records");
  if (!anchor) return;
  const team = document.body.dataset.team;
  const pick = (x) => (!x ? null : x.tables || x.scored ? x : x[team] || null);
  const L = pick(window.STAT_LEADERS), C = pick(window.STAT_TEAM);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const years = anchor.closest("section");   // the Year by Year table
  const TOP = 12;
  /* long lists: the first few rows and a button that opens and closes the rest (as in fx.js, only when it saves more than two) */
  const cutter = (btn, list, max, word) => {
    let open = false;
    const apply = () => {
      const trs = [...list().querySelectorAll("tbody tr")], cut = trs.length > max + 2;
      trs.forEach((tr, i) => { tr.hidden = cut && !open && i >= max; });
      btn.hidden = !cut;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Show fewer" : `Show all ${trs.length}${word ? ` ${word}` : ""}`;
    };
    btn.addEventListener("click", () => { open = !open; apply(); if (!open) list().scrollIntoView({ block: "nearest" }); });
    return () => { open = false; apply(); };
  };

  /* ---------- Season Leaders ---------- */
  if (L && L.tables.length) {
    years.insertAdjacentHTML("beforebegin", `<section class="block" id="season-leaders"><div class="wrap">
  <div class="section-head"><h2>Season Leaders</h2></div>
  <p class="sub">${esc(L.sub || "Top player numbers, season by season.")}</p>
  ${L.tables.length > 1 ? `<div class="filters" role="group" aria-label="Choose a table">${L.tables.map((t, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-i="${i}">${esc(t.name)}</button>`).join("")}</div>` : ""}
  <div class="card table-scroll" id="sl-table"></div>
  <button class="chip show-more" type="button" id="sl-more" hidden></button>
  <p class="sub fine" id="sl-note"></p>
</div></section>`);
    const sec = document.getElementById("season-leaders");
    const draw = (t) => {
      sec.querySelector("#sl-table").innerHTML = t.games
        ? `<table class="records sb-games"><caption class="vh">${esc(t.name)}</caption><thead><tr><th>Player</th><th>${esc(t.line || "Stat line")}</th><th>${esc(t.last || "Game")}</th></tr></thead><tbody>${t.games.map(([when, name, line, game], i) => `<tr>
      <th scope="row">${esc(name)}</th><td>${esc(line)}</td><td>${esc(game)}<small><span class="nw">${esc(when)}</span></small></td></tr>`).join("")}</tbody></table>`
        : `<table class="records sb-stats"><caption class="vh">${esc(t.name)}, by season</caption><thead><tr><th>Season</th><th>${esc(t.who || "Player")}</th>${t.cols.map((c) => { const [short, long] = [].concat(c); return `<th class="n"${long ? ` aria-label="${esc(long)}"` : ""}>${esc(short)}</th>`; }).join("")}</tr></thead><tbody>${t.rows.map(([when, name, ...v], i) => `<tr>
      <td class="yr">${i && t.rows[i - 1][0] === when ? `<span class="vh">${esc(when)}</span>` : esc(when)}</td><th scope="row">${esc(name)}</th>${t.cols.map((c, j) => `<td class="n${/[a-z].* /i.test(v[j]) ? " w" : ""}">${v[j] === "" || v[j] == null ? '<span class="pg-none">–</span>' : esc(typeof v[j] === "number" ? v[j].toLocaleString("en-US") : v[j])}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      const keys = (t.cols || []).filter(Array.isArray).map(([s, l]) => `${s}: ${l.toLowerCase()}`).join(" · ");
      const gaps = t.rows && t.rows.some((r) => t.cols.some((c, j) => r[j + 2] === "" || r[j + 2] == null));
      sec.querySelector("#sl-note").innerHTML = [keys, [t.note, gaps && (t.dash || "A dash means the number isn't available.")].filter(Boolean).join(" ")].filter(Boolean).map(esc).join("<br>");
      reset();
    };
    const reset = cutter(sec.querySelector("#sl-more"), () => sec.querySelector("#sl-table"), TOP);
    sec.querySelector(".filters")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      sec.querySelectorAll(".filters .chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
      draw(L.tables[+chip.dataset.i]);
    });
    draw(L.tables[0]);
  }

  /* ---------- Team Stats ---------- */
  if (!C) return;
  const row = ([date, home, opp, tag, res, us, them]) => ({ date, home, opp, res, us, them, state: /^(MIAA tournament|Postseason)$/.test(tag || "") });
  const live = (list) => (list || []).filter((g) => !g.scrimmage && g.result).map((g) => ({ date: g.date.slice(0, 10), home: g.neutral ? null : g.home ? 1 : 0, opp: g.opponent, res: g.result, us: g.us, them: g.them }));
  /* the season's record in the Year by Year table, as "w-l-t" */
  const key = (w, l, t) => [w, l, t || 0].join("-");
  const official = (rec) => { const n = String(rec || "").match(/\d+/g); return n ? key(+n[0], +n[1], +(n[2] || 0)) : ""; };
  const listed = (y) => { const s = (C.years || []).find((x) => String(x.year ?? x[0]) === y); return !s ? "" : Array.isArray(s) ? key(s[1], s[2], s[3]) : key(s.w, s.l, s.t); };
  const seasons = [];
  if (C.now) seasons.push({ season: C.now.season, games: live(C.now.schedule), so: C.now.live });
  if (C.past) { for (const p of C.past) if (!(C.skip || []).includes(p.season)) seasons.push({ season: p.season, games: (p.games || []).map(row), of: official(p.record) }); }
  else if (window.PAST_GAMES) {
    const P = window.PAST_GAMES, D = P.seasons ? P : P[team];
    for (const y of Object.keys(D.seasons).sort((a, b) => b - a)) if (!(C.skip || []).includes(y)) seasons.push({ season: y, games: D.seasons[y].rows.map(row), of: listed(y) });
  }
  const tie = seasons.some((s) => s.games.some((g) => g.res === "T"));
  const wlt = (gs) => { const n = (r) => gs.filter((g) => g.res === r).length; return `${n("W")}–${n("L")}${tie ? `–${n("T")}` : ""}`; };
  const avg = (gs, k) => (gs.reduce((n, g) => n + g[k], 0) / gs.length).toFixed(1);
  const rows = seasons.map((s) => {
    const all = s.games.filter((g) => /^[WLT]$/.test(g.res || ""));
    const gs = all.filter((g) => typeof g.us === "number" && typeof g.them === "number");
    if (!gs.length || gs.length < all.length || gs.some((g) => g.date.length < 10)) return null;   // a season with a score or a date missing is left out
    /* and so is one whose games don't add up to its record in Year by Year, with or without the state tournament */
    const adds = (list) => { const n = (r) => list.filter((g) => g.res === r).length; return key(n("W"), n("L"), n("T")); };
    const reg = gs.filter((g) => !g.state);
    const whole = "of" in s ? adds(gs) === s.of : true;
    if (!whole && adds(reg) !== s.of) return null;
    let best = 0, run = 0;
    for (const g of [...gs].sort((a, b) => a.date.localeCompare(b.date))) { run = g.res === "W" ? run + 1 : 0; best = Math.max(best, run); }
    const wins = gs.filter((g) => g.res === "W").sort((a, b) => (b.us - b.them) - (a.us - a.them) || b.us - a.us);
    return { season: s.season, so: s.so, cells: [
      ["Record", wlt(gs), whole ? "" : `${wlt(reg)} before the tournament`], [C.scored[0], avg(gs, "us")], [C.scored[1], avg(gs, "them")],
      ["Home", wlt(gs.filter((g) => g.home === 1))], ["Away", wlt(gs.filter((g) => g.home === 0))],
      ["Win streak", String(best || "–")], [C.extra[0], C.extra[1](gs)],
      ...(C.noBest ? [] : [["Biggest win", wins.length ? `${wins[0].us}–${wins[0].them}` : "–", wins.length ? wins[0].opp : ""]])
    ], even: gs.some((g) => g.home !== 1 && g.home !== 0) };
  }).filter(Boolean);
  if (rows.length < 2) return;
  const SHOWN = 6, word = C.word || "game";
  years.insertAdjacentHTML("afterend", `<section class="block" id="team-stats"><div class="wrap">
  <div class="section-head"><h2>Team Stats</h2></div>
  <p class="sub">Season by season. ${esc(C.avg)}</p>
  <div class="card table-scroll"><table class="records sb-team">
    <thead><tr><th>Season</th>${rows[0].cells.map(([k]) => `<th>${esc(k)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((r, i) => `<tr><th scope="row" class="yr">${esc(r.season)}${r.so ? " <small>So far</small>" : ""}</th>${r.cells.map(([k, v, sub]) => `<td data-label="${esc(k)}">${esc(v)}${sub ? `<small>${esc(sub).replace(/\//g, "/<wbr>")}</small>` : ""}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>
  <button class="chip show-more" type="button" id="ts-more" hidden></button>
  <p class="sub fine">${esc([C.note, `Only seasons with a complete list of ${word === "match" ? "matches" : `${word}s`} are shown.`, word !== "meet" && "State tournament results count.", rows.some((r) => r.even) && `Neutral-site ${word === "match" ? "matches" : `${word}s`} count in the record but not as home or away.`].filter(Boolean).join(" "))}</p>
</div></section>`);
  cutter(document.getElementById("ts-more"), () => document.querySelector("#team-stats .card"), SHOWN, "seasons")();
})();
