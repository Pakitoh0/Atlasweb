// Comprueba que el build en dist/ está completo y que no hay enlaces internos rotos.
// Falla (exit 1) con un mensaje claro si encuentra algún problema.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const DIST = "dist";
const BASE = "/Atlasweb/";

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

for (const required of ["index.html", "404.html", "favicon.svg", "og.png"]) {
  if (!existsSync(join(DIST, required))) {
    fail(
      `No existe ${DIST}/${required}: el build no está completo. Ejecuta "pnpm build".`,
    );
  }
}

function listHtml(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listHtml(path);
    return path.endsWith(".html") ? [path] : [];
  });
}

const errors = [];

for (const file of listHtml(DIST)) {
  const html = readFileSync(file, "utf8");
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    // Externos, correo y protocolos ajenos: no se comprueban aquí
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;

    if (url.startsWith("#")) {
      const id = url.slice(1);
      if (id && !ids.has(id))
        errors.push(`${relative(DIST, file)}: ancla rota "${url}"`);
      continue;
    }

    const path = url.split(/[?#]/)[0];
    let target;
    if (path.startsWith("/")) {
      if (!path.startsWith(BASE)) {
        errors.push(
          `${relative(DIST, file)}: "${url}" no usa la base ${BASE} (en GitHub Pages daría 404)`,
        );
        continue;
      }
      target = join(DIST, path.slice(BASE.length));
    } else {
      target = join(dirname(file), path);
    }
    const exists =
      existsSync(target) &&
      (statSync(target).isFile() || existsSync(join(target, "index.html")));
    if (!exists) errors.push(`${relative(DIST, file)}: enlace roto "${url}"`);
  }
}

if (errors.length) fail(`Enlaces con problemas:\n  ${errors.join("\n  ")}`);
console.log("✓ Build completo y sin enlaces internos rotos");
