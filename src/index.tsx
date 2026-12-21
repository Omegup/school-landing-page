import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { LandingPage } from "./screens/LandingPage/LandingPage";

const root = document.getElementById("app");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <I18nextProvider i18n={i18n}>
        <LandingPage />
      </I18nextProvider>
    </StrictMode>,
  );
}
