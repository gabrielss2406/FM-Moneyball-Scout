import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import FlagProvider from "@unleash/proxy-client-react";
import unleashConfig from "./lib/unleash";

createRoot(document.getElementById("root")!).render(
  <FlagProvider config={unleashConfig}>
    <App />
  </FlagProvider>
);
