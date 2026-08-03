'use client';

import React, { useState } from 'react';

type Purpose = 'FOR_SALE' | 'FOR_RENT';
type Category = 'RESIDENTIAL' | 'COMMERCIAL' | 'PLOT';
type AreaUnit = 'Sq. Yd' | 'Marla' | 'Kanal' | 'Sq. Ft';

const PROPERTY_TYPES: Record<Category, string[]> = {
  RESIDENTIAL: ['House', 'Flat / Apartment', 'Upper Portion', 'Lower Portion', 'Farm House', 'Penthouse'],
  COMMERCIAL: ['Office', 'Shop', 'Warehouse', 'Building', 'Showroom'],
  PLOT: ['Residential Plot', 'Commercial Plot', 'Agricultural Land', 'Industrial Land'],
};

const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Hyderabad', 'Multan', 'Faisalabad'];

export default function AddPropertyPage() {
  // Form State
  const [purpose, setPurpose] = useState<Purpose>('FOR_SALE');
  const [category, setCategory] = useState<Category>('RESIDENTIAL');
  const [subType, setSubType] = useState<string>('House');
  const [city, setCity] = useState<string>('Karachi');
  const [location, setLocation] = useState<string>('');
  const [areaSize, setAreaSize] = useState<string>('');
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('Sq. Yd');
  const [price, setPrice] = useState<string>('');
  const [bedrooms, setBedrooms] = useState<number | null>(3);
  const [bathrooms, setBathrooms] = useState<number | null>(3);
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Convert raw price string to readable Pakistani currency format
  const formatPriceInWords = (numStr: string) => {
    const val = parseFloat(numStr);
    if (isNaN(val) || val <= 0) return '';
    if (val >= 10000000) return `PKR ${(val / 10000000).toFixed(2)} Crore`;
    if (val >= 100000) return `PKR ${(val / 100000).toFixed(2)} Lakh`;
    if (val >= 1000) return `PKR ${(val / 1000).toFixed(1)} Thousand`;
    return `PKR ${val.toLocaleString()}`;
  };

  // Handle image upload and preview generation
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImages((prev) => [...prev, ...filesArray]);

      const newPreviews = filesArray.map((file) => URL.createObjectURL(file));
      setImagePreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('purpose', purpose);
    formData.append('category', category);
    formData.append('subType', subType);
    formData.append('city', city);
    formData.append('location', location);
    formData.append('areaSize', areaSize);
    formData.append('areaUnit', areaUnit);
    formData.append('price', price);
    if (bedrooms) formData.append('bedrooms', bedrooms.toString());
    if (bathrooms) formData.append('bathrooms', bathrooms.toString());
    formData.append('title', title);
    formData.append('description', description);

    images.forEach((file) => formData.append('images', file));

    try {
      const response = await fetch('/api/properties', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        alert('Property listed successfully!');
        // Redirect or reset form
      } else {
        alert('Failed to list property. Check your connection or login status.');
      }
    } catch (error) {
      console.error('Error submitting property:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Add New Property</h1>
          <p className="text-slate-600 mt-1">Fill in the details below to publish your property listing.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Purpose & Property Type */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-3">1. Purpose & Category</h2>
            
            {/* Purpose Toggle */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Purpose</label>
              <div className="grid grid-cols-2 gap-4 max-w-xs">
                <button
                  type="button"
                  onClick={() => setPurpose('FOR_SALE')}
                  className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    purpose === 'FOR_SALE'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  For Sale
                </button>
                <button
                  type="button"
                  onClick={() => setPurpose('FOR_RENT')}
                  className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    purpose === 'FOR_RENT'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  For Rent
                </button>
              </div>
            </div>

            {/* Category Pills */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Property Category</label>
              <div className="flex gap-3">
                {(['RESIDENTIAL', 'COMMERCIAL', 'PLOT'] as Category[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setSubType(PROPERTY_TYPES[cat][0]);
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      category === cat
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat.charAt(0) + cat.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Property Sub-Types Grid */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Property Type</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PROPERTY_TYPES[category].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSubType(type)}
                    className={`p-3 text-left border rounded-lg text-sm font-medium transition-all ${
                      subType === type
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Location Details */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-3">2. Location</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Locality / Area Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DHA Phase 6, Gulshan-e-Iqbal, Bahria Town"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Price & Area Size */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-3">3. Price & Area</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Area Size */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Area Size</label>
                <div className="flex">
                  <input
                    type="number"
                    required
                    placeholder="e.g. 240"
                    value={areaSize}
                    onChange={(e) => setAreaSize(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-l-lg text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  />
                  <select
                    value={areaUnit}
                    onChange={(e) => setAreaUnit(e.target.value as AreaUnit)}
                    className="px-4 py-2.5 bg-slate-100 border border-l-0 border-slate-300 rounded-r-lg text-slate-700 font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    <option value="Sq. Yd">Sq. Yd</option>
                    <option value="Marla">Marla</option>
                    <option value="Kanal">Kanal</option>
                    <option value="Sq. Ft">Sq. Ft</option>
                  </select>
                </div>
              </div>

              {/* Price / Demand */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {purpose === 'FOR_SALE' ? 'Total Price Demand (PKR)' : 'Monthly Rent (PKR)'}
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 35000000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
                {price && (
                  <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                    {formatPriceInWords(price)}
                  </p>
                )}
              </div>
            </div>

            {/* Bedrooms & Bathrooms (Hide for Plot category) */}
            {category !== 'PLOT' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Bedrooms</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setBedrooms(num)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${
                          bedrooms === num
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {num}+
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Bathrooms</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setBathrooms(num)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${
                          bathrooms === num
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {num}+
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Title & Description */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-3">4. Property Details</h2>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Listing Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Brand New 240 Sq. Yd Luxury House For Sale in DHA Phase 6"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
              <textarea
                rows={4}
                placeholder="Describe key features, nearby amenities (schools, parks, mosques), flooring, fixtures, etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none"
              />
            </div>
          </div>

          {/* Section 5: Photos */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-3">5. Upload Property Photos</h2>

            <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-emerald-500 transition-colors">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center">
                <svg className="w-10 h-10 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">Click to upload photos</span>
                <span className="text-xs text-slate-500 mt-1">PNG, JPG, or WEBP (Max 10MB each)</span>
              </label>
            </div>

            {/* Image Previews */}
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2">
                {imagePreviews.map((preview, idx) => (
                  <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-slate-200">
                    <img src={preview} alt={`Upload ${idx}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white text-base font-semibold rounded-xl shadow-md transition-all disabled:bg-slate-400"
            >
              {isSubmitting ? 'Publishing Property...' : 'Submit & Publish Property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}