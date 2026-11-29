import { createRoot } from "react-dom/client";
import App, { preloadRoute } from "./App.tsx";
// Self-hosted fonts (latin subset covers Spanish): no third-party request, no late font swap.
import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-600.css";
import "./index.css";

// Render only once the current page's chunk is loaded, so the prerendered HTML is replaced directly by the
// finished page (no blank Suspense fallback in between). A failed preload still renders: Suspense handles it.
preloadRoute(window.location.pathname)
  .catch(() => undefined)
  .finally(() => {
    createRoot(document.getElementById("root")!).render(<App />);
  });
