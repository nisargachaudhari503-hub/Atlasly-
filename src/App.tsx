/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ExplorerView from './components/ExplorerView';
import PlannerView from './components/PlannerView';
import BudgetView from './components/BudgetView';
import MapView from './components/MapView';
import GuidesView from './components/GuidesView';
import DashboardView from './components/DashboardView';
import Chatbot from './components/Chatbot';
import { LanguageCode } from './utils/translation';
import { Destination, Trip } from './types';
import { curatedDestinations } from './data/destinations';

export default function App() {
  // Page Tab state
  const [activeTab, setActiveTab] = useState<'home' | 'explorer' | 'planner' | 'budget' | 'maps' | 'guides' | 'dashboard'>('home');
  
  // Language state
  const [lang, setLang] = useState<LanguageCode>('en');

  // Dark/Light Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Local Storage Synchronized state
  const [savedTrips, setSavedTrips] = useState<Trip[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  
  // Interactive seed pass
  const [plannerSeed, setPlannerSeed] = useState<string>('');

  // 1. Initialize local states
  useEffect(() => {
    try {
      const storedTrips = localStorage.getItem('atlasly_saved_trips');
      if (storedTrips) {
        setSavedTrips(JSON.parse(storedTrips));
      }

      const storedWishlist = localStorage.getItem('atlasly_wishlist_ids');
      if (storedWishlist) {
        setWishlistIds(JSON.parse(storedWishlist));
      }

      const storedTheme = localStorage.getItem('atlasly_theme');
      if (storedTheme === 'dark' || (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        setTheme('dark');
      }
    } catch (e) {
      console.error('Local storage initialization failed', e);
    }
  }, []);

  // 2. Synchronize Dark Mode Class
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('atlasly_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('atlasly_theme', 'light');
    }
  }, [theme]);

  // 3. Toggle destination wishlist
  const handleToggleWishlist = (destId: string) => {
    const updated = wishlistIds.includes(destId)
      ? wishlistIds.filter((id) => id !== destId)
      : [...wishlistIds, destId];
    
    setWishlistIds(updated);
    localStorage.setItem('atlasly_wishlist_ids', JSON.stringify(updated));
  };

  // 4. Save compiled Trip
  const handleSaveTrip = (trip: Trip) => {
    const updated = [trip, ...savedTrips];
    setSavedTrips(updated);
    localStorage.setItem('atlasly_saved_trips', JSON.stringify(updated));
  };

  // 5. Delete saved Trip
  const handleDeleteTrip = (tripId: string) => {
    const updated = savedTrips.filter((t) => t.id !== tripId);
    setSavedTrips(updated);
    localStorage.setItem('atlasly_saved_trips', JSON.stringify(updated));
  };

  // 6. Navigate to AI planner with pre-selected seed
  const handleStartPlanningWithDest = (destName: string) => {
    setPlannerSeed(destName);
    setActiveTab('planner');
  };

  // Map bookmarked wishlists to actual Destination objects for the dashboard
  const wishlistedDestinations = curatedDestinations.filter((d) => wishlistIds.includes(d.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f5f0] text-stone-900 transition-colors dark:bg-[#1a1816] dark:text-stone-100 font-sans print:bg-white print:text-black">
      
      {/* Sticky Navbar */}
      <Navbar
        activeTab={activeTab === 'maps' ? 'map' : activeTab}
        setActiveTab={(tab: any) => setActiveTab(tab === 'map' ? 'maps' : tab)}
        lang={lang}
        setLang={setLang}
        darkMode={theme === 'dark'}
        setDarkMode={(dark) => setTheme(dark ? 'dark' : 'light')}
        onSearch={() => {}}
      />

      {/* Main Page Canvas with motion-safe animations */}
      <main className="flex-1 w-full flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full flex flex-col items-center"
          >
            {activeTab === 'home' && (
              <HomeView
                lang={lang}
                destinations={curatedDestinations}
                onSelectDestination={(dest) => {
                  setActiveTab('explorer');
                }}
                onStartPlanning={() => setActiveTab('planner')}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
              />
            )}

            {activeTab === 'explorer' && (
              <ExplorerView
                lang={lang}
                destinations={curatedDestinations}
                onSelectDestination={() => {}}
                onStartPlanningWithDest={handleStartPlanningWithDest}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
              />
            )}

            {activeTab === 'planner' && (
              <PlannerView
                lang={lang}
                initialDestinationName={plannerSeed}
                onSaveTrip={handleSaveTrip}
                savedTrips={savedTrips}
              />
            )}

            {activeTab === 'budget' && (
              <BudgetView
                lang={lang}
                selectedDestination={plannerSeed || undefined}
              />
            )}

            {activeTab === 'maps' && (
              <MapView
                lang={lang}
                onStartPlanningWithDest={handleStartPlanningWithDest}
              />
            )}

            {activeTab === 'guides' && (
              <GuidesView
                lang={lang}
              />
            )}

            {activeTab === 'dashboard' && (
              <DashboardView
                lang={lang}
                savedTrips={savedTrips}
                onDeleteTrip={handleDeleteTrip}
                wishlistedDestinations={wishlistedDestinations}
                onToggleWishlist={handleToggleWishlist}
                onExploreDestination={(dest) => {
                  setActiveTab('explorer');
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Travel Assistant chatbot concierge */}
      <Chatbot lang={lang} activeDestination={plannerSeed || undefined} />

      {/* Footer corporate links & newsletters */}
      <Footer lang={lang} />

    </div>
  );
}
