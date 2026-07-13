import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PropertyCard from './PropertyCard';
import FilterSidebar from './FilterSidebar';

const propertiesList = [
  {
    id: 1,
    title: 'Villa Umbra',
    price: '4.2M €',
    location: 'La Moraleja, Madrid',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    beds: 5,
    baths: 6,
    size: '850',
    badge: 'EXCLUSIVO'
  },
  {
    id: 2,
    title: 'Ático Prisma',
    price: '2.8M €',
    location: 'El Viso, Madrid',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    beds: 3,
    baths: 3,
    size: '320',
    badge: null
  },
  {
    id: 3,
    title: 'Residencia Lúa',
    price: '6.5M €',
    location: 'Puerta de Hierro, Madrid',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    beds: 6,
    baths: 8,
    size: '1.200',
    badge: null
  },
  {
    id: 4,
    title: 'Palacete Castellana',
    price: '9.1M €',
    location: 'Salamanca, Madrid',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    beds: 8,
    baths: 10,
    size: '1.550',
    badge: 'DESTACADO'
  }
];

const PropertiesSection = ({ onSelectProperty }) => {
  return (
    <section id="propiedades" className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-off-white">
      {/* Results Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 pb-6 border-b border-gray-100">
        <div>
          <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">Resultados</span>
          <h2 className="text-3xl md:text-4xl font-serif text-aura-dark font-normal">
            12 Propiedades Disponibles
          </h2>
        </div>
        <div className="mt-4 md:mt-0 text-xs tracking-widest font-semibold text-aura-dark uppercase">
          Ordenar por: <span className="underline cursor-pointer hover:text-aura-gold transition-colors">Recientes</span>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <FilterSidebar />
        
        {/* Results List */}
        <div className="w-full lg:w-3/4 flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {propertiesList.map((prop) => (
              <PropertyCard 
                key={prop.id}
                title={prop.title}
                price={prop.price}
                location={prop.location}
                image={prop.image}
                beds={prop.beds}
                baths={prop.baths}
                size={prop.size}
                badge={prop.badge}
                onClick={() => onSelectProperty(prop)}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center space-x-6">
            <button className="p-3 border border-gray-200 hover:border-aura-dark transition-colors rounded-full text-aura-dark focus:outline-none">
              <ChevronLeft size={16} />
            </button>
            <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">
              1 / 03
            </span>
            <button className="p-3 border border-gray-200 hover:border-aura-dark transition-colors rounded-full text-aura-dark focus:outline-none">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;
