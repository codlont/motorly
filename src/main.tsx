import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Manager from "./Manager";
import "./index.css";

declare global {
  interface Window {
    __MOTORLY_MARK_READY__?: () => void;
  }
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Motorly startup failed: the HTML page does not contain an element with id="root".');
}

const Root = window.location.pathname.startsWith("/manager") ? Manager : App;

try {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <Root />
    </React.StrictMode>
  );

  // Wait for React to commit its first render before marking the page as ready.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (rootElement.childNodes.length > 0) {
        window.__MOTORLY_MARK_READY__?.();
      }
    });
  });
} catch (error) {
  console.error("Motorly failed during startup:", error);
  throw error;
}