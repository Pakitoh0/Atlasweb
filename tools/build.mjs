// Build de la web: compila src/ con Vite en dist/ y escribe la portada ya dibujada dentro de
// index.html. Así el contenido se lee sin JavaScript, lo ven los buscadores y los enlaces se
// pueden comprobar en el HTML; React solo añade la parte interactiva.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const configFile = "config/vite.config.mjs";
const SSR = ".cache/prerender";
const MARK = "<!--app-->";

await build({ configFile, logLevel: "warn" });
await build({
  configFile,
  logLevel: "warn",
  publicDir: false,
  build: {
    ssr: "prerender.jsx",
    outDir: resolve(SSR),
    rollupOptions: { input: resolve("src/prerender.jsx") },
  },
});

const { render } = await import(pathToFileURL(resolve(SSR, "prerender.js")));
const html = readFileSync("dist/index.html", "utf8");
if (!html.includes(MARK)) {
  console.error(`✗ Falta la marca ${MARK} en src/index.html`);
  process.exit(1);
}
writeFileSync(
  "dist/index.html",
  html.replace(MARK, () => render()),
);
rmSync(SSR, { recursive: true, force: true });
console.log("✓ Build listo en dist/");
