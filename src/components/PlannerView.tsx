/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, LanguageCode } from '../utils/translation';
import { Trip, ItineraryDay, Activity, PackingItem } from '../types';
import {
  Calendar, Users, Wallet, Compass, Sparkles, MapPin, Plus, Trash2, Edit3,
  CheckCircle, FileText, Printer, ArrowRight, RefreshCw, AlertCircle, Eye, GripVertical
} from 'lucide-react';

interface PlannerViewProps {
  lang: LanguageCode;
  initialDestinationName?: string;
  onSaveTrip: (trip: Trip) => void;
  savedTrips: Trip[];
}

export default function PlannerView({
  lang,
  initialDestinationName = '',
  onSaveTrip,
  savedTrips,
}: PlannerViewProps) {
  const t = translations[lang] || translations.en;

  // Form inputs
  const [destination, setDestination] = useState(initialDestinationName);
  const [startDate, setStartDate] = useState('2026-08-10');
  const [endDate, setEndDate] = useState('2026-08-14');
  const [daysCount, setDaysCount] = useState(5);
  const [budget, setBudget] = useState(2500);
  const [travelersCount, setTravelersCount] = useState(2);
  const [travelStyle, setTravelStyle] = useState('Backpacking');
  const [preferredActivities, setPreferredActivities] = useState<string[]>(['Sightseeing', 'Food']);
  const [foodPref, setFoodPref] = useState('Local street food & casual bistros');
  const [transportPref, setTransportPref] = useState('Public metro & walking');
  const [accommodationType, setAccommodationType] = useState('Boutique Hostels & Guesthouses');

  // Loading & error states
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);

  // Drag and drop helper state
  const [draggingItem, setDraggingItem] = useState<{ dayIndex: number; activityIndex: number } | null>(null);
  
  // Custom activity edit state
  const [editingActivity, setEditingActivity] = useState<{ dayIndex: number; activityIndex: number; title: string; desc: string } | null>(null);

  // Automatically adjust day counts based on dates
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      if (diffDays > 0 && diffDays <= 14) {
        setDaysCount(diffDays);
      }
    }
  }, [startDate, endDate]);

  // Handle destination pass from explorer
  useEffect(() => {
    if (initialDestinationName) {
      setDestination(initialDestinationName);
    }
  }, [initialDestinationName]);

  const activityOptions = ['Sightseeing', 'Museums', 'Hiking & Nature', 'Beach', 'Shopping', 'Nightlife', 'Wellness & Spas', 'Cooking Classes'];

  const toggleActivityOption = (option: string) => {
    if (preferredActivities.includes(option)) {
      setPreferredActivities(preferredActivities.filter((o) => o !== option));
    } else {
      setPreferredActivities([...preferredActivities, option]);
    }
  };

  // 1. Submit form & generate itinerary
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;

    setLoading(true);
    setErrorMsg(null);
    setActiveTrip(null);

    try {
      // Step A: Fetch itinerary
      const itineraryRes = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          daysCount,
          budget,
          travelersCount,
          travelStyle,
          preferredActivities,
          foodPref,
          transportPref,
          accommodationType,
        }),
      });

      if (!itineraryRes.ok) {
        throw new Error('AI Server is unresponsive or processing is throttled.');
      }

      const itineraryData = await itineraryRes.json();

      // Step B: Fetch custom packing list
      const packingRes = await fetch('/api/generate-packing-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          weatherStyle: travelStyle === 'Backpacking' ? 'Temperate' : 'Luxury',
          travelStyle,
          daysCount,
        }),
      });

      let packingList: PackingItem[] = [];
      if (packingRes.ok) {
        const packingData = await packingRes.json();
        packingList = packingData.packingList || [];
      } else {
        // Fallback packing list
        packingList = [
          { id: '1', name: 'Passport & Photocopies', category: 'Essentials', packed: false },
          { id: '2', name: 'Universal Charger Adapter', category: 'Electronics', packed: false },
          { id: '3', name: 'Comfortable Walking Shoes', category: 'Clothing', packed: false },
          { id: '4', name: 'Toiletries travel kit', category: 'Toiletries', packed: false }
        ];
      }

      // Construct final Trip object
      const generatedTrip: Trip = {
        id: Math.random().toString(),
        destination,
        startDate,
        endDate,
        daysCount,
        budget,
        travelersCount,
        travelStyle,
        activities: preferredActivities,
        foodPref,
        transportPref,
        accommodationType,
        itinerary: itineraryData.itinerary,
        expenses: [
          { id: 'e1', category: 'Hotels', amount: Math.round(budget * 0.4), description: `Estimated ${accommodationType} lodging`, date: startDate },
          { id: 'e2', category: 'Flights', amount: Math.round(budget * 0.35), description: 'Estimated airfare', date: startDate },
          { id: 'e3', category: 'Food', amount: Math.round(budget * 0.15), description: 'Daily dining estimation', date: startDate }
        ],
        packingList,
        goals: [
          { id: 'g1', title: `Explore 3 historic landmarks in ${destination}`, target: 'Landmarks', progress: 0, category: 'Sightseeing' },
          { id: 'g2', title: `Dine at a highly recommended local spot`, target: 'Food', progress: 0, category: 'Culinary' },
          { id: 'g3', title: 'Complete packing checklist', target: 'Packing', progress: 0, category: 'Logistics' }
        ]
      };

      setActiveTrip(generatedTrip);
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Atlasly AI was unable to synthesize this itinerary. Ensure your GEMINI_API_KEY secret is configured correctly.');
    } finally {
      setLoading(false);
    }
  };

  // 2. Drag and Drop handlers (HTML5 Native)
  const handleDragStart = (dayIndex: number, activityIndex: number) => {
    setDraggingItem({ dayIndex, activityIndex });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Required to allow drop
  };

  const handleDrop = (destDayIndex: number, destActivityIndex: number) => {
    if (!draggingItem || !activeTrip) return;

    const updatedItinerary = [...activeTrip.itinerary];
    
    // Grab the dragged activity
    const draggedActivity = updatedItinerary[draggingItem.dayIndex].activities[draggingItem.activityIndex];

    // Remove from source list
    updatedItinerary[draggingItem.dayIndex].activities.splice(draggingItem.activityIndex, 1);

    // Insert to destination list
    updatedItinerary[destDayIndex].activities.splice(destActivityIndex, 0, draggedActivity);

    // Re-adjust sequence / timings dynamically if dragging across days
    updatedItinerary[destDayIndex].activities = updatedItinerary[destDayIndex].activities.map((act, index) => {
      // Enforce order
      const sequence: ('morning' | 'afternoon' | 'evening')[] = ['morning', 'afternoon', 'evening'];
      return {
        ...act,
        timeOfDay: sequence[index] || 'evening'
      };
    });

    setActiveTrip({
      ...activeTrip,
      itinerary: updatedItinerary
    });

    setDraggingItem(null);
  };

  // 3. Edit Custom Activities
  const startEditing = (dayIndex: number, activityIndex: number, activity: Activity) => {
    setEditingActivity({
      dayIndex,
      activityIndex,
      title: activity.title,
      desc: activity.description
    });
  };

  const saveActivityEdit = () => {
    if (!editingActivity || !activeTrip) return;

    const updatedItinerary = [...activeTrip.itinerary];
    const target = updatedItinerary[editingActivity.dayIndex].activities[editingActivity.activityIndex];
    
    updatedItinerary[editingActivity.dayIndex].activities[editingActivity.activityIndex] = {
      ...target,
      title: editingActivity.title,
      description: editingActivity.desc
    };

    setActiveTrip({
      ...activeTrip,
      itinerary: updatedItinerary
    });

    setEditingActivity(null);
  };

  // 4. Save to dashboard
  const handleSaveToDashboard = () => {
    if (activeTrip) {
      onSaveTrip(activeTrip);
      alert(`Success! Your bespoke itinerary for ${activeTrip.destination} has been bookmarked to your dashboard.`);
    }
  };

  // 5. Trigger Printable stylesheet view
  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 w-full flex flex-col">
      
      {/* Editorial Title Block */}
      <div className="mb-10 text-center md:text-left print:hidden">
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400"> Bespoke travel generator</span>
        <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white mt-1">
          {t.planner}
        </h2>
        <p className="text-xs text-gray-500 mt-1 max-w-lg dark:text-gray-400">
          Enter your preferences and watch our Gemini AI curate a fully personalized, safety-vetted, day-by-day travel route complete with street food guides.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 print:block">
        
        {/* Left Column: Form Setup (Collapsible if itinerary active) */}
        <div className={`lg:col-span-4 flex flex-col gap-6 print:hidden ${activeTrip ? 'hidden lg:flex' : ''}`}>
          
          <form onSubmit={handleGenerate} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-colors">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white mb-6 border-b border-slate-100 pb-4 dark:border-slate-800">
              <Sparkles className="h-4.5 w-4.5 text-blue-600" />
              <span className="text-xs font-bold uppercase tracking-wide">Configure Journey</span>
            </div>

            <div className="flex flex-col gap-4">
              
              {/* Destination search input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. NYC, USA or Dubai, UAE"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-xs font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-blue-500"
                  />
                </div>
                
                {/* Popular suggestions */}
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {['NYC, USA', 'Dubai, UAE', 'Santorini, Greece', 'Barcelona, Spain', 'Jammu & Kashmir, India', 'Sydney, Australia', 'Kyoto, Japan', 'Amalfi Coast, Italy', 'Bali, Indonesia'].map((destName) => (
                    <button
                      type="button"
                      key={destName}
                      onClick={() => setDestination(destName)}
                      className={`text-[10px] px-2 py-0.5 rounded-md border font-medium transition-all ${
                        destination === destName
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-700 dark:bg-stone-800 dark:border-stone-700 dark:text-stone-300'
                      }`}
                    >
                      {destName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Ranges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Start Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="date"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-2 text-[11px] font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-400">End Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="date"
                      required
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-2 text-[11px] font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Day Counts feedback */}
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                <span>Calculated Duration:</span>
                <span className="text-slate-950 dark:text-white">{daysCount} {t.days}</span>
              </div>

              {/* Budget slider */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Estimated Budget (USD)</label>
                  <span className="text-xs font-bold text-slate-950 dark:text-white">${budget}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="15000"
                  step="250"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              {/* Travelers */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400">Number of Travelers</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="number"
                    min="1"
                    max="10"
                    required
                    value={travelersCount}
                    onChange={(e) => setTravelersCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-xs font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              {/* Travel Style Select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400">Travel Style</label>
                <select
                  value={travelStyle}
                  onChange={(e) => setTravelStyle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3 text-xs font-semibold outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                >
                  <option value="Backpacking">Backpacking (Value/Immersive)</option>
                  <option value="Luxury">Luxury (Bespoke/Exclusive)</option>
                  <option value="Solo Explorer">Solo Explorer (Self-guided/Zen)</option>
                  <option value="Family Friendly">Family Friendly (Relaxed/Safe)</option>
                  <option value="Adventure">Adventure (Hiking/Adrenaline)</option>
                  <option value="Culinary Foodie">Culinary Foodie (Bistros/Street Food)</option>
                </select>
              </div>

              {/* Activities Multi-select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400">Activity Tastes</label>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activityOptions.map((opt) => {
                    const isSelected = preferredActivities.includes(opt);
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => toggleActivityOption(opt)}
                        className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold tracking-tight border transition-all ${
                          isSelected
                            ? 'bg-blue-600 border-blue-600 text-white dark:bg-blue-500 dark:border-blue-500'
                            : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-slate-200 dark:bg-slate-900 dark:border-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 text-white py-3.5 text-xs font-bold hover:bg-blue-700 transition-colors shadow-md cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Analyzing Route...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>{t.generateItinerary}</span>
                  </>
                )}
              </button>

            </div>
          </form>

        </div>

        {/* Right Column: Interactive Itinerary Workspace */}
        <div className="lg:col-span-8 flex flex-col gap-6 print:w-full print:m-0">
          
          {/* Default Blank Screen */}
          {!activeTrip && !loading && (
            <div className="flex flex-col items-center justify-center py-24 text-center rounded-2xl border-2 border-dashed border-gray-200/80 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-900/10">
              <Compass className="h-14 w-14 text-gray-300 dark:text-gray-700 animate-pulse mb-4" />
              <h3 className="font-sans text-base font-bold text-gray-800 dark:text-gray-200">No Journey Rendered</h3>
              <p className="text-xs text-gray-400 mt-1 max-w-xs font-medium">
                Fill out the configuration form to generate your AI-curated itinerary, or click on a destination in the Explorer to pre-populate.
              </p>
            </div>
          )}

          {/* Reassuring Loading screen with animated states */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-24 text-center rounded-2xl border border-slate-100 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                className="h-14 w-14 border-4 border-blue-100 border-t-blue-600 rounded-full flex items-center justify-center text-blue-600 dark:border-slate-800 mb-6"
              >
                <Sparkles className="h-6 w-6" />
              </motion.div>
              <h3 className="font-sans text-base font-bold text-slate-900 dark:text-white animate-pulse">
                {t.loadingAI}
              </h3>
              <p className="text-xs text-slate-400 mt-2 max-w-sm font-medium leading-relaxed">
                We are polling weather systems, compiling culinary guides, mapping coordinate distances, and writing your bespoke day-by-day layout. Hang tight!
              </p>
            </div>
          )}

          {/* Error Message Box */}
          {errorMsg && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:bg-amber-950/20 dark:border-amber-900 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200">Execution Blocked</h4>
                <p className="text-[11px] text-amber-800 dark:text-amber-400 font-semibold mt-1 leading-relaxed">{errorMsg}</p>
              </div>
            </div>
          )}

          {/* Rendered Travel Plan */}
          {activeTrip && (
            <div className="flex flex-col gap-6 print:block">
              
              {/* Trip Control Header */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600">Journey Curated</span>
                  <h3 className="font-sans text-lg font-bold text-slate-900 dark:text-white">{activeTrip.destination} Guide</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                    {activeTrip.startDate} ⇆ {activeTrip.endDate} • {activeTrip.travelStyle} • {activeTrip.travelersCount} Traveler(s)
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={handleSaveToDashboard}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4.5 py-2.5 text-[11px] font-bold text-slate-800 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-white cursor-pointer"
                  >
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span>{t.saveTrip}</span>
                  </button>
                  <button
                    onClick={triggerPrint}
                    className="flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-white px-4.5 py-2.5 text-[11px] font-bold dark:bg-white dark:text-slate-950 cursor-pointer"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{t.exportPDF}</span>
                  </button>
                </div>
              </div>

              {/* Drag and Drop notice instruction label */}
              <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-2 border border-slate-100 rounded-xl px-4 py-2.5 bg-slate-50/50 dark:border-slate-800/80 dark:bg-slate-900/10 print:hidden">
                <GripVertical className="h-4 w-4 text-slate-300" />
                <span>{t.dragDropTip} Double click or select Edit to customize titles or descriptions.</span>
              </div>

              {/* Day-by-Day Timeline */}
              <div className="flex flex-col gap-8 print:block">
                {activeTrip.itinerary.map((dayPlan, dayIdx) => (
                  <div key={dayPlan.day} className="relative flex flex-col pl-4 sm:pl-8 border-l border-slate-200 dark:border-slate-800 print:block print:pl-0 print:border-none print:mb-10">
                    
                    {/* Circle Indicator */}
                    <div className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 text-[10px] font-bold text-white print:hidden">
                      {dayPlan.day}
                    </div>

                    <div className="mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Day {dayPlan.day}</span>
                      <h4 className="font-sans text-base font-bold text-slate-900 dark:text-white mt-0.5">
                        {dayPlan.title}
                      </h4>
                    </div>

                    {/* Timeline Activities drag targets */}
                    <div className="flex flex-col gap-4">
                      {dayPlan.activities.map((act, actIdx) => (
                        <div
                          key={act.id}
                          draggable
                          onDragStart={() => handleDragStart(dayIdx, actIdx)}
                          onDragOver={handleDragOver}
                          onDrop={() => handleDrop(dayIdx, actIdx)}
                          className="group relative flex flex-col sm:flex-row gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 hover:shadow-md transition-all dark:border-slate-800 dark:bg-slate-900 cursor-grab active:cursor-grabbing"
                        >
                          {/* Drag Grip rail */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center text-slate-300 dark:text-slate-600 print:hidden">
                            <GripVertical className="h-5 w-5" />
                          </div>

                          {/* Left icon wrapper */}
                          <div className="flex sm:flex-col items-center justify-between sm:justify-start gap-2 shrink-0">
                            <span className="text-[10px] uppercase font-bold tracking-wide text-blue-600 py-1 px-2 rounded-md bg-blue-50 dark:bg-blue-950/20">
                              {act.timeOfDay}
                            </span>
                            <span className="text-[9px] uppercase font-bold text-slate-400 dark:text-slate-500">
                              ${act.estimatedCost} USD
                            </span>
                          </div>

                          {/* Center info */}
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h5 className="font-sans text-xs font-bold text-slate-900 dark:text-white">
                                {act.title}
                              </h5>
                              <button
                                onClick={() => startEditing(dayIdx, actIdx, act)}
                                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 transition-all print:hidden"
                                title="Edit Title"
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-semibold">
                              {act.description}
                            </p>
                            
                            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 font-bold">
                              <MapPin className="h-3.5 w-3.5" />
                              <span>{act.location}</span>
                              {act.mapsUrl && (
                                <a
                                  href={act.mapsUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline inline-flex items-center gap-0.5 ml-2 font-bold"
                                >
                                  <span>View Map</span>
                                  <ArrowRight className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                ))}
              </div>

              {/* Packing list generator embedded */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 print:hidden">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800/80 mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                    <h4 className="font-sans text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                      AI Generated Packing Checklist
                    </h4>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Customized for {activeTrip.daysCount} Days</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Clothing', 'Toiletries', 'Electronics', 'Essentials'].map((cat) => {
                    const itemsInCat = activeTrip.packingList.filter(item => item.category === cat || item.category.startsWith(cat.substring(0, 5)));
                    return (
                      <div key={cat} className="flex flex-col gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1">{cat}</span>
                        {itemsInCat.length === 0 ? (
                          <span className="text-[10px] text-slate-400 italic">No custom gear</span>
                        ) : (
                          itemsInCat.map(item => (
                            <label key={item.id} className="flex items-start gap-2 text-[11px] text-slate-600 font-semibold dark:text-gray-300 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={item.packed}
                                onChange={() => {
                                  // toggle packed status
                                  const updatedPacking = activeTrip.packingList.map(p => p.id === item.id ? { ...p, packed: !p.packed } : p);
                                  setActiveTrip({ ...activeTrip, packingList: updatedPacking });
                                }}
                                className="mt-0.5 rounded text-blue-600 accent-blue-600 focus:ring-0"
                              />
                              <span className={item.packed ? 'line-through text-slate-300 dark:text-slate-600' : ''}>{item.name}</span>
                            </label>
                          ))
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* 5. Custom Edit Activity Modal */}
      <AnimatePresence>
        {editingActivity && (
          <>
            <div className="fixed inset-0 z-45 bg-gray-950/40 backdrop-blur-sm" onClick={() => setEditingActivity(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            >
              <h4 className="font-sans text-sm font-bold text-slate-900 dark:text-white mb-4">Edit Custom Timeline Activity</h4>
              
              <div className="flex flex-col gap-4 text-xs font-semibold">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Activity Title</label>
                  <input
                    type="text"
                    value={editingActivity.title}
                    onChange={(e) => setEditingActivity({ ...editingActivity, title: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3.5 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-400">Activity Details / Food Tips</label>
                  <textarea
                    rows={4}
                    value={editingActivity.desc}
                    onChange={(e) => setEditingActivity({ ...editingActivity, desc: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3.5 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingActivity(null)}
                    className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2.5 text-[11px] font-bold text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={saveActivityEdit}
                    className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-[11px] font-bold shadow-sm cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 6. High-Fidelity PRINTABLE VIEW (Hidden from screen, visible in @media print) */}
      {activeTrip && (
        <div className="hidden print:block font-sans text-gray-900 bg-white p-12 max-w-4xl mx-auto h-full border-0 shadow-none">
          <div className="border-b-2 border-gray-900 pb-6 mb-8 text-center">
            <h1 className="text-4xl font-serif font-bold tracking-tight uppercase">Atlasly Custom Itinerary Guide</h1>
            <p className="text-sm font-semibold tracking-wider text-gray-500 uppercase mt-2">
              Curated Bespoke Journey ⇆ {activeTrip.destination}
            </p>
            <div className="flex justify-center gap-6 text-[11px] uppercase tracking-widest font-bold text-gray-400 mt-4">
              <span>Dates: {activeTrip.startDate} to {activeTrip.endDate}</span>
              <span>•</span>
              <span>Style: {activeTrip.travelStyle}</span>
              <span>•</span>
              <span>Party: {activeTrip.travelersCount} Traveler(s)</span>
            </div>
          </div>

          {/* Quick logistics sheet */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-8 text-xs grid grid-cols-2 gap-4">
            <div>
              <strong className="block uppercase tracking-wider text-gray-400 text-[10px] mb-1">Accommodation Preference</strong>
              <p className="font-semibold text-gray-700">{accommodationType}</p>
            </div>
            <div>
              <strong className="block uppercase tracking-wider text-gray-400 text-[10px] mb-1">Transit & Local Logistics</strong>
              <p className="font-semibold text-gray-700">{transportPref}</p>
            </div>
          </div>

          <h2 className="text-xl font-serif font-bold uppercase border-b border-gray-200 pb-2 mb-6">Daily Curated Route</h2>
          
          <div className="space-y-8">
            {activeTrip.itinerary.map((dayPlan) => (
              <div key={dayPlan.day} className="page-break-inside-avoid">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Day {dayPlan.day}</h3>
                <h4 className="text-base font-serif font-bold mt-0.5 mb-3">{dayPlan.title}</h4>
                
                <div className="space-y-4">
                  {dayPlan.activities.map((act) => (
                    <div key={act.id} className="border-l-2 border-gray-900 pl-4 py-1.5 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span>{act.timeOfDay.toUpperCase()} • {act.title}</span>
                        <span className="text-gray-400">${act.estimatedCost} USD</span>
                      </div>
                      <p className="text-gray-600 mt-1 leading-relaxed">{act.description}</p>
                      <div className="text-[10px] text-gray-400 font-bold mt-1.5">Location: {act.location}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Packing checklist in printing */}
          <div className="mt-12 page-break-before-always">
            <h2 className="text-xl font-serif font-bold uppercase border-b border-gray-200 pb-2 mb-6">Tailored Packing Checklist</h2>
            <div className="grid grid-cols-4 gap-4 text-xs font-medium text-gray-600">
              {['Clothing', 'Toiletries', 'Electronics', 'Essentials'].map((cat) => {
                const itemsInCat = activeTrip.packingList.filter(item => item.category === cat || item.category.startsWith(cat.substring(0, 5)));
                return (
                  <div key={cat} className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">{cat}</span>
                    <ul className="space-y-1.5 list-none pl-0">
                      {itemsInCat.map(item => (
                        <li key={item.id} className="flex items-center gap-1.5">
                          <span className="inline-block h-3.5 w-3.5 border border-gray-400 rounded shrink-0" />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-200 text-center text-[10px] text-gray-400 font-semibold tracking-widest uppercase">
            Designed and compiled by Atlasly.com — Your Private Travel Concierge.
          </div>
        </div>
      )}

    </div>
  );
}
