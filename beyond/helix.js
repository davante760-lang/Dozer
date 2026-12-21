/* The interview portfolio's DNA motif, adapted to dependency-free SVG. */
(() => {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const CYCLE_MS = 6500;
  const FRAME_INTERVAL = 1000 / 30;

  function svgElement(name, attributes) {
    const node = document.createElementNS(NS, name);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  document.querySelectorAll('.hero-dna').forEach(container => {
    if (container.dataset.ready) return;
    container.dataset.ready = 'true';
    const rungs = [];

    ['left', 'right'].forEach(side => {
      const wing = document.createElement('div');
      wing.className = `hero-dna-wing hero-dna-${side}`;
      const svg = svgElement('svg', {
        viewBox: '0 0 640 260',
        preserveAspectRatio: 'none',
        fill: 'none',
        focusable: 'false',
        'aria-hidden': 'true',
      });
      for (let index = 0; index < 40; index += 1) {
        const x = 12 + index * 15.8;
        const group = svgElement('g', {});
        const line = svgElement('line', {
          x1: x, x2: x, stroke: 'currentColor',
          'stroke-opacity': '.6', 'stroke-width': '1.3',
        });
        const first = svgElement('circle', { cx: x, fill: 'currentColor' });
        const second = svgElement('circle', { cx: x, fill: 'currentColor' });
        group.append(line, first, second);
        svg.append(group);
        rungs.push({ index, line, first, second });
      }
      wing.append(svg);
      container.append(wing);
    });

    const desktop = window.matchMedia('(min-width: 1100px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    let frame = null;
    let previousTime = null;
    let phase = 0;

    function draw() {
      for (const { index, line, first, second } of rungs) {
        const angle = index * .27 + phase;
        const offset = Math.sin(angle) * 92;
        const depth = (Math.cos(angle) + 1) / 2;
        line.setAttribute('y1', 130 + offset);
        line.setAttribute('y2', 130 - offset);
        first.setAttribute('cy', 130 + offset);
        first.setAttribute('r', 3 + depth * 1.4);
        first.setAttribute('opacity', .55 + depth * .45);
        second.setAttribute('cy', 130 - offset);
        second.setAttribute('r', 4.4 - depth * 1.4);
        second.setAttribute('opacity', 1 - depth * .45);
      }
    }

    function stop() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      previousTime = null;
      container.dataset.animating = 'false';
    }

    function animate(now) {
      if (previousTime === null) previousTime = now;
      const elapsed = now - previousTime;
      if (elapsed >= FRAME_INTERVAL) {
        phase = (phase + elapsed / CYCLE_MS * Math.PI * 2) % (Math.PI * 2);
        previousTime = now;
        draw();
      }
      frame = requestAnimationFrame(animate);
    }

    function updatePlayback() {
      stop();
      if (reducedMotion.matches) {
        phase = 0;
        draw();
      }
      if (desktop.matches && !reducedMotion.matches && inView && !document.hidden) {
        container.dataset.animating = 'true';
        frame = requestAnimationFrame(animate);
      }
    }

    draw();
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        updatePlayback();
      });
      observer.observe(container.closest('.hero') || container);
    }
    desktop.addEventListener('change', updatePlayback);
    reducedMotion.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    window.addEventListener('pagehide', stop);
    window.addEventListener('pageshow', updatePlayback);
  });
})();
