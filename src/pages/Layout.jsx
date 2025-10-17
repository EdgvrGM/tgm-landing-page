
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { LayoutDashboard, PlusCircle, Truck, Users, TrendingUp, Home } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  
  // Determinar si estamos en una página del sistema de combustible
  const isFuelSystem = currentPageName && (
    currentPageName === 'FuelDashboard' || 
    currentPageName === 'FuelRegistrarViaje' || 
    currentPageName === 'FuelConductores' || 
    currentPageName === 'FuelCamiones'
  );

  // Si no estamos en el sistema de combustible, no mostrar layout
  if (!isFuelSystem) {
    return <>{children}</>;
  }

  const navigationItems = [
    {
      title: "Panel de Control",
      url: createPageUrl("FuelDashboard"),
      icon: LayoutDashboard,
    },
    {
      title: "Registrar Viaje",
      url: createPageUrl("FuelRegistrarViaje"),
      icon: PlusCircle,
    },
    {
      title: "Conductores",
      url: createPageUrl("FuelConductores"),
      icon: Users,
    },
    {
      title: "Camiones",
      url: createPageUrl("FuelCamiones"),
      icon: Truck,
    },
  ];

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 to-slate-100">
      <style>{`
        :root {
          --primary: 222 47% 39%;
          --primary-hover: 222 47% 32%;
          --success: 158 64% 52%;
          --warning: 25 95% 53%;
          --accent: 217 91% 60%;
        }
      `}</style>
      
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-64 bg-white border-r border-slate-200 fixed h-screen">
        <div className="border-b border-slate-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-slate-200">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f16cb7f5621b8175468c2c/13d31cc08_LOGO.png" 
                alt="Transportes GM"
                className="w-full h-full object-contain p-1"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              <Truck className="w-7 h-7 text-blue-600" style={{ display: 'none' }} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-lg">Transportes GM</h2>
              <p className="text-xs text-slate-500">Gestión de Combustible</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 p-3 overflow-y-auto">
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-3">
              Navegación
            </p>
            <nav className="space-y-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.url}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200 ${
                    location.pathname === item.url
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                      : 'hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.title}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-3">
              Rendimiento
            </p>
            <div className="px-4 py-3 space-y-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl mx-2">
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-slate-700 font-medium">Promedio General</span>
              </div>
              <div className="text-2xl font-bold text-green-700">
                -- km/L
              </div>
              <p className="text-xs text-slate-600">Eficiencia de la flota</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 p-4">
          <Link 
            to={createPageUrl("Home")}
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200"
          >
            <Home className="w-5 h-5 text-slate-600" />
            <span className="font-medium text-slate-700">Volver al Inicio</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64">
        {children}
      </main>
    </div>
  );
}
