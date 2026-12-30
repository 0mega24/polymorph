import { PolymorphProvider, Toaster, TooltipProvider } from "@omega24/polymorph";
import { createRoot } from "react-dom/client";

import { App } from "./app.tsx";
import { LookLabRoute } from "./look-lab-route.tsx";
import { startTheme } from "./theme.ts";

import "./styles.css";

/** The look lab lives at /look-lab; its state is in the URL hash. Everything else is the Atlas app. */
const isLookLab = globalThis.location.pathname.replace(/\/$/u, "").endsWith("/look-lab");

if (!isLookLab) {
  startTheme();
}

const root = document.querySelector("#root");
if (root) {
  createRoot(root).render(
    <PolymorphProvider>
      <TooltipProvider>
        {isLookLab ? (
          <LookLabRoute />
        ) : (
          <>
            <App />
            <Toaster />
          </>
        )}
      </TooltipProvider>
    </PolymorphProvider>,
  );
}
