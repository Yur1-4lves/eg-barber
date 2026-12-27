/* =========================================================
   EG BARBER — Scripts
   ========================================================= */

/* ---------------------------------------------------------
   CONFIGURAÇÃO — edite aqui contatos e links
   Ao trocar estes valores, TODOS os botões do site são
   atualizados automaticamente.
   --------------------------------------------------------- */
const CONFIG = {
  // Número do WhatsApp: só dígitos, com 55 (Brasil) + DDD + número
  whatsappNumber: "558592540055",

  // Número como aparece escrito na tela
  whatsappLabel: "+55 85 9254-0055",

  // Mensagem automática que já aparece escrita na conversa
  whatsappMessage:
    "Olá! Conheci a EG BARBER pelo site e gostaria de agendar um horário. Poderia me passar mais informações?",

  // Link oficial do Google Maps (botão "Como chegar")
  mapsUrl: "https://maps.app.goo.gl/ZH6TRjwsHhntQ4YaA",

  // Mapa incorporado (coordenadas do mesmo link oficial). t=k = satélite, z = zoom
  mapsEmbedUrl: "https://www.google.com/maps?q=-4.516426,-38.611459&z=18&t=k&output=embed",
};

document.documentElement.classList.add("js");

/* ---------- Aplica a configuração nos links ---------- */
(function applyConfig() {
  // encodeURIComponent faz a codificação correta de acentos, espaços e pontuação
  const waLink = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;

  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.href = waLink;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  document.querySelectorAll("[data-phone-label]").forEach((el) => {
    el.textContent = CONFIG.whatsappLabel;
  });

  document.querySelectorAll("[data-maps]").forEach((el) => {
    el.href = CONFIG.mapsUrl;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  const map = document.getElementById("mapFrame");
  if (map && map.getAttribute("src") !== CONFIG.mapsEmbedUrl) map.src = CONFIG.mapsEmbedUrl;

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

/* ---------- Cabeçalho: fundo ao rolar ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Menu mobile ---------- */
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  header.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  document.body.style.overflow = open ? "hidden" : "";
}

toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) setMenu(false);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 900 && nav.classList.contains("is-open")) setMenu(false);
});

/* ---------- Link ativo no menu conforme a seção ---------- */
const navLinks = [...document.querySelectorAll(".nav__link")];
const sections = navLinks
  .map((l) => document.querySelector(l.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) =>
          l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ---------- Animações de entrada ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        // pequeno atraso em cascata para elementos lado a lado
        const siblings = [...entry.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
        const i = Math.max(0, siblings.indexOf(entry.target));
        entry.target.style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Brilho que segue o mouse nos cards de serviço ---------- */
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

/* ---------- Galeria: visualizador (lightbox) ---------- */
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const lbCaption = document.getElementById("lightboxCaption");
const galleryBtns = [...document.querySelectorAll(".gallery__btn")];
let current = 0;
let lastFocus = null;

function showImage(i) {
  current = (i + galleryBtns.length) % galleryBtns.length;
  const btn = galleryBtns[current];
  lbImg.src = btn.dataset.full;
  lbImg.alt = btn.querySelector("img").alt;
  lbCaption.textContent = btn.dataset.caption || "";
}

function openLightbox(i) {
  lastFocus = document.activeElement;
  showImage(i);
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add("is-open"));
  document.body.style.overflow = "hidden";
  lightbox.querySelector(".lightbox__close").focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(() => (lightbox.hidden = true), 250);
  if (lastFocus) lastFocus.focus();
}

galleryBtns.forEach((btn, i) => btn.addEventListener("click", () => openLightbox(i)));
lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox__nav--prev").addEventListener("click", () => showImage(current - 1));
lightbox.querySelector(".lightbox__nav--next").addEventListener("click", () => showImage(current + 1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showImage(current - 1);
  if (e.key === "ArrowRight") showImage(current + 1);
});
