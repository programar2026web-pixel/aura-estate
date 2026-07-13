import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import LazyImage from '../components/LazyImage';
import BrandPhilosophy from '../components/BrandPhilosophy';

const Philosophy = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <div className="min-h-screen bg-off-white pt-28 pb-20">
      {/* Hero Header */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 mb-24 text-center">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-4">Manifiesto</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-serif text-aura-dark font-normal leading-[1.05] mb-6">
          Arquitectura del Silencio
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-400 font-light text-lg max-w-2xl mx-auto leading-relaxed">
          En Aura Estate creemos que el verdadero lujo no se mide en metros cuadrados sino en la calidad del silencio que ofrece una estancia.
        </motion.p>
      </div>

      {/* Parallax Image */}
      <div ref={heroRef} className="w-full h-[60vh] overflow-hidden mb-24 relative">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <LazyImage
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
            alt="Arquitectura"
            className="w-full h-full"
          />
        </motion.div>
      </div>

      {/* Principles */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { num: '01', title: 'Selección Rigurosa', text: 'Cada propiedad supera un proceso de evaluación de 12 meses. Solo aceptamos lo verdaderamente excepcional.' },
            { num: '02', title: 'Discreción Total', text: 'Operamos bajo acuerdos de confidencialidad estrictos. La información nunca se comparte con terceros.' },
            { num: '03', title: 'Servicio de Autor', text: 'Cada cliente tiene un director de portafolio asignado de forma exclusiva. No somos una agencia; somos curadores.' },
          ].map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              <span className="text-[10px] tracking-widest text-gray-300 font-semibold uppercase block mb-4">{p.num}</span>
              <h3 className="text-xl font-serif text-aura-dark mb-3">{p.title}</h3>
              <p className="text-gray-400 font-light text-sm leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Brand Philosophy Section (replaces old Director profile) */}
      <BrandPhilosophy />

      {/* CTA */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center py-20 px-6">
        <h2 className="text-3xl font-serif text-aura-dark mb-6">Comienza tu búsqueda privada</h2>
        <Link to="/contacto" className="inline-block bg-aura-dark text-white hover:bg-aura-dark/90 transition-colors py-4 px-10 text-xs font-semibold tracking-widest uppercase">
          Agendar Cita Privada
        </Link>
      </motion.div>
    </div>
  );
};

export default Philosophy;
