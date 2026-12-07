/* Progressive motion: scroll reveal and count-up numbers. Content is fully
   visible without JS; this script only adds the enhancement classes. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) { return; }
  var root = document.documentElement;
  root.classList.add("js-motion");

  function countUp(el) {
    var to = parseFloat(el.getAttribute("data-to"));
    var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
    var dur = 1400, t0 = null;
    function step(t) {
      if (t0 === null) { t0 = t; }
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? (to * e).toFixed(dec) : el.getAttribute("data-final");
      if (p < 1) { window.requestAnimationFrame(step); }
    }
    el.setAttribute("data-final", el.textContent);
    el.textContent = (0).toFixed(dec);
    window.requestAnimationFrame(step);
  }

  function setup() {
    var items = document.querySelectorAll(
      ".section .title, .topic-intro, .take-card, .ai-card, .fig-grid figure, " +
      ".clip, .explore-box, .family-card, .section > .container > figure");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        io.unobserve(e.target);
        e.target.classList.add("is-in");
        (function (t) { setTimeout(function () { t.style.transitionDelay = ""; }, 1200); })(e.target);
        var counts = e.target.querySelectorAll(".count");
        for (var i = 0; i < counts.length; i++) { countUp(counts[i]); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(sib, 6) * 60 + "ms";
      io.observe(el);
    }
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", setup); }
  else { setup(); }
})();
