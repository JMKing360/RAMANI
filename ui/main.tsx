/*
 * Variable Inter, because the weight floor has to be a weight that paints.
 * The static ladder loaded 400, 600 and 700 only, so the paper ground's floor
 * of 450 rendered byte-identical to 400 and the fix for a flimsy light surface
 * was decoration. A variable face carries the whole range, so a measured floor
 * between 400 and 600 is reachable. tests/fonts.test.ts holds this.
 */
import "@fontsource-variable/inter";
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
