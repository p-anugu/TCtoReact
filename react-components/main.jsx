import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./theme/ThemeProvider";
import "./styles/design-tokens.css";
import "./styles/base.css";
import "./styles/components.css";

// To override any design token at runtime, pass a tokens object to ThemeProvider.
// Example:
// const customTokens = { "--primary-turquoise": "#06D6D6" };
// root.render(
//   <ThemeProvider tokens={customTokens}>
//     <App />
//   </ThemeProvider>
// );

const container = document.getElementById("root");
const root = createRoot(container);
root.render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);
