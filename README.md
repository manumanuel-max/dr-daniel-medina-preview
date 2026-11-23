# Dr. Daniel Medina — sitio web bilingüe

Sitio estático en español e inglés para el Dr. Daniel Medina. No requiere framework ni dependencias externas. Incluye SEO técnico, datos estructurados para búsqueda y una base GEO legible por asistentes de IA.

## Desarrollo local

Desde la raíz del proyecto:

```bash
python3 -m http.server 4173 -d dist
```

Abre `http://localhost:4173`.

## Publicación

El contenido desplegable está dentro de `dist/`. Puede publicarse directamente en GitHub Pages, Vercel, Netlify o cualquier hosting estático.

En Vercel usa:

- Framework preset: `Other`
- Build command: vacío
- Output directory: `dist`

## Reseñas y actualización automática

Las reseñas visibles y sus datos estructurados se generan desde `dist/data/reviews.json`:

```bash
node scripts/build-content.mjs
```

El workflow `.github/workflows/sync-google-reviews.yml` queda programado para consultar Google Business Profile diariamente, regenerar el HTML y publicar el cambio mediante el flujo normal de GitHub/Vercel.

Cuando se obtenga acceso al perfil deben configurarse estos secretos del repositorio:

- `GBP_CLIENT_ID`
- `GBP_CLIENT_SECRET`
- `GBP_REFRESH_TOKEN`
- `GBP_ACCOUNT_ID`
- `GBP_LOCATION_ID`

Nunca se deben guardar credenciales en archivos del repositorio.

## SEO y GEO incluidos

- Metadatos canónicos, Open Graph y Twitter Cards.
- Datos estructurados `Physician`, `WebSite`, `Review` y `FAQPage`.
- `robots.txt` y `sitemap.xml`.
- `llms.txt` con identidad, servicios, credenciales y fuentes canónicas.
- Reseñas renderizadas en el HTML para que buscadores y asistentes no dependan únicamente de JavaScript.

Antes de conectar el dominio definitivo, se deben reemplazar las URLs del preview en `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt` y `scripts/build-content.mjs`.

## Contenido pendiente antes del lanzamiento

- Sustituir las imágenes provisionales de las galerías por fotografías clínicas autorizadas.
- Validar las reseñas transcritas y activar la sincronización oficial de Google Business Profile.
- Agregar políticas de privacidad y tratamiento de datos aprobadas.

## Contacto configurado

- WhatsApp: +57 317 139 8481
- Correo: dmnplasticsurgery@gmail.com
- Instagram: @dr.danielmedinan

