import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, BedDouble, Bath, Square } from 'lucide-react';
import LazyImage from './LazyImage';

const PropertyCard = ({ image, title, price, location, beds, baths, size, badge, onClick }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      onClick={onClick}
      className="group cursor-pointer flex flex-col bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-500 rounded-[2px] overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative w-full h-80 overflow-hidden bg-gray-100">
        <LazyImage
          src={image}
          alt={title}
          className="w-full h-full transform group-hover:scale-102 transition-transform duration-700 ease-out"
          style={{
            imageRendering: '-webkit-optimize-contrast',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        />
        
        {/* Badge */}
        {badge && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 text-[10px] tracking-widest text-aura-dark font-semibold uppercase rounded-[1px] shadow-sm">
            {badge}
          </div>
        )}

        {/* Favorite Heart Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-sm hover:bg-white text-gray-400 hover:text-red-500 transition-colors focus:outline-none"
        >
          <Heart size={16} fill={isLiked ? "#EF4444" : "none"} stroke={isLiked ? "#EF4444" : "currentColor"} strokeWidth={1.5} />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-2xl font-serif text-aura-dark group-hover:text-aura-gold transition-colors duration-300 pr-4">
              {title}
            </h3>
            <span className="text-2xl font-serif text-aura-gold whitespace-nowrap font-medium">
              {price}
            </span>
          </div>
          <p className="text-gray-400 font-light text-sm mb-6">
            {location}
          </p>
        </div>

        {/* Specs footer */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-100 text-xs text-gray-500 font-light">
          <div className="flex items-center">
            <BedDouble size={14} className="mr-1.5 text-gray-400" strokeWidth={1.5} />
            <span>{beds} Dorm.</span>
          </div>
          <div className="flex items-center">
            <Bath size={14} className="mr-1.5 text-gray-400" strokeWidth={1.5} />
            <span>{baths} Baños</span>
          </div>
          <div className="flex items-center">
            <Square size={12} className="mr-1.5 text-gray-400" strokeWidth={1.5} />
            <span>{size} m²</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
