import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const DemoToast = ({ message, onClose, duration = 8000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 left-4 right-4 md:bottom-8 md:left-auto md:right-8 z-50 max-w-md bg-white border border-gray-100 shadow-2xl rounded-[2px] p-5 md:p-6"
    >
      <div className="flex items-start gap-4">
        <div className="w-9 h-9 bg-aura-dark rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
          <Check size={16} className="text-white" strokeWidth={2.5} />
        </div>
        <div className="flex-1 pr-6">
          <h4 className="text-sm font-semibold text-aura-dark mb-1.5">Simulación exitosa</h4>
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            {message}
          </p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-300 hover:text-aura-dark transition-colors focus:outline-none"
        >
          <X size={14} />
        </button>
      </div>
    </motion.div>
  );
};

export const DEMO_MESSAGE =
  'Este formulario es un componente de demostración. Al tratarse de un proyecto conceptual, los datos introducidos no se envían a ningún servidor ni serán procesados por terceros. Gracias por explorar la experiencia de Aura Estate.';

export default DemoToast;
