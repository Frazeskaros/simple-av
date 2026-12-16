(function () {
  document.documentElement.classList.add("js");
  var onSiteHost = /\.github\.io$/.test(location.hostname) && location.pathname.indexOf("/site/") === -1;
  if (onSiteHost) {
    document.querySelectorAll(".app-link").forEach(function (link) {
      link.href = "https://github.com/Frazeskaros/av-schematic";
    });
  }
  var nav = document.querySelector(".nav");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onScroll() {
    nav.classList.toggle("is-stuck", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var frame = document.getElementById("hero-frame");
  document.querySelectorAll("[data-shot]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dark = btn.getAttribute("data-shot") === "dark";
      frame.classList.toggle("is-dark", dark);
      document.querySelectorAll("[data-shot]").forEach(function (other) {
        var on = other === btn;
        other.classList.toggle("on", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  });

  var blocks = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    blocks.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      seen.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
  blocks.forEach(function (el) { seen.observe(el); });
})();
