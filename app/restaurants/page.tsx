'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, MapPin, SlidersHorizontal, ChevronDown, Star, X } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RestaurantCard from '@/components/restaurant/RestaurantCard';
import { restaurants } from '@/lib/mock-data';

const cuisines = ['All', 'Italian', 'French', 'Japanese', 'Indian', 'American', 'Mexican', 'Chinese', 'Seafood'];
const prices = ['All', '$', '$$', '$$$', '$$$$'];
const sortOptions = ['Recommended', 'Rating', 'Deposit: Low to High', 'Most Booked'];

export default function RestaurantsPage() {
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [selectedSort, setSelectedSort] = useState('Recommended');
  const [minRating, setMinRating] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = restaurants.filter((r) => {
    const matchesCuisine = selectedCuisine === 'All' || r.cuisine === selectedCuisine;
    const matchesPrice = selectedPrice === 'All' || r.priceRange === selectedPrice;
    const matchesRating = r.rating >= minRating;
    const matchesSearch =
      !searchQuery ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.neighborhood.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCuisine && matchesPrice && matchesRating && matchesSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (selectedSort === 'Rating') return b.rating - a.rating;
    if (selectedSort === 'Deposit: Low to High') return a.depositPerPerson - b.depositPerPerson;
    if (selectedSort === 'Most Booked') return b.bookedPercent - a.bookedPercent;
    return 0;
  });

  return (
    <div className="min-h-screen bg-primary-900">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-8 border-b border-white/08">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl font-bold mb-2">
                Restaurants in <span className="gradient-text">New York</span>
              </h1>
              <p className="text-white/50 flex items-center gap-1.5">
                <MapPin size={14} />
                <span>{sorted.length} restaurants with smart-contract deposits</span>
              </p>
            </div>

            {/* Search */}
            <div className="flex gap-3">
              <div className="flex items-center gap-2 glass rounded-xl px-4 py-2.5 min-w-[240px]">
                <Search size={16} className="text-white/40" />
                <input
                  className="bg-transparent text-white placeholder-white/40 text-sm flex-1 outline-none"
                  placeholder="Search restaurants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')}>
                    <X size={14} className="text-white/40 hover:text-white transition-colors" />
                  </button>
                )}
              </div>
              <button
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm transition-all ${showFilters ? 'border-accent-500/50 bg-accent-500/10 text-accent-500' : 'glass text-white/70 hover:text-white'}`}
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>
            </div>
          </div>

          {/* Filters Row */}
          {showFilters && (
            <div className="mt-6 animate-slide-up">
              <div className="flex flex-wrap gap-6 items-start">
                {/* Cuisine */}
                <div>
                  <div className="text-xs text-white/40 uppercase tracking-widest mb-2">Cuisine</div>
                  <div className="flex flex-wrap gap-2">
                    {cuisines.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedCuisine(c)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          selectedCuisine === c
                            ? 'gradient-primary text-white'
                            : 'glass text-white/60 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <div className="text-xs text-white/40 uppercase tracking-widest mb-2">Price Range</div>
                  <div className="flex gap-2">
                    {prices.map((p) => (
                      <button
                        key={p}
                        onClick={() => setSelectedPrice(p)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          selectedPrice === p
                            ? 'gradient-primary text-white'
                            : 'glass text-white/60 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Min Rating */}
                <div>
                  <div className="text-xs text-white/40 uppercase tracking-widest mb-2">Min Rating</div>
                  <div className="flex gap-2">
                    {[0, 4, 4.5, 4.8].map((r) => (
                      <button
                        key={r}
                        onClick={() => setMinRating(r)}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          minRating === r
                            ? 'gradient-primary text-white'
                            : 'glass text-white/60 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {r === 0 ? 'Any' : (<><Star size={12} className="fill-warning text-warning" />{r}+</>)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cuisine Pills (always visible) */}
          {!showFilters && (
            <div className="flex gap-2 mt-5 overflow-x-auto pb-1 scrollbar-hide">
              {cuisines.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCuisine(c)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCuisine === c
                      ? 'gradient-primary text-white shadow-lg'
                      : 'glass text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sort + Results */}
      <div className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-white/50">
            Showing <span className="text-white font-semibold">{sorted.length}</span> restaurants
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/40">Sort:</span>
            <div className="relative">
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="glass text-sm text-white py-2 px-3 pr-8 rounded-xl outline-none appearance-none cursor-pointer bg-transparent"
              >
                {sortOptions.map((o) => (
                  <option key={o} value={o} className="bg-primary-800 text-white">{o}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </div>
          </div>
        </div>

        {sorted.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold mb-2">No restaurants found</h3>
            <p className="text-white/50 mb-6">Try adjusting your filters</p>
            <button
              className="btn-secondary"
              onClick={() => { setSelectedCuisine('All'); setSelectedPrice('All'); setMinRating(0); setSearchQuery(''); }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sorted.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
