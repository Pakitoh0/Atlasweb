// Build de la web: copia src/ a dist/ tal cual. La web es HTML, CSS y JS sin compilar,
// así que el "build" solo prepara la carpeta que se publica en GitHub Pages.
import { cpSync, rmSync, existsSync } from "node:fs";

if (!existsSync("src/index.html")) {
  console.error("✗ Falta src/index.html");
  process.exit(1);
}
rmSync("dist", { recursive: true, force: true });
cpSync("src", "dist", { recursive: true });
console.log("✓ Build listo en dist/");
