import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LazyImage from './LazyImage';

const STATS = [
  { n: '€400M+', l: 'Valor Gestionado' },
  { n: '60+', l: 'Residencias Curadas' },
  { n: '12', l: 'Mercados Activos' },
];

const BrandPhilosophy = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section ref={ref} className="bg-white py-24 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-14 items-center">

        {/* Abstract Architecture Image */}
        <motion.div style={{ y: imageY }} className="w-full md:w-5/12 aspect-[4/5] overflow-hidden rounded-[2px]">
          <LazyImage
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80"
            alt="Arquitectura abstracta"
            className="w-full h-full grayscale"
          />
        </motion.div>

        {/* Brand Vision Content */}
        <div className="w-full md:w-7/12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-3"
          >
            Nuestra Visión
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-serif text-aura-dark mb-6 leading-[1.15]"
          >
            La Filosofía Aura Estate
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-gray-500 font-light text-sm leading-relaxed mb-5"
          >
            Fundada sobre el principio de que el verdadero lujo es inherente al silencio, Aura Estate nació como respuesta a una industria que confunde magnificencia con ostentación. Creimos que había un camino distinto: uno donde la arquitectura habla por sí sola y cada residencia es una obra de arte habitable.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 font-light text-sm leading-relaxed mb-5"
          >
            Nuestra metodología combina el rigor técnico con una visión de inversión a largo plazo, asegurando que cada activo no sea solo una propiedad, sino un legado. Cada elemento que seleccionamos —desde la piedra caliza de un muro hasta la orientación de un ventanal— es evaluado bajo criterios de permanencia, privacidad y excelencia material.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="text-gray-400 font-light text-sm leading-relaxed italic mb-8"
          >
            "Nocuramos propiedades; elegimos futuros silenciosos."
          </motion.p>

          {/* Brand Reach Stats */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-6 border-t border-gray-100 pt-6"
          >
            {STATS.map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-serif text-aura-dark">{s.n}</div>
                <div className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandPhilosophy;
