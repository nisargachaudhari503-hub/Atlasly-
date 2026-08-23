/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Globe, Sun, Moon, Menu, X } from 'lucide-react';
import { LanguageCode, supportedLanguages, translations } from '../utils/translation';
import AtlaslyLogo from './AtlaslyLogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onSearch: (query: string) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  darkMode,
  setDarkMode,
  onSearch,
}: NavbarProps) {
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [localSearch, setLocalSearch] = useState('');

  const t = translations[lang] || translations.en;

  const tabs = [
    { id: 'home', label: t.home },
    { id: 'explorer', label: t.explorer },
    { id: 'planner', label: t.planner },
    { id: 'budget', label: t.budget },
    { id: 'map', label: t.map },
    { id: 'guides', label: t.guides },
    { id: 'dashboard', label: t.dashboard },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localSearch);
    if (activeTab !== 'explorer') {
      setActiveTab('explorer');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e7e1d5] bg-[#f7f5f0]/90 backdrop-blur-md transition-colors dark:border-stone-800/80 dark:bg-[#1a1816]/90">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        {/* Brand Logo */}
        <AtlaslyLogo
          size="md"
          showWordmark={true}
          showTagline={true}
          taglineText="VOYAGES"
          onClick={() => { setActiveTab('home'); setLocalSearch(''); onSearch(''); }}
        />

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setShowMobileMenu(false); }}
                className={`relative px-4 py-2 text-[14px] font-semibold tracking-tight transition-colors duration-200 rounded-lg cursor-pointer ${
                  isActive 
                    ? 'text-blue-600 dark:text-blue-400 font-bold' 
                    : 'text-stone-600 hover:text-stone-900 hover:bg-[#ede7da]/50 dark:text-stone-400 dark:hover:text-white dark:hover:bg-stone-900/50'
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-blue-600 dark:bg-blue-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Search Bar & Utilities */}
        <div className="hidden md:flex items-center gap-4">
          <form onSubmit={handleSearchSubmit} className="relative w-64">
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                onSearch(e.target.value);
              }}
              className="w-full rounded-full border border-[#e4ddd0] bg-[#ede8db] py-2 pl-4 pr-10 text-[13px] font-medium outline-none transition-all focus:border-stone-800 focus:bg-[#fbf9f4] dark:border-stone-800 dark:bg-stone-900/60 dark:text-white dark:focus:border-white dark:focus:bg-stone-900"
            />
            <button type="submit" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-900 dark:hover:text-white cursor-pointer">
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#ede8db] transition-colors dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 cursor-pointer"
              title="Switch Language"
            >
              <Globe className="h-4.5 w-4.5" />
            </button>

            <AnimatePresence>
              {showLangDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLangDropdown(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 z-50 w-56 max-h-80 overflow-y-auto rounded-xl border border-[#e7e1d5] bg-[#fbf9f4] p-2 shadow-xl dark:border-stone-800 dark:bg-stone-900"
                  >
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                      Select Language
                    </div>
                    {supportedLanguages.map((language) => (
                      <button
                        key={language.code}
                        onClick={() => {
                          setLang(language.code);
                          setShowLangDropdown(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                          lang === language.code
                            ? 'bg-[#eee8dc] text-stone-900 font-semibold dark:bg-stone-800 dark:text-white'
                            : 'text-stone-600 hover:bg-[#f3ede1] dark:text-stone-300 dark:hover:bg-stone-800/50'
                        }`}
                      >
                        <span className="text-base">{language.flag}</span>
                        <span>{language.name}</span>
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#ede8db] transition-colors dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 cursor-pointer"
            title="Toggle theme"
          >
            {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex lg:hidden items-center gap-3">
          {/* Mobile Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-stone-700 dark:text-stone-300"
          >
            {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
          
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-stone-700 dark:text-stone-300"
          >
            {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-[#e7e1d5] bg-[#f7f5f0]/95 dark:border-stone-800 dark:bg-stone-950/95"
          >
            <div className="flex flex-col gap-2 p-5">
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="relative mb-3">
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={localSearch}
                  onChange={(e) => {
                    setLocalSearch(e.target.value);
                    onSearch(e.target.value);
                  }}
                  className="w-full rounded-lg border border-[#e4ddd0] bg-[#ede8db] py-2 pl-3 pr-10 text-[13px] dark:border-stone-800 dark:bg-stone-900 dark:text-white"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400">
                  <Search className="h-4 w-4" />
                </button>
              </form>

              {/* Navigation Items */}
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowMobileMenu(false);
                  }}
                  className={`w-full rounded-lg py-2.5 px-3 text-left text-[14px] font-medium transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#ede8db] text-stone-900 font-semibold dark:bg-stone-900 dark:text-white'
                      : 'text-stone-600 hover:bg-[#ede8db]/50 dark:text-stone-400 dark:hover:bg-stone-900/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              {/* Language Switcher in Mobile */}
              <div className="mt-3 border-t border-[#e7e1d5] pt-3 dark:border-stone-800">
                <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  Select Language
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {supportedLanguages.slice(0, 9).map((language) => (
                    <button
                      key={language.code}
                      onClick={() => {
                        setLang(language.code);
                        setShowMobileMenu(false);
                      }}
                      className={`flex flex-col items-center justify-center rounded-lg border p-1.5 text-center transition-all cursor-pointer ${
                        lang === language.code
                          ? 'border-stone-900 bg-[#ede8db] font-bold text-stone-900 dark:border-white dark:bg-stone-900 dark:text-white'
                          : 'border-[#e4ddd0] text-stone-600 hover:bg-[#ede8db]/50 dark:border-stone-800 dark:text-stone-400 dark:hover:bg-stone-900/50'
                      }`}
                    >
                      <span className="text-base">{language.flag}</span>
                      <span className="text-[11px]">{language.name}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
