// Header scrolled state: sentinel observer, no scroll listener.
(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;
  var sentinel = document.createElement("div");
  sentinel.style.position = "absolute";
  sentinel.style.top = "0";
  sentinel.style.height = "72px";
  sentinel.style.pointerEvents = "none";
  document.body.appendChild(sentinel);

  var headerObserver = new IntersectionObserver(function (entries) {
    header.classList.toggle("is-scrolled", !entries[0].isIntersecting);
  }, { rootMargin: "-72px 0px 0px 0px" });
  headerObserver.observe(sentinel);

  // Scroll reveals.
  var revealTargets = document.querySelectorAll(
    ".section-heading, .stats-grid, .discipline-grid, .schedule-list, .card-grid, .venue-grid, .update-list, .sponsor-strip, .faq-list, .final-cta"
  );
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealTargets.forEach(function (el) {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
})();
