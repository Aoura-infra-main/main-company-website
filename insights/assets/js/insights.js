/* Aoura Insights: scroll fade-ins for .reveal-element / .reveal inside Insights content.
   Navigation and the mobile menu are handled by /script.js (shared with the rest of aouragrp.com). */
(function () {
  function initScrollAnimations() {
    var els = document.querySelectorAll('.ins .reveal-element:not(.revealed), .ins .reveal:not(.revealed)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('revealed'); }); return; }
    var obs = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('revealed'); o.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 });
    els.forEach(function (el) { obs.observe(el); });
  }
  window.initScrollAnimations = initScrollAnimations;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initScrollAnimations);
  else initScrollAnimations();
})();
