import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import FlagProvider from "@unleash/proxy-client-react";
import unleashConfig from "./lib/unleash";
import { TolgeeProvider } from "@tolgee/react";
import { tolgee } from "./lib/tolgee";
import { PageLoader } from "./components/layout/PageLoader.tsx";

createRoot(document.getElementById("root")!).render(
  <FlagProvider config={unleashConfig}>
    <TolgeeProvider tolgee={tolgee} fallback={<PageLoader />}>
      <App />
    </TolgeeProvider>
  </FlagProvider>
);
