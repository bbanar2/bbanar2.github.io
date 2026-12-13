/* In-page slide viewer: buttons, arrow keys (when the viewer has focus or was
   clicked), swipe on touch screens, click on the right/left half of a slide. */
document.querySelectorAll(".slides").forEach(function (root) {
  var slides = root.querySelectorAll(".slides__slide");
  var count = root.querySelector(".slides__count");
  var prev = root.querySelector(".slides__prev");
  var next = root.querySelector(".slides__next");
  var i = 0;
  function show(k) {
    i = Math.max(0, Math.min(slides.length - 1, k));
    slides.forEach(function (s, j) { s.hidden = j !== i; });
    count.textContent = (i + 1) + " / " + slides.length;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    var after = slides[i + 1] && slides[i + 1].querySelector("img");
    if (after) after.loading = "eager"; /* fetch the next slide ahead */
  }
  prev.addEventListener("click", function () { show(i - 1); });
  next.addEventListener("click", function () { show(i + 1); });
  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { show(i + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { show(i - 1); e.preventDefault(); }
  });
  root.querySelector(".slides__frame").addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    var r = this.getBoundingClientRect();
    show(e.clientX - r.left > r.width / 3 ? i + 1 : i - 1);
    root.focus({ preventScroll: true });
  });
  var x0 = null;
  root.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
  show(0);
});
