import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';

const navLinks = [
  { name: 'Inicio', to: '/' },
  { name: 'Colección', to: '/coleccion' },
  { name: 'Filosofía', to: '/filosofia' },
  { name: 'Contacto', to: '/contacto' },
];

const categories = [
  { label: 'Todas', value: '' },
  { label: 'Villas', value: 'villa' },
  { label: 'Áticos', value: 'atico' },
  { label: 'Palacetes', value: 'palacete' },
  { label: 'Residencias', value: 'residencia' },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 py-4 md:py-5 px-6 md:px-12 flex items-center justify-between shadow-sm">
      {/* Logo */}
      <div className="flex-1 flex justify-start">
        <Link to="/" className="flex items-center gap-2.5 transition-colors duration-300">
          <img src="/icono.png" alt="Aura Estate" className="h-8 w-8 object-contain" />
          <span className="font-serif font-semibold tracking-[0.2em] text-lg md:text-xl text-aura-dark">AURA ESTATE</span>
        </Link>
      </div>

      {/* Center Menu */}
      <ul className="hidden md:flex items-center gap-8 font-sans font-normal text-sm text-aura-dark">
        {navLinks.map((item) => (
          <li key={item.name} className="relative">
            {item.hasDropdown ? (
              <div
                className="cursor-pointer hover:opacity-75 transition-opacity flex items-center gap-1 group"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <span>{item.name}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                {/* Dropdown */}
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 bg-white border border-gray-100 shadow-lg rounded-[2px] py-2 w-44 z-50">
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => { navigate(`/coleccion${cat.value ? `?categoria=${cat.value}` : ''}`); setDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:text-aura-dark hover:bg-gray-50 transition-colors font-light"
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link to={item.to} className="cursor-pointer hover:opacity-75 transition-opacity">{item.name}</Link>
            )}
          </li>
        ))}
      </ul>

      {/* Right: CTA + Mobile */}
      <div className="flex-1 flex justify-end items-center gap-4">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="hidden md:block">
          <Link
            to="/contacto"
            className="flex items-center rounded-full pl-2 pr-6 py-2 gap-3 transition-all duration-300 font-sans text-sm focus:outline-none bg-aura-dark text-white hover:bg-aura-dark/90"
          >
            <div className="p-1.5 rounded-full flex items-center justify-center bg-white/20 text-white">
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <span>Agendar Cita</span>
          </Link>
        </motion.div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden focus:outline-none p-1 text-aura-dark"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg py-6 px-8 flex flex-col gap-4 md:hidden">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-aura-dark font-medium text-lg hover:text-aura-gold transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/contacto"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center bg-aura-dark text-white rounded-full py-3 px-6 gap-3 mt-2 hover:bg-aura-dark/90 transition-colors font-medium text-sm"
          >
            <span>Agendar Cita</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
