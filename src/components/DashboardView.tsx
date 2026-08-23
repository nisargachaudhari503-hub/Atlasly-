/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, LanguageCode } from '../utils/translation';
import { Trip, Destination } from '../types';
import {
  Compass, Heart, Award, Trophy, Trash2, Calendar, MapPin, Users,
  ArrowRight, CheckCircle2, ChevronRight, Zap, Target, Star
} from 'lucide-react';

interface DashboardViewProps {
  lang: LanguageCode;
  savedTrips: Trip[];
  onDeleteTrip: (tripId: string) => void;
  wishlistedDestinations: Destination[];
  onToggleWishlist: (destId: string) => void;
  onExploreDestination: (dest: Destination) => void;
}

export default function DashboardView({
  lang,
  savedTrips,
  onDeleteTrip,
  wishlistedDestinations,
  onToggleWishlist,
  onExploreDestination,
}: DashboardViewProps) {
  const t = translations[lang] || translations.en;

  // Goals milestone checklist
  const [goals, setGoals] = useState([
    { id: '1', title: 'Complete a mountain sunrise hike', checked: false, score: 15 },
    { id: '2', title: 'Learn 10 basic words in Japanese or Italian', checked: true, score: 10 },
    { id: '3', title: 'Print a custom Atlasly PDF guide booklet', checked: false, score: 25 },
    { id: '4', title: 'Dine at an authentic local street food stall', checked: true, score: 15 }
  ]);

  const toggleGoal = (id: string) => {
    setGoals(goals.map(g => g.id === id ? { ...g, checked: !g.checked } : g));
  };

  // Math metrics
  const totalScore = goals.reduce((sum, g) => sum + (g.checked ? g.score : 0), 0);
  const totalPossible = goals.reduce((sum, g) => sum + g.score, 0);
  const completionPercent = Math.round((totalScore / totalPossible) * 100);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 w-full flex flex-col gap-10">
      
      {/* Editorial Title Block */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">User terminal</span>
        <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white mt-1">
          {t.userDashboard}
        </h2>
        <p className="text-xs text-gray-500 mt-1 max-w-lg dark:text-gray-400">
          Review saved routes, monitor active wishlists, track accomplishments, and review global travel analytics.
        </p>
      </div>

      {/* Wanderlust Analytics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full">
        
        {/* Metric 1 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Accomplishments</span>
            <span className="block text-2xl font-bold text-slate-900 dark:text-white mt-1">{totalScore} <span className="text-xs text-slate-400 font-medium">/ {totalPossible} XP</span></span>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/20">
            <Trophy className="h-5 w-5" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Saved Routes</span>
            <span className="block text-2xl font-bold text-slate-900 dark:text-white mt-1">{savedTrips.length} <span className="text-xs text-slate-400 font-medium">plans</span></span>
          </div>
          <div className="p-3 rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/20">
            <Compass className="h-5 w-5" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Wishlist</span>
            <span className="block text-2xl font-bold text-slate-900 dark:text-white mt-1">{wishlistedDestinations.length} <span className="text-xs text-slate-400 font-medium">saved</span></span>
          </div>
          <div className="p-3 rounded-xl bg-rose-50 text-rose-650 dark:bg-rose-950/20">
            <Heart className="h-5 w-5" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Milestone Streak</span>
            <span className="block text-2xl font-bold text-slate-900 dark:text-white mt-1">4 <span className="text-xs text-slate-400 font-medium">months</span></span>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20">
            <Zap className="h-5 w-5 animate-bounce" />
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Grid: Saved Plans & Wishlists */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Saved Trips List */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Bookmarked AI Itineraries</span>
              <span className="text-[10px] font-bold text-slate-400">{savedTrips.length} Active Guides</span>
            </div>

            <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
              {savedTrips.length === 0 ? (
                <div className="text-center py-16 flex flex-col items-center justify-center">
                  <Compass className="h-10 w-10 text-slate-300 dark:text-slate-700 animate-pulse mb-3" />
                  <span className="text-xs font-bold text-slate-400 italic">No itineraries bookmarked yet.</span>
                </div>
              ) : (
                savedTrips.map((trip) => (
                  <div key={trip.id} className="p-6 hover:bg-slate-50/40 dark:hover:bg-slate-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600">
                        {trip.travelStyle} • {trip.daysCount} Days
                      </span>
                      <h4 className="font-sans text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        <span>{trip.destination}</span>
                      </h4>
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-semibold">
                        <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{trip.startDate} to {trip.endDate}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{trip.travelersCount} Traveler(s)</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        onClick={() => onDeleteTrip(trip.id)}
                        className="p-2.5 rounded-xl border border-slate-100 hover:border-rose-200 hover:text-rose-500 dark:border-slate-800 transition-all text-slate-400 shadow-sm cursor-pointer"
                        title="Delete travel plan"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Wishlisted Destinations */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Favorited Destinations Wishlist</span>
              <span className="text-[10px] font-bold text-slate-400">{wishlistedDestinations.length} Places saved</span>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {wishlistedDestinations.length === 0 ? (
                <div className="text-center py-10 font-bold text-slate-300 italic col-span-2 flex flex-col items-center gap-2">
                  <Heart className="h-8 w-8 text-slate-300" />
                  <span>Your bookmark folder is empty. Go favorite some items in the Explorer!</span>
                </div>
              ) : (
                wishlistedDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    className="flex gap-4 p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:border-slate-200 dark:border-slate-800 dark:bg-slate-900/40 relative group"
                  >
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="h-16 w-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <div>
                        <h4 className="font-sans text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{dest.name}</h4>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">{dest.city}, {dest.country}</span>
                      </div>
                      <button
                        onClick={() => onExploreDestination(dest)}
                        className="text-[10px] font-bold text-blue-600 hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>Explore details</span>
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Delete bookmark button */}
                    <button
                      onClick={() => onToggleWishlist(dest.id)}
                      className="absolute top-2 right-2 p-1 text-slate-300 hover:text-rose-500 transition-colors cursor-pointer"
                      title="Remove bookmark"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Right Grid: Milestone XP milestones */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* XP Progress ring */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors text-center flex flex-col items-center">
            <h3 className="font-sans text-sm font-bold text-slate-900 dark:text-white mb-6 w-full text-left">Explorer Progress</h3>
            
            <div className="relative h-28 w-28 flex items-center justify-center">
              {/* Simple Ring using dynamic SVG */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="stroke-slate-100 dark:stroke-slate-800 fill-transparent"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="stroke-emerald-500 fill-transparent transition-all duration-1000"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (264 * completionPercent) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col">
                <span className="text-xl font-black text-slate-950 dark:text-white">{completionPercent}%</span>
                <span className="text-[9px] font-bold uppercase text-slate-400">Accomplished</span>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-400 font-semibold mt-6">
              Complete travel accomplishments to earn points and level up your Explorer credentials.
            </p>
          </div>

          {/* Goals Tracker Checks */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors">
            
            <div className="flex items-center gap-2 mb-4 text-slate-900 dark:text-white border-b border-slate-100 pb-4 dark:border-slate-800/80">
              <Target className="h-4.5 w-4.5 text-blue-600" />
              <span className="text-xs font-bold uppercase tracking-wide">Accomplishments Roadmap</span>
            </div>

            <div className="flex flex-col gap-3.5 font-semibold text-xs">
              {goals.map((g) => (
                <label key={g.id} className="flex items-start gap-2.5 cursor-pointer text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={g.checked}
                    onChange={() => toggleGoal(g.id)}
                    className="mt-0.5 rounded text-blue-600 accent-blue-600 focus:ring-0"
                  />
                  <div className="flex-1">
                    <span className={g.checked ? 'line-through text-slate-300 dark:text-slate-600' : ''}>
                      {g.title}
                    </span>
                    <span className="block text-[9px] font-bold text-blue-600 mt-0.5">+{g.score} XP</span>
                  </div>
                </label>
              ))}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
