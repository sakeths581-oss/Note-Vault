// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1a1a2e",
            color: "#e8e0d4",
            border: "1px solid #2d2d44",
            fontFamily: "'DM Sans', sans-serif",
          },
          success: { iconTheme: { primary: "#7c6af7", secondary: "#1a1a2e" } },
          error: { iconTheme: { primary: "#f87171", secondary: "#1a1a2e" } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
