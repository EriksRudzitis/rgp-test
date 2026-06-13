import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Router from "~/components/router";
import IntlWrapper from "~/intl";
import "./app.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <IntlWrapper>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </IntlWrapper>
  </StrictMode>,
);
