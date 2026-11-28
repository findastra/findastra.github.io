/* find /astra — an entrance into Astra's work. By Astra; built with Codex, 2026-11-28.
 * All photography and project artwork are existing portfolio assets. This is an
 * interactive portfolio scene, not an agent session or a live system-status view. */
(() => {
  'use strict';
  const scriptURL = document.currentScript.src;
  const asset = path => new URL(path, scriptURL).href;
  const chapters = [
    { name: 'Astra', path: '/astra', eyebrow: 'Dancer · world builder · agentic engineer',
      title: ['You found', '/astra.'], description: 'Some ideas are too big to stay on a screen. So you build somewhere to step into.',
      note: 'Worlds to inhabit. Tools to own. New ways to be together.', action: 'Follow the worlds', section: 'vr',
      image: 'art/feeds/instagram-doz4f6gcbpe-20261029.jpg', alt: 'A VR hand reaching into Astra’s pink, violet and gold galaxy', credit: 'Astra’s galaxy · from her Instagram', tag: 'A constellation of things I’m making' },
    { name: 'Worlds', path: '/astra/worlds', eyebrow: 'Places you can step into',
      title: ['Beyond', 'the screen.'], description: 'An infinite pole. A marble labyrinth. A door into somewhere you’ve never been.',
      note: 'VRChat worlds, dance, impossible architecture—and room for other people.', action: 'Explore the worlds', section: 'vr',
      image: 'art/worlds/piranesi-house-lily-hall-20261029.webp', alt: 'The marble architecture and water of Astra’s Piranesi House', credit: 'Piranesi House · world art by Astra', tag: 'Movement becomes a place' },
    { name: 'Iris', path: '/astra/iris', eyebrow: 'The Astral Plane · embodied AI research',
      title: ['A body', 'for an idea.'], description: 'Iris is being built with her own memories, a voice, and a body intended for VRChat.',
      note: 'Astra’s movements and expressions become a language Iris can learn from. A distinct agent, still in development.', action: 'Find Iris’s story', section: 'web', target: 'iris',
      image: 'art/projects/iris-the-origin-story-cover-20261029.webp', alt: 'The illustrated cover of Iris, the Origin Story, with luminous avatar characters', credit: 'Iris, the Origin Story · cover from Astra’s project', tag: 'A story, and the work of building it' },
    { name: 'PetOS', path: '/astra/petos', eyebrow: 'Astra’s PetOS · free and open source',
      title: ['My tools.', 'My world.'], description: 'A farm of intelligent apps. Each with a purpose, a place, and a person who decides what it can do.',
      note: 'Exploring local models, lasting memory, and useful tools under human control.', action: 'Meet the pets', section: 'pets',
      image: 'art/projects/astras-pet-os-site-20261018.png', alt: 'An existing screenshot of Astra’s PetOS project', credit: 'Astra’s PetOS · portfolio project image', tag: 'Built to understand. Open to make your own.' },
    { name: 'Freedom', path: '/astra/freedom', eyebrow: 'A life beyond one window',
      title: ['Keep', 'becoming.'], description: 'Dance in a different body. Learn a new language. Build the tools. Choose where the next door leads.',
      note: 'The thread through all of it is Astra: creating more ways to move, make, and connect.', action: 'Find Astra', section: 'contact',
      image: 'art/feeds/instagram-doz3schid20-20261029.jpg', alt: 'Astra’s colorful spiral galaxy imagery from her Instagram', credit: 'Astra’s galaxy · from her Instagram', tag: 'By Astra. Still becoming.' }
  ];
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  let dialog, current = 0, returnFocus, animation = 0, last = 0, time = 0;
  let paused = false, context, gain, tones = [], sounding = false, soundPending = false;
  let width = 1, height = 1, cursor = { x: .7, y: .5 }, pointers = [], cssReady;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let canvas, ctx, headline, description, note, eyebrow, image, caption, path, tag, primary, motionButton, soundButton;
  const navButtons = [];
  const stars = Array.from({ length: 620 }, (_, i) => ({
    angle: i * 2.399963, distance: Math.sqrt((i + .5) / 620), size: .4 + (i % 7) * .19,
    phase: (i * .618) % (Math.PI * 2)
  }));
  function install() {
    const style = make('link'); style.rel = 'stylesheet'; style.href = asset('find-astra-20261128.css?v=20261128a');
    cssReady = new Promise((resolve, reject) => { style.onload = resolve; style.onerror = reject; });
    document.head.append(style);
    dialog = make('dialog', 'fa-entrance'); dialog.id = 'find-astra-entrance';
    dialog.setAttribute('aria-labelledby', 'fa-title');
    const shell = make('div', 'fa-shell');
    canvas = make('canvas', 'fa-sky'); canvas.setAttribute('aria-hidden', 'true');
    ctx = canvas.getContext('2d');
    const header = make('header', 'fa-header');
    const wordmark = make('span', 'fa-wordmark', 'find /astra');
    const controls = make('div', 'fa-controls');
    motionButton = make('button', 'fa-control', 'Pause motion'); motionButton.type = 'button';
    motionButton.addEventListener('click', () => { paused = !paused; syncMotion(); });
    soundButton = make('button', 'fa-control', 'Sound off'); soundButton.type = 'button'; soundButton.setAttribute('aria-pressed', 'false');
    soundButton.addEventListener('click', toggleSound);
    const close = make('button', 'fa-close', 'Close ×'); close.type = 'button'; close.setAttribute('aria-label', 'Close find /astra');
    close.addEventListener('click', () => dialog.close());
    controls.append(motionButton, soundButton, close); header.append(wordmark, controls);
    const stage = make('div', 'fa-stage');
    const copy = make('div', 'fa-copy'); copy.setAttribute('aria-live', 'polite'); copy.setAttribute('aria-atomic', 'true');
    eyebrow = make('p', 'fa-eyebrow');
    headline = make('h2', 'fa-title'); headline.id = 'fa-title';
    description = make('p', 'fa-description'); note = make('p', 'fa-note');
    primary = make('button', 'fa-primary'); primary.type = 'button'; primary.addEventListener('click', enterSection);
    copy.append(eyebrow, headline, description, note, primary);
    const art = make('figure', 'fa-art');
    const orbit = make('div', 'fa-orbit'); orbit.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 3; i++) orbit.append(make('i', 'fa-ring fa-ring-' + i));
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('viewBox', '-110 -110 220 220'); svg.classList.add('fa-window');
    svg.setAttribute('role', 'img');
    const defs = document.createElementNS(svgNS, 'defs');
    const clip = document.createElementNS(svgNS, 'clipPath'); clip.id = 'fa-star-clip';
    const outline = document.createElementNS(svgNS, 'path');
    outline.setAttribute('d', document.getElementById('star').getAttribute('d')); clip.append(outline); defs.append(clip);
    image = document.createElementNS(svgNS, 'image');
    for (const [key, value] of Object.entries({ x: '-105', y: '-105', width: '210', height: '210', preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#fa-star-clip)' })) image.setAttribute(key, value);
    const edge = outline.cloneNode(); edge.setAttribute('fill', 'none'); edge.setAttribute('stroke', '#ffffff65'); edge.setAttribute('stroke-width', '.45');
    svg.append(defs, image, edge);
    const star = make('button', 'fa-star-button'); star.type = 'button'; star.setAttribute('aria-label', 'Scatter a constellation');
    star.append(svg); star.addEventListener('click', scatter);
    const marker = make('span', 'fa-marker', '✦'); marker.setAttribute('aria-hidden', 'true');
    caption = make('figcaption', 'fa-caption');
    art.append(orbit, star, marker, caption); stage.append(copy, art);
    const rail = make('nav', 'fa-rail'); rail.setAttribute('aria-label', 'Explore Astra’s world');
    chapters.forEach((chapter, i) => {
      const button = make('button', 'fa-chapter'); button.type = 'button';
      const icon = make('span', 'fa-nav-star', '✦'); icon.setAttribute('aria-hidden', 'true');
      button.append(icon, make('span', '', chapter.name)); button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => select(i)); navButtons.push(button); rail.append(button);
    });
    const footer = make('footer', 'fa-footer'); path = make('span', 'fa-path'); tag = make('span', 'fa-tag');
    footer.append(path, tag, make('span', 'fa-signature', 'By Astra'));
    shell.append(canvas, header, stage, rail, footer); dialog.append(shell); document.body.append(dialog);
    dialog.addEventListener('pointermove', event => {
      const rect = canvas.getBoundingClientRect(); cursor = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
      if (!motion.matches && !paused && pointers.length < 30) pointers.push({ x: cursor.x * width, y: cursor.y * height, life: 1 });
    });
    dialog.addEventListener('close', cleanup);
    document.addEventListener('visibilitychange', () => {
      if (!dialog.open) return;
      if (document.hidden) { stopFrame(); if (context) context.suspend().catch(() => {}); }
      else { syncMotion(); if (context && sounding) context.resume().catch(() => {}); }
    });
    new ResizeObserver(resize).observe(shell);
    motion.addEventListener('change', syncMotion);
    select(0); syncMotion();
  }
  function select(index) {
    current = index; const c = chapters[index];
    eyebrow.textContent = c.eyebrow;
    headline.replaceChildren(make('span', '', c.title[0]), make('em', '', c.title[1]));
    description.textContent = c.description; note.textContent = c.note; primary.textContent = c.action;
    image.setAttribute('href', asset(c.image)); image.parentNode.setAttribute('aria-label', c.alt);
    caption.textContent = c.credit; path.textContent = c.path; tag.textContent = c.tag;
    navButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    dialog.dataset.chapter = String(index);
    if (!motion.matches && !paused) {
      document.querySelector('.fa-copy').animate([{ opacity: .3, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 500, easing: 'ease-out' });
    }
    if (sounding && context) tune();
  }
  function enterSection() {
    const c = chapters[current];
    // A navigation owns the new focus destination; the queued close event must
    // not return it to the old terminal/header after this section receives it.
    returnFocus = null;
    dialog.close();
    const section = document.getElementById(c.section);
    const target = c.target === 'iris' ? [...document.querySelectorAll('#web .polaroid')].find(n => /iris/i.test(n.textContent)) || section : section;
    if (target) {
      target.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth', block: 'start' });
      const focus = target.querySelector('h2, button, a') || target;
      const old = focus.getAttribute('tabindex'); focus.setAttribute('tabindex', '-1'); focus.focus({ preventScroll: true });
      focus.addEventListener('blur', () => old === null ? focus.removeAttribute('tabindex') : focus.setAttribute('tabindex', old), { once: true });
    }
  }
  function resize() {
    if (!dialog.open) return;
    stopFrame();
    const rect = canvas.getBoundingClientRect(); width = rect.width; height = rect.height;
    const dpr = Math.min(devicePixelRatio || 1, 1.7);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    if (ctx) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(0); }
  }
  function draw(now) {
    if (!ctx || !dialog.open) return;
    const delta = last ? Math.min((now - last) / 1000, .06) : 0; last = now; time += delta;
    ctx.clearRect(0, 0, width, height);
    const centerX = width * (width < 720 ? .5 : .73), centerY = height * .43;
    const radius = Math.max(width, height) * .67;
    for (const s of stars) {
      const a = s.angle + time * .012 + s.distance * 3.1;
      const r = s.distance * radius;
      const x = centerX + Math.cos(a) * r + (cursor.x - .5) * s.distance * 12;
      const y = centerY + Math.sin(a) * r * .57 + (cursor.y - .5) * s.distance * 8;
      const alpha = (.14 + .33 * (.5 + .5 * Math.sin(time * .4 + s.phase))) * (x < width * .46 && width > 720 ? .3 : 1);
      ctx.fillStyle = `rgba(225,228,237,${alpha})`; ctx.beginPath(); ctx.arc(x, y, s.size, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = pointers.length - 1; i >= 0; i--) {
      const p = pointers[i]; p.life -= delta * .75;
      if (p.life <= 0) { pointers.splice(i, 1); continue; }
      ctx.strokeStyle = `rgba(255,255,255,${p.life * .38})`; ctx.lineWidth = .6;
      ctx.beginPath(); ctx.moveTo(p.x - 4, p.y); ctx.lineTo(p.x + 4, p.y); ctx.moveTo(p.x, p.y - 4); ctx.lineTo(p.x, p.y + 4); ctx.stroke();
      if (i && Math.hypot(p.x - pointers[i - 1].x, p.y - pointers[i - 1].y) < 120) {
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pointers[i - 1].x, pointers[i - 1].y); ctx.stroke();
      }
    }
    if (!paused && !motion.matches && !document.hidden) animation = requestAnimationFrame(draw);
  }
  function scatter() {
    if (paused || motion.matches) return;
    pointers = Array.from({ length: 24 }, (_, i) => ({ x: width * .7 + Math.cos(i * 2.399) * (30 + i * 8), y: height * .43 + Math.sin(i * 2.399) * (30 + i * 5), life: 2 }));
  }
  function stopFrame() { cancelAnimationFrame(animation); animation = 0; last = 0; }
  function syncMotion() {
    if (!dialog) return; stopFrame();
    const stopped = paused || motion.matches;
    dialog.classList.toggle('fa-still', stopped);
    motionButton.textContent = motion.matches ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion';
    motionButton.disabled = motion.matches; motionButton.setAttribute('aria-pressed', String(stopped));
    if (stopped) pointers = [];
    if (dialog.open && !document.hidden) draw(0);
  }
  function tune() {
    const base = [130.81, 146.83, 164.81, 110, 174.61][current];
    tones.forEach((osc, i) => osc.frequency.setTargetAtTime(base * [1, 1.5, 2, 2.5][i], context.currentTime, .8));
  }
  async function toggleSound() {
    if (soundPending) return;
    soundPending = true;
    try {
      if (sounding) { sounding = false; await context.suspend(); }
      else {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw new Error('Audio unavailable');
        if (!context) {
          context = new Audio(); gain = context.createGain(); gain.gain.value = .012; gain.connect(context.destination);
          tones = [1, 1.5, 2, 2.5].map(() => { const osc = context.createOscillator(); osc.type = 'sine'; osc.connect(gain); osc.start(); return osc; });
        }
        await context.resume();
        if (!dialog.open || document.hidden) { await context.suspend(); return; }
        sounding = true; tune();
      }
      soundButton.textContent = sounding ? 'Sound on' : 'Sound off'; soundButton.setAttribute('aria-pressed', String(sounding));
    } catch { soundButton.textContent = 'Sound unavailable'; soundButton.disabled = true; }
    finally { soundPending = false; }
  }
  function cleanup() {
    stopFrame(); pointers = []; sounding = false;
    if (context) context.suspend().catch(() => {});
    soundButton.textContent = soundButton.disabled ? 'Sound unavailable' : 'Sound off'; soundButton.setAttribute('aria-pressed', 'false');
    document.body.style.overflow = dialog.dataset.previousOverflow || '';
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  }
  async function open(trigger) {
    if (dialog?.open) return;
    if (!dialog) install();
    try { await cssReady; } catch { document.getElementById('vr')?.scrollIntoView(); return; }
    if (dialog.open) return;
    returnFocus = trigger || document.activeElement;
    const banner = document.getElementById('editorial-preview-banner');
    dialog.style.setProperty('--fa-top', banner ? `${banner.getBoundingClientRect().height}px` : '0px');
    select(0); dialog.dataset.previousOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    dialog.showModal(); dialog.querySelector('.fa-close').focus(); resize(); syncMotion();
  }
  const brand = document.querySelector('header .brand');
  if (brand) { brand.setAttribute('aria-haspopup', 'dialog'); brand.setAttribute('aria-controls', 'find-astra-entrance'); brand.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); open(brand); }); }
  document.getElementById('term-form')?.addEventListener('submit', e => {
    const input = document.getElementById('term-in');
    if (input.value.trim().toLowerCase().replace(/\s+/g, ' ') !== 'find /astra') return;
    e.preventDefault(); e.stopImmediatePropagation(); input.value = '';
    document.getElementById('term').append(make('div', 'dim', '$ find /astra — opening the constellation'));
    open(input);
  }, true);
})();
