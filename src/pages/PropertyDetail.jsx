import React, { useRef, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { properties } from '../data';
import LazyImage from '../components/LazyImage';
import DemoToast, { DEMO_MESSAGE } from '../components/DemoToast';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const [showToast, setShowToast] = useState(false);

  const property = properties.find(p => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="min-h-screen bg-off-white flex flex-col items-center justify-center pt-20">
        <h1 className="text-3xl font-serif text-aura-dark mb-4">Propiedad no encontrada</h1>
        <Link to="/coleccion" className="text-sm text-gray-400 underline hover:text-aura-dark transition-colors">Volver a la colección</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white">
      {/* Parallax Hero */}
      <div ref={heroRef} className="relative h-[75vh] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-[110%]">
          <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-black/40" />

        {/* Back button */}
        <motion.button
          onClick={() => navigate(-1)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute top-24 left-4 md:left-8 flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-light focus:outline-none z-10"
        >
          <ArrowLeft size={16} /> Volver
        </motion.button>

        {/* Title overlay */}
        <div className="absolute bottom-8 md:bottom-12 left-4 md:left-8 right-4 md:right-8 z-10">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[10px] tracking-[0.2em] text-white/60 font-semibold uppercase block mb-2">Colección Privada</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-4xl md:text-6xl font-serif text-white font-normal">{property.title}</motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-center gap-2 mt-3 text-white/70 text-sm font-light">
            <MapPin size={14} />{property.location}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col lg:flex-row gap-14">

          {/* Left Column */}
          <div className="w-full lg:w-2/3">
            {/* Quick Specs */}
            <div className="grid grid-cols-3 gap-6 border-b border-gray-100 pb-8 mb-10">
              {[
                { icon: Bed, label: 'Habitaciones', value: `${property.beds}` },
                { icon: Bath, label: 'Baños', value: `${property.baths}` },
                { icon: Maximize, label: 'Superficie', value: `${property.size} m²` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="text-center">
                  <Icon size={18} className="mx-auto mb-2 text-aura-dark" strokeWidth={1.5} />
                  <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">{label}</span>
                  <span className="text-sm font-semibold text-aura-dark">{value}</span>
                </div>
              ))}
            </div>

            {/* Narrative */}
            <div className="mb-10">
              <h2 className="text-2xl font-serif text-aura-dark mb-4">Narrativa Arquitectónica</h2>
              <p className="text-gray-500 font-light text-sm leading-relaxed mb-4">{property.narrative}</p>
              <p className="text-gray-400 font-light text-sm leading-relaxed">
                <strong className="text-aura-dark font-medium">Materiales:</strong> {property.materials}
              </p>
            </div>

            {/* Amenities */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-aura-dark mb-6">Servicios Premium</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {property.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-3 text-sm text-gray-600 font-light">
                    <span className="p-1 border border-aura-gold rounded-full text-aura-gold flex-shrink-0">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div className="border-t border-gray-100 pt-10">
              <h2 className="text-2xl font-serif text-aura-dark mb-6">Galería Interior</h2>
              <div className="grid grid-cols-2 gap-4">
                {property.galleryImages.map((img, i) => (
                  <div key={i} className="h-64 overflow-hidden rounded-[2px]">
                    <LazyImage
                      src={img}
                      alt={`Interior ${i + 1}`}
                      className="w-full h-full hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="border border-gray-100 p-8 shadow-sm rounded-[2px] bg-white sticky top-24">
              <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">Inversión</span>
              <div className="text-4xl font-serif text-aura-dark font-medium mb-6">{property.priceDisplay}</div>

              <button
                onClick={() => setShowToast(true)}
                className="block w-full bg-aura-dark text-white text-center hover:bg-aura-dark/90 transition-colors py-4 px-6 rounded-[2px] font-medium tracking-widest uppercase text-xs mb-3 focus:outline-none"
              >
                Agendar Visita Privada
              </button>
              <p className="text-[10px] text-center text-gray-300 italic">* Sujeto a validación de perfil de cliente.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <DemoToast message={DEMO_MESSAGE} onClose={() => setShowToast(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default PropertyDetail;
