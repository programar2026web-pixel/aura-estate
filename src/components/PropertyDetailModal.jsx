import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import DemoToast, { DEMO_MESSAGE } from './DemoToast';

const PropertyDetailModal = ({ isOpen, onClose, property }) => {
  const [showToast, setShowToast] = useState(false);
  if (!isOpen || !property) return null;

  // Use values from property or fallback to Ethereal Pavilion default
  const title = property.title === 'Villa Umbra' ? 'The Ethereal Pavilion' : property.title;
  const price = property.price;
  const location = property.location;
  const beds = property.beds || 3;
  const size = property.size || 400;

  return (
    <>
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-[5px] flex items-start justify-center p-4 md:p-10">
        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="bg-white w-full max-w-5xl rounded-[2px] shadow-2xl relative overflow-hidden my-8"
        >
          {/* Custom Navbar Inside Modal */}
          <div className="flex items-center justify-between px-8 py-4 border-b border-gray-100 bg-white">
            <span className="text-lg font-serif font-semibold tracking-wider text-aura-dark">Aura Estate</span>
            <div className="hidden md:flex space-x-6 text-[10px] tracking-widest font-semibold uppercase text-gray-500">
              <a href="#" className="hover:text-aura-gold transition-colors">Portfolio</a>
              <a href="#" className="hover:text-aura-gold text-aura-gold transition-colors">Collections</a>
              <a href="#" className="hover:text-aura-gold transition-colors">Inquiry</a>
            </div>
            <button 
              onClick={onClose} 
              className="text-aura-dark hover:text-aura-gold transition-colors p-1"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Modal Content Scrollable Area */}
          <div className="p-5 md:p-8">
            
            {/* Detail Hero Image */}
            <div className="relative w-full h-[280px] md:h-[450px] overflow-hidden rounded-[2px] mb-8 md:mb-12">
              <img 
                src={property.image} 
                alt={title} 
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-black/20"></div>
              {/* Heading Text on Image */}
              <div className="absolute bottom-5 left-5 md:bottom-10 md:left-10 text-white z-10">
                <span className="text-[10px] tracking-[0.2em] font-semibold text-white/80 uppercase block mb-2">Private Collection</span>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold tracking-wide">{title}</h1>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="flex flex-col lg:flex-row gap-12">
              
              {/* Left Column (Main Info) */}
              <div className="w-full lg:w-2/3">
                {/* Specs Box */}
                <div className="grid grid-cols-3 gap-4 border-b border-gray-100 pb-6 mb-8 text-center md:text-left">
                  <div>
                    <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">Espacios</span>
                    <span className="text-sm font-semibold text-aura-dark">{beds} Habitaciones</span>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">Superficie</span>
                    <span className="text-sm font-semibold text-aura-dark">{size} m²</span>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">Ubicación</span>
                    <span className="text-sm font-semibold text-aura-dark">{location.split(',')[0]}</span>
                  </div>
                </div>

                {/* Narrativa Arquitectónica */}
                <div className="mb-10">
                  <h2 className="text-3xl font-serif text-aura-dark mb-4 font-normal">Narrativa Arquitectónica</h2>
                  <p className="text-gray-500 font-light text-sm leading-relaxed mb-6">
                    Ubicada en el enclave más discreto de la costa, esta residencia redefine la relación entre el interior y el exterior. Diseñada bajo la filosofía de la "Quietud Curada", cada ángulo ha sido trazado para capturar la luz cenital y enmarcar las vistas panorámicas del entorno.
                  </p>
                  <p className="text-gray-500 font-light text-sm leading-relaxed">
                    Los materiales —piedra caliza local, madera de nogal y acero cepillado— envejecen con dignidad, asegurando que la estructura se sienta eterna.
                  </p>
                </div>

                {/* Key Amenities */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                  {[
                    'Cava Privada de Vinos',
                    'Gimnasio de Alto Rendimiento',
                    'Sistema de Domótica Oculto',
                    'Seguridad 24/7 Discreta'
                  ].map((amenity) => (
                    <div key={amenity} className="flex items-center text-sm text-gray-600 font-light">
                      <span className="p-1 border border-aura-gold rounded-full mr-3 text-aura-gold">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Interior Gallery */}
                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-8">
                  <div className="h-64 rounded-[2px] overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80" 
                      alt="Minimalist Chair" 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="h-64 rounded-[2px] overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80" 
                      alt="Concrete Bath" 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

              </div>

              {/* Right Column (Sidebar Card) */}
              <div className="w-full lg:w-1/3">
                <div className="border border-gray-100 p-8 shadow-sm rounded-[2px] bg-white sticky top-4">
                  <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">Inversión</span>
                  <div className="text-4xl font-serif text-aura-dark font-medium mb-6">{price}</div>

                  <button
                    onClick={() => setShowToast(true)}
                    className="w-full bg-white border border-aura-dark text-aura-dark hover:bg-aura-dark hover:text-white transition-all duration-300 py-4 px-6 rounded-[2px] font-medium tracking-widest uppercase text-xs mb-3 focus:outline-none"
                  >
                    Agendar Visita Privada
                  </button>
                  <p className="text-[10px] text-center text-gray-400 italic">
                    * Sujeto a validación de perfil de cliente.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>

    {/* Toast */}
    <AnimatePresence>
      {showToast && (
        <DemoToast message={DEMO_MESSAGE} onClose={() => setShowToast(false)} />
      )}
    </AnimatePresence>
    </>
  );
};

export default PropertyDetailModal;
