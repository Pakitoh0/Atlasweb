<div align="center">

# Atlasweb

**La web de presentación de [AtlasNotes](https://github.com/Pakitoh0/Atlasnotes)**, la app de apuntes a mano para tablets Android.

[pakitoh0.github.io/Atlasweb](https://pakitoh0.github.io/Atlasweb/)

</div>

## Qué es

Una página hecha con React y compilada con Vite. Presenta la app, deja probar el lápiz en una tablet dibujada, cuenta lo
nuevo y explica cómo instalarla. El build escribe el contenido en el HTML, así que se lee también sin JavaScript. No usa
analítica, cookies ni scripts de terceros.

## Estructura

| Carpeta   | Qué hay                                                                                                           |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/`    | `App.jsx` (contenido), `Note.jsx` (apuntes de ejemplo), `style.css`, y en `public/` fuentes, imágenes y metadatos |
| `tools/`  | Build, servidor local, guardián y comprobaciones (enlaces, peso, commits)                                         |
| `tests/`  | Tests end-to-end con Playwright (escritorio y móvil)                                                              |
| `config/` | Vite, Prettier, html-validate, Lighthouse, Playwright y release-please                                            |
| `ops/`    | Página de mantenimiento                                                                                           |

## Trabajar en local

Requisitos: Node 22 y pnpm.

```bash
pnpm install
pnpm dev              # con recarga al guardar
pnpm preview          # http://127.0.0.1:4321/Atlasweb/
pnpm test:e2e         # o CHROME_PATH=/usr/bin/chromium pnpm test:e2e
```

Los hooks de `lefthook` pasan el guardián, el formato y los secretos en cada commit, y el build con sus comprobaciones
antes de cada push. Los commits siguen [Conventional Commits](https://www.conventionalcommits.org/es/).

## Pipeline

Cada push a `main` y cada pull request pasan por `.github/workflows/deploy.yml`. Si cualquier módulo falla, no se
publica nada y GitHub Pages sigue sirviendo la última versión buena.

| Módulo       | Qué comprueba                                                                                      |
| ------------ | -------------------------------------------------------------------------------------------------- |
| Guardián     | Ficheros prohibidos, estructura, secretos, workflows endurecidos y que no haya terceros            |
| Calidad      | Formato con Prettier                                                                               |
| Workflows    | actionlint y zizmor                                                                                |
| Secretos     | gitleaks en todo el historial                                                                      |
| Dependencias | Lockfile congelado y `pnpm audit`                                                                  |
| CodeQL       | Análisis estático de JavaScript, TypeScript y Actions                                              |
| Build        | Enlaces internos, HTML válido y presupuesto de peso                                                |
| Lighthouse   | Rendimiento, buenas prácticas y SEO por encima de 90, accesibilidad por encima de 95               |
| E2E          | Contenido, descarga, lápiz, menú, sin JavaScript, 404, CSP y movimiento reducido, en PC y en móvil |

Desde `main`, la web se publica con una atestación de procedencia firmada (SLSA) y una prueba de humo comprueba que
responde. Además, `monitor.yml` revisa la web cada 6 horas, `links.yml` los enlaces externos cada semana,
`release.yml` mantiene las versiones y el CHANGELOG con release-please y `scorecard.yml` puntúa la seguridad del repo.

**Modo mantenimiento:** Actions → Deploy → Run workflow → `maintenance`, o la variable del repo `MAINTENANCE_MODE=true`.

## Licencia

© 2026 [Pakitoh0](https://github.com/Pakitoh0). Publicado bajo la [licencia MIT](LICENSE).
