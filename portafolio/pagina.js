const $$ = (s, de = document) => [...de.querySelectorAll(s)];

/* Aparición al bajar: una sola vez por grupo */
const ojo = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add("visto"); ojo.unobserve(e.target); }
}, { rootMargin: "0px 0px -12% 0px" });
$$(".ver").forEach((el) => ojo.observe(el));

/* Recorrido de una venta: el paso que cruza la línea de lectura decide la pantalla */
{
  const visor = document.querySelector(".visor"), pasos = $$(".pasos li");
  const pantallas = $$("picture", visor);
  const mostrar = (n) => {
    pantallas.forEach((p, i) => p.classList.toggle("puesta", i <= n));
    pasos.forEach((p, i) => p.classList.toggle("activo", i === n));
  };
  mostrar(0);
  let pedido = 0;
  const medir = () => {
    pedido = 0;
    const linea = innerWidth > 900 ? innerHeight * .55 : innerHeight * .82;
    let n = 0;
    pasos.forEach((p, i) => { if (p.getBoundingClientRect().top < linea) n = i; });
    mostrar(n);
  };
  const pedir = () => { pedido ||= requestAnimationFrame(medir); };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { addEventListener("scroll", pedir, { passive: true }); addEventListener("resize", pedir); pedir(); }
    else { removeEventListener("scroll", pedir); removeEventListener("resize", pedir); }
  }, { rootMargin: "50% 0px" }).observe(document.querySelector(".relato"));
}

/* Demos: cambiar entre la app y la página */
for (const demo of $$(".demo")) {
  const caja = document.createElement("div");
  caja.className = "cambio";
  caja.setAttribute("role", "group");
  caja.setAttribute("aria-label", `Vista de ${demo.dataset.nombre}`);
  caja.innerHTML = '<button type="button" data-ir="app">App</button><button type="button" data-ir="pagina">Página</button>';
  const elegir = (v) => {
    demo.dataset.vista = v;
    $$("button", caja).forEach((b) => b.setAttribute("aria-pressed", b.dataset.ir === v));
    $$("[data-ver]", demo).forEach((a) => { a.hidden = a.dataset.ver !== v; });
    $$(".marco img", demo).forEach((i) => i.setAttribute("aria-hidden", !i.classList.contains("v-" + v)));
  };
  caja.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) elegir(b.dataset.ir); });
  demo.querySelector(".marco").after(caja);
  elegir("app");
}

/* Un solo video a la vez */
const videos = $$("video");
videos.forEach((v) => v.addEventListener("play", () => videos.forEach((o) => { if (o !== v) o.pause(); })));
