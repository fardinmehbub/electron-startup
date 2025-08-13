// Packages
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Styles
import "@/styles/css/index.css";
import "@/styles/sass/main.scss";
// Components
import App from "@/app/App";


createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);