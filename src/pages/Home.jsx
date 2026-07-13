import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { properties } from '../data';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';

const featured = properties.filter(p => p.badge === 'EXCLUSIVO' || p.badge === 'DESTACADO').slice(0, 3);

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-off-white">
      <Hero />

      {/* Featured Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 pb-6 border-b border-gray-100">
          <div>
            <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">Selección Especial</span>
            <h2 className="text-3xl md:text-4xl font-serif text-aura-dark font-normal">Colección Destacada</h2>
          </div>
          <Link
            to="/coleccion"
            className="mt-6 md:mt-0 text-xs tracking-widest font-semibold text-aura-dark uppercase border-b border-aura-dark pb-0.5 hover:text-aura-gold hover:border-aura-gold transition-colors"
          >
            Ver Todo el Portafolio →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((prop, i) => (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <PropertyCard {...prop} onClick={() => navigate(`/propiedad/${prop.id}`)} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brand Statement */}
      <section className="py-24 px-6 md:px-12 bg-aura-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-widest text-white/50 font-semibold uppercase block mb-6"
          >
            Nuestra Filosofía
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif font-normal leading-[1.1] mb-8"
          >
            "No vendemos metros cuadrados. Curaduramos el silencio."
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-white/60 font-light text-lg leading-relaxed mb-12 max-w-2xl mx-auto"
          >
            Cada residencia en el portafolio Aura Estate ha sido seleccionada bajo criterios de arquitectura, privacidad y eternidad. No aceptamos propiedades; elegimos obras.
          </motion.p>
          <Link
            to="/filosofia"
            className="inline-block border border-white/30 text-white hover:bg-white hover:text-aura-dark transition-all duration-500 py-4 px-10 text-xs font-semibold tracking-widest uppercase"
          >
            Nuestra Historia
          </Link>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 px-6 md:px-12 border-b border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: '12+', label: 'Residencias Activas' },
            { number: '€80M+', label: 'En Portafolio' },
            { number: '8', label: 'Distritos Exclusivos' },
            { number: '100%', label: 'Discreción Garantizada' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-serif text-aura-dark mb-1">{stat.number}</div>
              <div className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
