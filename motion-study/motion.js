(() => {
  const canvas = document.querySelector('#motion-canvas');
  const ctx = canvas.getContext('2d');
  const stage = document.querySelector('#stage');
  const timeline = document.querySelector('#timeline');
  const timelineFill = document.querySelector('#timeline-fill');
  const timeReadout = document.querySelector('#time-readout');
  const sceneIndex = document.querySelector('#scene-index');
  const sceneName = document.querySelector('#scene-name');
  const playToggle = document.querySelector('#play-toggle');
  const fullscreenToggle = document.querySelector('#fullscreen-toggle');
  const duration = 21.6;
  const segmentDuration = duration / 4;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const palette = [
    ['#f4edf8', '#ead7f2', '#f8f4f8'],
    ['#f8e9ed', '#edcde9', '#f7f2f6'],
    ['#e7f1f3', '#d9dafa', '#f3eff8'],
    ['#f1e9f7', '#f7dfe9', '#f5f2ef'],
  ];
  const names = ['IDEAS, IN MOTION', 'MAKE IT MATTER', 'BUILT TO CONNECT', 'PROJECTSKEVV'];
  const pointer = { x: 0, y: 0, down: false, lastX: 0, resume: false };
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let time = 0;
  let lastFrame = 0;
  let playing = !reducedMotion.matches;
  let displayedPlaying = null;

  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function ease(value) { const t = clamp(value, 0, 1); return t * t * (3 - 2 * t); }
  function wave(value, speed = 1) { return Math.sin(value * speed); }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function drawBackground(t) {
    const part = t / segmentDuration;
    const index = Math.floor(part) % palette.length;
    const next = (index + 1) % palette.length;
    const local = ease(part % 1);
    const c = palette[index].map((color, i) => colorMix(color, palette[next][i], local));
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, c[0]);
    gradient.addColorStop(.55, c[1]);
    gradient.addColorStop(1, c[2]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(width * (.5 + .16 * Math.sin(t * .36)), height * .45, 0, width * .5, height * .48, Math.max(width, height) * .68);
    glow.addColorStop(0, 'rgba(255,255,255,.34)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);
  }

  function colorMix(one, two, amount) {
    const a = one.match(/[a-f\d]{2}/gi).map((hex) => parseInt(hex, 16));
    const b = two.match(/[a-f\d]{2}/gi).map((hex) => parseInt(hex, 16));
    return `rgb(${a.map((value, i) => Math.round(mix(value, b[i], amount))).join(' ')})`;
  }

  function roundedRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }

  function text(value, x, y, size, color, weight = 400, align = 'left') {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(value, x, y);
  }

  function drawLabel(value, x, y, align = 'left') {
    ctx.save();
    ctx.fillStyle = '#68636e';
    ctx.font = '600 10px Arial, Helvetica, sans-serif';
    ctx.textAlign = align;
    ctx.letterSpacing = '1.4px';
    ctx.fillText(value.toUpperCase(), x, y);
    ctx.restore();
  }

  function drawPaper(x, y, w, h, rotation, variant = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.shadowColor = 'rgba(55,38,72,.16)';
    ctx.shadowBlur = 36;
    ctx.shadowOffsetY = 20;
    roundedRect(-w / 2, -h / 2, w, h, 5, variant ? '#f9f7f3' : '#fff', 'rgba(50,45,56,.08)');
    ctx.shadowColor = 'transparent';
    const pad = w * .12;
    text(variant ? 'PROJECT / 04' : 'FIELD NOTES', -w / 2 + pad, -h / 2 + pad + 9, Math.max(8, w * .022), '#78737b', 600);
    if (variant) {
      text('One clear', -w / 2 + pad, -h / 2 + h * .38, w * .105, '#27242c', 500);
      text('point of view.', -w / 2 + pad, -h / 2 + h * .51, w * .105, '#27242c', 500);
      ctx.fillStyle = '#d4b2df';
      ctx.fillRect(-w / 2 + pad, -h / 2 + h * .66, w * .56, 4);
    } else {
      for (let i = 0; i < 5; i += 1) {
        const lineWidth = w * (.69 - (i % 3) * .1);
        ctx.fillStyle = i === 2 ? '#ce9ddc' : '#e4e1e7';
        ctx.fillRect(-w / 2 + pad, -h / 2 + h * (.31 + i * .105), lineWidth, i === 2 ? 5 : 3);
      }
      ctx.strokeStyle = '#e2dce6';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w * .2, h * .16, w * .14, .3, Math.PI * 1.8);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPhone(x, y, scale, rotation, t) {
    const w = 180 * scale;
    const h = 350 * scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.shadowColor = 'rgba(40,23,55,.26)';
    ctx.shadowBlur = 48 * scale;
    ctx.shadowOffsetY = 30 * scale;
    roundedRect(-w / 2, -h / 2, w, h, 25 * scale, '#19181f', 'rgba(255,255,255,.8)');
    ctx.shadowColor = 'transparent';
    roundedRect(-w / 2 + 7 * scale, -h / 2 + 8 * scale, w - 14 * scale, h - 16 * scale, 19 * scale, '#f0d7f3');
    const screen = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    screen.addColorStop(0, '#fad1dc');
    screen.addColorStop(.52, '#dfc5f0');
    screen.addColorStop(1, '#a889dc');
    roundedRect(-w / 2 + 8 * scale, -h / 2 + 9 * scale, w - 16 * scale, h - 18 * scale, 18 * scale, screen);
    roundedRect(-22 * scale, -h / 2 + 13 * scale, 44 * scale, 8 * scale, 5 * scale, '#1e1b24');
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 9 * scale, -h / 2 + 10 * scale, w - 18 * scale, h - 20 * scale, 17 * scale);
    ctx.clip();
    ctx.globalAlpha = .42;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(w * .12, h * (.1 + .025 * Math.sin(t * 2)), 42 * scale, 0, Math.PI * 2);
    ctx.fill();
    text('MAKE', -w * .31, h * .04, 20 * scale, '#4d3261', 700);
    text('IT MOVE.', -w * .31, h * .14, 13 * scale, '#4d3261', 600);
    roundedRect(-w * .31, h * .26, w * .62, 72 * scale, 8 * scale, 'rgba(255,255,255,.7)');
    ctx.restore();
    roundedRect(-4 * scale, h / 2 - 16 * scale, 8 * scale, 3 * scale, 3 * scale, '#27232c');
    ctx.restore();
  }

  function drawOrb(x, y, radius, t) {
    const gradient = ctx.createRadialGradient(x - radius * .35, y - radius * .42, radius * .08, x, y, radius);
    gradient.addColorStop(0, '#fff3ff');
    gradient.addColorStop(.24, '#e7b9ef');
    gradient.addColorStop(.7, '#b889d9');
    gradient.addColorStop(1, '#8158aa');
    ctx.save();
    ctx.shadowColor = 'rgba(90,50,130,.2)';
    ctx.shadowBlur = radius * .5;
    ctx.shadowOffsetY = radius * .22;
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y + Math.sin(t * 1.6) * radius * .05, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCube(x, y, size, rotation, color = '#ee5aa7') {
    const s = size;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.shadowColor = 'rgba(46,29,66,.2)';
    ctx.shadowBlur = s * .28;
    ctx.shadowOffsetY = s * .18;
    ctx.beginPath();
    ctx.moveTo(0, -s * .54); ctx.lineTo(s * .48, -s * .28); ctx.lineTo(0, 0); ctx.lineTo(-s * .48, -s * .28); ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.beginPath();
    ctx.moveTo(-s * .48, -s * .28); ctx.lineTo(0, 0); ctx.lineTo(0, s * .52); ctx.lineTo(-s * .48, s * .22); ctx.closePath();
    ctx.fillStyle = '#ba4196'; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(s * .48, -s * .28); ctx.lineTo(s * .48, s * .22); ctx.lineTo(0, s * .52); ctx.closePath();
    ctx.fillStyle = '#883b9f'; ctx.fill();
    ctx.restore();
  }

  function sceneOne(t, vw, vh) {
    const mobile = vw < 700;
    const size = Math.min(vw, 1440);
    const headline = mobile ? size * .105 : size * .075;
    const shift = pointer.x * vw * .025;
    drawLabel('A CREATIVE COMPANY / 2026', -vw * .42, -vh * .26);
    text('IDEAS,', -vw * .42, -vh * .13, headline, '#1d1a23', 700);
    text('IN MOTION.', -vw * .42, -vh * .13 + headline * .92, headline, '#a442c3', 700);
    drawPaper(vw * .15 + shift * .35, vh * .03, vw * .22, vh * .35, -.13 + .025 * Math.sin(t * 1.2), 1);
    drawPaper(vw * .29 + shift * .2, vh * .08, vw * .2, vh * .3, .11 + .02 * Math.sin(t), 0);
    drawPhone(vw * .14 - shift * .25, vh * .02 + Math.sin(t * 1.4) * 10, Math.min(vw / 1100, 1.15), -.16 + .055 * Math.sin(t * .8), t);
    drawOrb(vw * .37 + shift * .2, vh * .22, vw * .065, t);
    drawCube(vw * .38, -vh * .2 + Math.sin(t * 1.4) * 10, vw * .095, .25 + t * .32, '#ee5aa7');
    drawCube(-vw * .32, vh * .23 + Math.sin(t * 1.8) * 12, vw * .07, -.15 - t * .2, '#f0a74d');
  }

  function sceneTwo(t, vw, vh) {
    const mobile = vw < 700;
    const size = Math.min(vw, 1440);
    const headline = mobile ? size * .1 : size * .085;
    const turn = ease(t / segmentDuration);
    drawLabel('CAMPAIGNS / MADE TO BE FELT', -vw * .42, -vh * .27);
    text('MAKE IT', -vw * .42, -vh * .13, headline, '#1d1a23', 700);
    text('MATTER.', -vw * .42, -vh * .13 + headline * .94, headline, '#e64d91', 700);
    ctx.save();
    ctx.translate(vw * .2 + pointer.x * 12, vh * .06);
    ctx.rotate(-.09 + .05 * Math.sin(t * 1.1));
    ctx.shadowColor = 'rgba(60,33,70,.21)';
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 22;
    roundedRect(-vw * .14, -vh * .25, vw * .28, vh * .5, 6, '#fff');
    ctx.shadowColor = 'transparent';
    const panel = ctx.createLinearGradient(-vw * .13, -vh * .2, vw * .12, vh * .24);
    panel.addColorStop(0, '#fa9bca'); panel.addColorStop(.5, '#c8a0e6'); panel.addColorStop(1, '#8270cb');
    roundedRect(-vw * .12, -vh * .18, vw * .24, vh * .3, 4, panel);
    ctx.globalAlpha = .82;
    ctx.fillStyle = '#f8edf5';
    ctx.beginPath(); ctx.ellipse(vw * .02, vh * .02, vw * (.075 + .014 * turn), vh * .09, .1, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    text('OBJECT / 01', -vw * .115, vh * .17, Math.max(8, vw * .012), '#726d77', 600);
    ctx.restore();
    drawOrb(vw * .36, -vh * .18 + Math.sin(t * 1.8) * 13, vw * .062, t);
    drawCube(-vw * .29, vh * .2, vw * .105, t * .38, '#ff65a8');
    drawPaper(-vw * .18, -vh * .15, vw * .17, vh * .24, .14 + t * .025, 0);
    drawLabel('DIRECTION / IMAGE / DETAIL', vw * .4, vh * .29, 'right');
  }

  function sceneThree(t, vw, vh) {
    const size = Math.min(vw, 1440);
    const headline = vw < 700 ? size * .091 : size * .072;
    const cx = vw * .12 + pointer.x * 15;
    const cy = vh * .04 + pointer.y * 9;
    const radius = Math.min(vw * .2, vh * .28);
    drawLabel('IDENTITY / CONTENT / DIGITAL', -vw * .42, -vh * .27);
    text('BUILT TO', -vw * .42, -vh * .13, headline, '#1d1a23', 700);
    text('CONNECT.', -vw * .42, -vh * .13 + headline * .9, headline, '#5e62c8', 700);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t * .13);
    ctx.strokeStyle = 'rgba(83,75,101,.27)';
    ctx.lineWidth = 1;
    for (let ring = 0; ring < 3; ring += 1) {
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * (1 + ring * .32), radius * (.72 + ring * .26), ring * .5, 0, Math.PI * 2);
      ctx.stroke();
    }
    const points = [0, 1, 2, 3, 4, 5];
    const colors = ['#d75aab', '#e69a61', '#6c79ce', '#bb8ad6', '#e0717f', '#7bb4b1'];
    points.forEach((point, i) => {
      const a = point * Math.PI / 3;
      const x = Math.cos(a) * radius * (1 + .1 * Math.sin(t + i));
      const y = Math.sin(a) * radius * .77;
      ctx.strokeStyle = 'rgba(83,75,101,.32)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = colors[i];
      ctx.shadowColor = `${colors[i]}66`; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(x, y, Math.max(7, vw * .012), 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    });
    const core = ctx.createRadialGradient(-18, -20, 2, 0, 0, radius * .4);
    core.addColorStop(0, '#fff'); core.addColorStop(.4, '#e7c5ef'); core.addColorStop(1, '#906bb7');
    ctx.fillStyle = core; ctx.beginPath(); ctx.arc(0, 0, radius * .34, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    drawPaper(vw * .32, -vh * .15, vw * .16, vh * .25, .08 + Math.sin(t) * .035, 1);
    drawCube(-vw * .3, vh * .2, vw * .07, t * .24, '#db6fae');
    drawLabel('ONE IDEA / MANY TOUCHPOINTS', vw * .4, vh * .29, 'right');
  }

  function sceneFour(t, vw, vh) {
    const size = Math.min(vw, 1440);
    const mobile = vw < 700;
    const headline = mobile ? size * .13 : size * .11;
    drawLabel('PROJECTSKEVV / CREATIVE COMPANY', 0, -vh * .24, 'center');
    ctx.save();
    ctx.translate(pointer.x * 11, 0);
    text('PROJECTS', 0, -headline * .08, headline, '#1c1922', 700, 'center');
    text('KEVV', 0, headline * .8, headline * 1.08, '#d84c9e', 700, 'center');
    ctx.restore();
    const labels = ['AI FILM', 'IMAGE', 'BRAND', 'SYSTEMS'];
    labels.forEach((label, i) => {
      const x = (i - 1.5) * vw * .18;
      const y = vh * .16 + Math.sin(t * 1.3 + i * 1.4) * 13;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(t * .45 + i) * .06);
      roundedRect(-vw * .075, -19, vw * .15, 38, 20, i === 2 ? '#d94e9e' : 'rgba(255,255,255,.7)', 'rgba(38,35,44,.14)');
      text(label, 0, 4, Math.max(8, vw * .012), i === 2 ? '#fff' : '#49454f', 600, 'center');
      ctx.restore();
    });
    drawOrb(-vw * .29, -vh * .08 + Math.sin(t) * 12, vw * .052, t);
    drawCube(vw * .31, -vh * .08, vw * .075, t * .35, '#ee62a4');
    drawLabel('A POINT OF VIEW IN EVERY FRAME', 0, vh * .28, 'center');
  }

  function renderScene(index, localTime, vw, vh, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const motionScale = width / vw;
    ctx.translate(width / 2, height / 2);
    ctx.scale(motionScale, motionScale);
    if (vw >= 700) ctx.translate(pointer.x * 14, pointer.y * 8);
    const scenes = [sceneOne, sceneTwo, sceneThree, sceneFour];
    scenes[index](localTime, vw, vh);
    ctx.restore();
  }

  function drawParticles(t) {
    const count = Math.min(48, Math.round(width * height / 27000));
    ctx.save();
    for (let i = 0; i < count; i += 1) {
      const x = (i * 131.7 + 37) % width;
      const y = (i * 79.3 + t * (8 + i % 3 * 4)) % height;
      const alpha = .1 + .11 * (.5 + .5 * Math.sin(t * .7 + i));
      ctx.fillStyle = `rgba(77,65,95,${alpha})`;
      ctx.beginPath(); ctx.arc(x, y, i % 7 === 0 ? 1.7 : .8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function setInterface() {
    const progress = time / duration;
    timeline.value = String(time);
    timelineFill.style.width = `${progress * 100}%`;
    const seconds = Math.floor(time);
    timeReadout.textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    const currentScene = Math.min(3, Math.floor(time / segmentDuration));
    sceneIndex.textContent = `${String(currentScene + 1).padStart(2, '0')} / 04`;
    sceneName.textContent = names[currentScene];
    if (displayedPlaying !== playing) {
      playToggle.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation');
      playToggle.innerHTML = playing
        ? '<svg class="pause-symbol" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 3.5v11M13 3.5v11" /></svg>'
        : '<svg class="play-symbol" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 3v12l10-6z" /></svg>';
      displayedPlaying = playing;
    }
  }

  function draw(timestamp = 0) {
    const delta = lastFrame ? Math.min((timestamp - lastFrame) / 1000, .05) : 0;
    lastFrame = timestamp;
    if (playing && !pointer.down) time = (time + delta) % duration;

    drawBackground(time);
    drawParticles(time);
    const virtualWidth = width / (width < 700 ? width / 430 : Math.min(width / 1440, height / 900));
    const virtualHeight = height / (width < 700 ? width / 430 : Math.min(width / 1440, height / 900));
    const rawIndex = Math.floor(time / segmentDuration);
    const index = Math.min(3, rawIndex);
    const localTime = time - index * segmentDuration;
    const phase = localTime / segmentDuration;
    const fadeStart = .82;
    const fade = phase > fadeStart ? ease((phase - fadeStart) / (1 - fadeStart)) : 0;
    renderScene(index, localTime, virtualWidth, virtualHeight, 1 - fade);
    if (fade > 0) renderScene((index + 1) % 4, 0, virtualWidth, virtualHeight, fade);
    setInterface();
    requestAnimationFrame(draw);
  }

  playToggle.addEventListener('click', () => { playing = !playing; });
  timeline.addEventListener('input', () => {
    time = clamp(Number(timeline.value), 0, duration - .001);
    playing = false;
  });
  canvas.addEventListener('pointerdown', (event) => {
    pointer.down = true;
    pointer.lastX = event.clientX;
    pointer.resume = playing;
    playing = false;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    pointer.x = clamp((event.clientX / width - .5) * 2, -1, 1);
    pointer.y = clamp((event.clientY / height - .5) * 2, -1, 1);
    if (!pointer.down) return;
    const distance = event.clientX - pointer.lastX;
    time = (time + distance / Math.max(width, 1) * duration * 1.35 + duration) % duration;
    pointer.lastX = event.clientX;
  });
  function releasePointer(event) {
    if (!pointer.down) return;
    pointer.down = false;
    playing = pointer.resume;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  }
  canvas.addEventListener('pointerup', releasePointer);
  canvas.addEventListener('pointercancel', releasePointer);
  stage.addEventListener('wheel', (event) => {
    event.preventDefault();
    time = (time + (event.deltaY + event.deltaX) * .008 + duration) % duration;
  }, { passive: false });
  stage.addEventListener('keydown', (event) => {
    if (event.code === 'Space') { event.preventDefault(); playing = !playing; }
    if (event.code === 'ArrowRight') { time = (time + 1.2) % duration; }
    if (event.code === 'ArrowLeft') { time = (time - 1.2 + duration) % duration; }
  });
  stage.tabIndex = 0;
  fullscreenToggle.addEventListener('click', async () => {
    if (!document.fullscreenElement) await stage.requestFullscreen?.();
    else await document.exitFullscreen?.();
    fullscreenToggle.setAttribute('aria-label', document.fullscreenElement ? 'Exit full screen' : 'Enter full screen');
    resize();
  });
  reducedMotion.addEventListener?.('change', (event) => { if (event.matches) playing = false; });
  window.addEventListener('resize', resize);
  resize();
  setInterface();
  requestAnimationFrame(draw);
})();
