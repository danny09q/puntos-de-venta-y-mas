// Pon aquí tu número con lada de país, por ejemplo "52712XXXXXXX".
const WHATSAPP = "";
const wa = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
const $ = (s) => document.querySelector(s);
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sin número, el contacto va por Messenger de la página de Facebook.
const MESSENGER = "https://m.me/61597957828728";
if (WHATSAPP) $("#flotante").href = wa("Hola, quiero información sobre una página para mi negocio.");
else {
  $("#flotante").href = MESSENGER;
  $("#flotante").setAttribute("aria-label", "Escribir por Messenger");
  $("#flotante").style.background = "var(--acento)";
  $("#flotante path").setAttribute("d", "M4 20l1.4-4.1a8 8 0 1 1 2.8 2.8zM8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01");
  const b = document.createElement("a");
  b.className = "boton boton-messenger aparece";
  b.href = MESSENGER; b.target = "_blank"; b.rel = "noopener";
  b.textContent = "Escríbenos por Messenger";
  $("#forma").replaceWith(b);
}
$("#forma")?.addEventListener("submit", (ev) => {
  ev.preventDefault();
  window.open(wa(`Hola, mi negocio es ${$("#negocio").value.trim()}. Necesito: ${$("#quiero").value}.`), "_blank", "noopener");
});

/* Cada cinta lleva su contenido dos veces para girar sin corte */
for (const tira of document.querySelectorAll(".cinta>div")) {
  tira.append(...[...tira.children].map((s) => s.cloneNode(true)));
}

/* Lo que ganas: cada punto muestra su pantalla */
const pantalla = $("#pantalla");
const puntos = document.querySelectorAll(".acordeon button");
for (const b of puntos) {
  b.addEventListener("click", () => {
    for (const o of puntos) o.setAttribute("aria-expanded", String(o === b));
    if (pantalla.getAttribute("src") === b.dataset.img) return;
    pantalla.classList.add("cambia");
    const nueva = new Image();
    nueva.src = b.dataset.img;
    nueva.decode().catch(() => {}).then(() => {
      if (b.getAttribute("aria-expanded") !== "true") return; // ya tocaron otro punto
      pantalla.src = b.dataset.img;
      pantalla.alt = b.dataset.alt;
      pantalla.classList.remove("cambia");
    });
  });
}

/* Al reproducir un video se pausan los demás */
document.addEventListener("play", (e) => {
  for (const v of document.querySelectorAll("video")) if (v !== e.target) v.pause();
}, true);

/* Aparición al bajar */
const ojo = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    if (e.isIntersecting) { e.target.classList.add("visto"); ojo.unobserve(e.target); }
  }
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".aparece").forEach((s) => ojo.observe(s));
document.documentElement.classList.add("js");

/* GSAP es opcional: sin él la página funciona igual */
if (window.SplitText && window.ScrollTrigger && !quieto) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  document.documentElement.classList.add("con-gsap");
  document.fonts.ready.then(() => {
    SplitText.create(".portada h1", {
      type: "lines", mask: "lines", linesClass: "renglon", autoSplit: true,
      onSplit: (s) => {
        gsap.set(".portada h1", { visibility: "visible" });
        return gsap.from(s.lines, { yPercent: 115, duration: 0.9, stagger: 0.1, ease: "power3.out" });
      },
    });
  });
  gsap.to(".avance", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
  gsap.fromTo(".riel b", { scaleY: 0 }, {
    scaleY: 1, ease: "none",
    scrollTrigger: { trigger: ".camino", start: "top 75%", end: "bottom 60%", scrub: true },
  });
  gsap.fromTo(".telefonos img", { y: (i) => 40 + i * 60 }, {
    y: (i) => -20 - i * 40, ease: "none",
    scrollTrigger: { trigger: ".mosaico", start: "top bottom", end: "bottom top", scrub: true },
  });
}

/* Menú en celular */
{
  const barra = document.querySelector(".barra"), menu = barra.querySelector(".menu");
  const abrir = (si) => { barra.classList.toggle("abierta", si); menu.setAttribute("aria-expanded", si); };
  menu.addEventListener("click", () => abrir(!barra.classList.contains("abierta")));
  barra.querySelector("nav").addEventListener("click", (e) => { if (e.target.closest("a")) abrir(false); });
  document.addEventListener("click", (e) => { if (!barra.contains(e.target)) abrir(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && barra.classList.contains("abierta")) { abrir(false); menu.focus(); } });
}
