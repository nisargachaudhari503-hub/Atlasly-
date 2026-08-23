/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, LanguageCode } from '../utils/translation';
import { staticBlogs } from '../data/destinations';
import { BlogPost } from '../types';
import { BookOpen, Search, Clock, ArrowRight, Shield, Smile, X, Sparkles, CheckSquare, CloudSun, Snowflake, Zap } from 'lucide-react';

interface GuidesViewProps {
  lang: LanguageCode;
}

export default function GuidesView({ lang }: GuidesViewProps) {
  const t = translations[lang] || translations.en;

  // Search & category filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Blog Reader Modal State
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);

  // Climate Packing Selector State
  const [packingClimate, setPackingClimate] = useState<'tropical' | 'snow' | 'temperate'>('temperate');
  const [packingList, setPackingList] = useState<{ id: string; name: string; checked: boolean }[]>([
    { id: '1', name: 'Lightweight linen shirt', checked: false },
    { id: '2', name: 'Comfortable low-profile sneakers', checked: false },
    { id: '3', name: 'Universal travel adapter plugs', checked: false },
    { id: '4', name: 'Premium polarized sunglasses', checked: false }
  ]);

  const categories = ['All', 'Solo Travel', 'Budget Travel', 'Packing Guides'];

  // Dynamically change packing items based on selected climate
  const handleClimateChange = (climate: 'tropical' | 'snow' | 'temperate') => {
    setPackingClimate(climate);
    if (climate === 'tropical') {
      setPackingList([
        { id: 't1', name: 'Quick-dry swim shorts / swimsuits', checked: false },
        { id: 't2', name: 'Broad-spectrum mineral sunscreen SPF50', checked: false },
        { id: 't3', name: 'Mosquito repellent spray', checked: false },
        { id: 't4', name: 'Breathable linen shirts', checked: false },
        { id: 't5', name: 'Waterproof dry bag (10L)', checked: false }
      ]);
    } else if (climate === 'snow') {
      setPackingList([
        { id: 's1', name: 'Thermal base layers (Merino wool)', checked: false },
        { id: 's2', name: 'Wind & waterproof heavy jacket', checked: false },
        { id: 's3', name: 'Touchscreen gloves & warm beanie', checked: false },
        { id: 's4', name: 'Moisture-wicking wool socks', checked: false },
        { id: 's5', name: 'Lip balm with UV protection', checked: false }
      ]);
    } else {
      setPackingList([
        { id: 'tp1', name: 'Lightweight trench or denim jacket', checked: false },
        { id: 'tp2', name: 'Classic leather sneakers', checked: false },
        { id: 'tp3', name: 'Small crossbody travel bag', checked: false },
        { id: 'tp4', name: 'Reusable water bottle with filter', checked: false },
        { id: 'tp5', name: 'E-reader or travel journal notebook', checked: false }
      ]);
    }
  };

  // Filter Blog Posts
  const filteredBlogs = useMemo(() => {
    return staticBlogs.filter((blog) => {
      const matchSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCat = activeCategory === 'All' || blog.category === activeCategory;
      return matchSearch && matchCat;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 w-full flex flex-col gap-10">
      
      {/* Editorial Title Block */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Travel magazine</span>
        <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white mt-1">
          {t.expertGuides}
        </h2>
        <p className="text-xs text-gray-500 mt-1 max-w-lg dark:text-gray-400">
          Immerse yourself in editorial travel essays, local custom catalogs, and interactive weather packing planners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Side: Modern Magazine Feed */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Controls Search & Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 dark:border-gray-850">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-blue-600 border-blue-600 text-white dark:bg-blue-600'
                      : 'bg-white border-slate-200 text-slate-500 hover:border-blue-400 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Blogs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredBlogs.map((blog) => (
              <motion.article
                key={blog.id}
                layoutId={blog.id}
                onClick={() => setActiveBlog(blog)}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 rounded bg-slate-950/80 backdrop-blur-md px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
                    {blog.category}
                  </div>
                </div>

                <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5"><Clock className="h-3 w-3" />{blog.readTime}</span>
                    </div>
                    <h3 className="font-sans text-base font-bold text-slate-900 dark:text-white mt-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-tight">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-400 mt-2.5 line-clamp-2 font-semibold">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-850 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <span>By {blog.author}</span>
                    <span className="text-slate-950 dark:text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Read essay</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-20 font-bold text-gray-300 italic">No articles match your keywords.</div>
          )}

        </div>

        {/* Right Side: Interactive Climate Packing Tool */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors">
            
            <div className="flex items-center gap-2 mb-4 text-slate-900 dark:text-white border-b border-slate-100 pb-4 dark:border-slate-800/80">
              <BookOpen className="h-4.5 w-4.5 text-blue-600" />
              <span className="text-xs font-bold uppercase tracking-wide">Climate Packing Sandbox</span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold mb-4">
              Select your climate zone and check off must-have equipment curated for your flight bag.
            </p>

            {/* Climate Tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg dark:bg-gray-850 mb-6">
              <button
                onClick={() => handleClimateChange('temperate')}
                className={`rounded-md py-2 text-center text-[10px] font-bold uppercase transition-all cursor-pointer ${
                  packingClimate === 'temperate' ? 'bg-white text-slate-900 shadow dark:bg-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <CloudSun className="h-3.5 w-3.5 mx-auto mb-0.5" />
                Temperate
              </button>

              <button
                onClick={() => handleClimateChange('tropical')}
                className={`rounded-md py-2 text-center text-[10px] font-bold uppercase transition-all cursor-pointer ${
                  packingClimate === 'tropical' ? 'bg-white text-slate-900 shadow dark:bg-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Zap className="h-3.5 w-3.5 mx-auto mb-0.5 text-amber-500" />
                Tropical
              </button>

              <button
                onClick={() => handleClimateChange('snow')}
                className={`rounded-md py-2 text-center text-[10px] font-bold uppercase transition-all cursor-pointer ${
                  packingClimate === 'snow' ? 'bg-white text-slate-900 shadow dark:bg-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Snowflake className="h-3.5 w-3.5 mx-auto mb-0.5 text-sky-400" />
                Snow/Ice
              </button>
            </div>

            {/* Interactive Checks */}
            <div className="flex flex-col gap-3 font-semibold text-xs text-slate-750 dark:text-slate-300">
              {packingList.map((item) => (
                <label key={item.id} className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => {
                      setPackingList(packingList.map(p => p.id === item.id ? { ...p, checked: !p.checked } : p));
                    }}
                    className="mt-0.5 rounded text-blue-600 accent-blue-600 focus:ring-0"
                  />
                  <span className={item.checked ? 'line-through text-slate-300 dark:text-slate-600' : ''}>
                    {item.name}
                  </span>
                </label>
              ))}
            </div>

          </div>

        </div>

      </div>

      {/* Blog Detail modal overlay */}
      <AnimatePresence>
        {activeBlog && (
          <>
            <div className="fixed inset-0 z-45 bg-gray-950/40 backdrop-blur-sm" onClick={() => setActiveBlog(null)} />
            <motion.div
              layoutId={activeBlog.id}
              className="fixed top-0 right-0 z-50 h-full w-full sm:w-[580px] bg-white p-6 shadow-2xl overflow-y-auto dark:bg-gray-950"
            >
              {/* Photo header inside reading view */}
              <div className="relative h-64 -mx-6 -mt-6 mb-6">
                <img
                  src={activeBlog.image}
                  alt={activeBlog.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent" />
                
                <button
                  onClick={() => setActiveBlog(null)}
                  className="absolute top-6 right-6 flex h-9 w-9 items-center justify-center rounded-full bg-white/25 text-white hover:bg-white/45 backdrop-blur-md transition-colors font-bold"
                >
                  X
                </button>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-450">
                    {activeBlog.category}
                  </span>
                  <h3 className="font-sans text-xl font-bold tracking-tight mt-0.5">{activeBlog.title}</h3>
                </div>
              </div>

              {/* Author and metadata */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6 dark:border-gray-850 text-xs text-gray-400 font-bold uppercase">
                <span>By {activeBlog.author}</span>
                <span>{activeBlog.date} • {activeBlog.readTime}</span>
              </div>

              {/* Text content with gorgeous spacing */}
              <div className="font-serif text-sm leading-relaxed text-gray-700 dark:text-gray-300 space-y-4">
                {activeBlog.content.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-12 pt-6 border-t border-gray-100 dark:border-gray-850 flex items-center justify-center text-xs text-gray-400 font-bold uppercase tracking-widest">
                <span>End of guide</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
