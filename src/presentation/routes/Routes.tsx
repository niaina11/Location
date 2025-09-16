import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from "../../components/MainLayout";
import LoginPage from "../../pages/LoginPage";;

const RoutesApp: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LoginPage />} /> {/* Page de connexion sans layout */}
                <Route path="/register" element={<div>Page d'inscription (à implémenter)</div>} /> {/* Page d'inscription sans layout */}
                <Route path="/*" element={<MainLayout />} />
            </Routes>
        </Router>
    )
}

export default RoutesApp;