/* ============================================================
   COLLECT THE PIECES OF MY HEART — script.js
   ============================================================ */

'use strict';

/* ── Config ─────────────────────────────────────────────────── */
const TOTAL_HEARTS = 12;

const MESSAGES = [
  "In every quiet moment,\nmy thoughts find their way\nback to you — \nas if my soul\nknows where home is.",
  "You are not just someone I love.\nYou are the reason\nsilence feels full,\nand time feels\nworth keeping.",
  "I have loved you\nin every version of myself\nthat has ever existed —\nand I will love you\nin every one still to come.",
  "The way you laugh\nwhen no one is watching\nis the most beautiful sound\nmy heart\nhas ever heard.",
  "You didn't complete me.\nYou reminded me\nthat I was already whole —\nand that I wanted\nto share that wholeness with you.",
  "Some loves are quiet.\nYours is the kind\nthat rearranges everything —\ngently, permanently,\nwithout warning.",
  "I don't believe in coincidences.\nI believe in the slow, deliberate gravity\nthat pulls two souls\ninto the same orbit\nat exactly the right time.",
  "Every morning I wake knowing you exist\nis a morning\nI choose\nto be\nmy best self.",
  "You are my favorite\nunfinished sentence —\nthe one I never want\nto reach\nthe end of.",
  "I have found entire universes\nin the space\nbetween\nyour words\nand your silences.",
  "Before you,\nloneliness was familiar.\nAfter you,\nI forgot\nwhat it felt like.",
  "If I could write our story,\nI'd write it\nexactly as it happened —\nbeautiful imperfections\nand all.",
];

/* ── State ──────────────────────────────────────────────────── */
let collectedHearts = 0;
let currentMsgIndex = -1;
let msgQueue = [...Array(TOTAL_HEARTS).keys()];
shuffle(msgQueue);

/* ── DOM References ─────────────────────────────────────────── */
const starCanvas   = document.getElementById('starCanvas');
const act1         = document.getElementById('act1');
const act2         = document.getElementById('act2');
const act3         = document.getElementById('act3');
const line1        = document.getElementById('line1');
const line2        = document.getElementById('line2');
const line3        = document.getElementById('line3');
const photoWrapper = document.getElementById('photoWrapper');
const enterBtn     = document.getElementById('enterBtn');
const heartsWrap   = document.getElementById('heartsContainer');
const progressLabel= document.getElementById('progressLabel');
const progressFill = document.getElementById('progressFill');
const msgOverlay   = document.getElementById('msgOverlay');
const msgCard      = document.getElementById('msgCard');
const msgText      = document.getElementById('msgText');
const msgClose     = document.getElementById('msgClose');
const bgAudio      = document.getElementById('bgAudio');
const confCanvas   = document.getElementById('confettiCanvas');
const fl1          = document.getElementById('fl1');
const fl2          = document.getElementById('fl2');
const fl3          = document.getElementById('fl3');
const birthdayText = document.getElementById('birthdayText');

/* ══════════════════════════════════════════════════════════════
   STAR CANVAS
   ══════════════════════════════════════════════════════════════ */
const sCtx = starCanvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  starCanvas.width  = window.innerWidth;
  starCanvas.height = window.innerHeight;
}

function initStars(count = 220) {
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x:       Math.random() * starCanvas.width,
      y:       Math.random() * starCanvas.height,
      r:       Math.random() * 1.2 + 0.2,
      alpha:   Math.random(),
      speed:   Math.random() * 0.004 + 0.001,
      phase:   Math.random() * Math.PI * 2,
    });
  }
}

function drawStars(ts) {
  sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  stars.forEach(s => {
    s.alpha = 0.3 + 0.7 * Math.abs(Math.sin(s.phase + ts * s.speed));
    sCtx.beginPath();
    sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    sCtx.fillStyle = `rgba(255, 248, 230, ${s.alpha})`;
    sCtx.fill();
  });
  requestAnimationFrame(drawStars);
}

resizeCanvas();
initStars();
requestAnimationFrame(drawStars);
window.addEventListener('resize', () => { resizeCanvas(); initStars(); });

/* ══════════════════════════════════════════════════════════════
   ACT 1 — INTRO SEQUENCE
   ══════════════════════════════════════════════════════════════ */
function runAct1() {
  setTimeout(() => line1.classList.add('visible'), 800);
  setTimeout(() => line2.classList.add('visible'), 2400);
  setTimeout(() => line3.classList.add('visible'), 3800);
  setTimeout(() => photoWrapper.classList.add('visible'), 5400);
  setTimeout(() => enterBtn.classList.add('visible'), 7000);
}
runAct1();

enterBtn.addEventListener('click', () => {
  // Start audio on user gesture
  bgAudio.volume = 0;
  bgAudio.play().catch(() => {});
  fadeIn(bgAudio, 0.45, 3000);

  // Transition to Act 2
  act1.style.opacity = '0';
  act1.style.pointerEvents = 'none';
  setTimeout(() => {
    act1.classList.remove('active');
    act2.classList.add('active');
    setTimeout(spawnHearts, 600);
  }, 1400);
});

/* ══════════════════════════════════════════════════════════════
   ACT 2 — HEARTS
   ══════════════════════════════════════════════════════════════ */
function spawnHearts() {
  heartsWrap.innerHTML = '';
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (let i = 0; i < TOTAL_HEARTS; i++) {
    const el = document.createElement('div');
    el.className = 'heart-item';
    el.dataset.index = i;

    // Random position (avoid edges)
    const left = 8 + Math.random() * 82;
    const top  = 10 + Math.random() * 75;
    const size = 36 + Math.random() * 32;
    const dur  = 5 + Math.random() * 4;
    const delay= Math.random() * 3;
    const rot  = -8 + Math.random() * 16;
    const hue  = Math.random() < 0.6 ? '#c9a84c' : (Math.random() < 0.5 ? '#a84c6a' : '#4ca86a');

    el.style.cssText = `
      left: ${left}%;
      top: ${top}%;
      --dur: ${dur}s;
      --delay: -${delay}s;
      --rot: ${rot}deg;
    `;

    el.innerHTML = heartSVG(size, hue);
    heartsWrap.appendChild(el);

    el.addEventListener('click', () => onHeartClick(el, i));
  }
}

function heartSVG(size, color) {
  return `<svg class="heart-svg" width="${size}" height="${size}" viewBox="0 0 100 90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 85 C50 85 5 52 5 27 C5 13 16 4 28 4 C37 4 45 9 50 17 C55 9 63 4 72 4 C84 4 95 13 95 27 C95 52 50 85 50 85Z"
      fill="${color}" fill-opacity="0.82" stroke="${lighten(color)}" stroke-width="1"/>
    <path d="M30 22 C25 28 22 36 28 42" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-linecap="round" fill="none"/>
  </svg>`;
}

function lighten(hex) {
  return hex + '99';
}

function onHeartClick(el, idx) {
  if (el.classList.contains('burst')) return;
  el.classList.add('burst');

  // Particles
  burstParticles(el);

  // Remove element after animation
  setTimeout(() => el.remove(), 520);

  // Show message
  collectedHearts++;
  const msgIdx = msgQueue[collectedHearts - 1] % MESSAGES.length;
  showMessage(MESSAGES[msgIdx]);

  // Update progress
  updateProgress();

  // Check completion
  if (collectedHearts >= TOTAL_HEARTS) {
    setTimeout(() => {
      closeMessage();
      setTimeout(transitionToAct3, 900);
    }, 3800);
  }
}

function burstParticles(el) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top  + rect.height / 2;

  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const angle = (i / 18) * Math.PI * 2;
    const dist  = 40 + Math.random() * 55;
    const dx    = Math.cos(angle) * dist;
    const dy    = Math.sin(angle) * dist;
    const size  = 3 + Math.random() * 5;
    const dur   = 0.5 + Math.random() * 0.5;
    const colors = ['#c9a84c','#f0d080','#e8b4a0','#f8ead8','#2a7a4a'];
    const col   = colors[Math.floor(Math.random() * colors.length)];

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${cx}px;
      top: ${cy}px;
      background: ${col};
      --dx: ${dx}px;
      --dy: ${dy}px;
      --pdur: ${dur}s;
      transform: translate(-50%, -50%);
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), dur * 1000 + 100);
  }
}

function showMessage(text) {
  msgText.textContent = text;
  msgOverlay.classList.add('open');
}

function closeMessage() {
  msgOverlay.classList.remove('open');
}

msgClose.addEventListener('click', closeMessage);
msgOverlay.addEventListener('click', e => {
  if (e.target === msgOverlay) closeMessage();
});

function updateProgress() {
  const pct = (collectedHearts / TOTAL_HEARTS) * 100;
  progressLabel.textContent = `💖 ${collectedHearts} / ${TOTAL_HEARTS} Pieces Collected`;
  progressFill.style.width = pct + '%';
}

/* ══════════════════════════════════════════════════════════════
   ACT 3 — FINAL REVEAL
   ══════════════════════════════════════════════════════════════ */
function transitionToAct3() {
  act2.style.opacity = '0';
  act2.style.pointerEvents = 'none';
  setTimeout(() => {
    act2.classList.remove('active');
    act3.classList.add('active');
    runFinalSequence();
  }, 1400);
}

function runFinalSequence() {
  const lines = [
    { el: fl1, text: "You didn't just change my life…",          delay: 1200 },
    { el: fl2, text: "You became it.",                            delay: 3400, italic: true },
    { el: fl3, text: "Every breath, every dawn, every dream —",   delay: 5600 },
  ];

  lines.forEach(({ el, text, delay, italic }) => {
    setTimeout(() => {
      typeText(el, text, 48, () => {
        el.classList.add('shown');
      });
      el.classList.add('shown');
      if (italic) el.classList.add('italic');
    }, delay);
  });

  setTimeout(() => {
    birthdayText.textContent = 'Happy Birthday, My Love.';
    birthdayText.classList.add('shown');
    launchConfetti();
    spawnSparkles();
  }, 8500);
}

function typeText(el, text, speed = 55, cb) {
  el.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (cb) cb();
    }
  }, speed);
}

/* ── Confetti ───────────────────────────────────────────────── */
function launchConfetti() {
  const ctx = confCanvas.getContext('2d');
  confCanvas.width  = window.innerWidth;
  confCanvas.height = window.innerHeight;

  const palette = ['#c9a84c','#f0d080','#e8b4a0','#2a7a4a','#1a4a30','#f8ead8','#a84c6a'];
  const pieces  = [];

  for (let i = 0; i < 160; i++) {
    pieces.push({
      x:     Math.random() * confCanvas.width,
      y:     -10 - Math.random() * 200,
      w:     4 + Math.random() * 7,
      h:     7 + Math.random() * 12,
      r:     Math.random() * Math.PI * 2,
      dr:    (Math.random() - 0.5) * 0.12,
      vx:    (Math.random() - 0.5) * 2.4,
      vy:    1.4 + Math.random() * 2.8,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1,
    });
  }

  let startTime = null;
  const duration = 6000;

  function drawConfetti(ts) {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime;
    ctx.clearRect(0, 0, confCanvas.width, confCanvas.height);

    pieces.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.r  += p.dr;
      if (elapsed > duration * 0.6) p.alpha = Math.max(0, p.alpha - 0.006);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (elapsed < duration + 1000) requestAnimationFrame(drawConfetti);
    else ctx.clearRect(0, 0, confCanvas.width, confCanvas.height);
  }

  requestAnimationFrame(drawConfetti);
}

/* ── Sparkles ───────────────────────────────────────────────── */
function spawnSparkles() {
  for (let i = 0; i < 28; i++) {
    setTimeout(() => {
      const s = document.createElement('div');
      s.className = 'sparkle';
      const x   = 10 + Math.random() * 80;
      const y   = 10 + Math.random() * 80;
      const dur = 0.9 + Math.random() * 0.8;
      const rot = Math.random() * 360;
      const sz  = 10 + Math.random() * 18;
      const colors = ['#c9a84c','#f0d080','#ffffff'];
      const col = colors[Math.floor(Math.random() * colors.length)];

      s.style.cssText = `
        left: ${x}%;
        top: ${y}%;
        --sdur: ${dur}s;
        --srot: ${rot}deg;
        width: ${sz}px;
        height: ${sz}px;
        font-size: ${sz}px;
        line-height: 1;
        color: ${col};
      `;
      s.textContent = ['✦','✧','★','✶','✸'][Math.floor(Math.random() * 5)];
      act3.appendChild(s);
      setTimeout(() => s.remove(), dur * 1000 + 100);
    }, i * 220 + Math.random() * 300);
  }
}

/* ══════════════════════════════════════════════════════════════
   CURSOR SPARKLE TRAIL
   ══════════════════════════════════════════════════════════════ */
let lastCursorSpark = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - lastCursorSpark < 120) return;
  lastCursorSpark = now;

  const s = document.createElement('div');
  s.className = 'cursor-spark';
  s.textContent = ['✦','·','✧'][Math.floor(Math.random() * 3)];
  const sz = 8 + Math.random() * 8;
  s.style.cssText = `
    left: ${e.clientX - sz / 2}px;
    top:  ${e.clientY - sz / 2}px;
    font-size: ${sz}px;
    color: rgba(201,168,76,0.7);
  `;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 750);
});

/* ══════════════════════════════════════════════════════════════
   UTILITIES
   ══════════════════════════════════════════════════════════════ */
function fadeIn(audio, targetVol, duration) {
  const steps    = 30;
  const interval = duration / steps;
  const step     = targetVol / steps;
  let current    = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, targetVol);
    audio.volume = current;
    if (current >= targetVol) clearInterval(timer);
  }, interval);
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
