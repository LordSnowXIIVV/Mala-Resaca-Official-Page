/* Galería de instalaciones (flechas + foto ampliada) y barra fija "Agendar". */

document.addEventListener('DOMContentLoaded', () => {
  const galeria = document.getElementById('galeria');
  const mover = (sentido) => {
    const paso = galeria.firstElementChild.getBoundingClientRect().width + 20;  // 20 = gap del CSS
    galeria.scrollBy({ left: sentido * paso });
  };
  document.getElementById('fotoAnterior').addEventListener('click', () => mover(-1));
  document.getElementById('fotoSiguiente').addEventListener('click', () => mover(1));

  const visor = document.getElementById('visor');
  galeria.addEventListener('click', (e) => {
    const img = e.target.closest('button.foto')?.querySelector('img');
    if (!img) return;
    const grande = visor.querySelector('img');
    grande.src = img.src;
    grande.alt = img.alt;
    visor.showModal();
  });
  visor.addEventListener('click', () => visor.close());

  // La barra aparece al salir de la portada y se esconde al llegar a Contacto
  const barra = document.getElementById('barra');
  const visibles = new Set();
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
    barra.classList.toggle('activa', visibles.size === 0);
  });
  document.querySelectorAll('#inicio, #contacto, footer').forEach((el) => observador.observe(el));
});
