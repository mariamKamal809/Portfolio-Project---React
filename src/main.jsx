import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Aboutsection from "./App.jsx";


createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Aboutsection />
    </StrictMode>
);
