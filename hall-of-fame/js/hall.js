/* =====================================================================
   Hall of Fame page: draws the classes from js/data.js.
   A sport in the address (hall-of-fame/#hockey, the link under a sport's
   legends) shows only that sport's people; "Show everyone" clears it.
   ===================================================================== */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SPORTS = { football: "Football", soccer: "Soccer", "field-hockey": "Field hockey", "cross-country": "Cross country", basketball: "Basketball",
    hockey: "Hockey", "indoor-track": "Track", "swim-dive": "Swim & dive", gymnastics: "Gymnastics" };
  const id = (c) => `class-${c.year}`;
  const label = (c) => `Class of ${c.year}`;

  const row = (p) => {
    const grad = p.team ? "Team" : !p.grad ? "" : /\D/.test(p.grad) ? `Classes of ${p.grad}` : `Class of ${p.grad}`;
    return `<li class="hof-row${p.team ? " team" : ""}">
      <h3>${esc(p.name)}</h3>
      <div class="hof-meta">${[p.what, p.team ? "" : grad].filter(Boolean).map(esc).join(" · ")}</div>
      ${p.why ? `<p>${esc(p.why)}</p>` : ""}
    </li>`;
  };

  function draw() {
    const sport = SPORTS[location.hash.slice(1)] ? location.hash.slice(1) : "";
    const shown = CLASSES.map((c) => ({ ...c, people: c.people.filter((p) => !sport || p.sports.includes(sport)) })).filter((c) => c.people.length);
    $("#hof-filter").hidden = !sport;
    $("#hof-filter").innerHTML = sport ? `<span>Showing <b>${esc(SPORTS[sport])}</b></span><a href="#all">Show everyone</a>` : "";
    $("#hof-years").innerHTML = shown.map((c) => `<a href="#${id(c)}" data-to="${id(c)}">${c.year}</a>`).join("");
    $("#hof-classes").innerHTML = shown.map((c) => `
      <section class="hof-class" id="${id(c)}" aria-labelledby="${id(c)}-h">
        <div class="section-head"><h2 id="${id(c)}-h">${label(c)}</h2>${c.partial && !sport ? `<span class="sub">${esc(c.partial)}</span>` : ""}</div>
        <ul class="hof-list">${c.people.map(row).join("")}</ul>
      </section>`).join("");
  }

  /* the year buttons scroll without touching the address, so a sport filter stays on */
  $("#hof-years").addEventListener("click", (e) => {
    const a = e.target.closest("a[data-to]");
    if (!a) return;
    e.preventDefault();
    document.getElementById(a.dataset.to).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  addEventListener("hashchange", () => { draw(); if (location.hash === "#all") scrollTo({ top: 0 }); });
  draw();
  const start = document.getElementById(location.hash.slice(1));   // a link straight to a class (#class-2018)
  if (start && start.classList.contains("hof-class")) start.scrollIntoView();
})();
