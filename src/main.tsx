import { createRoot } from "react-dom/client";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import App from "./App.tsx";
import "./index.css";
import { startTimeMachineScroll } from "./timeMachineScroll";

startTimeMachineScroll();

createRoot(document.getElementById("root")!).render(<App />);
