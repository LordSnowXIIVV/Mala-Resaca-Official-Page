/* Firma del autor: línea en el pie de cada página + mensaje en la consola del navegador (F12).
   Para enlazar tu perfil, pega la URL de GitHub o LinkedIn en URL_PERFIL. Si queda vacía, se muestra solo el texto. */

const FIRMA = {
  NOMBRE: 'Jose Snow',
  URL_PERFIL: 'https://github.com/LordSnowXIIVV'   // ej: 'https://github.com/tu-usuario' o 'https://www.linkedin.com/in/tu-usuario'
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-firma]').forEach((enlace) => {
    enlace.textContent = FIRMA.NOMBRE;
    if (FIRMA.URL_PERFIL) {
      enlace.href = FIRMA.URL_PERFIL;
      enlace.target = '_blank';
      enlace.rel = 'noopener';
    } else {
      enlace.removeAttribute('href');
    }
  });

  console.log(
    '%cMALA RESACA%c\nDiseño y desarrollo web: ' + FIRMA.NOMBRE +
      (FIRMA.URL_PERFIL ? '\n' + FIRMA.URL_PERFIL : '') +
      '\nHTML · CSS · JavaScript, sin frameworks. Pilsen n\' Roll 🤘',
    'font: 32px Impact, sans-serif; color: #35b945; text-shadow: 0 0 8px #35b945;',
    'font: 13px monospace; color: #e6e1d3;'
  );
});
