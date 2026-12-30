/* =====================================================
   DATOS DEL ESTUDIO: este es el único archivo que hay que editar.
   Lo que quede vacío ('') aparece como "por confirmar" y se lista en la
   franja de borrador. Al completar todo, la franja desaparece sola.
   ===================================================== */

const ESTUDIO = {
  NOMBRE: '',                 // nombre de la sala o estudio

  // Número de WhatsApp Business con código de país, solo dígitos. Ej: '56912345678'
  WHATSAPP: '',

  DIRECCION: '',              // ej: 'Calle 123, Puente Alto, Santiago'
  REFERENCIA: '',             // opcional: metro cercano, estacionamiento, timbre...
  HORARIO: '',                // ej: 'Lunes a sábado, 10:00 a 22:00'
  INSTAGRAM: '',              // opcional: URL completa

  // Opciones del formulario. Para sumar otra (ej: 'Mezcla'), agrega una línea.
  SERVICIOS: ['Grabación', 'Ensayo'],

  // Equipos de la sala. Ej: { grupo: 'Batería', detalle: 'marca, modelo y piezas' }
  EQUIPOS: [
    { grupo: 'Batería', detalle: '' },
    { grupo: 'Amplificadores', detalle: '' },
    { grupo: 'Micrófonos', detalle: '' },
    { grupo: 'Interfaz y consola', detalle: '' },
    { grupo: 'Monitoreo', detalle: '' }
  ],

  // Fotos: guárdalas en img/ y escribe la ruta. Ej: archivo: 'img/sala.jpg'
  FOTOS: [
    { archivo: '', texto: 'La sala completa' },
    { archivo: '', texto: 'Puesto de grabación' },
    { archivo: '', texto: 'Batería y amplificadores' },
    { archivo: '', texto: 'Una sesión en curso' }
  ],
  FOTO_MAURICIO: ''           // ej: 'img/mauricio.jpg'
};
