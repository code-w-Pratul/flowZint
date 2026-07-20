import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import App from "@/App";
import "@/index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          border: "2px solid #111110",
          borderRadius: 0,
          boxShadow: "4px 4px 0 0 #111110",
          background: "#ffffff",
          color: "#111110",
          fontFamily: "General Sans, sans-serif",
          fontWeight: 600,
        },
      }}
    />
    <App />
  </BrowserRouter>
);