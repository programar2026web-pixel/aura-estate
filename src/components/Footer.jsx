import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-12 font-light">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 border-b border-gray-100">
          <div>
            <h4 className="text-xl font-serif text-aura-dark mb-6 font-medium">Navigation</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {[['/', 'Inicio'], ['/coleccion', 'Colección'], ['/filosofia', 'Filosofía'], ['/contacto', 'Contacto']].map(([to, label]) => (
                <li key={to}><Link to={to} className="hover:text-aura-dark transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif text-aura-dark mb-6 font-medium">Colecciones</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {['Villas', 'Áticos', 'Palacetes', 'Residencias'].map(c => (
                <li key={c}><Link to={`/coleccion?categoria=${c.toLowerCase()}`} className="hover:text-aura-dark transition-colors">{c}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif text-aura-dark mb-6 font-medium">Aura Collection</h4>
            <p className="text-sm text-gray-400 mb-6 font-light leading-relaxed">
              Curated silence delivered to your inbox.
            </p>
            <div className="flex items-center border-b border-gray-300 pb-2">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="bg-transparent border-none outline-none text-xs text-aura-dark tracking-widest w-full placeholder-gray-400 font-medium"
              />
              <button className="text-aura-dark hover:text-aura-gold transition-colors focus:outline-none ml-2">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="py-8 border-b border-gray-100">
          <p className="text-[11px] text-gray-400 font-light leading-relaxed max-w-4xl text-center mx-auto">
            Disclaimer: Aura Estate es un ejercicio de diseño y desarrollo web creado por <span className="font-medium text-gray-500">AnurDweb</span> para fines de portafolio profesional. Todas las propiedades, nombres y datos presentados son de carácter ficticio. Este sitio no representa a una entidad inmobiliaria real ni realiza transacciones comerciales.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-[10px] tracking-widest text-gray-400 font-semibold uppercase">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <img src="/icono.png" alt="Aura Estate" className="h-6 w-6 object-contain" />
            <span className="font-serif text-base text-aura-dark tracking-[0.2em] not-uppercase">AURA ESTATE</span>
          </div>
          <span>© {new Date().getFullYear()} Aura Estate. Todos los derechos reservados.</span>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-aura-dark transition-colors">Privacidad</a>
            <a href="#" className="hover:text-aura-dark transition-colors">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
