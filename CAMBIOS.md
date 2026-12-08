# Registro de cambios — Página Mala Resaca

Respaldos de cada etapa en `_respaldos/`.

---

## 2026-12-08 — Nuevo Instagram de la banda

- Todos los enlaces a Instagram cambiados de `instagram.com/mala_resaca/` a **`https://www.instagram.com/malaresaca`**
  (9 enlaces: inicio, EPK, La Resaca, /links, `js/disco-countdown.js` y `js/instagram-popup.js`).
- Pendiente: el dossier PDF todavía dice `@MALA_RESACA`.

---

## 2026-12-08 — Publicación v2.0 en GitHub + Vercel

Publicada en **https://malaresaca.vercel.app** (repo `LordSnowXIIVV/Mala-Resaca-Official-Page`, tag `v2.0.0`).


- **Corregidas 10 fotos del carrusel** que se habrían visto rotas en Vercel: el HTML decía `.jpg` y el archivo es `.JPG`
  (Windows no distingue mayúsculas; el servidor de Vercel sí).
- Corregido `data-img="img/BANDA.jp  g"` → `img/BANDA.jpg` (el lightbox de esa foto no abría).
- Archivos sin uso que **no se suben** al repositorio (quedan solo en el computador):
  `img/motorepeat.mp4`, `img/moto.jpg`, `img/RUN.jpg`, `img/IMG-012.jpg`, `img/LOGO LIMPIO CON CAOS.png`.
- Vista previa al compartir: `og:image` y `og:url` con la URL completa de Vercel en las 4 páginas.

---

## 2026-12-08 — Menú, logo y firma de autor

### Cambio de Jose (se mantiene)
- Filtro del video del hero cambiado de verde a **gris** (`rgba(68, 70, 69, 0.58)` en `.hero::before`).

### Menú principal
- Los links se **iluminan al pasar el cursor** (gris → hueso), igual que en /epk. "Inicio" mantiene su amarillo y solo se aclara.
- El **logo** del menú ahora es un link que **vuelve al inicio**, con un leve brillo verde al pasar el cursor.
- Desplazamiento suave al usar el menú (se desactiva con "reducir animaciones").

### Firma de autor
- Línea discreta en el pie de **las 4 páginas**: "Diseño y desarrollo web: Jose Snow" (`css/firma.css`).
- Mensaje con estilo en la **consola del navegador** (F12) con el crédito (`js/firma.js`).
- La firma enlaza a **github.com/LordSnowXIIVV** (se cambia en `URL_PERFIL` de `js/firma.js`).

---

## 2026-11-29 — Página /la-resaca + nuevo orden del menú

### Menú
- Nuevo orden: **Inicio · Lanzamientos · Recuerdos · Contacto · LaResaca · Prensa**. "LaResaca" ahora abre `la-resaca/index.html`.

### /la-resaca (`la-resaca/index.html` + `css/la-resaca.css`)
- Portada con la foto de banda 2026 y "¿Qué es Mala Resaca?".
- **Historia**: el texto y las fotos que estaban en la portada (Boris y Jose, formación histórica, cambio de 2025), con un leve tono sepia de archivo.
- **Formación actual**: 6 integrantes con su rol (fundadores marcados).
- **Línea de tiempo** 2016 → 2027 con los hitos del dossier (shows, EP, singles, cambio de formación, Vendiendo Humo).
- Cierre con botones a Spotify e Instagram.

### Página principal
- Se quitó la sección completa "¿Qué es Mala Resaca?".
- En su lugar, un **adelanto corto** (foto de banda + 2 líneas + botón "Conoce la historia →"), ubicado **entre Lanzamientos y Recuerdos** para que la música quede primero.

### Estilos compartidos
- Nuevo **`css/subpagina.css`**: barra superior, secciones, títulos, pie y animaciones comunes a /epk y /la-resaca.
- `css/epk.css` quedó solo con lo propio del EPK; en `epk/index.html` las clases comunes pasaron de `epk-*` a `sub-*`.

---

## 2026-11-29 — Páginas /links y /epk

### /links (`links/index.html` + `css/links.css`)
Página tipo Linktree con la estética de la banda, para poner en la **bio de Instagram**.
- Logo, nombre y lema; fondo con la portada desenfocada.
- Disco destacado con el mismo countdown al 1 de enero (reusa `js/countdown.js` + `js/disco-countdown.js`).
- Botones: **Escuchar en Spotify** (principal), Bomba de Tiempo, Demo Resaca, Infierno en la Ciudad (YouTube), Sitio oficial, Prensa y booking.
- Botones entran en cascada al cargar.

### /epk (`epk/index.html` + `css/epk.css`)
Kit de prensa para productores y bookers, con el contenido del dossier 2026.
- Portada con botón **Descargar dossier (PDF)** y **Contactar booking**.
- Bio + datos rápidos, formación actual, Vendiendo Humo, reproductor de Spotify, discografía.
- Video en vivo (Infierno en la Ciudad, YouTube sin cookies).
- Shows destacados, setlist y ficha técnica.
- Material de prensa: 6 fotos en vivo (clic = descarga en alta), dossier, portada 3000×3000 y 2 logos PNG.
- Booking: Jose y Boris (solo correo; los teléfonos quedan únicamente en el PDF descargable) y correo general de la banda.
- Fotos de prensa presentadas como **archivo histórico** mientras llegan las fotos nuevas.

### Otros
- Paleta movida a **`css/paleta.css`**, compartida por las 3 páginas.
- `index.html`: link **"Prensa"** en el menú y links a EPK, /links y dossier en el footer.
- `js/animaciones.js`: también anima cualquier elemento con `data-reveal`.
- Nuevas carpetas: `descargas/` (archivos para prensa) e `img/epk/` (fotos optimizadas).

---

## 2026-11-29 — Paleta verde "Vendiendo Humo" + disco destacado

### Paleta
- Nueva paleta verde tomada de la portada del disco, definida como variables en `:root` (inicio de `css/styles.css`):
  `--mr-acento #35b945`, `--mr-acento-claro #83ed7e`, `--mr-boton #1f5a2c`, `--mr-oscuro #1c3123`,
  `--mr-profundo #0f1a12`, `--mr-fondo #070806`, `--mr-texto #e6e1d3` (hueso, como el título).
- Reemplazados todos los rojos: botones, footer, filtro del video del hero, tarjetas, carrusel, popup, barra fija.
- **Se mantienen**: la barra de navegación (negra, "Inicio" amarillo) y los rojos de error del formulario.

### Lanzamientos
- **Disco destacado**: portada final de *Vendiendo Humo* + countdown al **1 de enero 2027, 00:00 (Chile)**,
  día en que se anuncian las fechas. Botón a Instagram "Síguenos para enterarte primero".
- Al llegar la fecha cambia solo a "¡Ya están las fechas!" con botón "Ver las fechas". Se configura en `js/disco-countdown.js`.
- `js/countdown.js` ahora tiene una función reutilizable `iniciarCountdown()` que usan el hero y el disco.

### Imágenes
- `img/portada-vendiendo-humo.jpg` (900 px, portada final sin "y otras sustancias").
- `img/portada-mini.jpg` y `img/og-imagen.jpg` regeneradas con la portada final (antes usaban la versión antigua).

---

## 2026-11-29 — Plan de mejoras (tanda 1)

Objetivo: más dinamismo y llevar visitas a **Spotify** e **Instagram**.

### Hero
- **Video de fondo** en lugar de `RUN.jpg` → `img/hero.mp4` (sin audio, 860 KB) + `img/hero-poster.jpg` como respaldo.
  Si el usuario tiene "reducir animaciones" activado, se muestra solo la imagen.
- **Botón principal "Escuchar en Spotify"** (`.btn-spotify`) con pulso animado. Reemplaza al botón "Pre-Release".
- **Plataformas secundarias** más pequeñas: YouTube Music + Instagram.
- **Countdown + pre-save** del próximo single (`js/countdown.js`). Oculto hasta completar `CONFIG_LANZAMIENTO`.
  Al llegar la fecha, el botón cambia solo a "Escúchalo ya".

### Lanzamientos
- Reproductor de **perfil completo de Spotify** (embed de artista) en vez del de una sola canción.
- Botón **"Seguir en Spotify"** + texto sobre Release Radar.

### Toda la página
- **Animaciones al hacer scroll** (`js/animaciones.js`): títulos, tarjetas, fotos y formulario aparecen con fade.
- **Barra fija "Escuchar"** (`js/barra-escuchar.js`): aparece al salir del hero, se esconde en el footer.
- **Popup de Instagram más inteligente** (`js/instagram-popup.js`): ya no sale a los 3 s;
  sale tras 8 s **y** al recorrer el 50% de la página, o al intentar cerrar la pestaña (escritorio).
- **Vista previa al compartir** (Open Graph): título, descripción e `img/og-imagen.jpg` (portada Vendiendo Humo 1200×630).
- Título de pestaña: "Mala Resaca | Hard Rock desde Santiago, Chile".

### Correcciones
- Sección de galería: `id="eventos"` → `id="recuerdos"` (y el link del menú).
- Links rotos comentados: Apple Music, Deezer, Amazon Music y Tidal usaban el ID de Spotify; X tenía `TU_LINK_X`.

### Archivos nuevos
`js/countdown.js`, `js/animaciones.js`, `js/barra-escuchar.js`, `img/hero.mp4`, `img/hero-poster.jpg`,
`img/og-imagen.jpg`, `img/portada-mini.jpg`, `CAMBIOS.md`

---

## Pendientes

### Necesitan datos
- [ ] EPK: reemplazar fotos de archivo por la sesión nueva con la formación actual
- [ ] Poner `malaresaca.vercel.app/links/` en la bio de Instagram
- [ ] 1 de enero: si las fechas quedan en otra página (no Instagram), cambiar `URL_DESPUES` en `js/disco-countdown.js`
- [ ] Countdown: nombre, fecha y link de pre-save del próximo single → `js/countdown.js`
- [ ] Links reales de Apple Music, Deezer, Amazon Music, Tidal y X → descomentar en `index.html`

### Siguientes mejoras del plan
- [x] Página `/links` propia para la bio de Instagram
- [ ] Reels de Instagram integrados (sección "En vivo / Detrás de escena")
- [ ] Efecto hover en galería (grano / filtro rojo)
- [ ] Sección de shows con link al post de Instagram de cada fecha
- [ ] Franja de merch → Tienda Resaca
- [ ] Analítica de clics (Google Analytics o Umami)
- [x] Sección EPK (dossier descargable, bio, fotos, booking)
- [x] Actualizar "¿Qué es Mala Resaca?": formación actual y foto de banda (hecho por Jose)
