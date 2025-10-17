
import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Truck, Package, Clock, Shield, Award, Users, ChevronRight, Menu, X, Gauge } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Added import for Link
import { createPageUrl } from "@/utils"; // Added import for createPageUrl

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  // currentPage state is removed because 'unidades' is assumed to be a separate route
  const [websiteInfo, setWebsiteInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWebsiteInfo = async () => {
      try {
        const result = await base44.integrations.Core.InvokeLLM({
          prompt: `Analiza la página web www.transportesgm.mx y extrae toda la información relevante incluyendo:
          - Servicios que ofrecen
          - Información sobre la empresa
          - Ubicación y datos de contacto
          - Información sobre las unidades de transporte (tipos, capacidades, características relevantes).
          - Cualquier otro dato importante
          
          Proporciona toda esta información de forma estructurada y completa en español.`,
          add_context_from_internet: true,
          response_json_schema: {
            type: "object",
            properties: {
              company_name: { type: "string" },
              tagline: { type: "string" },
              description: { type: "string" },
              services: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" }
                  }
                }
              },
              about: { type: "string" },
              values: {
                type: "array",
                items: { type: "string" }
              },
              contact: {
                type: "object",
                properties: {
                  phone: { type: "string" },
                  email: { type: "string" },
                  address: { type: "string" }
                }
              },
              units: { // New property for units information
                type: "array",
                description: "Information about the transport units or fleet.",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string", description: "Unique identifier for the unit type (e.g., 'dry_van', 'flatbed')." },
                    name: { type: "string", description: "Display name of the unit type (e.g., 'Caja Seca', 'Plataforma')." },
                    type: { type: "string", description: "General category of the unit (e.g., 'trailer', 'truck')." },
                    capacity: { type: "string", description: "Typical capacity or size (e.g., '48ft', '53ft', '20 toneladas')." },
                    features: {
                      type: "array",
                      items: { type: "string" },
                      description: "Key features or benefits of this unit type (e.g., 'Ideal para carga seca', 'Preparada para materiales de construcción')."
                    },
                    image_url: { type: "string", description: "URL to an image representing this unit type." }
                  },
                  required: ["id", "name", "type", "capacity", "image_url"]
                }
              }
            }
          }
        });
        setWebsiteInfo(result);
      } catch (error) {
        console.error("Error fetching website info:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWebsiteInfo();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false); // Close menu after navigation
    }
  };

  const handleNavigation = (sectionId) => {
    // This function now only handles scrolling to sections on the current page.
    // Navigation to 'unidades' is handled by the Link component directly.
    scrollToSection(sectionId);
    setIsMenuOpen(false); // Close menu after navigation
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Cargando...</p>
        </div>
      </div>
    );
  }

  const primaryColor = "#EAB308"; // Amarillo suave
  const secondaryColor = "#F59E0B"; // Naranja/amarillo
  const accentColor = "#FBBF24"; // Amarillo más claro
  const darkColor = "#1F2937"; // Gris oscuro

  // The conditional rendering for UnitsPage is removed, as it's assumed to be a separate route
  // handled by react-router-dom, not rendered within the Home component directly.

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        :root {
          --primary-color: ${primaryColor};
          --secondary-color: ${secondaryColor};
          --accent-color: ${accentColor};
          --dark-color: ${darkColor};
        }
        
        .btn-primary {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn-primary::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .btn-primary:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        
        .btn-secondary {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn-secondary::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.5s;
        }
        
        .btn-secondary:hover::after {
          left: 100%;
        }
        
        .btn-secondary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .btn-submit {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn-submit::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .btn-submit:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .btn-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .nav-button {
          position: relative;
          transition: all 0.3s ease;
        }
        
        .nav-button::before {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 50%;
          width: 0;
          height: 2px;
          background: ${primaryColor};
          transform: translateX(-50%);
          transition: width 0.3s ease;
        }
        
        .nav-button:hover::before {
          width: 100%;
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900 shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f1a8df21531359b12e1164/2dfaaffb2_LOGO.png"
                alt="Transportes GM Logo"
                className="h-16 w-auto"
              />
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {["inicio", "servicios", "nosotros", "contacto"].map((section) => (
                <button
                  key={section}
                  onClick={() => handleNavigation(section)} 
                  className={`nav-button text-sm font-medium transition-colors capitalize ${
                    activeSection === section ? "text-yellow-400" : "text-gray-300 hover:text-yellow-400"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-gray-800 border-t border-gray-700"
          >
            <div className="px-4 py-4 space-y-3">
              {["inicio", "servicios", "nosotros", "contacto"].map((section) => (
                <button
                  key={section}
                  onClick={() => handleNavigation(section)} 
                  className="block w-full text-left px-4 py-2 rounded-lg hover:bg-gray-700 capitalize text-gray-300 hover:text-yellow-400"
                >
                  {section}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-20 min-h-screen flex items-center relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div 
            className="absolute inset-0" 
            style={{ 
              background: `linear-gradient(135deg, ${darkColor}ee 0%, ${primaryColor}99 100%)`
            }}
          />
        </div>
        
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                {websiteInfo?.company_name || "Transportes GM"}
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                {websiteInfo?.description || "Soluciones integrales de transporte de carga con la mejor calidad y servicio"}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  onClick={() => handleNavigation("servicios")} 
                  className="btn-primary text-lg px-8 py-6 font-semibold shadow-2xl text-gray-900"
                  style={{ background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})` }}
                >
                  Nuestros Servicios
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-300/20 rounded-3xl transform rotate-6"></div>
                <img
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80"
                  alt="Transporte de carga"
                  className="relative rounded-3xl shadow-2xl w-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: darkColor }}>
              Nuestros Servicios
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos soluciones completas de transporte adaptadas a tus necesidades
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {(websiteInfo?.services || [
              { title: "Transporte de Carga", description: "Servicio completo de transporte de mercancías" },
              { title: "Logística", description: "Soluciones logísticas integrales" },
              { title: "Almacenamiento", description: "Espacios seguros para tu mercancía" }
            ]).map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-lg group">
                  <CardContent className="p-8">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                      style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                    >
                      <Package className="w-8 h-8 text-gray-900" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: darkColor }}>
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button 
              size="lg"
              onClick={() => scrollToSection("cotizar")}
              className="btn-primary text-lg px-10 py-6 font-semibold shadow-2xl text-gray-900"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})` }}
            >
              Cotizar Ahora
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
                alt="Sobre nosotros"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: darkColor }}>
                Sobre Nosotros
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {websiteInfo?.about || "Somos una empresa líder en transporte de carga con años de experiencia en el sector. Nos caracterizamos por nuestro compromiso con la calidad y la satisfacción de nuestros clientes."}
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { icon: Shield, label: "Seguridad Garantizada" },
                  { icon: Clock, label: "Entregas Puntuales" },
                  { icon: Award, label: "Calidad Certificada" },
                  { icon: Users, label: "Equipo Profesional" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${primaryColor}30` }}
                    >
                      <item.icon className="w-6 h-6" style={{ color: secondaryColor }} />
                    </div>
                    <span className="font-semibold text-gray-700">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Corrected Navigation for "Ver nuestra flota" button using Link */}
              <Link 
                to={createPageUrl("Unidades")} // Use Link to navigate to the units page route
                className="btn-primary font-semibold text-gray-900 shadow-lg text-lg px-10 py-6 inline-flex items-center justify-center rounded-md" // Applying button styling
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                onClick={() => setIsMenuOpen(false)} // Close mobile menu if open
              >
                Ver nuestra flota
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section id="cotizar" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: darkColor }}>
              Solicita tu Cotización
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Elige la forma más conveniente para ti
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* WhatsApp Option */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 shadow-2xl overflow-hidden group hover:shadow-3xl transition-all duration-300">
                <div 
                  className="h-3"
                  style={{ background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})` }}
                />
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <div 
                      className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform"
                      style={{ background: `linear-gradient(135deg, #25D366, #128C7E)` }}
                    >
                      <Phone className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4" style={{ color: darkColor }}>
                      Cotiza por WhatsApp
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      Recibe atención inmediata y personalizada a través de WhatsApp. 
                      Nuestro equipo está listo para ayudarte.
                    </p>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-gray-700">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <ChevronRight className="w-4 h-4 text-green-600" />
                      </div>
                      <span>Respuesta en minutos</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <ChevronRight className="w-4 h-4 text-green-600" />
                      </div>
                      <span>Asesoría personalizada</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <ChevronRight className="w-4 h-4 text-green-600" />
                      </div>
                      <span>Disponible 24/7</span>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/${websiteInfo?.contact?.phone?.replace(/\D/g, '') || '525512345678'}?text=Hola, me gustaría solicitar una cotización`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button 
                      size="lg"
                      className="w-full text-lg py-6 font-semibold text-white hover:scale-105 transition-transform"
                      style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
                    >
                      Abrir WhatsApp
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>

            {/* Form Option */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 shadow-2xl overflow-hidden">
                <div 
                  className="h-3"
                  style={{ background: `linear-gradient(90deg, ${secondaryColor}, ${primaryColor})` }}
                />
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <div 
                      className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                    >
                      <Mail className="w-10 h-10 text-gray-900" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4" style={{ color: darkColor }}>
                      Cotiza por Email
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      Envíanos tus datos y nos pondremos en contacto contigo a la brevedad.
                    </p>
                  </div>

                  <QuoteForm primaryColor={primaryColor} secondaryColor={secondaryColor} />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: darkColor }}>
              Contacto
            </h2>
            <p className="text-xl text-gray-600">
              Estamos aquí para atenderte
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Phone, 
                title: "Teléfono", 
                content: websiteInfo?.contact?.phone || "+52 (55) 1234-5678",
                link: `tel:${websiteInfo?.contact?.phone?.replace(/\s/g, '') || "+525512345678"}`,
                bgGradient: "from-yellow-50 to-orange-50",
                iconBg: "from-yellow-400 to-orange-500"
              },
              { 
                icon: Mail, 
                title: "Email", 
                content: websiteInfo?.contact?.email || "contacto@transportesgm.mx",
                link: `mailto:${websiteInfo?.contact?.email || "contacto@transportesgm.mx"}`,
                bgGradient: "from-amber-50 to-yellow-50",
                iconBg: "from-amber-400 to-yellow-500"
              },
              { 
                icon: MapPin, 
                title: "Ubicación", 
                content: websiteInfo?.contact?.address || "Ciudad de México, México",
                link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(websiteInfo?.contact?.address || "Ciudad de México, México")}`,
                bgGradient: "from-orange-50 to-amber-50",
                iconBg: "from-orange-400 to-amber-500"
              }
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="h-full"
              >
                <a
                  href={contact.link}
                  target={contact.title === "Ubicación" ? "_blank" : undefined}
                  rel={contact.title === "Ubicación" ? "noopener noreferrer" : undefined}
                  className="block h-full"
                >
                  <Card className="relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group h-full cursor-pointer">
                    {/* Decorative corner accent */}
                    <div 
                      className="absolute top-0 right-0 w-32 h-32 transform translate-x-16 -translate-y-16 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500"
                      style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                    />
                    
                    {/* Animated border effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ padding: '2px' }}>
                      <div className={`h-full w-full bg-gradient-to-br ${contact.bgGradient}`} />
                    </div>

                    <CardContent className={`relative p-8 flex flex-col items-center text-center h-full min-h-[320px] justify-between bg-gradient-to-br ${contact.bgGradient}`}>
                      {/* Icon with animated background */}
                      <div className="relative mb-6">
                        <div 
                          className="absolute inset-0 blur-xl opacity-50 group-hover:opacity-70 transition-opacity"
                          style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                        />
                        <div 
                          className={`relative w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 bg-gradient-to-br ${contact.iconBg}`}
                        >
                          <contact.icon className="w-10 h-10 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 flex flex-col justify-center">
                        <h3 className="text-2xl font-bold mb-4 group-hover:text-gray-900 transition-colors" style={{ color: darkColor }}>
                          {contact.title}
                        </h3>
                        
                        <p className="text-lg text-gray-700 hover:text-gray-900 transition-all duration-300 font-medium group-hover:scale-105 inline-block">
                          {contact.content}
                        </p>
                      </div>

                      {/* Bottom decorative element */}
                      <div className="mt-6 w-16 h-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 group-hover:w-full transition-all duration-500" />
                    </CardContent>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>

          {/* Call to action below contact cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-lg text-gray-600 mb-6">
              ¿Listo para comenzar? Solicita tu cotización personalizada
            </p>
            <Button 
              size="lg"
              onClick={() => scrollToSection("cotizar")}
              className="btn-primary text-lg px-10 py-6 font-semibold shadow-2xl text-gray-900"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})` }}
            >
              Solicitar Cotización
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-white bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f1a8df21531359b12e1164/2dfaaffb2_LOGO.png"
                  alt="Transportes GM Logo"
                  className="h-12 w-auto"
                />
              </div>
              <p className="text-gray-400 leading-relaxed">
                {websiteInfo?.tagline || "Tu socio confiable en transporte de carga"}
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-yellow-400">Enlaces Rápidos</h4>
              <div className="space-y-2">
                {["Inicio", "Servicios", "Nosotros", "Contacto"].map((link) => (
                  <button
                    key={link}
                    onClick={() => handleNavigation(link.toLowerCase())} 
                    className="block text-gray-400 hover:text-yellow-400 transition-colors"
                  >
                    {link}
                  </button>
                ))}
                {/* Added Link for 'unidades' in the footer */}
                <Link
                  to={createPageUrl("Unidades")}
                  className="block text-gray-400 hover:text-yellow-400 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Unidades
                </Link>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-yellow-400">Acceso al Sistema</h4>
              <p className="text-gray-400 mb-4">
                Accede al sistema de gestión de combustible y monitoreo de flota
              </p>
              <Link to={createPageUrl("FuelDashboard")}>
                <Button
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-lg gap-2"
                >
                  <Gauge className="w-5 h-5" />
                  Control de Combustible
                </Button>
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Transportes GM. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Quote Form Component
function QuoteForm({ primaryColor, secondaryColor }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const emailBody = `
Nueva Solicitud de Cotización

Datos del Cliente:
- Nombre: ${formData.name}
- Email: ${formData.email}
- Teléfono: ${formData.phone}
- Empresa: ${formData.company || 'No especificada'}

Mensaje:
${formData.message || 'Sin mensaje'}

---
Este mensaje fue enviado desde el formulario de cotización del sitio web.
      `;

      await base44.integrations.Core.SendEmail({
        to: "ventas@transportesgm.mx", // Replace with actual recipient email
        subject: `Nueva Cotización - ${formData.name}`,
        body: emailBody,
        from_name: "Transportes GM - Sitio Web"
      });

      setSubmitStatus('success');
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: ""
      });
    } catch (error) {
      console.error("Error sending quote:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nombre completo *"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all"
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email *"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Teléfono *"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all"
          />
        </div>
        <div>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Empresa (opcional)"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Escribe tu mensaje"
          required
          rows="6"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all resize-none"
        />
      </div>

      {submitStatus === 'success' && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
          ¡Cotización enviada exitosamente! Nos pondremos en contacto contigo pronto.
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
          Hubo un error al enviar la cotización. Por favor intenta de nuevo o contáctanos directamente.
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="btn-submit w-full text-lg py-6 font-semibold text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
      >
        {isSubmitting ? (
          <>
            <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin mr-2" />
            Enviando...
          </>
        ) : (
          <>
            Enviar Cotización
            <ChevronRight className="w-5 h-5 ml-2" />
          </>
        )}
      </Button>
    </form>
  );
}
