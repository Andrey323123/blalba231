const $ = (s, r = document) => r.querySelector(s);

const scenes = [
  { src: "scene-letter.jpg", kicker: "сцена 01", title: "Письмо", text: "Это кино начинается с твоего имени — Карина." },
  { src: "karina-portrait.jpg", kicker: "сцена 02", title: "Ты", text: "Сияй ярче солнца. Просто будь собой — этого уже много." },
  { src: "scene-hero.jpg", kicker: "сцена 03", title: "Праздник", text: "Цветы, свет, торт. Всё это — декорации. Главная — ты." },
  { src: "flowers.jpg", kicker: "сцена 04", title: "Нежность", text: "Чаще улыбайся и чувствуй себя любимой и особенной." },
  { src: "scene-cake.jpg", kicker: "сцена 05", title: "Сладкое", text: "Пусть каждый день приносит маленькие радости." },
  { src: "gift.jpg", kicker: "сцена 06", title: "Подарок", text: "И большие поводы для гордости. Ты этого достойна." },
  { src: "scene-lights.jpg", kicker: "сцена 07", title: "Огоньки", text: "Пусть всё загаданное сбудется." },
  { src: "scene-finale.jpg", kicker: "финал", title: "Карина", text: "С днём рождения. Сегодня мир празднует тебя." }
];

const DURATION = 48;

function loadImages(list) {
  return Promise.all(list.map((s) => new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      s.img = img;
      drawFrame(tMovie);
      res(img);
    };
    img.onerror = () => {
      s.img = img;
      drawFrame(tMovie);
      res(img);
    };
    img.src = s.src;
  })));
}

/* ---------- music ---------- */
let audioCtx;
let musicOn = false;
let musicTimer;

function note(freq, t, dur, type = "sine", gain = 0.08) {
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(t); o.stop(t + dur + 0.02);
}

function playMotif() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const t0 = audioCtx.currentTime + 0.05;
  const scale = [392, 440, 494, 523, 587, 659, 784];
  const melody = [0, 2, 4, 2, 5, 4, 2, 0, 4, 5, 6, 5, 4, 2, 0, 2];
  melody.forEach((i, n) => {
    note(scale[i], t0 + n * 0.42, 0.38, "triangle", 0.05);
    note(scale[i] / 2, t0 + n * 0.42, 0.4, "sine", 0.03);
  });
}

function toggleMusic(force) {
  musicOn = force ?? !musicOn;
  $("#musicBtn").classList.toggle("on", musicOn);
  $("#musicBtn").textContent = musicOn ? "♫" : "♪";
  if (musicOn) {
    playMotif();
    musicTimer = setInterval(playMotif, 7200);
  } else {
    clearInterval(musicTimer);
  }
}

function unlockAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
}

/* ---------- cinematic player ---------- */
const movie = $("#movie");
const ctx = movie.getContext("2d");
const stage = $("#stage");
let playing = false;
let tMovie = 0;
let lastTs = 0;
let raf;

function sizeMovie() {
  if (!stage) return;
  const rect = stage.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(2, Math.round(rect.width * dpr));
  const h = Math.max(2, Math.round(rect.height * dpr));
  if (movie.width !== w || movie.height !== h) {
    movie.width = w;
    movie.height = h;
  }
  drawFrame(tMovie);
}

function drawFrame(time) {
  const i = Math.min(scenes.length - 1, Math.floor((time / DURATION) * scenes.length));
  const local = (time / DURATION) * scenes.length - i;
  const scene = scenes[i];
  const w = movie.width, h = movie.height;

  $("#capKicker").textContent = scene.kicker;
  $("#capTitle").textContent = scene.title;
  $("#capText").textContent = scene.text;
  $("#progress").style.width = `${(time / DURATION) * 100}%`;
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  $("#time").textContent = `${fmt(time)} / ${fmt(DURATION)}`;

  const img = scene.img;

  if (!img || !img.width) {
    ctx.fillStyle = "#2b1a1e";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f7efe6";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${Math.max(18, Math.round(w * 0.055))}px "Playfair Display", serif`;
    ctx.fillText(scene.title, w / 2, h / 2);
    return;
  }

  const scale = 1.08 + local * 0.08;
  const iw = img.width, ih = img.height;
  const cover = Math.max(w / iw, h / ih) * scale;
  const dw = iw * cover, dh = ih * cover;
  const ox = (w - dw) / 2 + Math.sin(local * 1.4) * 18;
  const oy = (h - dh) / 2 - local * 20;

  ctx.fillStyle = "#14090c";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, ox, oy, dw, dh);
  ctx.fillStyle = "rgba(40,10,16,0.18)";
  ctx.fillRect(0, 0, w, h);
}

function loop(ts) {
  if (!playing) return;
  if (!lastTs) lastTs = ts;
  tMovie += (ts - lastTs) / 1000;
  lastTs = ts;
  if (tMovie >= DURATION) {
    tMovie = DURATION;
    playing = false;
    $("#playBig").classList.remove("hide");
    $("#playBtn").textContent = "▶";
    burst(window.innerWidth / 2, window.innerHeight / 2, 80);
  }
  drawFrame(tMovie);
  raf = requestAnimationFrame(loop);
}

function playMovie() {
  unlockAudio();
  playing = !playing;
  $("#playBig").classList.toggle("hide", playing);
  $("#playBtn").textContent = playing ? "❚❚" : "▶";
  if (playing) {
    if (tMovie >= DURATION) tMovie = 0;
    lastTs = 0;
    if (!musicOn) toggleMusic(true);
    raf = requestAnimationFrame(loop);
  }
}

function seekTo(clientX) {
  const r = $("#seek").getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  tMovie = p * DURATION;
  drawFrame(tMovie);
}

$("#playBig").addEventListener("click", playMovie);
$("#playBtn").addEventListener("click", playMovie);
stage.addEventListener("click", (e) => {
  if (e.target.closest(".play-big")) return;
  playMovie();
});
$("#seek").addEventListener("pointerdown", (e) => {
  e.preventDefault();
  seekTo(e.clientX);
  const move = (ev) => seekTo(ev.clientX);
  const up = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
});

addEventListener("resize", sizeMovie);
if (window.visualViewport) visualViewport.addEventListener("resize", sizeMovie);
if (window.ResizeObserver) {
  new ResizeObserver(sizeMovie).observe(stage);
}

/* ---------- fullscreen ---------- */
const playerEl = $("#player");
const fsBtn = $("#fsBtn");

function fsElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

async function toggleFullscreen() {
  try {
    if (!fsElement()) {
      if (playerEl.requestFullscreen) await playerEl.requestFullscreen();
      else if (playerEl.webkitRequestFullscreen) playerEl.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  } catch (e) { /* ignore */ }
}

function updateFsUi() {
  if (fsBtn) fsBtn.textContent = fsElement() ? "⤢" : "⛶";
  sizeMovie();
}

if (fsBtn) fsBtn.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", updateFsUi);
document.addEventListener("webkitfullscreenchange", updateFsUi);

/* скрываем кнопку, если браузер не умеет fullscreen для блоков */
if (fsBtn && !(playerEl.requestFullscreen || playerEl.webkitRequestFullscreen)) {
  fsBtn.style.display = "none";
}

/* ---------- particles ---------- */
const fx = $("#fx");
const fctx = fx.getContext("2d");
let parts = [];
function resize() {
  fx.width = innerWidth * Math.min(devicePixelRatio || 1, 2);
  fx.height = innerHeight * Math.min(devicePixelRatio || 1, 2);
  fctx.setTransform(Math.min(devicePixelRatio || 1, 2), 0, 0, Math.min(devicePixelRatio || 1, 2), 0, 0);
}
addEventListener("resize", resize);
resize();

function burst(x, y, n = 40) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = 2 + Math.random() * 6;
    parts.push({
      x, y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 2,
      life: 1,
      color: ["#b94b5a", "#e8b4bc", "#d4a373", "#fff6e8", "#ff8fa0"][i % 5],
      r: 2 + Math.random() * 3
    });
  }
}

function fireworks() {
  for (let i = 0; i < 7; i++) {
    setTimeout(() => burst(80 + Math.random() * (innerWidth - 160), 80 + Math.random() * (innerHeight * 0.5), 70), i * 180);
  }
}

function drawHeart(x, y, s) {
  fctx.beginPath();
  fctx.moveTo(x, y + s * 0.25);
  fctx.bezierCurveTo(x, y - s * 0.35, x - s, y - s * 0.2, x - s, y + s * 0.2);
  fctx.bezierCurveTo(x - s, y + s * 0.7, x, y + s, x, y + s * 1.15);
  fctx.bezierCurveTo(x, y + s, x + s, y + s * 0.7, x + s, y + s * 0.2);
  fctx.bezierCurveTo(x + s, y - s * 0.2, x, y - s * 0.35, x, y + s * 0.25);
  fctx.fill();
}

function tickFx() {
  fctx.clearRect(0, 0, fx.width, fx.height);
  if (parts.length > 260) parts = parts.slice(-220);
  parts = parts.filter((p) => p.life > 0);
  for (const p of parts) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.type === "heart" ? 0.02 : 0.05;
    p.life -= p.type === "heart" ? 0.018 : 0.012;
    fctx.globalAlpha = Math.max(p.life, 0);
    fctx.fillStyle = p.color;
    if (p.type === "heart") drawHeart(p.x, p.y, p.r);
    else {
      fctx.beginPath();
      fctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      fctx.fill();
    }
  }
  fctx.globalAlpha = 1;
  requestAnimationFrame(tickFx);
}
tickFx();

document.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button, a, .candle, .star, .envelope, .bar, .gift, .polaroid, .lightbox")) return;
  burst(e.clientX, e.clientY, 18);
});

let trailT = 0;
document.addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch") return;
  const now = performance.now();
  if (now - trailT < 32) return;
  trailT = now;
  parts.push({
    type: "heart",
    x: e.clientX,
    y: e.clientY,
    vx: (Math.random() - 0.5) * 0.8,
    vy: -1.1 - Math.random(),
    life: 1,
    color: ["#b94b5a", "#e8b4bc", "#ff8fa0", "#d4a373"][Math.floor(Math.random() * 4)],
    r: 5 + Math.random() * 6
  });
});

/* petals */
const petalBox = $("#petals");
const petalCount = innerWidth < 700 ? 8 : 18;
for (let i = 0; i < petalCount; i++) {
  const el = document.createElement("i");
  el.className = "petal";
  el.style.left = `${Math.random() * 100}%`;
  el.style.animationDuration = `${9 + Math.random() * 10}s`;
  el.style.animationDelay = `${-Math.random() * 12}s`;
  el.style.opacity = `${0.35 + Math.random() * 0.5}`;
  petalBox.appendChild(el);
}

/* candles */
const candlesEl = $("#candles");
let left = 7;
for (let i = 0; i < 7; i++) {
  const c = document.createElement("div");
  c.className = "candle";
  c.innerHTML = `<div class="flame"></div>`;
  c.addEventListener("click", () => blow(c));
  candlesEl.appendChild(c);
}
function blow(c) {
  if (c.classList.contains("out")) return;
  c.classList.add("out");
  left -= 1;
  $("#cakeStatus").textContent = left ? `Осталось свечей: ${left}` : "Все свечи погасли. Загадай желание.";
  burst(c.getBoundingClientRect().left, c.getBoundingClientRect().top, 24);
  if (!left) {
    $("#wishReveal").classList.add("show");
    fireworks();
  }
}

let blowCool = 0;
async function listenBlow() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctxA = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    audioCtx = ctxA;
    const src = ctxA.createMediaStreamSource(stream);
    const an = ctxA.createAnalyser();
    an.fftSize = 1024;
    src.connect(an);
    const data = new Uint8Array(an.fftSize);
    const check = () => {
      an.getByteTimeDomainData(data);
      let peak = 0;
      for (const v of data) peak = Math.max(peak, Math.abs(v - 128));
      const now = performance.now();
      if (peak > 42 && now > blowCool) {
        blowCool = now + 650;
        const live = [...document.querySelectorAll(".candle:not(.out)")][0];
        if (live) blow(live);
      }
      requestAnimationFrame(check);
    };
    check();
  } catch {
    /* mic optional */
  }
}

/* stars */
const wishes = [
  "Сиять ярче солнца",
  "Чаще улыбаться",
  "Чувствовать себя любимой",
  "Маленькие радости каждый день",
  "Большие поводы для гордости",
  "Пусть всё сбудется",
  "Тепло рядом",
  "Смелость быть собой",
  "Тихие счастливые утра",
  "Люди, которые видят тебя"
];
const sky = $("#sky");
wishes.forEach((w, i) => {
  const s = document.createElement("button");
  s.className = "star";
  s.style.left = `${8 + (i * 9) % 84}%`;
  s.style.top = `${15 + (i * 17) % 70}%`;
  s.title = w;
  s.addEventListener("click", () => {
    $("#skyMsg").textContent = w;
    burst(s.getBoundingClientRect().left, s.getBoundingClientRect().top, 28);
  });
  sky.appendChild(s);
});

const menuBtn = $("#menuBtn");
const nav = $("#nav");
function closeMenu() {
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuBtn.setAttribute("aria-expanded", "false");
}
menuBtn.addEventListener("click", () => {
  const open = !nav.classList.contains("open");
  nav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
});
$("#menu").addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});

const sweet = [
  "Сияй так, чтобы даже зима стала тёплой.",
  "Ты умеешь делать обычный день особенным.",
  "Пусть рядом всегда будет кто-то, кто видит тебя настоящей.",
  "Твоя улыбка — это уже праздник.",
  "Ты достойна лёгкости, не только силы.",
  "Пусть сбудутся даже тихие желания.",
  "С тобой мир мягче и смелее одновременно.",
  "Сегодня вселенная явно на твоей стороне.",
  "Ты красивая не «когда», а всегда.",
  "Пусть в чашке будет пенка-сердечко, а в жизни — повод улыбнуться."
];
let sweetI = 0;
const gift = $("#gift");
const giftNote = $("#giftNote");
gift.addEventListener("click", () => {
  if (gift.classList.contains("open")) return;
  gift.classList.add("open");
  giftNote.classList.add("show");
  const r = gift.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + 20, 70);
  fireworks();
});
$("#oracleBtn").addEventListener("click", () => {
  sweetI = (sweetI + 1) % sweet.length;
  const line = $("#oracleText");
  line.style.opacity = "0";
  setTimeout(() => {
    line.textContent = sweet[sweetI];
    line.style.opacity = "1";
  }, 160);
  const r = line.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + 20, 24);
});
$("#oracleText").style.transition = "opacity 0.16s";

const balloonColors = ["#e06b78", "#f2a0aa", "#d4a373", "#c45c6a", "#f7c6ce", "#e8b4bc", "#b94b5a"];
const balloonSky = $("#balloonSky");
let balloonsLeft = 7;
for (let i = 0; i < 7; i++) {
  const b = document.createElement("button");
  b.className = "balloon";
  b.type = "button";
  b.style.left = `${8 + i * 13}%`;
  b.style.bottom = `${8 + (i % 3) * 16}%`;
  b.style.animationDelay = `${-i * 0.45}s`;
  b.innerHTML = `<i style="background:${balloonColors[i]}"></i><em></em>`;
  b.addEventListener("click", () => {
    if (b.classList.contains("pop")) return;
    b.classList.add("pop");
    balloonsLeft -= 1;
    $("#balloonMsg").textContent = sweet[i];
    const r = b.getBoundingClientRect();
    burst(r.left + 24, r.top + 20, 36);
    if (!balloonsLeft) {
      $("#balloonMsg").textContent = "Все шарики твои. И все комплименты — тоже.";
      fireworks();
    }
  });
  balloonSky.appendChild(b);
}

const lb = $("#lightbox");
function openLb(src, cap) {
  $("#lbImg").src = src;
  $("#lbCap").textContent = cap || "";
  lb.hidden = false;
  document.body.classList.add("menu-open");
}
function closeLb() {
  lb.hidden = true;
  document.body.classList.remove("menu-open");
}
document.querySelectorAll(".polaroid").forEach((fig) => {
  fig.addEventListener("click", () => {
    openLb(fig.dataset.full, fig.querySelector("figcaption")?.textContent);
  });
});
$("#lbClose").addEventListener("click", closeLb);
lb.addEventListener("click", (e) => {
  if (e.target === lb) closeLb();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLb();
});

const photo = $(".hero-photo");
photo.addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch") return;
  const r = photo.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  photo.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
});
photo.addEventListener("pointerleave", () => {
  photo.style.transform = "";
});

let lastShake = 0;
function onShake(e) {
  const a = e.accelerationIncludingGravity;
  if (!a) return;
  const mag = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
  const now = performance.now();
  if (mag > 24 && now - lastShake > 1400) {
    lastShake = now;
    fireworks();
  }
}
async function enableShake() {
  try {
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
      const res = await DeviceMotionEvent.requestPermission();
      if (res !== "granted") return;
    }
    addEventListener("devicemotion", onShake);
  } catch { /* optional */ }
}

let logoTaps = 0;
$(".logo").addEventListener("click", (e) => {
  logoTaps += 1;
  if (logoTaps >= 5) {
    e.preventDefault();
    logoTaps = 0;
    fireworks();
    setTimeout(fireworks, 400);
  }
});

$("#fireBtn").addEventListener("click", fireworks);
$("#musicBtn").addEventListener("click", () => {
  unlockAudio();
  toggleMusic();
});
$("#micBtn").addEventListener("click", () => {
  $("#micBtn").textContent = "Дуй на свечи…";
  unlockAudio();
  listenBlow();
});

/* boot: заставка уходит сама через 1.2 сек, не дожидаясь картинок */
let booted = false;
function boot() {
  if (booted) return;
  booted = true;

  sizeMovie();
  loadImages(scenes).then(sizeMovie).catch(sizeMovie);

  setTimeout(() => {
    const loader = $("#loader");
    if (loader) {
      loader.style.opacity = "0";
      loader.style.pointerEvents = "none";
    }
    const gate = $("#gate");
    if (gate) gate.classList.add("show");
  }, 1200);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

$("#envelope").addEventListener("click", () => {
  unlockAudio();
  enableShake();
  $("#envelope").classList.add("open");
  burst(innerWidth / 2, innerHeight / 2, 90);
  setTimeout(() => {
    $("#gate").style.opacity = "0";
    $("#gate").style.pointerEvents = "none";
    $("#nav").classList.add("visible");
    fireworks();
  }, 900);
});
