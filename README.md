# Mala Resaca — Sitio oficial

Sitio web de **Mala Resaca**, banda chilena de hard rock de Santiago (desde 2016).
🔗 **https://mala-resaca-official-page.vercel.app**

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Inicio: hero con video, lanzamientos, *Vendiendo Humo* con countdown, recuerdos y contacto |
| `/la-resaca/` | Historia de la banda, formación actual y línea de tiempo 2016–2027 |
| `/epk/` | Kit de prensa: bio, música, video, setlist, fotos descargables y booking |
| `/links/` | Página de enlaces para la bio de Instagram |

## Tecnologías

HTML, CSS y JavaScript puros, sin frameworks ni build. Desplegado en Vercel.
Integraciones: Spotify (embed de artista), YouTube, EmailJS (formulario de contacto).

## Estructura

```
index.html            página principal
la-resaca/ epk/ links/  subpáginas
css/                  un archivo por página + paleta.css, subpagina.css, firma.css compartidos
js/                   un archivo por funcionalidad (carrusel, contacto, countdown, animaciones, popup…)
img/                  imágenes y video optimizados
descargas/            material de prensa (dossier PDF, portada, logos, fotos)
```

## Configuración rápida

- **Próximo single** (countdown + pre-save en el hero): `js/countdown.js` → `CONFIG_LANZAMIENTO`
- **Anuncio de fechas** (countdown del disco): `js/disco-countdown.js` → `CONFIG_DISCO`
- **Colores**: `css/paleta.css`
- **Firma de autor**: `js/firma.js`

El historial de cambios está en [`CAMBIOS.md`](CAMBIOS.md).

---

Diseño y desarrollo web: **Jose Snow** · [github.com/LordSnowXIIVV](https://github.com/LordSnowXIIVV)
