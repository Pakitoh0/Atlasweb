import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

// El HTML ya viene escrito del build (tools/build.mjs); aquí solo se vuelve interactivo
hydrateRoot(document.getElementById("root"), <App />);
