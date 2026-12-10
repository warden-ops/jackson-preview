/* Langue du site : détection à la première arrivée, bascule FR / EN, mémorisation du choix.
   - Le choix manuel (localStorage "jr-lang") prime sur la langue du navigateur.
   - Aucune redirection pendant la navigation interne (référent du même site).
   - Une seule redirection par arrivée (garde sessionStorage) : jamais de boucle. */
(function () {
  var KEY = "jr-lang", GUARD = "jr-redir";
  var de = document.documentElement;
  var cur = /^fr/i.test(de.lang || "") ? "fr" : "en";
  var saved = null, guard = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved !== "fr" && saved !== "en") saved = null;
  try { guard = sessionStorage.getItem(GUARD); } catch (e) {}

  var want = saved;
  if (!want) {
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
    want = /^fr/i.test(String(langs[0] || "")) ? "fr" : "en";
  }

  if (want === cur) {
    try { sessionStorage.removeItem(GUARD); } catch (e) {}
  } else if (!guard) {
    var internal = false;
    try { internal = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
    var meta = document.querySelector('meta[name="jr-alternate"]');
    var alt = meta && meta.getAttribute("content");
    if (!internal && alt && alt !== location.pathname) {
      try { sessionStorage.setItem(GUARD, "1"); } catch (e) {}
      location.replace(alt + location.search + location.hash);
    }
  }

  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest("[data-lang-set]");
    if (!a) return;
    try { localStorage.setItem(KEY, a.getAttribute("data-lang-set")); } catch (e) {}
    try { sessionStorage.removeItem(GUARD); } catch (e) {}
  });
})();
