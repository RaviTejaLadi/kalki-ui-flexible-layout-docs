import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "kalki-ui/styles.css";
import "kalki-ui-flexible-layout/styles.css";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
