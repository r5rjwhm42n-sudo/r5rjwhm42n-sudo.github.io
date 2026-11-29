/* =====================================================================
   Hub strip for the Athletic Department newsletter: names the newest
   issue from newsletter/issues.js and links to it. It stays up for 45
   days after the issue comes out, so an old issue never sits on the hub.
   ===================================================================== */
(function () {
  const issue = (window.NEWSLETTERS || [])[0];
  const strip = document.getElementById("news-strip");
  if (!strip) return;
  const age = issue ? (Date.now() - new Date(issue.published + "T12:00:00")) / 864e5 : Infinity;
  if (!(age < 45)) { strip.hidden = true; return; }   // the strip is in the page from the start; an old issue takes it down
  const titles = issue.sections.filter((s) => s.title).map((s) => s.title.replace(/\s*\(.*\)$/, ""));
  strip.querySelector(".ns-title").textContent = issue.title.replace(/\s+(and|&)\s+.*$/i, "");   // "October Newsletter"
  strip.querySelector(".ns-sub").textContent = titles.slice(0, 3).join(" · ") + (titles.length > 3 ? " and more" : "");
  /* "New" for the first two weeks; after that it's simply the latest issue */
  strip.querySelector(".ns-label").textContent = age < 14 ? "New" : "Latest";
})();
