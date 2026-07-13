import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const BottomLeftCard = () => {
  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="absolute bottom-28 right-4 left-auto md:left-6 md:right-auto md:bottom-6 lg:bottom-10 lg:left-10 p-3 md:p-4 lg:p-5 rounded-[1.2rem] md:rounded-[1.5rem] lg:rounded-[2.2rem] bg-white/30 backdrop-blur-xl flex flex-col gap-2 lg:gap-3 min-w-[140px] md:min-w-[150px] lg:min-w-[180px] w-fit border border-white/20 shadow-lg z-10"
    >
      <div className="flex flex-col">
        <span className="text-2xl md:text-3xl font-normal text-aura-dark tracking-tight font-serif">12+</span>
        <span className="text-[10px] md:text-[12px] font-normal text-aura-dark/60 uppercase tracking-wider font-sans">
          Villas Exclusivas
        </span>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center bg-white rounded-full pl-1.5 pr-5 py-1.5 gap-2 hover:bg-white/90 transition-colors self-start group shadow-sm focus:outline-none"
      >
        <div className="bg-aura-dark/10 p-1 rounded-full flex items-center justify-center text-aura-dark transition-colors group-hover:bg-aura-dark group-hover:text-white">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
        <span className="text-[14px] font-normal text-aura-dark font-sans">Ver Catálogo</span>
      </motion.button>
    </motion.div>
  );
};

export default BottomLeftCard;
