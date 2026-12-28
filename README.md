# Nacimos el mismo día

Pon tu fecha de nacimiento y descubre cuántas personas de tu mismo día siguen soplando velas en el mundo, con quién compartes cumpleaños, qué luna había esa noche y mucho más.

Es una web estática con un pequeño contador de visitas. No necesita compilación, y las fechas que se escriben no salen del navegador.

## Archivos

| Archivo | Qué contiene |
| --- | --- |
| `public/index.html` | La página completa: textos, diseño, código y datos mundiales |
| `public/paises.js` | Datos de 22 países y del mundo |
| `datos/gente.js` | Nacimientos célebres de todas las fechas. De aquí salen las páginas de cada día y `public/gente/` |
| `datos/santos.json` | Santoral de cada día: `p`, los principales; `o`, los demás |
| `public/datos.html` | Fuentes, licencias y privacidad. El texto está en `scripts/dias.mjs` |
| `datos/nombres.json` | Día del santo de los nombres más habituales y lista completa de santos |
| `public/santos.html`, `.js`, `.json` | Buscador «¿Cuándo es mi santo?». El `.html` y el `.json` los crea el script |
| `public/gente/` | Famosos y santos, un archivo por día, para descargar solo el necesario |
| `public/mapa.js` | Mapa del mundo y nacimientos por país, 1950-2036 |
| `public/curioso.js` | Sección «Curiosidades sobre ti»: la fila, el reloj y los animales. Se carga al abrirla o al crear una imagen |
| `public/signo.js` | Sección «Tu signo»: constelaciones, planetas, ascendente y horóscopo chino. Se carga al abrirla o al crear una imagen |
| `public/tarjetas.js` | Modelos del creador de imágenes: globos, foto, invitación, diploma, recibo y otros. Se carga al abrirlo |
| `public/portada-redes.jpg` | Imagen que se ve al compartir el enlace (`portada.png` es la anterior; se conserva para enlaces ya compartidos) |
| `public/24-de-junio.html`… y `public/dias.html` | Una página por cada día del año y su índice. No se editan a mano: las crea `node scripts/dias.mjs` |
| `public/404.html`, `public/_headers` | Página de error (la crea el script) y cabeceras de seguridad y caché |
| `public/pastel-pie.svg` | Pastel del final de cada página |
| `public/dias.css`, `public/fuentes/` | Estilo y letras de esas páginas |
| `public/sitemap.xml`, `public/robots.txt` | Para los buscadores (también los crea el script) |
| `src/worker.js` | Contador de visitas: guarda solo un número, sin cookies ni datos personales |

## Verla en tu ordenador

Ejecuta `npx serve public` y abre la dirección que indique.

## Publicación

La web está en https://nacimos-el-mismo-dia.wencescarlos.workers.dev

Cloudflare la publica desde la rama `main` con `npx wrangler deploy`, según `wrangler.jsonc`. Cada cambio en `main` actualiza la web.

Si cambia la dirección, hay que actualizar `og:url` y `og:image` al principio de `public/index.html`.

## Fuentes y licencias de los datos

- **Población, mortalidad y natalidad:** Naciones Unidas, [World Population Prospects 2024](https://population.un.org/wpp/), CC BY 3.0 IGO. Datos transformados: se reparten por día y se proyectan por generación.
- **Nacimientos célebres:** [Wikipedia en inglés](https://en.wikipedia.org/wiki/List_of_days_of_the_year), CC BY-SA 3.0, a través de [OpenVoiceOS/ovos-skill-days-in-history](https://github.com/OpenVoiceOS/ovos-skill-days-in-history). Lista filtrada y ordenada según Pantheon 1.0. `datos/gente.js` y `public/gente/` conservan la licencia CC BY-SA.
- **Santoral:** nombres del proyecto [Sanctus](https://github.com/Breviarium-app/breviarium--santus--core), licencia MIT (`datos/santos-LICENSE.txt`), con ajustes propios en unas 35 fechas.
- **Mapa:** fronteras de [Natural Earth](https://www.naturalearthdata.com/) (dominio público) y ciudades de [GeoNames](https://www.geonames.org/), CC BY 4.0.
- **Estrellas:** [HYG Database](https://github.com/astronexus/HYG-Database), CC BY-SA 4.0.
- **Figuras de las constelaciones:** [d3-celestial](https://github.com/ofrohn/d3-celestial), © 2015 Olaf Frohn, BSD de 3 cláusulas (`datos/constelaciones-LICENSE.txt`).
- **Tipografías:** Fredoka y Figtree, SIL Open Font License 1.1.

Las cifras son estimaciones y proyecciones, no registros de personas.

## Licencia

El código es de wencescarlos y se publica con [licencia MIT](LICENSE): puedes usarlo, cambiarlo y compartirlo si conservas el aviso de autoría.

La licencia MIT no cubre los datos ni las tipografías, que mantienen las suyas (ver el apartado anterior). Las listas de nacimientos de `datos/gente.js`, `public/gente/` y las páginas de cada día siguen bajo CC BY-SA 3.0.
