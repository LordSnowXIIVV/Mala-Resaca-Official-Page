/* Countdown del disco "Vendiendo Humo" en Lanzamientos.
   Cuenta hasta el anuncio de fechas (1 de enero). Usa iniciarCountdown() de countdown.js. */

const CONFIG_DISCO = {
  FECHA_ANUNCIO: '2027-01-01T00:00:00-03:00',  // medianoche en Chile
  TEXTO_DESPUES: '¡Ya están las fechas! Revísalas en nuestro Instagram.',
  BTN_DESPUES: 'Ver las fechas',
  URL_DESPUES: 'https://www.instagram.com/mala_resaca/'  // cambiar si las fechas quedan en otra página
};

document.addEventListener('DOMContentLoaded', () => {
  const bloque = document.getElementById('discoDestacado');
  if (!bloque) return;

  iniciarCountdown(bloque, CONFIG_DISCO.FECHA_ANUNCIO, () => {
    bloque.querySelector('[data-cd="texto"]').textContent = CONFIG_DISCO.TEXTO_DESPUES;
    bloque.querySelector('[data-cd="btn-texto"]').textContent = CONFIG_DISCO.BTN_DESPUES;
    bloque.querySelector('[data-cd="btn"]').href = CONFIG_DISCO.URL_DESPUES;
  });
});
