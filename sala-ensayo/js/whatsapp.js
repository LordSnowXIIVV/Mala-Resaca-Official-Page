/* Arma los mensajes de WhatsApp: formulario de hora y preguntas rápidas.
   Sin número en config.js, WhatsApp se abre igual y pide elegir un contacto (sirve para probar). */

function enlaceWhatsApp(texto) {
  const numero = ESTUDIO.WHATSAPP.replace(/\D/g, '');
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formHora');
  const vista = document.getElementById('vistaMensaje');
  const error = document.getElementById('errorHora');
  const { servicio, fecha, hora, duracion, nombre, detalle } = form.elements;

  ESTUDIO.SERVICIOS.forEach((s) => servicio.add(new Option(s, s)));

  // Fecha mínima: hoy, en hora local
  const hoy = new Date();
  fecha.min = [hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate()]
    .map((n) => String(n).padStart(2, '0')).join('-');

  function mensaje() {
    const dia = fecha.value
      ? new Date(`${fecha.value}T12:00`).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })
      : '(fecha)';
    const lineas = [
      `Hola, soy ${nombre.value.trim() || '(nombre o banda)'}. Quiero agendar una hora en ${ESTUDIO.NOMBRE || 'el estudio'}.`,
      '',
      `Para: ${servicio.value}`,
      `Día: ${dia}`,
      `Desde: ${hora.value || '(hora)'}`,
      `Duración: ${duracion.value}`
    ];
    if (detalle.value.trim()) lineas.push(`Detalle: ${detalle.value.trim()}`);
    lineas.push('', '¿Está disponible?');
    return lineas.join('\n');
  }
  const actualizar = () => { vista.textContent = mensaje(); };

  form.addEventListener('input', () => { error.textContent = ''; actualizar(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fallo = (campo, texto) => { error.textContent = texto; campo.focus(); };
    if (!nombre.value.trim()) return fallo(nombre, 'Escribe tu nombre o el de tu banda.');
    if (!fecha.value) return fallo(fecha, 'Elige el día que te acomoda.');
    if (!hora.value) return fallo(hora, 'Elige la hora de inicio.');
    if (hora.value < ESTUDIO.HORA_APERTURA) return fallo(hora, `El estudio abre a las ${ESTUDIO.HORA_APERTURA}. Elige otra hora.`);
    if (new Date(`${fecha.value}T${hora.value}`) < new Date()) return fallo(fecha, 'Ese día y hora ya pasaron. Elige otro horario.');
    window.open(enlaceWhatsApp(mensaje()), '_blank', 'noopener');
  });

  // Botones "Agendar grabación / ensayo": dejan elegido el servicio
  document.querySelectorAll('[data-servicio]').forEach((a) => {
    a.addEventListener('click', () => { servicio.value = a.dataset.servicio; actualizar(); });
  });

  // Preguntas rápidas
  document.querySelectorAll('[data-pregunta]').forEach((a) => {
    a.href = enlaceWhatsApp(a.dataset.pregunta);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  actualizar();
});
