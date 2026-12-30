# Caverna Studio: estudio de grabación y sala de ensayo

Página independiente, basada en la estructura del sitio de Mala Resaca. HTML, CSS y JavaScript puros, sin instalación.

## Antes de publicar

1. Los datos del estudio están en `js/config.js`. Si alguno queda vacío, una franja amarilla lo avisa.
2. Cuando lleguen las fotos y la ficha técnica, reemplaza ahí las imágenes `img/referencia-*.svg` y el detalle de los equipos.
3. Los colores están en `css/paleta.css`.
4. Pasa esta carpeta a su propio repositorio y proyecto de Vercel. Si se une a `main` aquí, queda publicada dentro del sitio de la banda.

## Cómo funciona WhatsApp

La página abre WhatsApp con el mensaje escrito y la persona lo envía. Las respuestas automáticas se configuran en la app **WhatsApp Business**, en *Herramientas para la empresa*. La página no revisa disponibilidad: Mauricio confirma cada hora.

### Mensaje de bienvenida

> ¡Hola! Gracias por escribir a Caverna Studio. Si quieres agendar, cuéntanos si es para grabación o ensayo, qué día, a qué hora y por cuánto tiempo. Si ya nos enviaste esos datos desde la página, revisamos la disponibilidad y te confirmamos por aquí.

### Mensaje de ausencia

> ¡Hola! Ahora no podemos responder, posiblemente estamos en plena sesión. Déjanos tu consulta o el día y la hora que buscas, y te respondemos apenas terminemos.

### Respuestas rápidas

| Atajo | Mensaje |
|---|---|
| `/confirmar` | Tu hora está confirmada: [día], de [inicio] a [término], para [grabación/ensayo]. Estamos en Julio Covarrubias 10182, El Bosque. |
| `/ocupado` | Ese horario ya está tomado. Tenemos disponible [opción 1] o [opción 2]. ¿Te acomoda alguno? |
| `/valores` | Valores por hora: grabación $[valor], ensayo $[valor]. |
| `/cotizar` | Para cotizar tu grabación necesitamos saber: cuántas canciones son, cuántos músicos y si tienes maqueta o referencias. |
| `/visita` | Puedes venir a conocer el estudio el [día] a las [hora]. Estamos en Julio Covarrubias 10182, El Bosque. |
