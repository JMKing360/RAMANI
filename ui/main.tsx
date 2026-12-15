import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/inter/latin-800.css";
import "@fontsource/source-serif-4/latin-600.css";
import "@fontsource/source-serif-4/latin-700.css";
import "./styles.css";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { applyTokens } from "./tokens";

applyTokens(document.documentElement);
createRoot(document.getElementById("root")!).render(<App />);
