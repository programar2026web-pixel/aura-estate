import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import FilterSidebar from '../components/FilterSidebar';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { properties } from '../data';

const ITEMS_PER_PAGE = 6;

const Collection = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [maxPrice, setMaxPrice] = useState(12000000);
  const [selectedDistricts, setSelectedDistricts] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [page, setPage] = useState(1);

  const searchQuery = searchParams.get('q') || '';
  const categoryParam = searchParams.get('categoria') || '';

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchesPrice = p.price <= maxPrice;
      const matchesDistrict = selectedDistricts.length === 0 || selectedDistricts.includes(p.district);
      const matchesAmenity = selectedAmenities.length === 0 || selectedAmenities.every((a) => p.amenities.includes(a));
      const matchesSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !categoryParam || p.category === categoryParam;
      return matchesPrice && matchesDistrict && matchesAmenity && matchesSearch && matchesCategory;
    });
  }, [maxPrice, selectedDistricts, selectedAmenities, searchQuery, categoryParam]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleFilterChange = ({ maxPrice: mp, districts, amenities }) => {
    setMaxPrice(mp);
    setSelectedDistricts(districts);
    setSelectedAmenities(amenities);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-off-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 pb-6 border-b border-gray-100">
          <div>
            <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-1">Colección Privada</span>
            <h1 className="text-3xl md:text-4xl font-serif text-aura-dark font-normal">
              {filtered.length} {filtered.length === 1 ? 'Propiedad' : 'Propiedades'}{searchQuery ? ` para "${searchQuery}"` : ' Disponibles'}
            </h1>
          </div>
          <div className="mt-4 md:mt-0 text-xs tracking-widest font-semibold text-aura-dark uppercase">
            Ordenar por: <span className="underline cursor-pointer hover:text-aura-gold transition-colors">Precio</span>
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex flex-col lg:flex-row gap-12">
          <FilterSidebar onFilterChange={handleFilterChange} />

          <div className="w-full lg:w-3/4 flex flex-col justify-between">
            {paginated.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <span className="text-5xl mb-4">🏡</span>
                <h2 className="text-2xl font-serif text-aura-dark mb-2">Sin resultados</h2>
                <p className="text-gray-400 text-sm font-light">Ajusta los filtros para encontrar tu residencia ideal.</p>
              </div>
            ) : (
              <>
                <motion.div
                  key={page}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
                >
                  {paginated.map((prop) => (
                    <PropertyCard
                      key={prop.id}
                      {...prop}
                      onClick={() => navigate(`/propiedad/${prop.id}`)}
                    />
                  ))}
                </motion.div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center space-x-6">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="p-3 border border-gray-200 hover:border-aura-dark transition-colors rounded-full text-aura-dark disabled:opacity-30 focus:outline-none"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">
                      {page} / {totalPages}
                    </span>
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="p-3 border border-gray-200 hover:border-aura-dark transition-colors rounded-full text-aura-dark disabled:opacity-30 focus:outline-none"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
