// Presupuesto de peso del build: falla (exit 1) si el sitio engorda por encima de los límites.
// Mide los ficheros de dist/ sin comprimir. Se ejecuta en el CI tras el build.
import { readdirSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";

const DIST = "dist";
const KB = 1024;

// Límites (en KB). Valores al crearlos: HTML 34, imagen mayor 107.
const BUDGET = {
  htmlPage: 60, // cada página HTML (lleva su CSS y JS dentro)
  image: 200, // cada imagen
  font: 60, // cada fuente
  total: 800, // todo el sitio
};

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk(DIST).map((path) => ({
  path: relative(DIST, path),
  ext: extname(path).toLowerCase(),
  kb: statSync(path).size / KB,
}));
const fmt = (n) => `${n.toFixed(1)} KB`;
const errors = [];
const images = [".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"];

for (const f of files) {
  if (f.ext === ".html" && f.kb > BUDGET.htmlPage)
    errors.push(`página ${f.path}: ${fmt(f.kb)} > ${BUDGET.htmlPage} KB`);
  if (f.ext === ".woff2" && f.kb > BUDGET.font)
    errors.push(`fuente ${f.path}: ${fmt(f.kb)} > ${BUDGET.font} KB`);
  if (images.includes(f.ext) && f.kb > BUDGET.image)
    errors.push(`imagen ${f.path}: ${fmt(f.kb)} > ${BUDGET.image} KB`);
}
const total = files.reduce((a, f) => a + f.kb, 0);
if (total > BUDGET.total)
  errors.push(`sitio completo: ${fmt(total)} > ${BUDGET.total} KB`);

const biggest = (exts) =>
  Math.max(0, ...files.filter((f) => exts.includes(f.ext)).map((f) => f.kb));
console.log(
  [
    `HTML mayor    ${fmt(biggest([".html"])).padStart(9)} / ${BUDGET.htmlPage} KB`,
    `imagen mayor  ${fmt(biggest(images)).padStart(9)} / ${BUDGET.image} KB`,
    `fuente mayor  ${fmt(biggest([".woff2"])).padStart(9)} / ${BUDGET.font} KB`,
    `total         ${fmt(total).padStart(9)} / ${BUDGET.total} KB`,
  ].join("\n"),
);

if (errors.length) {
  console.error(
    `✗ Presupuesto de peso superado:\n  - ${errors.join("\n  - ")}`,
  );
  process.exit(1);
}
console.log("✓ Dentro del presupuesto de peso");
