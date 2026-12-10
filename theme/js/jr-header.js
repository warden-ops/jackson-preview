(function () {
  var h = document.getElementById("jr-header");
  if (!h) return;
  var on = false;
  function upd() {
    var s = (window.pageYOffset || document.documentElement.scrollTop) > 24;
    if (s !== on) { on = s; h.classList.toggle("is-stuck", s); }
  }
  window.addEventListener("scroll", upd, { passive: true });
  upd();
})();
