import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield } from 'lucide-react';

const WelcomeModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-white/20 backdrop-blur-[20px] border border-white/30 rounded-[2px] shadow-2xl overflow-hidden"
          >
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/20 to-white/10 pointer-events-none" />

            {/* Content */}
            <div className="relative p-10 md:p-12 text-center">
              {/* Icon */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="w-14 h-14 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-6 border border-white/40"
              >
                <Shield size={24} className="text-aura-dark" strokeWidth={1.5} />
              </motion.div>

              {/* Brand */}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-[10px] tracking-[0.3em] text-aura-dark/60 font-semibold uppercase block mb-3"
              >
                Concepto
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="text-3xl md:text-4xl font-serif text-aura-dark font-normal mb-5 tracking-tight"
              >
                Bienvenido a Aura Estate
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="text-aura-dark/70 font-light text-sm leading-relaxed mb-8 max-w-md mx-auto"
              >
                Aura Estate es una plataforma de concepto desarrollada para demostrar capacidades de diseño y desarrollo web de alto nivel. La información, propiedades y datos mostrados aquí son ficticios y solo tienen fines ilustrativos.
              </motion.p>

              {/* CTA Button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="bg-aura-dark text-white hover:bg-aura-dark/90 transition-colors duration-300 py-4 px-10 text-xs font-semibold tracking-widest uppercase focus:outline-none rounded-[2px]"
              >
                Explorar Concepto
              </motion.button>

              {/* Fine print */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65 }}
                className="text-[10px] text-aura-dark/40 font-light mt-6"
              >
                Creado por AnurDweb · Portafolio Profesional
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeModal;
