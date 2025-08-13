// Packages
import { Routes, Route, HashRouter } from "react-router-dom";
// Pages
import HomePage from "@/app/pages/HomePage"
import AboutPage from "@/app/pages/AboutPage"
import Dashboard from "@/app/pages/Dashboard"
import NotFound from "@/app/pages/NotFound"


export default function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </HashRouter>
    );
}