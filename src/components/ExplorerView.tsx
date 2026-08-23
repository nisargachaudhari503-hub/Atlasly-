/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Destination } from '../types';
import { translations, LanguageCode } from '../utils/translation';
import {
  Filter, Star, Globe, DollarSign, Compass, CloudSun, Briefcase, ShieldAlert,
  ArrowRight, Landmark, Utensils, HelpCircle, MapPin, Eye, Camera, Check, Heart
} from 'lucide-react';

interface ExplorerViewProps {
  lang: LanguageCode;
  destinations: Destination[];
  onSelectDestination: (dest: Destination) => void;
  onStartPlanningWithDest: (destName: string) => void;
  onToggleWishlist: (destId: string) => void;
  wishlistIds: string[];
}

export default function ExplorerView({
  lang,
  destinations,
  onSelectDestination,
  onStartPlanningWithDest,
  onToggleWishlist,
  wishlistIds,
}: ExplorerViewProps) {
  const t = translations[lang] || translations.en;

  // Filters State
  const [selectedContinent, setSelectedContinent] = useState<string>('All');
  const [selectedBudget, setSelectedBudget] = useState<string>('All');
  const [selectedWeather, setSelectedWeather] = useState<string>('All');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  // Detail Drawer State
  const [activeDest, setActiveDest] = useState<Destination | null>(null);

  // Filter Categories
  const continents = ['All', 'Asia', 'Europe', 'Africa', 'North America', 'Middle East', 'Oceania'];
  const budgets = ['All', 'Budget', 'Moderate', 'Luxury'];
  const weathers = ['All', 'Beach', 'Mountains', 'Snow', 'Islands', 'City'];
  const tags = ['All', 'Solo Friendly', 'Family Friendly', 'Foodie', 'Adventure'];

  // Filter Logic
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchContinent = selectedContinent === 'All' || dest.continent === selectedContinent;
      const matchBudget = selectedBudget === 'All' || dest.budgetLevel === selectedBudget;
      const matchWeather = selectedWeather === 'All' || dest.weatherCategory === selectedWeather;
      
      let matchTag = true;
      if (selectedTag === 'Solo Friendly') {
        matchTag = ['kyoto-japan', 'bali-indonesia', 'reykjavik-iceland', 'barcelona-spain', 'nyc-usa', 'goa-india'].includes(dest.id);
      } else if (selectedTag === 'Family Friendly') {
        matchTag = ['paris-france', 'cape-town-south-africa', 'amalfi-coast-italy', 'dubai-uae', 'sydney-australia', 'jammu-kashmir-india'].includes(dest.id);
      } else if (selectedTag === 'Foodie') {
        matchTag = ['kyoto-japan', 'paris-france', 'bali-indonesia', 'nyc-usa', 'barcelona-spain', 'jammu-kashmir-india', 'goa-india'].includes(dest.id);
      } else if (selectedTag === 'Adventure') {
        matchTag = ['reykjavik-iceland', 'cape-town-south-africa', 'bali-indonesia', 'jammu-kashmir-india', 'sydney-australia', 'dubai-uae', 'goa-india'].includes(dest.id);
      }

      return matchContinent && matchBudget && matchWeather && matchTag;
    });
  }, [destinations, selectedContinent, selectedBudget, selectedWeather, selectedTag]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 w-full flex flex-col">
      
      {/* Title Header */}
      <div className="mb-8">
        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Curated Explorer</span>
        <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white mt-1">
          {t.exploreDestinations}
        </h2>
        <p className="text-xs text-stone-600 mt-1 max-w-lg dark:text-stone-400">
          Discover handpicked destinations across the globe, tailored by luxury standards, safety profiles, and cultural authenticity.
        </p>
      </div>

      {/* Modern Filter Bento Panel */}
      <div className="rounded-2xl border border-[#ded6c5] bg-[#ede7da] p-5 mb-10 dark:border-stone-800 dark:bg-stone-900 flex flex-col gap-4 shadow-sm transition-colors">
        <div className="flex items-center gap-2 text-stone-900 dark:text-white">
          <Filter className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span className="text-xs font-bold uppercase tracking-wide">Refine Destinations</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {/* Continent */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400">Continent</label>
            <select
              value={selectedContinent}
              onChange={(e) => setSelectedContinent(e.target.value)}
              className="w-full rounded-xl border border-[#d6cdba] bg-[#fcfbf7] px-3 py-2 text-xs font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-stone-800 dark:bg-stone-950 dark:text-white cursor-pointer"
            >
              {continents.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Budget */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400">Budget Level</label>
            <select
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className="w-full rounded-xl border border-[#d6cdba] bg-[#fcfbf7] px-3 py-2 text-xs font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-stone-800 dark:bg-stone-950 dark:text-white cursor-pointer"
            >
              {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          {/* Climate */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400">Vibe &amp; Climate</label>
            <select
              value={selectedWeather}
              onChange={(e) => setSelectedWeather(e.target.value)}
              className="w-full rounded-xl border border-[#d6cdba] bg-[#fcfbf7] px-3 py-2 text-xs font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-stone-800 dark:bg-stone-950 dark:text-white cursor-pointer"
            >
              {weathers.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>

          {/* Quick Tags */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400">Style Profile</label>
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="w-full rounded-xl border border-[#d6cdba] bg-[#fcfbf7] px-3 py-2 text-xs font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-stone-800 dark:bg-stone-950 dark:text-white cursor-pointer"
            >
              {tags.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Results */}
      {filteredDestinations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Compass className="h-12 w-12 text-stone-400 dark:text-stone-600 animate-bounce mb-4" />
          <p className="text-sm font-semibold text-stone-800 dark:text-stone-200">{t.searchNoResults}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredDestinations.map((dest, idx) => {
            const isWishlisted = wishlistIds.includes(dest.id);
            return (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#e4ddd0] bg-[#fcfbf7] shadow-sm hover:shadow-lg transition-all duration-300 dark:border-stone-800 dark:bg-stone-900"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/50 to-transparent" />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-stone-950 dark:bg-stone-900/90 dark:text-white">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span>{dest.rating}</span>
                  </div>

                  {/* Bookmark Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(dest.id);
                    }}
                    className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-md hover:bg-white text-stone-700 hover:text-rose-500 transition-colors shadow-sm dark:bg-stone-900/90 dark:text-white cursor-pointer"
                  >
                    <Heart className={`h-4.5 w-4.5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-stone-200">
                      <MapPin className="h-3.5 w-3.5 text-stone-300" />
                      <span>{dest.city}, {dest.country}</span>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-sans text-base font-bold text-gray-900 dark:text-white">
                      {dest.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-gray-400 font-medium">
                      {dest.tagline}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-gray-400 line-clamp-3">
                      {dest.overview}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between dark:border-gray-800 text-[10px] font-bold">
                    <span className="rounded bg-gray-100 px-2 py-1 text-gray-600 dark:bg-gray-800 dark:text-gray-400 uppercase tracking-wider">
                      {dest.budgetLevel}
                    </span>
                    <button
                      onClick={() => {
                        setActiveDest(dest);
                        onSelectDestination(dest);
                      }}
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-1.5 transition-colors font-bold uppercase tracking-wider"
                    >
                      <span>Explore Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Immersive Detail Drawer Component */}
      <AnimatePresence>
        {activeDest && (
          <>
            {/* Backdrop cover */}
            <div 
              className="fixed inset-0 z-45 bg-gray-950/40 backdrop-blur-sm"
              onClick={() => setActiveDest(null)}
            />
            
            {/* Side Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 h-full w-full sm:w-[580px] bg-[#fcfbf7] border-l border-[#ded6c5] shadow-2xl overflow-y-auto p-6 dark:bg-stone-950 dark:border-stone-800 transition-colors"
            >
              {/* Image banner inside drawer */}
              <div className="relative h-64 -mx-6 -mt-6 mb-6">
                <img
                  src={activeDest.image}
                  alt={activeDest.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/30 to-transparent" />
                
                {/* Close Button */}
                <button
                  onClick={() => setActiveDest(null)}
                  className="absolute top-6 right-6 flex h-9 w-9 items-center justify-center rounded-full bg-white/25 border border-white/25 text-white hover:bg-white/45 backdrop-blur-md transition-colors font-bold"
                >
                  X
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    {activeDest.continent} • {activeDest.weatherCategory}
                  </span>
                  <h3 className="font-sans text-2xl font-bold tracking-tight mt-0.5">{activeDest.name}</h3>
                  <p className="text-xs text-gray-300 mt-1 font-semibold">{activeDest.tagline}</p>
                </div>
              </div>

              {/* Action planner integration */}
              <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 mb-6 flex items-center justify-between dark:border-blue-950 dark:bg-blue-950/20">
                <div>
                  <h4 className="text-xs font-bold tracking-tight text-blue-900 dark:text-blue-100">Generate custom plan with AI?</h4>
                  <p className="text-[10px] text-blue-700 dark:text-blue-300 font-semibold mt-0.5">Use as seed destination in planner</p>
                </div>
                <button
                  onClick={() => {
                    onStartPlanningWithDest(activeDest.name);
                    setActiveDest(null);
                  }}
                  className="flex items-center gap-1.5 rounded-xl bg-blue-600 text-white px-4 py-2 text-[10px] font-bold hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <span>Build Route</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Scrollable details */}
              <div className="flex flex-col gap-6 font-sans text-xs">
                
                {/* Overview */}
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-gray-400 mb-2">Overview</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-semibold">
                    {activeDest.overview}
                  </p>
                </div>

                {/* Quick Stats Bento */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-3 dark:border-gray-800 dark:bg-gray-900/30">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-bold mb-1">
                      <CloudSun className="h-4 w-4" />
                      <span>Best Time & Climate</span>
                    </div>
                    <p className="text-gray-500 leading-relaxed dark:text-gray-400 font-medium">{activeDest.bestTimeToVisit}. {activeDest.climate}</p>
                  </div>

                  <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-3 dark:border-gray-800 dark:bg-gray-900/30">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-bold mb-1">
                      <Globe className="h-4 w-4" />
                      <span>Language & Currency</span>
                    </div>
                    <p className="text-gray-500 leading-relaxed dark:text-gray-400 font-medium">Spoken: {activeDest.language}. Currency: {activeDest.currency}</p>
                  </div>

                  <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-3 dark:border-gray-800 dark:bg-gray-900/30">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-bold mb-1">
                      <Briefcase className="h-4 w-4" />
                      <span>Visa Rules</span>
                    </div>
                    <p className="text-gray-500 leading-relaxed dark:text-gray-400 font-medium">{activeDest.visaRequirements}</p>
                  </div>

                  <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-3 dark:border-gray-800 dark:bg-gray-900/30">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-bold mb-1">
                      <ShieldAlert className="h-4 w-4" />
                      <span>Safety Profile</span>
                    </div>
                    <p className="text-gray-500 leading-relaxed dark:text-gray-400 font-medium">{activeDest.safetyInfo}</p>
                  </div>
                </div>

                {/* Cultural rules & warnings */}
                <div className="border-t border-gray-100 pt-5 dark:border-gray-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span>Cultural Etiquette</span>
                    </h5>
                    <p className="text-gray-500 leading-relaxed dark:text-gray-400 font-semibold">{activeDest.culturalEtiquette}</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-1.5">
                      <ShieldAlert className="h-4 w-4 text-amber-500" />
                      <span>Things to Avoid</span>
                    </h5>
                    <p className="text-gray-500 leading-relaxed dark:text-gray-400 font-semibold">{activeDest.thingsToAvoid}</p>
                  </div>
                </div>

                {/* Food Guide */}
                <div className="border-t border-gray-100 pt-5 dark:border-gray-800">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
                    <Utensils className="h-4 w-4 text-gray-500" />
                    <span>Famous Gastronomy</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeDest.famousFoods.map((f, i) => (
                      <span key={i} className="rounded-full bg-gray-50 border border-gray-100 px-3 py-1.5 text-[11px] font-bold text-gray-700 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-300">
                        {f}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-gray-500 leading-relaxed dark:text-gray-400 font-medium">
                    <strong className="text-gray-800 dark:text-gray-200 font-bold">Street Food Guide:</strong> {activeDest.streetFoodGuide}
                  </p>
                </div>

                {/* Hidden Gems & Tourist Traps */}
                <div className="border-t border-gray-100 pt-5 dark:border-gray-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-1.5">
                      <Landmark className="h-4 w-4 text-blue-500" />
                      <span>Hidden Gems</span>
                    </h5>
                    <ul className="list-disc list-inside space-y-1.5 text-gray-500 dark:text-gray-400 font-medium">
                      {activeDest.hiddenGems.map((g, i) => <li key={i}>{g}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-1.5">
                      <ShieldAlert className="h-4 w-4 text-rose-500" />
                      <span>Tourist Traps to Avoid</span>
                    </h5>
                    <ul className="list-disc list-inside space-y-1.5 text-gray-500 dark:text-gray-400 font-medium">
                      {activeDest.touristTraps.map((g, i) => <li key={i}>{g}</li>)}
                    </ul>
                  </div>
                </div>

                {/* Hot spots (Sunset & Photography) */}
                <div className="border-t border-gray-100 pt-5 dark:border-gray-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-1.5">
                      <Camera className="h-4 w-4 text-teal-500" />
                      <span>Photography Spots</span>
                    </h5>
                    <ul className="list-disc list-inside space-y-1.5 text-gray-500 dark:text-gray-400 font-medium">
                      {activeDest.photographySpots.map((g, i) => <li key={i}>{g}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-1.5">
                      <CloudSun className="h-4 w-4 text-amber-500" />
                      <span>Sunset Spots</span>
                    </h5>
                    <ul className="list-disc list-inside space-y-1.5 text-gray-500 dark:text-gray-400 font-medium">
                      {activeDest.sunsetSpots.map((g, i) => <li key={i}>{g}</li>)}
                    </ul>
                  </div>
                </div>

                {/* Practical Local info (Emergency Contacts, Internet) */}
                <div className="border-t border-gray-100 pt-5 dark:border-gray-800">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-gray-400 mb-2">Practical Logistics</h4>
                  <div className="grid grid-cols-2 gap-4 text-[11px] font-semibold text-gray-500 dark:text-gray-400 leading-relaxed">
                    <div>
                      <strong>Local Transit:</strong> {activeDest.localTransport}
                    </div>
                    <div>
                      <strong>Airport Access:</strong> {activeDest.airportInfo}
                    </div>
                    <div>
                      <strong>SIM & Internet:</strong> {activeDest.internetAvailability}
                    </div>
                    <div>
                      <strong>Emergency Numbers:</strong> {activeDest.emergencyContacts}
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
