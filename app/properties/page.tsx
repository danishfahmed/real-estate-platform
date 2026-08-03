'use client';

import React, { useState, useEffect } from 'react';

interface Property {
  id: string;
  purpose: string;
  category: string;
  subType: string;
  city: string;
  location: string;
  areaSize: number;
  areaUnit: string;
  price: number;
  title: string;
  description: string;
  images: string;
}

export default function InvestorSearchPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedPurpose, setSelectedPurpose] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    async function fetchProperties() {
      try {
        const res = await fetch('/api/properties');
        if (res.ok) {
          const data = await res.json();
          setProperties(data);
        }
      } catch (err) {
        console.error('Failed to load properties:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProperties();
  }, []);

  // Filter properties in real time
  const filteredProperties = properties.filter((p) => {
    const matchesCity = selectedCity ? p.city.toLowerCase() === selectedCity.toLowerCase() : true;
    const matchesPurpose = selectedPurpose ? p.purpose === selectedPurpose : true;
    const matchesPrice = maxPrice ? p.price <= parseFloat(maxPrice) : true;
    return matchesCity && matchesPurpose && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Find Properties for Investment</h1>
        <p className="text-slate-600 mt-1">Browse verified broker listings across Pakistan</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">City</label>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full border p-2.5 rounded-lg bg-slate-50 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">All Cities</option>
            <option value="Karachi">Karachi</option>
            <option value="Lahore">Lahore</option>
            <option value="Islamabad">Islamabad</option>
            <option value="Rawalpindi">Rawalpindi</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Purpose</label>
          <select
            value={selectedPurpose}
            onChange={(e) => setSelectedPurpose(e.target.value)}
            className="w-full border p-2.5 rounded-lg bg-slate-50 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">All Purposes</option>
            <option value="FOR_SALE">For Sale</option>
            <option value="FOR_RENT">For Rent</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Max Budget (PKR)</label>
          <input
            type="number"
            placeholder="e.g. 50000000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full border p-2.5 rounded-lg bg-slate-50 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={() => {
              setSelectedCity('');
              setSelectedPurpose('');
              setMaxPrice('');
            }}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-all"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Property Cards */}
      {loading ? (
        <p className="text-slate-500 text-center py-12">Loading properties...</p>
      ) : filteredProperties.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-500">No properties match your filter criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProperties.map((p) => {
            const imagesArray: string[] = JSON.parse(p.images || '[]');
            return (
              <div key={p.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-48 bg-slate-100 relative">
                  {imagesArray[0] ? (
                    <img src={imagesArray[0]} alt={p.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-400 text-sm">No Photo</div>
                  )}
                  <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-xs font-semibold px-2.5 py-1 rounded">
                    {p.purpose === 'FOR_SALE' ? 'For Sale' : 'For Rent'}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                    {p.subType} • {p.city}
                  </p>
                  <h3 className="font-bold text-slate-900 text-lg mt-1 line-clamp-1">{p.title}</h3>
                  <p className="text-slate-500 text-sm mt-0.5">{p.location}</p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-xl font-bold text-slate-900">PKR {p.price.toLocaleString()}</span>
                    <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded">
                      {p.areaSize} {p.areaUnit}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}