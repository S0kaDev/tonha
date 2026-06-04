/* Contabilizador */
const START_DATE = new Date(2025, 4, 26, 22, 44, 0); // ← 26 mai 2025 às 22:44

/* HISTÓRIA */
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
    img:    "midia/milka.png",
    nome:    "Chocolate Milka",
    tag:     "1° Aniversário",
    de:      () => `De Luis pra Nicole`,
    desc:    "Chocolate que comprei sem motivo específico de aniversário pra menina que ficou comigo na semana de recuperação me enchendo",
    data:    "Junho 2023",
    ocasiao: "COTIL",
  },
  {
    img:    "midia/bonie.png",
    nome:    "Bonie de pelúcia",
    tag:     "2° Aniversário",
    de:      () => `De Luis pra Nicole`,
    desc:    "O bichinho mais fofinho e que mais combinava com você no shopping de aniversário",
    data:    "Julho 2024",
    ocasiao: "Casa da Nicole",
  },
  {
    img:    "midia/cartinha.png",
    nome:    "Cartinha",
    tag:     "Declaração",
    de:      () => `De Luis pra Nicole`,
    desc:    "A primeira cartinha, simples, mas com muito carinho e amor.",
    data:    "junho 2024",
    ocasiao: "Hípica",
  },
  {
    img:    "midia/livro_gravity.png",
    nome:    "Livro do Gravity Falls",
    tag:     "3° Aniversário",
    de:      () => `De Luis pra Nicole`,
    desc:    "O melhor presente que consegui planejar pra você, o livro que é a trasma central do seu desenho favorito",
    data:    "Junho 2025",
    ocasiao: "Casa da Nicole",
  },
  {
    lucide:  "heart-handshake",
    img:    "midia/bau.png",
    nome:    "Baú Clash Royale",
    tag:     "Surpresa",
    de:      () => `De Nicole pra Luis`,
    desc:    "Eu tava bem viciado em Clash Royale, e aí você ficou meses preparando esse báu á mão, além das centenas de cartas do jogos que cabem perfeitamente dentro do baú",
    data:    "Fevereiro 2026",
    ocasiao: "General Burguer",
  },
];


/* PALETA DE GRADIENTES */
const GIFT_GRADIENTS = [
  "linear-gradient(135deg,#6b2d82,#8b2042)",
  "linear-gradient(135deg,#8b2042,#c4546c)",
  "linear-gradient(135deg,#4a2060,#6b2d82)",
  "linear-gradient(135deg,#8b2042,#4a2060)",
  "linear-gradient(135deg,#c4546c,#9b6ab0)",
  "linear-gradient(135deg,#3a0d2a,#6b2d82)",
];

const GIFT_BG_TIMELINE = [
  ["#6b2d82","#8b2042"],
  ["#8b2042","#c4546c"],
  ["#4a2060","#6b2d82"],
  ["#c4546c","#9b6ab0"],
  ["#3a0d2a","#8b2042"],
  ["#6b2d82","#c4546c"],
];

/* Rotações alternadas para os cards de presente */
const ROTATIONS = [-4, 3, -2, 5, -3, 2, -5, 4, -2, 3, -4, 5];


/* GSAP — registro do plugin */
gsap.registerPlugin(ScrollTrigger);


/* INICIALIZAÇÃO DOS TEXTOS (datas) */
function initTexts() {
  const fmt = d => d.toLocaleDateString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric",
  });

  document.getElementById("heroNames").textContent    = `Nick e Lipe`;
  document.getElementById("footerNames").textContent  = `Ninicaplay7 e Soka — Sempre`;
  document.getElementById("heroDate").textContent     = fmt(START_DATE);
  document.getElementById("footerYear").textContent   = new Date().getFullYear();
}


/* CONTADOR AO VIVO */
function updateCountdown() {
  const diff     = Date.now() - START_DATE.getTime();
  const totalSec = Math.floor(diff / 1000);

  const seg   = totalSec % 60;
  const min   = Math.floor(totalSec / 60) % 60;
  const horas = Math.floor(totalSec / 3600) % 24;

  // Cálculo preciso de anos/meses/dias usando datas reais
  const now = new Date();
  let anos  = now.getFullYear() - START_DATE.getFullYear();
  let meses = now.getMonth()    - START_DATE.getMonth();
  let dias  = now.getDate()     - START_DATE.getDate();

  // Ajusta hora: o "dia" só vira após as 22:44
  const passouHoje =
    now.getHours() > START_DATE.getHours() ||
    (now.getHours() === START_DATE.getHours() && now.getMinutes() >= START_DATE.getMinutes());

  if (!passouHoje) dias -= 1;

  if (dias < 0) {
    meses -= 1;
    // Pega o último dia do mês anterior
    const tempDate = new Date(now.getFullYear(), now.getMonth(), 0);
    dias += tempDate.getDate();
  }
  if (meses < 0) {
    anos  -= 1;
    meses += 12;
  }

  document.getElementById("c-anos").textContent  = anos;
  document.getElementById("c-meses").textContent = meses;
  document.getElementById("c-dias").textContent  = dias;
  document.getElementById("c-horas").textContent = String(horas).padStart(2, "0");
  document.getElementById("c-min").textContent   = String(min).padStart(2, "0");
  document.getElementById("c-seg").textContent   = String(seg).padStart(2, "0");

  const totalDays = Math.floor(diff / 86_400_000);
  document.getElementById("heroDays").textContent = `${totalDays} dias`;
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* BUILD — TIMELINE */
function buildTimeline() {
  const container = document.getElementById("timeline");

  HISTORIA.forEach((item, i) => {
    const isOdd = i % 2 === 0;
    const [c1, c2] = GIFT_BG_TIMELINE[i % GIFT_BG_TIMELINE.length];

    const content = `
      <p class="ti-date">${item.data}</p>
      <h3 class="ti-title">${item.titulo}</h3>
      <p class="ti-text">${item.texto}</p>
      <div class="ti-polaroid">
        <div class="ph" style="${item.img ? '' : `background:linear-gradient(135deg,${c1},${c2});`}">
          ${item.img
            ? `<img src="${item.img}" alt="${item.titulo}" style="width:100%;height:100%;object-fit:cover;border-radius:2px;" />`
            : `<i data-lucide="${item.lucide}" class="lucide-icon lucide-timeline"></i>`}
        </div>
      </div>
    `;

    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = isOdd
      ? `
          <div class="ti-content">${content}</div>
          <div class="ti-dot-wrap"><div class="ti-dot"></div></div>
          <div class="ti-empty"></div>
        `
      : `
          <div class="ti-empty"></div>
          <div class="ti-dot-wrap"><div class="ti-dot"></div></div>
          <div class="ti-content">${content}</div>
        `;

    container.appendChild(el);
  });
}


/* GRID DE PRESENTES */
function buildGiftsGrid() {
  const grid = document.getElementById("giftsGrid");

  PRESENTES.forEach((gift, i) => {
    const card = document.createElement("div");
    card.className = "gift-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Ver detalhes: ${gift.nome}`);

    /* Rotação base */
    card.style.transform = `rotate(${ROTATIONS[i % ROTATIONS.length]}deg)`;

    card.innerHTML = `
      <div class="gift-polaroid">
        <div class="gift-ph" style="${gift.img ? '' : `background:${GIFT_GRADIENTS[i % GIFT_GRADIENTS.length]};`}">
          ${gift.img
            ? `<img src="${gift.img}" alt="${gift.nome}" style="width:100%;height:100%;object-fit:cover;border-radius:2px;" />`
            : `<i data-lucide="${gift.lucide}" class="lucide-icon lucide-gift-icon"></i>`}
        </div>
        <span class="gift-caption">${gift.nome}</span>
      </div>
    `;

    card.addEventListener("click",  () => openModal(i));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") openModal(i);
    });

    grid.appendChild(card);
  });
}


/* MODAL detalhe dos presentes*/
const overlay  = document.getElementById("modalOverlay");
const modalBox = document.getElementById("modalBox");

function openModal(i) {
  const g = PRESENTES[i];

  document.getElementById("modalEmoji").innerHTML = g.img
    ? `<img src="${g.img}" alt="${g.nome}" style="width:100%;height:100%;object-fit:cover;border-radius:4px;" />`
    : `<i data-lucide="${g.lucide}" class="lucide-icon lucide-modal-icon"></i>`;
  document.getElementById("modalTag").textContent   = g.tag;
  document.getElementById("modalTitle").textContent = g.nome;
  document.getElementById("modalBy").textContent    = typeof g.de === "function" ? g.de() : g.de;
  document.getElementById("modalDesc").textContent  = g.desc;

  document.getElementById("modalMeta").innerHTML = `
    <span class="meta-chip"><i data-lucide="calendar" class="lucide-icon lucide-chip"></i> <strong>${g.data}</strong></span>
    <span class="meta-chip"><i data-lucide="map-pin" class="lucide-icon lucide-chip"></i> <strong>${g.ocasiao}</strong></span>
  `;

  overlay.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";

  /* Lucide icons dentro do modal */
  if (typeof lucide !== "undefined") lucide.createIcons();

  /* Animação de entrada com GSAP */
  gsap.fromTo(
    modalBox,
    { scale: 0.88, y: 24, opacity: 0 },
    { scale: 1,    y: 0,  opacity: 1, duration: 0.45, ease: "back.out(1.4)" }
  );
}

function closeModal() {
  gsap.to(modalBox, {
    scale: 0.92, y: 16, opacity: 0, duration: 0.28, ease: "power2.in",
    onComplete: () => {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    },
  });
}

document.getElementById("modalClose").addEventListener("click", closeModal);
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
});


/* TEMA CLARO / ESCURO */
const html      = document.documentElement;
const themeBtn  = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLbl  = document.getElementById("themeLabel");

let isDark = true;

themeBtn.addEventListener("click", () => {
  isDark = !isDark;
  html.setAttribute("data-theme", isDark ? "dark" : "light");
  themeIcon.innerHTML = isDark
    ? `<i data-lucide="sun" class="lucide-icon"></i>`
    : `<i data-lucide="moon" class="lucide-icon"></i>`;
  themeLbl.textContent  = isDark ? "claro" : "escuro";
  if (typeof lucide !== "undefined") lucide.createIcons();

  /* Muda tema do iframe do Spotify */
  updateSpotifyTheme(isDark);
});

function updateSpotifyTheme(dark) {
  const iframe = document.getElementById("spotifyEmbed");
  if (!iframe) return;
  const url = new URL(iframe.src);
  url.searchParams.set("theme", dark ? "0" : "1");
  iframe.src = url.toString();
}


/* GSAP ANIMAÇÕES */
function initAnimations() {

  /* Hero: polaroids entram em cascata */
  gsap.to(".hero-polaroid", {
    opacity: 1,
    y: 0,
    rotation: (i) => [-12, 9, 6, -8, 4, -5][i] ?? 0,
    duration: 1.1,
    stagger:  0.12,
    ease:     "back.out(1.3)",
    delay:    0.3,
  });

  /* Flutuar suave nas polaroids do hero via GSAP yoyo */
  document.querySelectorAll(".hero-polaroid").forEach((el, i) => {
    gsap.to(el, {
      y:        "-=10",
      duration: 3 + i * 0.4,
      repeat:   -1,
      yoyo:     true,
      ease:     "sine.inOut",
      delay:    i * 0.25,
    });
  });

  /* Hero: conteúdo central em cascata */
  const heroEls = [
    ".hero-eyebrow",
    ".hero-title",
    ".hero-subtitle",
    ".hero-date-badge",
    ".countdown-strip",
    ".scroll-hint",
  ];

  gsap.to(heroEls, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    stagger:  0.15,
    ease:     "power3.out",
    delay:    0.6,
  });

  /* Define o Y inicial para cada elemento do hero */
  gsap.set(heroEls, { y: 28 });


  /* Cabeçalhos de seção (ScrollTrigger) */
  gsap.utils.toArray(".section-header").forEach(el => {
    gsap.from(el, {
      opacity: 0,
      y: 36,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger:  el,
        start:    "top 85%",
        toggleActions: "play none none none",
      },
    });
  });


  /* Timeline: itens em cascata por grupo */
  gsap.utils.toArray(".timeline-item").forEach((el, i) => {
    const isOdd  = i % 2 === 0;
    const xFrom  = isOdd ? -40 : 40;

    gsap.fromTo(
      el,
      { opacity: 0, x: xFrom, y: 20 },
      {
        opacity:  1,
        x:        0,
        y:        0,
        duration: 0.8,
        ease:     "power3.out",
        scrollTrigger: {
          trigger: el,
          start:   "top 88%",
          toggleActions: "play none none none",
        },
      }
    );
  });


  /* Spotify frame */
  gsap.from(".spotify-frame-wrap", {
    opacity: 0,
    y: 40,
    scale: 0.97,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".spotify-frame-wrap",
      start:   "top 85%",
    },
  });


  /* Grid de presentes: stagger por card */
  gsap.to(".gift-card", {
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger:  0.06,
    ease:     "back.out(1.2)",
    scrollTrigger: {
      trigger:  "#giftsGrid",
      start:    "top 82%",
      toggleActions: "play none none none",
    },
  });

  /* Y inicial dos cards */
  gsap.set(".gift-card", { y: 30 });


  /* Carta */
  gsap.from(".letter-wrap", {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".letter-wrap",
      start:   "top 85%",
    },
  });


  /* Footer */
  gsap.from("footer > *", {
    opacity: 0,
    y: 20,
    duration: 0.7,
    stagger:  0.1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "footer",
      start:   "top 90%",
    },
  });
}


/* BOOT */
document.addEventListener("DOMContentLoaded", () => {
  initTexts();
  buildTimeline();
  buildGiftsGrid();
  /* Renderiza todos os ícones Lucide estáticos e dinâmicos */
  if (typeof lucide !== "undefined") lucide.createIcons();
  initAnimations();
});
