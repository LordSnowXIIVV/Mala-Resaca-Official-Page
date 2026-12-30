/* Sesión multipista de la portada: dibuja las ondas de cada pista.
   La última pista se "graba" a medida que avanza el cabezal (animación en styles.css). */

document.addEventListener('DOMContentLoaded', () => {
  const PASO = 8, ANCHO = 1200, MEDIO = 30;

  // Forma de cada instrumento: recibe la posición (0 a 1), el n° de barra y ruido (0 a 1)
  const FORMAS = {
    bateria: (t, i, r) => (i % 4 === 0 ? 0.75 + r * 0.25 : 0.12 + r * 0.25) * (t < 0.06 ? 0.3 : 1),
    bajo: (t, i, r) => (t < 0.12 ? 0 : 0.42 + 0.14 * Math.sin(i / 2.5) + r * 0.12),
    guitarra: (t, i, r) => (t > 0.44 && t < 0.56 ? 0.08 : 0.3 + 0.35 * Math.abs(Math.sin(i / 9)) + r * 0.25),
    voz: (t, i, r) => Math.max(0, Math.sin(i / 5.5)) * (0.45 + r * 0.55)
  };

  document.querySelectorAll('[data-onda]').forEach((svg, n) => {
    let semilla = 7 + n * 31;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
    let d = '';
    for (let i = 0; i * PASO < ANCHO; i++) {
      const alto = Math.max(1, FORMAS[svg.dataset.onda](i * PASO / ANCHO, i, azar()) * MEDIO);
      d += `M${i * PASO + 4} ${(MEDIO - alto).toFixed(1)}V${(MEDIO + alto).toFixed(1)}`;
    }
    svg.setAttribute('viewBox', `0 0 ${ANCHO} ${MEDIO * 2}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.append(path);
  });
});
