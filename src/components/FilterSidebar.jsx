import React, { useState } from 'react';
import { DISTRICTS, AMENITIES } from '../data';

const FilterSidebar = ({ onFilterChange }) => {
  const [price, setPrice] = useState(12000000);
  const [selectedDistricts, setSelectedDistricts] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const formatPrice = (val) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M €`;
    return `${val / 1000}k €`;
  };

  const toggleDistrict = (d) => {
    const next = selectedDistricts.includes(d)
      ? selectedDistricts.filter(x => x !== d)
      : [...selectedDistricts, d];
    setSelectedDistricts(next);
    onFilterChange?.({ maxPrice: price, districts: next, amenities: selectedAmenities });
  };

  const toggleAmenity = (a) => {
    const next = selectedAmenities.includes(a)
      ? selectedAmenities.filter(x => x !== a)
      : [...selectedAmenities, a];
    setSelectedAmenities(next);
    onFilterChange?.({ maxPrice: price, districts: selectedDistricts, amenities: next });
  };

  const handlePriceChange = (e) => {
    const val = Number(e.target.value);
    setPrice(val);
    onFilterChange?.({ maxPrice: val, districts: selectedDistricts, amenities: selectedAmenities });
  };

  const handleReset = () => {
    setPrice(12000000);
    setSelectedDistricts([]);
    setSelectedAmenities([]);
    onFilterChange?.({ maxPrice: 12000000, districts: [], amenities: [] });
  };

  return (
    <aside className="w-full lg:w-1/4 bg-white p-8 border border-gray-100 shadow-sm rounded-[2px] h-fit">
      <div className="mb-8 border-b border-gray-100 pb-4 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-serif font-normal text-aura-dark">Filtros</h2>
          <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase">Refina tu búsqueda</span>
        </div>
        <button onClick={handleReset} className="text-[10px] tracking-widest text-gray-400 hover:text-aura-dark transition-colors uppercase font-semibold focus:outline-none">
          Limpiar
        </button>
      </div>

      <div className="space-y-8">
        {/* Price Range */}
        <div>
          <label className="block text-[11px] font-semibold text-aura-dark uppercase tracking-widest mb-4">Precio Máximo</label>
          <input
            type="range"
            min="500000"
            max="12000000"
            step="100000"
            value={price}
            onChange={handlePriceChange}
            className="w-full h-[2px] bg-gray-200 appearance-none cursor-pointer accent-aura-gold focus:outline-none mb-2"
          />
          <div className="flex justify-between text-xs text-gray-400 font-light">
            <span>500k €</span>
            <span className="font-semibold text-aura-gold">{formatPrice(price)}</span>
            <span>12M €</span>
          </div>
        </div>

        {/* Districts */}
        <div>
          <label className="block text-[11px] font-semibold text-aura-dark uppercase tracking-widest mb-3">Distrito</label>
          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
            {DISTRICTS.map((d) => (
              <label key={d} className="flex items-center space-x-3 cursor-pointer group text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={selectedDistricts.includes(d)}
                  onChange={() => toggleDistrict(d)}
                  className="w-4 h-4 rounded-[2px] border-gray-300 text-aura-gold focus:ring-aura-gold focus:ring-offset-0 cursor-pointer"
                />
                <span className="group-hover:text-aura-dark transition-colors font-light">{d}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <label className="block text-[11px] font-semibold text-aura-dark uppercase tracking-widest mb-4">Comodidades</label>
          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
            {AMENITIES.map((a) => (
              <label key={a} className="flex items-center space-x-3 cursor-pointer group text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(a)}
                  onChange={() => toggleAmenity(a)}
                  className="w-4 h-4 rounded-[2px] border-gray-300 text-aura-gold focus:ring-aura-gold focus:ring-offset-0 cursor-pointer"
                />
                <span className="group-hover:text-aura-dark transition-colors font-light">{a}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
