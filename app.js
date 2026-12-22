<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>С Днём Рождения, Карина! 💖</title>

<!--
  ═══════════════════════════════════════════════════════════
  КАК ДОБАВИТЬ ФОТО И ГИФКИ:
  1. Рядом с этим файлом создай папку "photos"
  2. Положи туда фото: photo1.jpg, photo2.jpg, ... photo6.jpg
     (можно .png/.jpeg — главное поправь имя в src ниже)
  3. Положи туда гифки: gif1.gif, gif2.gif, gif3.gif
  4. Всё! Пока файлов нет — показываются красивые заглушки 📷
  ═══════════════════════════════════════════════════════════
-->

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Comfortaa:wght@300;400;600;700&display=swap" rel="stylesheet">

<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Comfortaa', sans-serif;
    color: #4a2c5a;
    background: linear-gradient(-45deg, #fce7f3, #e9d5ff, #fbcfe8, #ddd6fe);
    background-size: 400% 400%;
    animation: bgShift 18s ease infinite;
    overflow-x: hidden;
    min-height: 100vh;
  }

  @keyframes bgShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  /* ── Декоративные плавающие сердечки ── */
  .hearts {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 1;
  }
  .hearts span {
    position: absolute;
    bottom: -60px;
    font-size: 22px;
    opacity: 0;
    animation: floatUp linear infinite;
    user-select: none;
  }
  @keyframes floatUp {
    0%   { transform: translateY(0) rotate(0deg) scale(1); opacity: 0; }
    10%  { opacity: 0.75; }
    90%  { opacity: 0.75; }
    100% { transform: translateY(-115vh) rotate(360deg) scale(1.3); opacity: 0; }
  }

  /* ── Конфетти ── */
  #confetti {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 100;
  }

  /* ── Контент поверх фона ── */
  main { position: relative; z-index: 10; }

  section {
    padding: 90px 20px;
    max-width: 1100px;
    margin: 0 auto;
  }

  /* ══════════ HERO ══════════ */
  .hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding-top: 40px;
  }

  .pre {
    font-size: clamp(0.9rem, 2vw, 1.15rem);
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #b06bd6;
    font-weight: 600;
    margin-bottom: 1rem;
    animation: fadeInUp 1s ease both;
  }

  .name {
    font-family: 'Caveat', cursive;
    font-size: clamp(4rem, 13vw, 9rem);
    font-weight: 700;
    line-height: 1;
    background: linear-gradient(135deg, #ff4d8d, #a855f7, #ff4d8d);
    background-size: 200% 200%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: fadeInUp 1s 0.15s ease both, shimmer 5s ease infinite;
    filter: drop-shadow(0 4px 18px rgba(255, 77, 141, 0.25));
  }

  .age {
    font-family: 'Caveat', cursive;
    font-size: clamp(10rem, 34vw, 22rem);
    font-weight: 700;
    line-height: 0.85;
    background: linear-gradient(135deg, #ff4d8d, #a855f7, #ff4d8d, #a855f7);
    background-size: 300% 300%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: fadeInUp 1s 0.3s ease both, shimmer 4s ease infinite;
    filter: drop-shadow(0 0 35px rgba(255, 77, 141, 0.45));
    margin: -0.5rem 0;
  }

  .age-label {
    font-size: clamp(1.2rem, 3vw, 1.8rem);
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: #a855f7;
    font-weight: 700;
    margin-top: -0.5rem;
    animation: fadeInUp 1s 0.45s ease both;
  }

  .sub {
    max-width: 560px;
    margin: 2rem auto 0;
    font-size: clamp(1rem, 2.3vw, 1.25rem);
    line-height: 1.7;
    color: #6b4a80;
    animation: fadeInUp 1s 0.6s ease both;
  }

  .scroll-hint {
    margin-top: 3rem;
    font-size: 2rem;
    color: #a855f7;
    animation: bounce 2s infinite;
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(12px); }
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes shimmer {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  /* ══════════ ЗАГОЛОВКИ СЕКЦИЙ ══════════ */
  h2 {
    font-family: 'Caveat', cursive;
    font-size: clamp(2.4rem, 6vw, 4rem);
    font-weight: 700;
    color: #a855f7;
    text-align: center;
    margin-bottom: 2.5rem;
    line-height: 1.1;
  }
  h2::after {
    content: '';
    display: block;
    width: 90px;
    height: 4px;
    margin: 0.6rem auto 0;
    border-radius: 2px;
    background: linear-gradient(90deg, transparent, #ff6b9d, #a855f7, transparent);
  }

  /* ══════════ ПОЖЕЛАНИЯ ══════════ */
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.5rem;
  }

  .card {
    background: rgba(255, 255, 255, 0.65);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.8);
    border-radius: 22px;
    padding: 1.8rem 1.5rem;
    text-align: center;
    box-shadow: 0 10px 30px rgba(168, 85, 247, 0.14);
    transition: transform 0.35s ease, box-shadow 0.35s ease;
  }
  .card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 18px 44px rgba(168, 85, 247, 0.28);
  }
  .card .emoji {
    font-size: 2.6rem;
    display: block;
    margin-bottom: 0.6rem;
  }
  .card h3 {
    font-size: 1.25rem;
    color: #ff4d8d;
    margin-bottom: 0.5rem;
  }
  .card p {
    font-size: 0.98rem;
    line-height: 1.6;
    color: #6b4a80;
  }

  /* ══════════ ГАЛЕРЕЯ / ГИФКИ ══════════ */
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.2rem;
  }
  .grid.gif-grid {
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  }

  .photo-slot {
    position: relative;
    aspect-ratio: 1 / 1;
    border-radius: 20px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.55);
    box-shadow: 0 10px 28px rgba(168, 85, 247, 0.18);
    transition: transform 0.35s ease, box-shadow 0.35s ease;
  }
  .photo-slot.gif-slot { aspect-ratio: 4 / 3; }

  .photo-slot:hover {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 0 18px 40px rgba(168, 85, 247, 0.32);
  }

  .photo-slot .placeholder {
    position: absolute;
    inset: 8px;
    border: 2px dashed rgba(168, 85, 247, 0.45);
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    color: #a855f7;
    text-align: center;
    padding: 10px;
    font-size: 0.85rem;
    font-weight: 600;
  }
  .photo-slot .placeholder .icon { font-size: 2.4rem; }

  .photo-slot img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.45s ease;
  }
  .photo-slot img.loaded { opacity: 1; }

  /* ══════════ ФИНАЛ ══════════ */
  .final {
    text-align: center;
    padding-bottom: 120px;
  }
  .final-card {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.9);
    border-radius: 28px;
    padding: clamp(2rem, 5vw, 3.5rem);
    box-shadow: 0 16px 50px rgba(168, 85, 247, 0.22);
  }
  .final-card p {
    font-size: clamp(1.05rem, 2.3vw, 1.3rem);
    line-height: 1.8;
    color: #5a3a6e;
    max-width: 700px;
    margin: 0 auto 1rem;
  }
  .final-card .signature {
    font-family: 'Caveat', cursive;
    font-size: clamp(2rem, 5vw, 3rem);
    color: #ff4d8d;
    margin-top: 1.5rem;
  }

  @media (max-width: 480px) {
    section { padding: 60px 16px; }
    .card { padding: 1.4rem 1.1rem; }
  }
</style>
</head>
<body>

<!-- Плавающие сердечки (генерируются скриптом) -->
<div class="hearts" id="hearts"></div>

<!-- Конфетти -->
<canvas id="confetti"></canvas>

<main>

  <!-- ══════════════ HERO ══════════════ -->
  <section class="hero">
    <p class="pre">Сегодня особенный день ✨</p>
    <h1 class="name">Карина</h1>
    <div class="age">20</div>
    <p class="age-label">лет</p>
    <p class="sub">Пусть этот год будет полон счастья, любви, ярких моментов и исполнения желаний!</p>
    <div class="scroll-hint">↓</div>
  </section>

  <!-- ══════════════ ПОЖЕЛАНИЯ ══════════════ -->
  <section class="wishes">
    <h2>Пожелания 💌</h2>
    <div class="cards">
      <div class="card">
        <span class="emoji">🌟</span>
        <h3>Мечты</h3>
        <p>Пусть всё, о чём ты мечтаешь, обязательно сбудется. Ты этого достойна!</p>
      </div>
      <div class="card">
        <span class="emoji">💖</span>
        <h3>Любовь</h3>
        <p>Пусть рядом всегда будут те, кто любит тебя по-настоящему и ценит.</p>
      </div>
      <div class="card">
        <span class="emoji">✨</span>
        <h3>Красота и здоровье</h3>
        <p>Сияй, будь здоровой и счастливой каждый день — ты этого заслуживаешь.</p>
      </div>
      <div class="card">
        <span class="emoji">🎓</span>
        <h3>Успех</h3>
        <p>Пусть учёба и работа приносят радость, а цели достигаются легко.</p>
      </div>
      <div class="card">
        <span class="emoji">🌈</span>
        <h3>Яркие моменты</h3>
        <p>Пусть этот год подарит незабываемые путешествия и новые встречи.</p>
      </div>
      <div class="card">
        <span class="emoji">🥳</span>
        <h3>Радость</h3>
        <p>Улыбайся чаще — твоя улыбка украшает этот мир!</p>
      </div>
    </div>
  </section>

  <!-- ══════════════ ФОТО ══════════════ -->
  <section class="gallery">
    <h2>Наши моменты 📸</h2>
    <div class="grid">

      <!-- ФОТО 1 -->
      <div class="photo-slot">
        <div class="placeholder"><span class="icon">📷</span>Фото 1</div>
        <img src="photos/photo1.jpg" alt="Фото 1" loading="lazy" onload="this.classList.add('loaded')">
      </div>

      <!-- ФОТО 2 -->
      <div class="photo-slot">
        <div class="placeholder"><span class="icon">📷</span>Фото 2</div>
        <img src="photos/photo2.jpg" alt="Фото 2" loading="lazy" onload="this.classList.add('loaded')">
      </div>

      <!-- ФОТО 3 -->
      <div class="photo-slot">
        <div class="placeholder"><span class="icon">📷</span>Фото 3</div>
        <img src="photos/photo3.jpg" alt="Фото 3" loading="lazy" onload="this.classList.add('loaded')">
      </div>

      <!-- ФОТО 4 -->
      <div class="photo-slot">
        <div class="placeholder"><span class="icon">📷</span>Фото 4</div>
        <img src="photos/photo4.jpg" alt="Фото 4" loading="lazy" onload="this.classList.add('loaded')">
      </div>

      <!-- ФОТО 5 -->
      <div class="photo-slot">
        <div class="placeholder"><span class="icon">📷</span>Фото 5</div>
        <img src="photos/photo5.jpg" alt="Фото 5" loading="lazy" onload="this.classList.add('loaded')">
      </div>

      <!-- ФОТО 6 -->
      <div class="photo-slot">
        <div class="placeholder"><span class="icon">📷</span>Фото 6</div>
        <img src="photos/photo6.jpg" alt="Фото 6" loading="lazy" onload="this.classList.add('loaded')">
      </div>

    </div>
  </section>

  <!-- ══════════════ ГИФКИ ══════════════ -->
  <section class="gifs">
    <h2>Немного веселья 🎉</h2>
    <div class="grid gif-grid">

      <!-- ГИФКА 1 -->
      <div class="photo-slot gif-slot">
        <div class="placeholder"><span class="icon">🎬</span>Гифка 1</div>
        <img src="photos/gif1.gif" alt="Гифка 1" loading="lazy" onload="this.classList.add('loaded')">
      </div>

      <!-- ГИФКА 2 -->
      <div class="photo-slot gif-slot">
        <div class="placeholder"><span class="icon">🎬</span>Гифка 2</div>
        <img src="photos/gif2.gif" alt="Гифка 2" loading="lazy" onload="this.classList.add('loaded')">
      </div>

      <!-- ГИФКА 3 -->
      <div class="photo-slot gif-slot">
        <div class="placeholder"><span class="icon">🎬</span>Гифка 3</div>
        <img src="photos/gif3.gif" alt="Гифка 3" loading="lazy" onload="this.classList.add('loaded')">
      </div>

    </div>
  </section>

  <!-- ══════════════ ФИНАЛ ══════════════ -->
  <section class="final">
    <div class="final-card">
      <h2>С днём рождения, Карина! 🎂</h2>
      <p>20 — это прекрасное время: ты уже многое умеешь и знаешь, но впереди ещё столько открытий и удивительных дорог.</p>
      <p>Будь счастлива, люби, мечтай и не бойся начинать новое. Пусть каждый день приносит повод для улыбки!</p>
      <div class="signature">С любовью ❤️</div>
    </div>
  </section>

</main>

<script>
  /* ═══════════ Плавающие сердечки ═══════════ */
  (function () {
    const container = document.getElementById('hearts');
    const symbols = ['💖', '💕', '✨', '🌸', '💗', '⭐', '🎀', '💝'];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.fontSize = (16 + Math.random() * 22) + 'px';
      el.style.animationDuration = (9 + Math.random() * 10) + 's';
      el.style.animationDelay = (Math.random() * 12) + 's';
      container.appendChild(el);
    }
  })();

  /* ═══════════ Конфетти ═══════════ */
  (function () {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    let W, H;
    const pieces = [];
    const colors = ['#ff4d8d', '#a855f7', '#ffd93d', '#6bcbff', '#ff9ecd', '#c44eff', '#ffa94d'];

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function spawn(n) {
      for (let i = 0; i < n; i++) {
        pieces.push({
          x: Math.random() * W,
          y: -20 - Math.random() * H * 0.6,
          w: 6 + Math.random() * 8,
          h: 8 + Math.random() * 10,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: (Math.random() - 0.5) * 2.2,
          vy: 2 + Math.random() * 3.2,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.25,
          shape: Math.random() > 0.5 ? 'rect' : 'circle',
          sway: Math.random() * Math.PI * 2
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const p of pieces) {
        p.sway += 0.03;
        p.x += p.vx + Math.sin(p.sway) * 0.8;
        p.y += p.vy;
        p.rot += p.vr;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      for (let i = pieces.length - 1; i >= 0; i--) {
        if (pieces[i].y > H + 50) pieces.splice(i, 1);
      }

      requestAnimationFrame(draw);
    }

    // Стартовый залп
    spawn(160);
    draw();

    // Поддерживаем небольшой поток конфетти
    setInterval(function () {
      if (pieces.length < 90) spawn(24);
    }, 2200);

    // Ещё один залп при клике (приятный бонус)
    document.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      spawn(25);
    });
  })();
</script>

</body>
</html>
