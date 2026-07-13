import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Building, Banknote, ChevronDown } from 'lucide-react';
import HeroBadge from './HeroBadge';
import BottomLeftCard from './BottomLeftCard';
import BottomRightCorner from './BottomRightCorner';

const Hero = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (propertyType) params.set('categoria', propertyType);
    navigate(`/coleccion?${params.toString()}`);
  };

  return (
    <div className="w-full h-[95vh] md:h-screen flex items-center justify-center p-3 md:p-5 bg-off-white pt-20 md:pt-24 relative z-10">
      <section className="relative w-full max-w-[1536px] h-full rounded-[1.5rem] md:rounded-[3rem] overflow-hidden shadow-none flex flex-col items-center justify-center bg-white/10 group">

        {/* Video Background */}
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover object-center z-0">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260428_193507_4286c423-2fd9-4efd-92bd-91a939453fc1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/35 z-0"></div>

        {/* Content */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6">
          <div className="w-full flex flex-col items-center text-center max-w-4xl pt-8 pb-16">
            <HeroBadge />

            <motion.h1
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-normal font-serif text-white mb-3 tracking-tight leading-[1.05]"
            >
              Arquitectura Silenciosa
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg text-white/80 leading-relaxed max-w-xl font-normal font-sans mb-8"
            >
              Accede a portafolios privados, agenda visitas exclusivas y transforma tu visión del lujo en un refugio de quietud curada.
            </motion.p>

            {/* Functional Search Box */}
            <motion.form
              onSubmit={handleSearch}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="w-full max-w-4xl bg-white/10 backdrop-blur-[15px] border border-white/20 rounded-[4px] p-5 shadow-2xl mt-4 text-left"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                {/* Ubicación */}
                <div className="flex flex-col border-b border-white/20 md:border-b-0 md:border-r border-white/20 pb-4 md:pb-0 md:pr-6">
                  <span className="text-[10px] tracking-widest text-white/60 font-semibold uppercase mb-1.5 font-sans">Ubicación</span>
                  <div className="flex items-center text-white">
                    <MapPin size={16} className="mr-2 text-white/80 flex-shrink-0" strokeWidth={1.5} />
                    <input
                      type="text"
                      placeholder="¿Dónde busca?"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent border-none outline-none text-white placeholder-white/70 font-light text-sm w-full font-sans"
                    />
                  </div>
                </div>

                {/* Tipo */}
                <div className="flex flex-col border-b border-white/20 md:border-b-0 md:border-r border-white/20 pb-4 md:pb-0 md:pr-6">
                  <span className="text-[10px] tracking-widest text-white/60 font-semibold uppercase mb-1.5 font-sans">Tipo</span>
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center">
                      <Building size={16} className="mr-2 text-white/80" strokeWidth={1.5} />
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="bg-transparent border-none outline-none text-white font-light text-sm font-sans appearance-none cursor-pointer w-full"
                      >
                        <option value="" className="text-aura-dark">Cualquier tipo</option>
                        <option value="villa" className="text-aura-dark">Villas</option>
                        <option value="atico" className="text-aura-dark">Áticos</option>
                        <option value="palacete" className="text-aura-dark">Palacetes</option>
                        <option value="residencia" className="text-aura-dark">Residencias</option>
                      </select>
                    </div>
                    <ChevronDown size={14} className="text-white/60 flex-shrink-0" />
                  </div>
                </div>

                {/* Presupuesto */}
                <div className="flex flex-col pb-4 md:pb-0 md:pr-6">
                  <span className="text-[10px] tracking-widest text-white/60 font-semibold uppercase mb-1.5 font-sans">Presupuesto</span>
                  <div className="flex items-center text-white">
                    <Banknote size={16} className="mr-2 text-white/80" strokeWidth={1.5} />
                    <span className="font-light text-sm font-sans text-white/80">Sin límite</span>
                  </div>
                </div>

                {/* Search Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full bg-white text-aura-dark hover:bg-aura-gold hover:text-white transition-all duration-300 py-3.5 px-6 rounded-[2px] font-medium tracking-widest uppercase text-xs flex items-center justify-center space-x-2 font-sans focus:outline-none"
                  >
                    <span>Buscar</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </motion.form>
          </div>

          <BottomLeftCard />
          <BottomRightCorner />
        </div>
      </section>
    </div>
  );
};

export default Hero;
