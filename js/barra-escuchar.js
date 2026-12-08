/* Barra fija "Escuchar en Spotify": aparece cuando el hero sale de pantalla
   y se esconde al llegar al footer para no tapar las redes. */

document.addEventListener('DOMContentLoaded', () => {
  const barra = document.getElementById('barraEscuchar');
  const hero = document.getElementById('inicio');
  const footer = document.querySelector('footer');
  if (!barra || !hero || !('IntersectionObserver' in window)) return;

  let heroVisible = true;
  let footerVisible = false;

  const actualizar = () => {
    barra.classList.toggle('activa', !heroVisible && !footerVisible);
  };

  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; actualizar(); },
    { threshold: 0.1 }).observe(hero);

  if (footer) {
    new IntersectionObserver(([e]) => { footerVisible = e.isIntersecting; actualizar(); })
      .observe(footer);
  }
});
