import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/source-serif-4/latin-700.css";
import "./styles.css";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { Boundary } from "./Boundary";
import { applyTokens } from "./tokens";

applyTokens(document.documentElement);
window.addEventListener("error", (e) => {
  const el = document.getElementById("boot");
  if (el) el.textContent = `Boot error: ${e.message} @ ${e.filename}:${e.lineno}`;
});

createRoot(document.getElementById("root")!).render(
  <Boundary>
    <App />
  </Boundary>,
);
