import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Manager from "./Manager";
import "./index.css";

const Root = window.location.pathname.startsWith("/manager") ? Manager : App;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);