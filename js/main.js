document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel) => document.querySelector(sel);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ==========================================================
   Mobile nav
   ========================================================== */
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
}

/* ==========================================================
   Reveal-on-scroll
   ========================================================== */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* ==========================================================
   Starfield background
   ========================================================== */
(function starfield() {
  const canvas = document.querySelector('.starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  let w = 0, h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((w * h) / 7000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.3 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.005,
      drift: Math.random() * 0.08 + 0.01,
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const a = reduceMotion ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(s.phase + t * s.speed * 0.06));
      ctx.globalAlpha = a;
      ctx.fillStyle = s.r > 1.1 ? '#e8c46a' : '#f3eefe';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      if (!reduceMotion) { s.y -= s.drift; if (s.y < -2) { s.y = h + 2; s.x = Math.random() * w; } }
    }
    ctx.globalAlpha = 1;
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
})();

/* ==========================================================
   Toast
   ========================================================== */
const toastEl = $('#toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-shown'), 2600);
}

/* ==========================================================
   The deck: 22 major-arcana-style cards
   ========================================================== */
const DECK = [
  { n: '0', name: 'The Fool', sym: '✧', key: 'a leap of faith' },
  { n: 'I', name: 'The Magician', sym: '✦', key: 'making it happen' },
  { n: 'II', name: 'The High Priestess', sym: '☽', key: 'quiet intuition' },
  { n: 'III', name: 'The Empress', sym: '❀', key: 'abundance' },
  { n: 'IV', name: 'The Emperor', sym: '♜', key: 'structure' },
  { n: 'V', name: 'The Hierophant', sym: '⚜', key: 'wise counsel' },
  { n: 'VI', name: 'The Lovers', sym: '♡', key: 'a meaningful choice' },
  { n: 'VII', name: 'The Chariot', sym: '➶', key: 'momentum' },
  { n: 'VIII', name: 'Strength', sym: '∞', key: 'gentle courage' },
  { n: 'IX', name: 'The Hermit', sym: '✺', key: 'reflection' },
  { n: 'X', name: 'Wheel of Fortune', sym: '☸', key: 'a turn of luck' },
  { n: 'XI', name: 'Justice', sym: '⚖', key: 'balance' },
  { n: 'XII', name: 'The Hanged One', sym: '⟁', key: 'a new perspective' },
  { n: 'XIII', name: 'Transformation', sym: '❦', key: 'endings and beginnings' },
  { n: 'XIV', name: 'Temperance', sym: '⚱', key: 'patience' },
  { n: 'XV', name: 'The Shadow', sym: '♆', key: 'what holds you back' },
  { n: 'XVI', name: 'The Tower', sym: '⚡', key: 'sudden change' },
  { n: 'XVII', name: 'The Star', sym: '★', key: 'hope' },
  { n: 'XVIII', name: 'The Moon', sym: '☾', key: 'the unknown' },
  { n: 'XIX', name: 'The Sun', sym: '☀', key: 'joy' },
  { n: 'XX', name: 'Judgement', sym: '♫', key: 'a calling' },
  { n: 'XXI', name: 'The World', sym: '◯', key: 'completion' },
];

const POSITIONS = ['Your past', 'Your present', 'Your future'];

// {k} is replaced with the card's keyword.
const READINGS = {
  love: {
    mystical: [
      'In matters of the heart, {k} has shaped the way you open up to others.',
      'Someone close to you is reading the same signs you are. {k} draws you together.',
      'The heart is ready for {k}. Say the thing you have been holding back.',
      'An old connection stirs. {k} asks whether it still serves you.',
      'Love arrives sideways, not head-on. Watch for {k} in an unexpected place.',
      'Tenderness grows where {k} is allowed to breathe.',
      'The stars favour honesty over grand gestures. {k} will speak for you.',
      'You are learning that {k} is a form of self-love too.',
    ],
    funny: [
      'Your love life has been mostly {k} and leaving people on read.',
      'Someone is thinking about you right now. It might be your dentist. {k}.',
      'The cards say: {k}. Also, maybe reply to that text from three days ago.',
      'A tall, dark stranger approaches. It is your own shadow. Still, {k}.',
      'Romance is coming, as soon as you change out of those pyjamas. {k}.',
      'Cupid tried. Cupid missed. Cupid is reloading. Expect {k}.',
      'Your soulmate also puts the empty juice bottle back in the fridge. {k}.',
      'You will fall deeply in love. With a sandwich. {k} is involved.',
    ],
  },
  career: {
    mystical: [
      'Your path at work was carved by {k}. Honour the lessons it taught.',
      'An opportunity hides in plain sight. {k} will help you notice it.',
      'The work you do quietly is being seen. {k} brings recognition.',
      'A crossroads approaches. Choose the road that feels like {k}.',
      'Collaboration over competition. {k} grows when shared.',
      'Your skills are ready for a bigger stage. Trust {k}.',
      'Rest is part of the climb. {k} returns after a pause.',
      'A mentor figure appears when you ask for {k}.',
    ],
    funny: [
      'Your career so far: {k} and replying-all by accident.',
      'A meeting that could have been an email will change your life. {k}.',
      'The cards see a promotion. They also see you forgetting to unmute. {k}.',
      'Your boss will soon say "quick question". It will not be quick. {k}.',
      'Great success awaits, right after you close those 47 browser tabs. {k}.',
      'You will be headhunted. Mostly by LinkedIn notifications. {k}.',
      'Big energy at work this week: {k}, and a suspiciously good coffee.',
      'The printer will finally respect you. That is how you will know: {k}.',
    ],
  },
  money: {
    mystical: [
      'Your relationship with money was shaped by {k}. You can rewrite it.',
      'Small streams become rivers. {k} favours steady saving.',
      'A door to new income opens through {k}.',
      'Spend on what grows you. {k} guards your purse.',
      'An unexpected gift or refund circles closer. {k}.',
      'Clarity before commitment. {k} asks you to read the fine print.',
      'Abundance follows gratitude. Count what you already have; that is {k}.',
      'The coins will settle. {k} brings a calmer season.',
    ],
    funny: [
      'Your past spending can be summed up as {k} and "it was on sale".',
      'Money is coming your way. It is loose change in your jacket. {k}.',
      'The stars advise you to stop adding things to cart at 2am. {k}.',
      'Riches await! Please note the stars do not accept liability. {k}.',
      'A great fortune is near. Mainly the fortune cookie. {k}.',
      'Your bank app will surprise you. Brace yourself either way. {k}.',
      'Financial wisdom from beyond: {k}, and maybe cancel one subscription.',
      'You will find money in an old bag and feel like a genius. {k}.',
    ],
  },
  general: {
    mystical: [
      'Where you come from carries the mark of {k}.',
      'Right now, life is asking you for {k}. Listen closely.',
      'Ahead lies a season of {k}. Walk toward it with open hands.',
      'A coincidence is not a coincidence. Look for {k}.',
      'Something you lost will return changed. {k} guides it home.',
      'Your intuition is louder than you think. {k} confirms it.',
      'A cycle is closing so another can begin. That is {k}.',
      'The universe is patient with you. Be patient too. {k}.',
    ],
    funny: [
      'Your past was 40% {k} and 60% snacks.',
      'Right now you are reading a fortune instead of doing that thing. {k}.',
      'The future holds {k} and at least one mystery charge on your phone bill.',
      'A pigeon will look at you knowingly. Respect the pigeon. {k}.',
      'Today you will find the remote. Tomorrow, {k}.',
      'You will be right about something and nobody will be there to see it. {k}.',
      'The spirits say: drink some water. Also, {k}.',
      'Your vibe this week: {k}, with a side of mild chaos.',
    ],
  },
};

const ORACLE = [
  'Yes, but not in the way you expect.',
  'The answer is hiding in your next conversation.',
  'Ask again after you have eaten something.',
  'A small yes, growing bigger.',
  'Not yet. The timing matters more than the wish.',
  'Absolutely. The stars are unusually sure about this one.',
  'The mists are cloudy. So is your judgement before coffee.',
  'Signs point to yes, and also to doing the dishes.',
  'Let it go. Something better is already on its way.',
  'Only if you say it out loud first.',
  'The eye sees a surprise before the weekend.',
  'Hmm. The eye says no, but politely.',
  'Trust the first answer that popped into your head.',
  'Yes. And please stop asking the same question twice.',
  'An unexpected message will make this clearer.',
  'The cosmos is on a tea break. Try again in a moment.',
  'Follow the colour purple today.',
  'Your gut already knows. The eye is just agreeing.',
];

const DAILY = [
  'A kind word you give today will come back to you before the week ends.',
  'Something small and shiny is about to catch your attention. It means something.',
  'Today favours brave beginnings and short emails.',
  'You will hear a song that answers a question you never asked.',
  'An old idea deserves a second look. It was ahead of its time.',
  'Patience today saves you a headache tomorrow.',
  'Luck is hiding in a conversation you almost skip.',
  'Say yes to the slightly odd invitation.',
  'A plan you have been circling is ready to land.',
  'Today the stars favour naps, snacks and quiet confidence.',
  'Someone is proud of you and has not said it yet.',
  'Clear one small thing off your list and the rest will feel lighter.',
  'The moon suggests a walk. The moon is rarely wrong about walks.',
  'An unexpected laugh will reset your whole day.',
  'Trust your timing. You are not late; you are right on cue.',
  'A message you send today lands softer than you fear.',
];
const COLOURS = ['Midnight blue', 'Gold', 'Lavender', 'Emerald', 'Rose pink', 'Silver', 'Ocean teal', 'Amber', 'Plum', 'Moonstone white'];
const AVOID = ['Reply-all', 'Odd socks', 'Wet paint', 'Spoilers', 'Doom-scrolling', 'Overthinking', 'Gossip', 'Soggy toast', 'Shortcuts', 'Mondays'];

/* ==========================================================
   Saved readings (localStorage)
   ========================================================== */
const STORE_KEY = 'dft-favourites';
function loadFavs() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch { return []; }
}
function saveFavs(list) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); return true; } catch { return false; }
}
function addFav(entry) {
  const list = loadFavs();
  if (list.some((f) => f.id === entry.id)) { toast('Already saved ♡'); return; }
  list.unshift(entry);
  if (saveFavs(list.slice(0, 50))) toast('Saved to your readings ♡');
  else toast('Could not save on this device');
  renderFavs();
}

const favList = $('#fav-list');
const favEmpty = $('#fav-empty');
function renderFavs() {
  const list = loadFavs();
  favEmpty.hidden = list.length > 0;
  favList.innerHTML = '';
  list.forEach((f) => {
    const li = document.createElement('li');
    li.className = 'fav';
    const head = document.createElement('div');
    head.className = 'fav-head';
    head.innerHTML = '<span class="fav-kind"></span><span class="fav-date"></span>';
    head.children[0].textContent = f.title;
    head.children[1].textContent = f.date;
    li.appendChild(head);
    f.lines.forEach((line) => {
      const p = document.createElement('p');
      if (line.label) {
        const s = document.createElement('strong');
        s.textContent = line.label + ': ';
        p.appendChild(s);
      }
      p.appendChild(document.createTextNode(line.text));
      li.appendChild(p);
    });
    const actions = document.createElement('div');
    actions.className = 'fav-actions';
    const share = document.createElement('button');
    share.className = 'link-btn'; share.type = 'button'; share.textContent = 'Share as image';
    share.addEventListener('click', () => shareImage(f));
    const del = document.createElement('button');
    del.className = 'link-btn'; del.type = 'button'; del.textContent = 'Remove';
    del.setAttribute('aria-label', 'Remove ' + f.title + ' from ' + f.date);
    del.addEventListener('click', () => {
      saveFavs(loadFavs().filter((x) => x.id !== f.id));
      renderFavs();
      toast('Reading removed');
    });
    actions.append(share, del);
    li.appendChild(actions);
    favList.appendChild(li);
  });
}
renderFavs();

const prettyDate = (d = new Date()) =>
  d.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/* ==========================================================
   Daily fortune (same for everyone on the same date)
   ========================================================== */
function seeded(seed) {
  // mulberry32
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
(function daily() {
  const now = new Date();
  const key = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const rnd = seeded(key);
  const text = DAILY[Math.floor(rnd() * DAILY.length)];
  const num = 1 + Math.floor(rnd() * 99);
  const colour = COLOURS[Math.floor(rnd() * COLOURS.length)];
  const avoid = AVOID[Math.floor(rnd() * AVOID.length)];

  $('#daily-date').textContent = prettyDate(now);
  $('#daily-text').textContent = '“' + text + '”';
  $('#lucky-number').textContent = num;
  $('#lucky-colour').textContent = colour;
  $('#lucky-avoid').textContent = avoid;

  const openBtn = $('#daily-open');
  const content = $('#daily-content');
  openBtn.addEventListener('click', () => {
    openBtn.hidden = true;
    content.hidden = false;
    $('#daily-save').focus();
  });
  $('#daily-save').addEventListener('click', () => addFav({
    id: 'daily-' + key,
    title: 'Daily fortune',
    date: prettyDate(now),
    lines: [
      { text },
      { label: 'Lucky number', text: String(num) },
      { label: 'Lucky colour', text: colour },
      { label: 'Avoid', text: avoid },
    ],
  }));
})();

/* ==========================================================
   Card reading
   ========================================================== */
const TOPIC_LABEL = { love: 'Love', career: 'Career', money: 'Money', general: 'General' };
const state = { topic: 'love', funny: false, picks: [], deck: [], current: null };

const topicGroup = $('#topic-group');
const topicChips = [...topicGroup.querySelectorAll('.chip')];
function setTopic(chip) {
  topicChips.forEach((c) => {
    const on = c === chip;
    c.setAttribute('aria-checked', String(on));
    c.tabIndex = on ? 0 : -1;
  });
  state.topic = chip.dataset.topic;
}
topicChips.forEach((chip, i) => {
  chip.tabIndex = i === 0 ? 0 : -1;
  chip.addEventListener('click', () => setTopic(chip));
  chip.addEventListener('keydown', (e) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const next = topicChips[(i + dir + topicChips.length) % topicChips.length];
    setTopic(next); next.focus();
  });
});

const toneToggle = $('#tone-toggle');
toneToggle.addEventListener('click', () => {
  state.funny = !state.funny;
  toneToggle.setAttribute('aria-checked', String(state.funny));
});

const spread = $('#spread');
const hint = $('#pick-hint');
const result = $('#result');
const resultCards = $('#result-cards');
const SPREAD_SIZE = 7;

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildSpread() {
  state.picks = [];
  state.deck = shuffled(DECK).slice(0, SPREAD_SIZE);
  spread.innerHTML = '';
  spread.classList.add('is-gathering');
  for (let i = 0; i < SPREAD_SIZE; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'deck-card';
    b.style.setProperty('--offset', i - (SPREAD_SIZE - 1) / 2);
    b.setAttribute('aria-label', `Card ${i + 1} of ${SPREAD_SIZE}, face down`);
    b.innerHTML = '<span aria-hidden="true">✦</span>';
    b.addEventListener('click', () => choose(i, b));
    spread.appendChild(b);
  }
  hint.textContent = 'Pick 3 cards from the spread.';
  // Fan out after a frame so the gather → fan transition plays.
  requestAnimationFrame(() => requestAnimationFrame(() => spread.classList.remove('is-gathering')));
}

function choose(i, btn) {
  if (state.picks.length >= 3 || btn.classList.contains('is-picked')) return;
  state.picks.push(i);
  btn.classList.add('is-picked');
  btn.dataset.order = state.picks.length;
  btn.setAttribute('aria-label', `Card ${i + 1}, chosen for ${POSITIONS[state.picks.length - 1].toLowerCase()}`);
  btn.setAttribute('aria-disabled', 'true');
  const left = 3 - state.picks.length;
  if (left > 0) {
    hint.textContent = left === 2 ? 'Two more…' : 'One more. Choose wisely.';
  } else {
    spread.querySelectorAll('.deck-card').forEach((c) => { c.disabled = true; });
    hint.textContent = 'The cards are turning…';
    setTimeout(reveal, reduceMotion ? 0 : 550);
  }
}

function reveal() {
  const pool = shuffled(READINGS[state.topic][state.funny ? 'funny' : 'mystical']);
  const cards = state.picks.map((i) => state.deck[i]);
  const reading = cards.map((card, idx) => ({
    card,
    pos: POSITIONS[idx],
    msg: pool[idx].replace('{k}', card.key).replace(/^(.)/, (m) => m.toUpperCase()),
  }));
  // Capitalise {k} when it starts a sentence mid-string.
  reading.forEach((r) => { r.msg = r.msg.replace(/([.!?]\s+)([a-z])/g, (m, p, c) => p + c.toUpperCase()); });

  const tone = state.funny ? 'funny' : 'mystical';
  state.current = {
    id: 'r-' + Date.now(),
    title: `${TOPIC_LABEL[state.topic]} reading (${tone})`,
    date: prettyDate(),
    lines: reading.map((r) => ({ label: `${r.pos} · ${r.card.name}`, text: r.msg })),
    cards: reading.map((r) => ({ name: r.card.name, sym: r.card.sym, n: r.card.n })),
  };

  resultCards.innerHTML = '';
  reading.forEach((r) => {
    const li = document.createElement('li');
    li.className = 'result-item';
    li.innerHTML = `
      <div class="flip" aria-hidden="true"><div class="flip-inner">
        <div class="flip-face flip-back"></div>
        <div class="flip-face flip-front">
          <span class="card-numeral"></span><span class="card-symbol"></span><span class="card-name"></span>
        </div>
      </div></div>
      <div class="result-text">
        <p class="result-pos"></p>
        <h3 class="result-title"></h3>
        <p class="result-msg"></p>
      </div>`;
    li.querySelector('.card-numeral').textContent = r.card.n;
    li.querySelector('.card-symbol').textContent = r.card.sym;
    li.querySelector('.card-name').textContent = r.card.name;
    li.querySelector('.result-pos').textContent = r.pos;
    li.querySelector('.result-title').textContent = r.card.name;
    li.querySelector('.result-msg').textContent = r.msg;
    resultCards.appendChild(li);
  });

  result.hidden = false;
  hint.textContent = `Your ${TOPIC_LABEL[state.topic].toLowerCase()} reading is ready.`;
  result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  [...resultCards.children].forEach((li, idx) => {
    setTimeout(() => li.classList.add('is-flipped'), reduceMotion ? 0 : 400 + idx * 650);
  });
}

$('#save-reading').addEventListener('click', () => state.current && addFav(state.current));
$('#share-reading').addEventListener('click', () => state.current && shareImage(state.current));
$('#redraw').addEventListener('click', () => {
  result.hidden = true;
  buildSpread();
  spread.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  const first = spread.querySelector('.deck-card');
  if (first) first.focus({ preventScroll: true });
});

buildSpread();

/* ==========================================================
   Quick oracle
   ========================================================== */
const oracleText = $('#oracle-text');
const oracleEye = $('#oracle-eye');
const oracleBtn = $('#oracle-btn');
let lastOracle = '';
oracleBtn.addEventListener('click', () => {
  oracleBtn.disabled = true;
  oracleEye.classList.remove('is-thinking');
  void oracleEye.offsetWidth;
  oracleEye.classList.add('is-thinking');
  oracleText.classList.remove('is-new');
  oracleText.textContent = 'The eye is looking…';
  setTimeout(() => {
    let msg;
    do { msg = pick(ORACLE); } while (msg === lastOracle);
    lastOracle = msg;
    oracleText.textContent = msg;
    void oracleText.offsetWidth;
    oracleText.classList.add('is-new');
    oracleBtn.disabled = false;
    oracleBtn.textContent = 'Ask again';
  }, reduceMotion ? 0 : 1200);
});

/* ==========================================================
   Share as image (canvas → PNG)
   ========================================================== */
function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function renderImage(entry) {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const gold = cssVar('--color-primary') || '#e8c46a';
  const text = cssVar('--color-text') || '#f3eefe';
  const muted = cssVar('--color-muted') || '#b9b0d8';
  const violet = cssVar('--color-accent') || '#a98bff';
  const bg = cssVar('--color-bg') || '#0d0a22';
  const bg2 = cssVar('--color-bg-2') || '#1a1040';
  const surface = cssVar('--color-surface-2') || '#251c55';

  // Background
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, bg2); g.addColorStop(1, bg);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W / 2, 260, 20, W / 2, 260, 600);
  glow.addColorStop(0, 'rgba(169,139,255,0.35)'); glow.addColorStop(1, 'rgba(169,139,255,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 160; i++) {
    ctx.globalAlpha = Math.random() * 0.8 + 0.2;
    ctx.fillStyle = Math.random() > 0.8 ? gold : text;
    ctx.beginPath(); ctx.arc(Math.random() * W, Math.random() * H, Math.random() * 2 + 0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Frame
  ctx.strokeStyle = gold; ctx.lineWidth = 3;
  roundRect(ctx, 40, 40, W - 80, H - 80, 36); ctx.stroke();
  ctx.globalAlpha = 0.4; ctx.lineWidth = 1.5;
  roundRect(ctx, 56, 56, W - 112, H - 112, 28); ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.textAlign = 'center';
  ctx.fillStyle = gold;
  ctx.font = '600 34px "Cinzel", serif';
  ctx.fillText('✦  DIGITAL FORTUNE TELLER  ✦', W / 2, 140);
  ctx.fillStyle = text;
  ctx.font = 'italic 500 56px "Cormorant Garamond", serif';
  ctx.fillText(entry.title, W / 2, 220);
  ctx.fillStyle = muted;
  ctx.font = '400 26px "Inter", sans-serif';
  ctx.fillText(entry.date, W / 2, 265);

  let y = 320;
  if (entry.cards) {
    // Three cards
    const cw = 200, ch = 300, gap = 50;
    const startX = (W - (cw * 3 + gap * 2)) / 2;
    entry.cards.forEach((card, i) => {
      const x = startX + i * (cw + gap);
      const cg = ctx.createLinearGradient(x, y, x, y + ch);
      cg.addColorStop(0, surface); cg.addColorStop(1, bg);
      ctx.fillStyle = cg;
      ctx.shadowColor = violet; ctx.shadowBlur = 30;
      roundRect(ctx, x, y, cw, ch, 18); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = gold; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = gold;
      ctx.font = '600 24px "Cinzel", serif';
      ctx.fillText(card.n, x + cw / 2, y + 44);
      ctx.font = '96px serif';
      ctx.fillText(card.sym, x + cw / 2, y + 180);
      ctx.fillStyle = text;
      ctx.font = '600 19px "Cinzel", serif';
      wrapText(ctx, card.name, cw - 24).forEach((l, li) => ctx.fillText(l, x + cw / 2, y + 250 + li * 24));
    });
    y += ch + 70;
  } else {
    y += 40;
  }

  // Lines
  const maxW = W - 220;
  entry.lines.forEach((line) => {
    if (line.label) {
      ctx.fillStyle = gold;
      ctx.font = '600 26px "Cinzel", serif';
      ctx.fillText(line.label, W / 2, y);
      y += 42;
    }
    ctx.fillStyle = text;
    ctx.font = `italic 500 ${entry.cards ? 34 : 44}px "Cormorant Garamond", serif`;
    wrapText(ctx, line.text, maxW).forEach((l) => { ctx.fillText(l, W / 2, y); y += entry.cards ? 40 : 54; });
    y += entry.cards ? 26 : 20;
  });

  ctx.fillStyle = muted;
  ctx.font = '400 22px "Inter", sans-serif';
  ctx.fillText('For entertainment only', W / 2, H - 90);

  return new Promise((resolve) => c.toBlob(resolve, 'image/png'));
}

async function shareImage(entry) {
  toast('Painting your reading…');
  const blob = await renderImage(entry);
  if (!blob) { toast('Could not create the image'); return; }
  const file = new File([blob], 'my-fortune.png', { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'My fortune', text: entry.title });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'my-fortune.png';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast('Image downloaded ✦');
}
