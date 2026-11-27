import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { preloadRoute } from "./routes";
import "./index.css";

const container = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);

// Prerendered routes ship with markup inside #root (tagged with data-route), so hydrate
// once the route's code chunk is loaded. If a host served another route's HTML
// (e.g. an SPA fallback), discard it and render fresh.
const norm = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
const prerendered = container.dataset.route;

preloadRoute(window.location.pathname)
  .catch(() => undefined)
  .then(() => {
    if (container.firstElementChild && prerendered && norm(prerendered) === norm(window.location.pathname)) {
      hydrateRoot(container, app);
    } else {
      container.innerHTML = "";
      createRoot(container).render(app);
    }
  });
