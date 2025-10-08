import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Style/GlopalStyle.css";
import MainLayout from "./Components/Layout/MainLayout.jsx";

createRoot(document.getElementById("root")).render(<MainLayout />);
