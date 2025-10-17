import Layout from "./Layout.jsx";

import Home from "./Home";

import Unidades from "./Unidades";

import FuelDashboard from "./FuelDashboard";

import FuelRegistrarViaje from "./FuelRegistrarViaje";

import FuelConductores from "./FuelConductores";

import FuelCamiones from "./FuelCamiones";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Home: Home,
    
    Unidades: Unidades,
    
    FuelDashboard: FuelDashboard,
    
    FuelRegistrarViaje: FuelRegistrarViaje,
    
    FuelConductores: FuelConductores,
    
    FuelCamiones: FuelCamiones,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Home />} />
                
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Unidades" element={<Unidades />} />
                
                <Route path="/FuelDashboard" element={<FuelDashboard />} />
                
                <Route path="/FuelRegistrarViaje" element={<FuelRegistrarViaje />} />
                
                <Route path="/FuelConductores" element={<FuelConductores />} />
                
                <Route path="/FuelCamiones" element={<FuelCamiones />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}