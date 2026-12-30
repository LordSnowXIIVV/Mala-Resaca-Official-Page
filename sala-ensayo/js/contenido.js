/* Lleva los datos de config.js a la página. */

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  return el;
}

document.addEventListener('DOMContentLoaded', () => {
  const E = ESTUDIO;

  // ---------- Textos simples ----------
  document.querySelectorAll('[data-dato]').forEach((el) => {
    const valor = E[el.dataset.dato];
    if (valor) el.textContent = valor;
    else el.classList.add('pendiente');
  });
  document.querySelectorAll('[data-opcional]').forEach((el) => {
    const valor = E[el.dataset.opcional];
    el.hidden = !valor;
    if (!valor) return;
    if (el.tagName === 'A') el.href = valor;
    else el.textContent = valor;
  });
  if (E.NOMBRE) document.title = `${E.NOMBRE} | Estudio de grabación y sala de ensayo`;

  // ---------- Equipos ----------
  const equipos = document.getElementById('equipos');
  E.EQUIPOS.forEach(({ grupo, detalle }) => {
    const fila = crear('div');
    fila.append(crear('dt', '', grupo), crear('dd', detalle ? '' : 'pendiente', detalle || 'Por confirmar'));
    equipos.append(fila);
  });

  // ---------- Fotos ----------
  const galeria = document.getElementById('galeria');
  E.FOTOS.forEach(({ archivo, texto, referencial }) => {
    const li = crear('li');
    if (archivo) {
      const boton = crear('button', 'foto');
      boton.type = 'button';
      boton.setAttribute('aria-label', `Ampliar foto: ${texto}`);
      const img = crear('img');
      img.src = archivo;
      img.alt = texto;
      img.loading = 'lazy';
      boton.append(img);
      const pie = crear('p', '', texto);
      if (referencial) pie.append(crear('small', '', 'Imagen referencial'));
      li.append(boton, pie);
    } else {
      li.append(crear('div', 'foto foto-vacia', 'Foto pendiente'), crear('p', '', texto));
    }
    galeria.append(li);
  });

  if (E.FOTO_MAURICIO) {
    const img = crear('img');
    img.src = E.FOTO_MAURICIO;
    img.alt = 'Mauricio Navarro';
    document.getElementById('retrato').replaceChildren(img);
  }

  // ---------- Mapa ----------
  // Sin comuna no se muestra: el buscador podría marcar otra calle con el mismo nombre
  if (E.DIRECCION && E.COMUNA) {
    const q = encodeURIComponent(`${E.DIRECCION}, ${E.COMUNA}, Chile`);
    const mapa = crear('iframe');
    mapa.src = `https://www.google.com/maps?q=${q}&output=embed`;
    mapa.title = `Mapa: ${E.DIRECCION}`;
    mapa.loading = 'lazy';
    document.getElementById('mapa').replaceChildren(mapa);
    const ruta = document.getElementById('comoLlegar');
    ruta.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
    ruta.hidden = false;
  }

  // ---------- Franja de borrador ----------
  const faltan = [
    [!E.NOMBRE, 'nombre'],
    [!E.WHATSAPP, 'número de WhatsApp'],
    [!E.DIRECCION, 'dirección'],
    [!E.COMUNA, 'comuna'],
    [!E.HORARIO, 'horario'],
    [E.EQUIPOS.some((e) => !e.detalle), 'equipos'],
    [E.FOTOS.some((f) => !f.archivo), 'fotos']
  ].filter(([falta]) => falta).map(([, nombre]) => nombre);
  if (faltan.length) {
    const franja = document.getElementById('borrador');
    franja.textContent = `Borrador. Falta completar: ${faltan.join(', ')}.`;
    franja.hidden = false;
  }

  // ---------- Menú en celular ----------
  const btnMenu = document.getElementById('btnMenu');
  const menu = document.getElementById('menu');
  const abrirMenu = (abierto) => {
    menu.classList.toggle('abierto', abierto);
    btnMenu.setAttribute('aria-expanded', abierto);
  };
  btnMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });
});
