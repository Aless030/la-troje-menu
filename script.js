// Resalta en la barra la categoría que se está viendo
const nav = document.querySelector('.menu-nav');
const enlaces = [...nav.querySelectorAll('a')];
const secciones = enlaces.map(a => document.querySelector(a.hash));
let actual = -1;

function marcar() {
  let i = 0;
  secciones.forEach((s, n) => {
    if (s.getBoundingClientRect().top <= 140) i = n;
  });
  // Al llegar al final de la página, marca la última categoría
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
    i = secciones.length - 1;
  }
  if (i === actual) return;
  actual = i;
  enlaces.forEach((a, n) => a.classList.toggle('activo', n === i));
  const a = enlaces[i];
  nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
}

addEventListener('scroll', marcar, { passive: true });
marcar();
