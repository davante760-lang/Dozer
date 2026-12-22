// Enhance section navigation without making any content depend on JavaScript.
(() => {
  const links = [...document.querySelectorAll('.site-header nav a[href^="#"]')];
  const targets = links.map(link => document.querySelector(link.getAttribute('href')));
  let queued = false;
  function updateNavigation() {
    queued = false;
    const threshold = window.innerHeight * .45;
    let current = null;
    for (const target of targets) {
      if (target.getBoundingClientRect().top <= threshold) current = target.id;
    }
    for (const link of links) {
      if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function scheduleUpdate() {
    if (!queued) { queued = true; requestAnimationFrame(updateNavigation); }
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  updateNavigation();
})();

// Reveal the speaking cues once the embedded reference enters the viewport.
(() => {
  const reference = document.querySelector('.home-intangibles');
  if (!reference || !('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    reference.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: .12 });
  observer.observe(reference);
})();
