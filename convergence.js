/* One reversible, finite timeline. The image layers use composited transforms;
   SVG clips mirror the same geometry and contain every overlap highlight. */
(() => {
  'use strict';
  const story = document.querySelector('[data-convergence]');
  if (!story) return;

  const dialog = document.querySelector('[data-film-dialog]');
  const film = dialog?.querySelector('[data-film]');
  let filmTrigger = null;
  document.querySelectorAll('[data-film-open]').forEach(link => link.addEventListener('click', event => {
    if (!dialog || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    filmTrigger = link;
    if (film && !film.getAttribute('src') && film.dataset.src) {
      film.src = film.dataset.src;
      film.load();
    }
    dialog.showModal();
  }));
  dialog?.querySelector('[data-film-close]')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => { film?.pause(); filmTrigger?.focus({ preventScroll: true }); });

  const gsap = window.gsap;
  const keys = ['applied', 'samsara', 'netradyne', 'convergence'];
  const names = ['Applied Systems', 'Samsara', 'Netradyne', 'Convergence'];
  const panels = keys.map(key => story.querySelector(`[data-panel="${key}"]`));
  const components = keys.slice(0, 3).map(key => story.querySelector(`[data-lens="${key}"]`));
  const symbols = keys.slice(0, 3).map(key => story.querySelector(`[data-symbol="${key}"]`));
  const lensControls = keys.slice(0, 3).map(key => story.querySelector(`[data-lens-control="${key}"]`));
  const clips = keys.slice(0, 3).map(key => story.querySelector(`[data-clip="${key}"]`));
  const pulses = keys.slice(0, 3).map(key => [...story.querySelectorAll(`[data-pulse="${key}"]`)]);
  const buttons = [...story.querySelectorAll('[data-chapter-jump]')];
  const previous = story.querySelector('[data-prev]');
  const next = story.querySelector('[data-next]');
  const replay = story.querySelector('[data-replay]');
  const skip = story.querySelector('[data-skip-convergence]');
  const readingButton = story.querySelector('[data-reading-mode]');
  const center = story.querySelector('[data-center]');
  const halo = story.querySelector('[data-center-halo]');
  const atmosphere = story.querySelector('[data-atmosphere]');
  const status = story.querySelector('[data-status]');
  const counter = story.querySelector('[data-step-count]');
  const meter = story.querySelector('[data-progress]');
  const stage = story.querySelector('.convergence-stage');
  const intro = story.querySelector('[data-story-intro]');
  const enter = story.querySelector('[data-story-enter]');
  const copy = story.querySelector('.convergence-copy');
  const visual = story.querySelector('.convergence-visual');
  const scene = story.querySelector('.optical-scene');
  const caption = visual?.querySelector('figcaption');
  if (!gsap || !stage || panels.some(panel => !panel) || components.some(item => !item)) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 800px)');
  const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
  const plane = { width: 800, height: 720, radius: 200 };
  const side = 230;
  const triangleHeight = side * Math.sqrt(3) / 2;
  const initialTime = 1.2;
  const endTime = 6.3;
  const chapterTimes = [initialTime, 2.8, 4.4, endTime];
  const timelineClock = { time: 0 };
  const light = { pairAS: 0, pairAN: 0, pairSN: 0, center: 0, logo: 0, atmosphere: .55 };
  const finals = [[400, 230], [400 - side / 2, 230 + triangleHeight], [400 + side / 2, 230 + triangleHeight]];
  // Every circle starts at its final geometry; chapters reveal opacity only.
  const models = finals.map(([x, y]) => ({ x, y, scale: 1, alpha: 0, symbol: 0, pulse: 0, offset: 1 }));
  const pairElements = [
    story.querySelector('[data-pair="applied-samsara"]'),
    story.querySelector('[data-pair="applied-netradyne"]'),
    story.querySelector('[data-pair="samsara-netradyne"]')
  ];
  const cache = models.map(() => ({ transform: '', opacity: -1, symbol: -1, pulse: -1, offset: -1 }));
  const aliases = { 'chapter-insurance': 0, 'chapter-risk': 0, 'chapter-sales': 1, 'chapter-technology': 2, 'chapter-foundation': 0 };
  let active = -1;
  let reading = false;
  let completed = false;
  let opened = false;
  let resizeFrame = 0;
  let entrance = null;
  let lastTarget = initialTime;
  let copyAnimation = null;
  let driver = null;

  const geometry = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
  models.forEach((model, index) => {
    const revealAt = [0, 1.6, 3.2][index];
    geometry.to(model, { alpha: 1, duration: .86 }, revealAt);
    geometry.to(model, { symbol: 1, duration: .65 }, revealAt + .16);
    geometry.to(model, { pulse: .72, duration: .2 }, 4.95 + index * .09);
    geometry.to(model, { offset: 0, duration: .8, ease: 'power2.inOut' }, 4.95 + index * .09);
    geometry.to(model, { pulse: 0, duration: .3 }, 5.75 + index * .09);
  });
  geometry.to(light, { pairAS: 1, duration: .55 }, 2.1);
  geometry.to(light, { pairAN: 1, pairSN: 1, duration: .65 }, 3.65);
  geometry.to(light, { center: 1, atmosphere: .9, duration: .8 }, 4.7);
  geometry.to(light, { logo: 1, duration: .55 }, 5.55);
  geometry.to(light, { center: .74, atmosphere: .7, duration: .3 }, 5.9);
  geometry.to({}, { duration: .01 }, endTime - .01);

  function fitScene() {
    if (!scene || !visual) return;
    if (reading || !story.classList.contains('is-enhanced')) {
      scene.style.removeProperty('width');
      scene.style.removeProperty('height');
      return;
    }
    // Explicitly preserve the coordinate plane: max-width plus a fixed height
    // can otherwise squeeze HTML image layers differently from the SVG viewBox.
    const availableHeight = Math.max(1, visual.clientHeight - (caption?.offsetHeight || 0) - 12);
    const width = Math.max(1, Math.min(visual.clientWidth, availableHeight * plane.width / plane.height));
    scene.style.width = `${width}px`;
    scene.style.height = `${width * plane.height / plane.width}px`;
  }
  function chapterAt(time) {
    return time >= 4.65 ? 3 : time >= 3.2 ? 2 : time >= 1.6 ? 1 : 0;
  }
  function showPanel(index, announce = false, animate = true) {
    const changed = active !== index;
    active = index;
    if (changed) {
      copyAnimation?.kill();
      panels.forEach((panel, i) => {
        gsap.set(panel.querySelectorAll('[data-reveal]'), { clearProps: 'opacity,transform' });
        panel.hidden = !reading && i !== index;
        panel.inert = !reading && i !== index;
        panel.classList.toggle('is-active', i === index);
      });
      if (copy && !reading) copy.scrollTop = 0;
      if (animate && !motion.matches && !reading) {
        copyAnimation = gsap.fromTo(panels[index].querySelectorAll('[data-reveal]'),
          { opacity: .25, y: compact.matches ? 4 : 8 },
          { opacity: 1, y: 0, duration: compact.matches ? .34 : .5, stagger: .065, ease: 'power2.out', clearProps: 'opacity,transform' });
      }
    }
    story.dataset.chapter = keys[index];
    buttons.forEach(button => {
      const selected = button.dataset.chapterJump === keys[index];
      button.setAttribute('aria-pressed', String(selected));
      if (selected) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    lensControls.forEach((button, i) => {
      button?.classList.toggle('is-selected', i === index);
      button?.setAttribute('aria-pressed', String(i === index));
    });
    center?.setAttribute('aria-pressed', String(index === 3));
    if (previous) previous.disabled = index === 0;
    if (next) next.disabled = index === 3;
    if (counter) counter.textContent = `${String(index + 1).padStart(2, '0')} / 04`;
    if (announce && status) status.textContent = `${names[index]}. Chapter ${index + 1} of 4.`;
  }
  function render() {
    const time = timelineClock.time;
    geometry.time(time, true);
    models.forEach((model, i) => {
      const state = cache[i];
      const transform = `translate3d(${(model.x / plane.width * 100).toFixed(5)}%,${(model.y / plane.height * 100).toFixed(5)}%,0) scale(${model.scale.toFixed(5)})`;
      if (state.transform !== transform) {
        components[i].style.transform = transform;
        if (symbols[i]) symbols[i].style.transform = transform;
        clips[i]?.setAttribute('cx', model.x.toFixed(4));
        clips[i]?.setAttribute('cy', model.y.toFixed(4));
        clips[i]?.setAttribute('r', (plane.radius * model.scale).toFixed(4));
        pulses[i].forEach(pulse => {
          pulse.setAttribute('cx', model.x.toFixed(4));
          pulse.setAttribute('cy', model.y.toFixed(4));
          pulse.setAttribute('r', (plane.radius * model.scale).toFixed(4));
          pulse.setAttribute('transform', `rotate(${[90, -30, 210][i]} ${model.x} ${model.y})`);
        });
        state.transform = transform;
      }
      if (state.opacity !== model.alpha) {
        components[i].style.opacity = model.alpha.toFixed(4);
        state.opacity = model.alpha;
      }
      if (state.symbol !== model.symbol) {
        if (symbols[i]) symbols[i].style.opacity = model.symbol.toFixed(4);
        const available = model.symbol > .45 || completed;
        if (lensControls[i]) {
          lensControls[i].disabled = !available;
          lensControls[i].tabIndex = available ? 0 : -1;
          lensControls[i].setAttribute('aria-hidden', String(!available));
          lensControls[i].style.pointerEvents = available ? 'auto' : 'none';
        }
        state.symbol = model.symbol;
      }
      const pulseOpacity = motion.matches ? 0 : model.pulse;
      if (state.pulse !== pulseOpacity || state.offset !== model.offset) {
        pulses[i].forEach(pulse => {
          pulse.style.opacity = pulseOpacity.toFixed(4);
          pulse.style.strokeDashoffset = model.offset.toFixed(5);
        });
        state.pulse = pulseOpacity;
        state.offset = model.offset;
      }
    });
    [light.pairAS, light.pairAN, light.pairSN].forEach((opacity, i) => {
      if (pairElements[i]) pairElements[i].style.opacity = opacity.toFixed(4);
    });
    if (halo) halo.style.opacity = light.center.toFixed(4);
    if (atmosphere) atmosphere.style.opacity = light.atmosphere.toFixed(4);
    if (center) {
      center.style.opacity = light.logo.toFixed(4);
      const available = light.logo > .2;
      center.disabled = !available;
      center.tabIndex = available ? 0 : -1;
      center.setAttribute('aria-hidden', String(!available));
      center.style.pointerEvents = available ? 'auto' : 'none';
    }
    const progress = clamp((time - initialTime) / (endTime - initialTime));
    story.dataset.progress = progress.toFixed(4);
    story.style.setProperty('--story-progress', progress.toFixed(4));
    if (meter) {
      meter.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
      if ('value' in meter) meter.value = progress * 100;
    }
    if (lastTarget === endTime && time >= endTime - .025) completed = true;
    story.dataset.complete = String(completed);
    story.classList.toggle('is-complete', completed);
  }
  function moveTo(time, duration = .45) {
    driver?.kill();
    lastTarget = time;
    if (motion.matches || duration === 0) {
      timelineClock.time = motion.matches ? chapterTimes[chapterAt(time)] : time;
      render();
    } else {
      driver = gsap.to(timelineClock, { time, duration: compact.matches ? Math.min(duration, .6) : duration, ease: 'power2.out', onUpdate: render });
    }
  }
  function finishEntrance(focus) {
    intro.hidden = true;
    enter.disabled = false;
    story.classList.remove('is-entering');
    gsap.set([intro, stage], { clearProps: 'opacity,transform' });
    if (focus) buttons[Math.max(active, 0)]?.focus({ preventScroll: true });
  }
  function openStory(index = 0, { focus = false, animate = true } = {}) {
    if (opened) { go(index); return; }
    opened = true;
    stage.inert = false;
    story.classList.remove('is-intro');
    story.classList.add('is-entering');
    story.dataset.mode = 'presentation';
    enter.disabled = true;
    fitScene();
    go(index, { announce: focus, replaying: index === 0 });
    entrance?.kill();
    if (!animate || motion.matches) { finishEntrance(focus); return; }
    entrance = gsap.timeline({ onComplete: () => finishEntrance(focus) })
      .to(intro, { opacity: 0, y: -14, duration: .38, ease: 'power2.in' }, 0)
      .fromTo(stage, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .75, ease: 'power2.out' }, .25);
  }
  function showIntro(focus = false) {
    entrance?.kill();
    driver?.kill();
    copyAnimation?.kill();
    opened = false;
    completed = false;
    stage.inert = true;
    intro.hidden = false;
    enter.disabled = false;
    story.classList.remove('is-entering', 'is-inspecting');
    story.classList.add('is-intro');
    story.dataset.mode = 'intro';
    gsap.set([intro, stage], { clearProps: 'opacity,transform' });
    showPanel(0, false, false);
    timelineClock.time = 0;
    render();
    if (focus) {
      history.replaceState(null, '', '#top');
      enter.focus({ preventScroll: true });
    }
  }
  function go(index, options = {}) {
    const { announce = true, replaying = false } = options;
    index = clamp(index, 0, 3);
    story.classList.remove('is-inspecting');
    if (reading) {
      showPanel(index, announce, false);
      panels[index].scrollIntoView({ behavior: 'instant', block: 'start' });
      return;
    }
    if (index < 3) completed = false;
    if (replaying) {
      completed = false;
      timelineClock.time = 0;
      geometry.time(0, true);
    }
    showPanel(index, announce);
    moveTo(chapterTimes[index], replaying ? .95 : .75);
    history.replaceState(null, '', `#chapter-${keys[index]}`);
  }
  function inspect(index) {
    if (!completed || reading) { go(index); return; }
    story.classList.add('is-inspecting');
    showPanel(index, true);
    moveTo(endTime, .3);
  }
  function hashIndex() {
    const hash = location.hash.slice(1);
    const direct = keys.findIndex(key => hash === `chapter-${key}`);
    return direct >= 0 ? direct : aliases[hash] ?? -1;
  }
  function setReading(value) {
    reading = value;
    driver?.kill();
    copyAnimation?.kill();
    story.classList.toggle('is-reading', value);
    readingButton?.setAttribute('aria-pressed', String(value));
    if (readingButton) readingButton.textContent = value ? 'Back to presentation' : 'Read all chapters';
    panels.forEach(panel => {
      panel.hidden = false;
      panel.inert = false;
      gsap.set(panel.querySelectorAll('[data-reveal]'), { clearProps: 'opacity,transform' });
    });
    if (value) {
      fitScene();
      moveTo(endTime, 0);
      story.dataset.mode = 'reading';
    } else {
      const index = Math.max(active, 0);
      active = -1;
      story.dataset.mode = 'presentation';
      fitScene();
      go(index, { announce: false });
    }
  }

  buttons.forEach(button => button.addEventListener('click', () => go(keys.indexOf(button.dataset.chapterJump))));
  buttons.forEach((button, index) => button.addEventListener('keydown', event => {
    const target = event.key === 'ArrowRight' ? (index + 1) % 4 : event.key === 'ArrowLeft' ? (index + 3) % 4 : event.key === 'Home' ? 0 : event.key === 'End' ? 3 : -1;
    if (target < 0) return;
    event.preventDefault();
    buttons[target]?.focus({ preventScroll: true });
    go(target);
  }));
  lensControls.forEach((control, index) => control?.addEventListener('click', () => inspect(index)));
  center?.addEventListener('click', () => inspect(3));
  previous?.addEventListener('click', () => go(active - 1));
  next?.addEventListener('click', () => go(active + 1));
  replay?.addEventListener('click', () => showIntro(true));
  enter?.addEventListener('click', () => openStory(0, { focus: true }));
  skip?.addEventListener('click', () => go(3));
  readingButton?.addEventListener('click', () => setReading(!reading));
  story.querySelectorAll('[data-presentation-control]').forEach(control => { control.hidden = false; });
  if (readingButton) readingButton.hidden = false;
  window.addEventListener('resize', () => {
    if (resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      fitScene();
    });
  }, { passive: true });
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || dialog?.open || !opened) return;
    const target = event.target;
    if (target instanceof Element && target.closest('input,textarea,select,[contenteditable="true"],video')) return;
    const rect = stage.getBoundingClientRect();
    const inPresentation = !reading && rect.top < window.innerHeight * .35 && rect.bottom > window.innerHeight * .65;
    if (inPresentation && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      go(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  window.addEventListener('hashchange', () => {
    const index = hashIndex();
    if (index >= 0) {
      if (opened) go(index, { announce: false });
      else openStory(index, { animate: false });
    }
  });
  motion.addEventListener('change', () => {
    story.classList.toggle('is-reduced-motion', motion.matches);
    if (motion.matches && story.classList.contains('is-entering')) {
      entrance?.kill();
      finishEntrance(true);
    }
    driver?.kill();
    copyAnimation?.kill();
    panels.forEach(panel => gsap.set(panel.querySelectorAll('[data-reveal]'), { clearProps: 'opacity,transform' }));
    moveTo(lastTarget, 0);
  });
  story.classList.add('is-enhanced');
  story.classList.toggle('is-reduced-motion', motion.matches);
  fitScene();
  showPanel(0, false, false);
  render();
  const initialIndex = hashIndex();
  // Deep links remain usable; ordinary visits always wait at the title screen.
  if (initialIndex >= 0) openStory(initialIndex, { animate: false });
  else showIntro();
})();
