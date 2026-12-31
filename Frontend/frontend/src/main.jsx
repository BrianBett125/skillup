import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { SkillupProvider } from "./context/SkillupContext";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <SkillupProvider>
        <App />
      </SkillupProvider>
    </BrowserRouter>
  </StrictMode>
);
