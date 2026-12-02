/* =========================================================
   1 ANO DE NÓS DOIS — conteúdo e interações
   Para editar textos/fotos, mexa só nas listas HISTORIA e PRESENTES.
   ========================================================= */

/* Contabilizador */
const START_DATE = new Date(2025, 4, 26, 22, 44, 0); // ← 26 mai 2025 às 22:44

/* HISTÓRIA (aparece na ordem desta lista) */
const HISTORIA = [
  {
    data:   "Outubro 2024",
    titulo: "O primeiro encontro",
    texto:  "O dia em que tudo começou, aquele momento mudou nossas vidas pra sempre",
    lucide: "flower-2",
    img:    "midia/encontro.png",
  },
  {
    data:   "Agosto 2025",
    titulo: "Nosso primeiro beijo",
    texto:  "Aquele momento que a gente nunca esquece. Nervosos felizes e com o quarteto fantástico apoiando",
    lucide: "heart",
    img:    "midia/beijo.png",
  },
  {
    data:   "Julho 2025",
    titulo: "Ficou oficial!",
    texto:  "A gente assumiu pra todo mundo sem medo :D",
    lucide: "gem",
    img:    "midia/niver_nick.png",
  },
  {
    data:   "dezembro 2024",
    titulo: "Nosso primeiro Natal",
    texto:  "O primeiro de muitos. Comida, presentes, sorrisos e alegria na simplicidade",
    lucide: "star",
    img:    "midia/natal.png",
  },
  {
    data:   "Janeiro 2026",
    titulo: "Primeira viagem juntos",
    texto:  "Descobrimos que viajamos bem juntos e que cada lugar fica mais divertido com a pessoa certa, caminhando, conversando ou nadadndo (até passando mal)",
    lucide: "plane",
    img:    "midia/viagem.png",
  },
  {
    data:   "maio 2025",
    titulo: "Um ano de nós",
    texto:  "365 dias de amor, aprendizado, crescimento e de muita alegria. AMO ESTAR COM VOCÊ TONHA  ",
    lucide: "wine",
    img:    "midia/1ano.png",
  },
];

/* PRESENTES */
const PRESENTES = [
  {
    img:     "midia/milka.png",
    nome:    "Chocolate Milka",
    tag:     "1° Aniversário",
    de:      () => `De Luis pra Nicole`,
    desc:    "Chocolate que comprei sem motivo específico de aniversário pra menina que ficou comigo na semana de recuperação me enchendo",
    data:    "Junho 2023",
    ocasiao: "COTIL",
  },
  {
    img:     "midia/bonie.png",
    nome:    "Bonie de pelúcia",
    tag:     "2° Aniversário",
    de:      () => `De Luis pra Nicole`,
    desc:    "O bichinho mais fofinho e que mais combinava com você no shopping de aniversário",
    data:    "Julho 2024",
    ocasiao: "Casa da Nicole",
  },
  {
    img:     "midia/cartinha.png",
    nome:    "Cartinha",
    tag:     "Declaração",
    de:      () => `De Luis pra Nicole`,
    desc:    "A primeira cartinha, simples, mas com muito carinho e amor.",
    data:    "junho 2024",
    ocasiao: "Hípica",
  },
  {
    img:     "midia/livro_gravity.png",
    nome:    "Livro do Gravity Falls",
    tag:     "3° Aniversário",
    de:      () => `De Luis pra Nicole`,
    desc:    "O melhor presente que consegui planejar pra você, o livro que é a trasma central do seu desenho favorito",
    data:    "Junho 2025",
    ocasiao: "Casa da Nicole",
  },
  {
    lucide:  "heart-handshake",
    img:     "midia/bau.png",
    nome:    "Baú Clash Royale",
    tag:     "Surpresa",
    de:      () => `De Nicole pra Luis`,
    desc:    "Eu tava bem viciado em Clash Royale, e aí você ficou meses preparando esse báu á mão, além das centenas de cartas do jogos que cabem perfeitamente dentro do baú",
    data:    "Fevereiro 2026",
    ocasiao: "General Burguer",
  },
];

const ROTATIONS = [-4, 3, -2, 5, -3, 2, -5, 4];
const GRADIENTS = [
  "linear-gradient(135deg,#6b2d82,#8b2042)",
  "linear-gradient(135deg,#8b2042,#c4546c)",
  "linear-gradient(135deg,#4a2060,#6b2d82)",
  "linear-gradient(135deg,#c4546c,#9b6ab0)",
];

/* ---------- utilidades ---------- */
const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
const refreshIcons = () => { if (typeof lucide !== "undefined") lucide.createIcons(); };

if (hasGSAP && !reduceMotion) {
  document.documentElement.classList.add("js-anim");
  gsap.registerPlugin(ScrollTrigger);
}

/* ---------- textos ---------- */
function initTexts() {
  const fmt = (d) => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  $("heroNames").textContent   = "Nick e Lipe";
  $("footerNames").textContent = "Ninicaplay7 e Soka — Sempre";
  $("heroDate").textContent    = fmt(START_DATE);
  $("footerYear").textContent  = new Date().getFullYear();
}

/* ---------- contador ao vivo ---------- */
const lastValues = {};
function setCount(id, value) {
  const el = $(id);
  if (lastValues[id] === value) return;
  lastValues[id] = value;
  el.textContent = value;
  if (!reduceMotion) {
    el.classList.remove("tick");
    void el.offsetWidth; // reinicia a animação
    el.classList.add("tick");
  }
}

function updateCountdown() {
  const diff     = Date.now() - START_DATE.getTime();
  const totalSec = Math.floor(diff / 1000);
  const seg   = totalSec % 60;
  const min   = Math.floor(totalSec / 60) % 60;
  const horas = Math.floor(totalSec / 3600) % 24;

  const now = new Date();
  let anos  = now.getFullYear() - START_DATE.getFullYear();
  let meses = now.getMonth()    - START_DATE.getMonth();
  let dias  = now.getDate()     - START_DATE.getDate();

  const passouHoje =
    now.getHours() > START_DATE.getHours() ||
    (now.getHours() === START_DATE.getHours() && now.getMinutes() >= START_DATE.getMinutes());
  if (!passouHoje) dias -= 1;
  if (dias < 0) {
    meses -= 1;
    dias += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (meses < 0) { anos -= 1; meses += 12; }

  setCount("c-anos",  String(anos));
  setCount("c-meses", String(meses));
  setCount("c-dias",  String(dias));
  setCount("c-horas", String(horas).padStart(2, "0"));
  setCount("c-min",   String(min).padStart(2, "0"));
  setCount("c-seg",   String(seg).padStart(2, "0"));
  $("heroDays").textContent = `${Math.floor(diff / 86_400_000)} dias juntos`;
}

/* ---------- timeline ---------- */
function buildTimeline() {
  const container = $("timeline");
  HISTORIA.forEach((item, i) => {
    const side = i % 2 === 0 ? "left" : "right";
    const rot  = side === "left" ? 3 : -3;
    const photo = item.img
      ? `<img src="${item.img}" alt="${item.titulo}" loading="lazy" />`
      : `<i data-lucide="${item.lucide}" class="lucide-icon lucide-timeline"></i>`;

    const el = document.createElement("div");
    el.className = `timeline-item ${side}`;
    el.innerHTML = `
      <div class="ti-content reveal">
        <div class="ti-card">
          <p class="ti-date">${item.data}</p>
          <h3 class="ti-title">${item.titulo}</h3>
          <p class="ti-text">${item.texto}</p>
        </div>
      </div>
      <div class="ti-dot-wrap"><div class="ti-dot"><i data-lucide="${item.lucide}" class="lucide-icon"></i></div></div>
      <div class="ti-media reveal">
        <button class="ti-polaroid" style="--rot:${rot}deg" data-img="${item.img || ""}" data-caption="${item.titulo}" aria-label="Ampliar foto: ${item.titulo}">
          <span class="tape"></span>
          <div class="ph" style="${item.img ? "" : `background:${GRADIENTS[i % GRADIENTS.length]}`}">${photo}</div>
          <span class="ti-polaroid-caption">${item.data}</span>
        </button>
      </div>`;
    container.appendChild(el);
  });

  container.querySelectorAll(".ti-polaroid").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.img) openLightbox(btn.dataset.img, btn.dataset.caption);
    });
  });
}

/* ---------- presentes ---------- */
function buildGiftsGrid() {
  const grid = $("giftsGrid");
  PRESENTES.forEach((gift, i) => {
    const card = document.createElement("div");
    card.className = "gift-card reveal";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Ver detalhes: ${gift.nome}`);
    card.style.setProperty("--rot", `${ROTATIONS[i % ROTATIONS.length]}deg`);
    card.innerHTML = `
      <div class="gift-polaroid">
        <span class="tape"></span>
        <span class="gift-tag">${gift.tag}</span>
        <div class="gift-ph" style="${gift.img ? "" : `background:${GRADIENTS[i % GRADIENTS.length]}`}">
          ${gift.img
            ? `<img src="${gift.img}" alt="${gift.nome}" loading="lazy" />`
            : `<i data-lucide="${gift.lucide}" class="lucide-icon lucide-gift-icon"></i>`}
        </div>
        <span class="gift-caption">${gift.nome}</span>
      </div>
      <p class="gift-hint"><i data-lucide="sparkles" class="lucide-icon"></i> ver a história</p>`;
    card.addEventListener("click", () => openModal(i));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(i); }
    });
    grid.appendChild(card);
  });
}

/* ---------- modal dos presentes ---------- */
const overlay  = $("modalOverlay");
const modalBox = $("modalBox");
let currentGift = 0;
let lastFocus = null;

function fillModal(i) {
  const g = PRESENTES[i];
  currentGift = i;
  $("modalEmoji").innerHTML = g.img
    ? `<img src="${g.img}" alt="${g.nome}" />`
    : `<i data-lucide="${g.lucide}" class="lucide-icon lucide-modal-icon"></i>`;
  $("modalTag").textContent   = g.tag;
  $("modalTitle").textContent = g.nome;
  $("modalBy").textContent    = typeof g.de === "function" ? g.de() : g.de;
  $("modalDesc").textContent  = g.desc;
  $("modalMeta").innerHTML = `
    <span class="meta-chip"><i data-lucide="calendar" class="lucide-icon lucide-chip"></i><strong>${g.data}</strong></span>
    <span class="meta-chip"><i data-lucide="map-pin" class="lucide-icon lucide-chip"></i><strong>${g.ocasiao}</strong></span>`;
  $("modalCount").textContent = `${i + 1} / ${PRESENTES.length}`;
  refreshIcons();
}

function openModal(i) {
  lastFocus = document.activeElement;
  fillModal(i);
  overlay.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
  lockScroll(true);
  if (hasGSAP && !reduceMotion) {
    gsap.fromTo(modalBox, { scale: 0.9, y: 30, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" });
  }
  $("modalClose").focus();
}

function closeModal() {
  const done = () => {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    lockScroll(false);
    if (lastFocus) lastFocus.focus();
  };
  if (hasGSAP && !reduceMotion) {
    gsap.to(modalBox, { scale: 0.94, y: 16, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: done });
  } else done();
}

function stepModal(dir) {
  const next = (currentGift + dir + PRESENTES.length) % PRESENTES.length;
  if (hasGSAP && !reduceMotion) {
    gsap.to(modalBox, {
      x: -24 * dir, opacity: 0, duration: 0.18, ease: "power1.in",
      onComplete: () => {
        fillModal(next);
        gsap.fromTo(modalBox, { x: 24 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: "power2.out" });
      },
    });
  } else fillModal(next);
}

$("modalClose").addEventListener("click", closeModal);
$("modalPrev").addEventListener("click", () => stepModal(-1));
$("modalNext").addEventListener("click", () => stepModal(1));
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });

/* ---------- lightbox das fotos ---------- */
const lightbox = $("lightbox");
function openLightbox(src, caption) {
  $("lightboxImg").src = src;
  $("lightboxImg").alt = caption;
  $("lightboxCaption").textContent = caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  lockScroll(true);
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lockScroll(false);
}
lightbox.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("open") && e.key === "Escape") return closeLightbox();
  if (!overlay.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") stepModal(1);
  if (e.key === "ArrowLeft") stepModal(-1);
});

/* ---------- rolagem suave (Lenis) ---------- */
let lenis = null;
function initSmoothScroll() {
  if (typeof Lenis === "undefined" || reduceMotion) return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  if (hasGSAP) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  // links internos (#historia etc.) usam o Lenis
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: a.getAttribute("href") === "#hero" ? 0 : -60 });
    });
  });
}

function lockScroll(lock) {
  document.body.style.overflow = lock ? "hidden" : "";
  if (lenis) lock ? lenis.stop() : lenis.start();
}

/* ---------- nav, progresso e seção ativa ---------- */
function initNav() {
  const bar  = $("scrollProgress");
  const nav  = $("topNav");
  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links.map((a) => $(a.dataset.section));
  let lastY = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    // esconde a barra ao descer rápido, mostra ao subir
    if (y > lastY + 6 && y > 400) nav.classList.add("nav-hidden");
    else if (y < lastY - 6 || y < 200) nav.classList.remove("nav-hidden");
    lastY = y;

    let active = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.45) active = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === active));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- tema claro/escuro (lembrado no navegador) ---------- */
const html = document.documentElement;
function applyTheme(theme, save) {
  const dark = theme === "dark";
  html.setAttribute("data-theme", theme);
  $("themeIcon").innerHTML = `<i data-lucide="${dark ? "sun" : "moon"}" class="lucide-icon"></i>`;
  $("themeLabel").textContent = dark ? "claro" : "escuro";
  document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#0f0608" : "#fdf4f0");
  refreshIcons();
  updateSpotifyTheme(dark);
  if (save) { try { localStorage.setItem("tema", theme); } catch (e) { /* modo privado */ } }
}
$("themeToggle").addEventListener("click", () => {
  applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
});

function updateSpotifyTheme(dark) {
  const iframe = $("spotifyEmbed");
  if (!iframe) return;
  const url = new URL(iframe.src);
  const want = dark ? "0" : "1";
  if (url.searchParams.get("theme") === want) return;
  url.searchParams.set("theme", want);
  iframe.src = url.toString();
}

/* ---------- envelope da carta ---------- */
function initEnvelope() {
  const env = $("envelope");
  const letter = $("letterWrap");
  env.addEventListener("click", () => {
    env.classList.add("opened");
    env.setAttribute("aria-expanded", "true");
    setTimeout(() => {
      env.classList.add("gone");
      letter.classList.add("visible");
      if (hasGSAP && !reduceMotion) {
        gsap.fromTo(".letter-paper", { y: 60, opacity: 0, rotate: -1.5 }, { y: 0, opacity: 1, rotate: 0, duration: 0.9, ease: "power3.out" });
        gsap.fromTo(".letter-text p, .letter-sign", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.18, delay: 0.35, ease: "power2.out" });
      }
      if (hasGSAP) ScrollTrigger.refresh();
      burstHearts(window.innerWidth / 2, window.innerHeight / 2);
    }, reduceMotion ? 0 : 900);
  });
}

/* ---------- partículas do hero (corações e pétalas) ---------- */
function initParticles() {
  if (reduceMotion) return;
  const canvas = $("heroParticles");
  const ctx = canvas.getContext("2d");
  let w, h, dpr, parts = [];
  const colors = ["#e8829a", "#c4546c", "#9b6ab0", "#f3b6c4"];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(46, w / 30));
    parts = Array.from({ length: count }, () => spawn(true));
  };
  const spawn = (anywhere) => ({
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : h + 20,
    s: 4 + Math.random() * 9,
    vy: 0.15 + Math.random() * 0.45,
    sway: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI,
    heart: Math.random() < 0.55,
    a: 0.15 + Math.random() * 0.45,
    c: colors[Math.floor(Math.random() * colors.length)],
  });
  const drawHeart = (s) => {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.45, -s, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.45, -s, s, -s * 0.35, 0, s * 0.3);
    ctx.fill();
  };
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  const loop = () => {
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      parts.forEach((p, i) => {
        p.y -= p.vy;
        p.sway += 0.012;
        p.rot += 0.004;
        const x = p.x + Math.sin(p.sway) * 18;
        if (p.y < -20) parts[i] = spawn(false);
        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(Math.sin(p.rot) * 0.6);
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        if (p.heart) drawHeart(p.s);
        else { ctx.beginPath(); ctx.ellipse(0, 0, p.s * 0.45, p.s * 0.9, 0, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
    }
    requestAnimationFrame(loop);
  };
  window.addEventListener("resize", resize);
  resize();
  loop();
}

/* explosão de corações (ao abrir a carta) */
function burstHearts(cx, cy) {
  if (reduceMotion) return;
  for (let i = 0; i < 22; i++) {
    const hEl = document.createElement("span");
    hEl.textContent = "❤";
    hEl.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;z-index:60000;pointer-events:none;
      font-size:${12 + Math.random() * 18}px;color:${["#e8829a", "#c4546c", "#9b6ab0"][i % 3]};transform:translate(-50%,-50%)`;
    document.body.appendChild(hEl);
    const ang = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 200;
    hEl.animate(
      [
        { transform: "translate(-50%,-50%) scale(0.4)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist - 60}px)) scale(1)`, opacity: 0 },
      ],
      { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.3,1)" }
    ).onfinish = () => hEl.remove();
  }
}

/* ---------- animações de entrada (GSAP) ---------- */
function initAnimations() {
  if (!hasGSAP || reduceMotion) return;

  // hero
  gsap.fromTo(".hero-polaroid",
    { opacity: 0, y: 60, rotation: 0 },
    { opacity: 1, y: 0, rotation: (i) => [-12, 9, 6, -8, 4, -5][i] ?? 0, duration: 1.2, stagger: 0.12, ease: "back.out(1.3)", delay: 0.2 });
  document.querySelectorAll(".hero-polaroid").forEach((el, i) => {
    gsap.to(el, { y: "-=12", duration: 3 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.4 + i * 0.2 });
  });
  gsap.from([".hero-eyebrow", ".hero-title", ".hero-subtitle", ".hero-date-badge", ".count-block", ".hero-heartbeat", ".scroll-hint"], {
    opacity: 0, y: 28, duration: 0.9, stagger: 0.08, ease: "power3.out", delay: 0.4,
  });
  // parallax suave das fotos do hero
  gsap.to(".hero-polaroids", { yPercent: 18, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-content", { y: 80, opacity: 0.2, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });

  // cabeçalhos
  gsap.utils.toArray(".section-header").forEach((el) => {
    gsap.from(el.children, { opacity: 0, y: 30, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
  });

  // linha da timeline se preenche conforme a rolagem
  gsap.to("#timelineFill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 60%", scrub: 0.6 } });

  gsap.utils.toArray(".timeline-item").forEach((item) => {
    const fromLeft = item.classList.contains("left");
    const mobile = window.innerWidth <= 760;
    gsap.fromTo(item.querySelector(".ti-content"), { opacity: 0, x: mobile ? 30 : (fromLeft ? -50 : 50) },
      { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 82%" } });
    gsap.fromTo(item.querySelector(".ti-media"), { opacity: 0, y: 40, rotate: fromLeft ? 8 : -8 },
      { opacity: 1, y: 0, rotate: 0, duration: 1, delay: 0.12, ease: "back.out(1.4)", scrollTrigger: { trigger: item, start: "top 82%" } });
    gsap.from(item.querySelector(".ti-dot"), { scale: 0, duration: 0.6, ease: "back.out(2)", scrollTrigger: { trigger: item, start: "top 80%" } });
  });

  // spotify
  gsap.from(".spotify-frame", { opacity: 0, y: 40, scale: 0.96, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".spotify-frame-wrap", start: "top 85%" } });
  gsap.from(".vinyl", { x: -120, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".spotify-frame-wrap", start: "top 80%" } });

  // presentes caindo na mesa
  gsap.fromTo(".gift-card", { opacity: 0, y: -50, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: "bounce.out", scrollTrigger: { trigger: "#giftsGrid", start: "top 80%" } });

  // gostos
  gsap.from(".gostos-nicole", { opacity: 0, x: -50, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".gostos-grid", start: "top 80%" } });
  gsap.from(".gostos-luis", { opacity: 0, x: 50, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".gostos-grid", start: "top 80%" } });
  gsap.from(".gostos-heart", { scale: 0, duration: 0.7, delay: 0.4, ease: "back.out(2.5)", scrollTrigger: { trigger: ".gostos-grid", start: "top 80%" } });
  gsap.from(".gostos-item", { opacity: 0, y: 12, duration: 0.5, stagger: 0.05, delay: 0.3, ease: "power2.out", scrollTrigger: { trigger: ".gostos-grid", start: "top 80%" } });

  // envelope e footer
  gsap.from(".envelope", { opacity: 0, y: 50, rotate: -6, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: ".envelope", start: "top 88%" } });
  gsap.from("footer > *", { opacity: 0, y: 20, duration: 0.7, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: "footer", start: "top 92%" } });

  // recalcula posições quando as fotos terminam de carregar
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

/* ---------- início ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTexts();
  updateCountdown();
  setInterval(updateCountdown, 1000);
  buildTimeline();
  buildGiftsGrid();
  applyTheme(html.getAttribute("data-theme") || "dark", false);
  refreshIcons();
  initSmoothScroll();
  initNav();
  initEnvelope();
  initParticles();
  initAnimations();
});
