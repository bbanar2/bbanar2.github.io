/* The theme's "greedy" menu moves links behind a menu button when they do not
   fit. It measures before the Inter font has loaded, so on phones it sometimes
   hides a link for a moment and the button flickers in. On phones all three
   links always fit, so there it keeps them visible; elsewhere it measures again
   once the fonts are ready. */
(function () {
  var phone = window.matchMedia("(max-width: 767px)");
  var original = window.updateNav;
  function showAll() {
    var nav = document.getElementById("site-nav");
    if (!nav) return;
    var visible = nav.querySelector(".visible-links");
    var hidden = nav.querySelector(".hidden-links");
    while (hidden && hidden.firstElementChild) visible.appendChild(hidden.firstElementChild);
    if (hidden) hidden.classList.add("hidden");
    var btn = nav.querySelector("button");
    if (btn) { btn.classList.add("hidden"); btn.classList.remove("close"); btn.setAttribute("count", 0); }
    if (window.breaks) window.breaks.length = 0;
  }
  window.updateNav = function () {
    if (phone.matches) showAll();
    else if (original) original();
  };
  window.updateNav();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(window.updateNav);
})();
