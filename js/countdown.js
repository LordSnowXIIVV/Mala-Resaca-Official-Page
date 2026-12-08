/* Countdown reutilizable + countdown del próximo single en el hero.
   iniciarCountdown(bloque, fechaISO, alTerminar) llena dentro de "bloque"
   los elementos [data-cd="dias|horas|min|seg"] y llama a alTerminar() cuando llega la fecha. */

function iniciarCountdown(bloque, fechaISO, alTerminar) {
  const fecha = new Date(fechaISO).getTime();
  const campos = {
    dias: bloque.querySelector('[data-cd="dias"]'),
    horas: bloque.querySelector('[data-cd="horas"]'),
    min: bloque.querySelector('[data-cd="min"]'),
    seg: bloque.querySelector('[data-cd="seg"]')
  };
  const dosDigitos = (n) => String(n).padStart(2, '0');
  let timer;

  function actualizar() {
    const resta = fecha - Date.now();
    if (resta <= 0) {
      clearInterval(timer);
      bloque.classList.add('lanzado');
      if (alTerminar) alTerminar();
      return;
    }
    const s = Math.floor(resta / 1000);
    campos.dias.textContent = Math.floor(s / 86400);
    campos.horas.textContent = dosDigitos(Math.floor(s % 86400 / 3600));
    campos.min.textContent = dosDigitos(Math.floor(s % 3600 / 60));
    campos.seg.textContent = dosDigitos(s % 60);
  }

  timer = setInterval(actualizar, 1000);
  actualizar();
}

/* ---------- Próximo single (hero) ----------
   Mientras FECHA sea null, el bloque queda oculto. */
const CONFIG_LANZAMIENTO = {
  NOMBRE: '',                 // ej: 'Teoría de la resiliencia'
  FECHA: null,                // ej: '2027-01-15T00:00:00-03:00'  (hora de Chile)
  URL_PRESAVE: '',            // link de pre-save que entrega la distribuidora
  URL_ESCUCHAR: 'https://open.spotify.com/intl-es/artist/1lhpvw6rbHiGPZfRLu53o4'
};

document.addEventListener('DOMContentLoaded', () => {
  const bloque = document.getElementById('countdown');
  if (!bloque || !CONFIG_LANZAMIENTO.FECHA) return;

  const btn = bloque.querySelector('[data-cd="btn"]');
  bloque.querySelector('[data-cd="nombre"]').textContent = CONFIG_LANZAMIENTO.NOMBRE;
  btn.href = CONFIG_LANZAMIENTO.URL_PRESAVE || CONFIG_LANZAMIENTO.URL_ESCUCHAR;
  bloque.hidden = false;

  iniciarCountdown(bloque, CONFIG_LANZAMIENTO.FECHA, () => {
    bloque.querySelector('[data-cd="etiqueta"]').textContent = 'Ya disponible';
    btn.textContent = 'Escúchalo ya';
    btn.href = CONFIG_LANZAMIENTO.URL_ESCUCHAR;
  });
});
