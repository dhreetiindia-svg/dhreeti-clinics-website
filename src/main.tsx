import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

// Loaded separately so it never delays first paint.
const SeasonalLayer = React.lazy(() =>
  // If this file fails to load, skip the decoration instead of breaking the site.
  import("./components/seasonal/SeasonalLayer").catch(() => ({ default: () => null })),
);

const router = getRouter();

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <RouterProvider router={router} />
      <React.Suspense fallback={null}>
        <SeasonalLayer />
      </React.Suspense>
    </React.StrictMode>
  );
}