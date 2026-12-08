/* Aparición de elementos al hacer scroll (IntersectionObserver, sin librerías).
   La clase .reveal se agrega desde JS: si el JS falla, el contenido igual se ve. */

document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const SELECTORES = [
    '.section-title',
    '.about > div',
    '.ending',
    '.BANDA',
    '.lanzamientos-card',
    '.disco-destacado',
    '.spotify-artista',
    '.carrusel-wrapper',
    '.contact-form',
    '[data-reveal]'
  ];

  const elementos = document.querySelectorAll(SELECTORES.join(','));

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  elementos.forEach((el, i) => {
    el.classList.add('reveal');
    // pequeño desfase entre elementos hermanos (efecto cascada)
    el.style.transitionDelay = `${(i % 3) * 0.12}s`;
    observer.observe(el);
  });
});
