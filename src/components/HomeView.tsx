/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Heart, Compass, Shield, Award, Sparkles, MapPin, Sun, CheckCircle2, ThumbsUp } from 'lucide-react';
import { Destination } from '../types';
import { translations, LanguageCode } from '../utils/translation';
import AccordionGallery from './AccordionGallery';
import nostalgicSummerImage from '../assets/images/nostalgic_summer_wide_1786875981730.jpg';
import reykjavikImage from '../assets/images/reykjavik_iceland_1786878325501.jpg';
import amalfiCoastImage from '../assets/images/amalfi_coast_luxury_1786879063368.jpg';
import kyotoImage from '../assets/images/kyoto_japan_sunset_1786880217613.jpg';
import capetownImage from '../assets/images/camps_bay_stunning_beach_1786896037239.jpg';
import santoriniImage from '../assets/images/santorini_oia_cliffs_1786903099745.jpg';
import barcelonaImage from '../assets/images/barcelona_sagrada_city_1786903115446.jpg';
import kashmirImage from '../assets/images/kashmir_dal_lake_1786903129952.jpg';
import sydneyImage from '../assets/images/sydney_harbour_opera_1786903144575.jpg';
import timesSquareImage from '../assets/images/times_square_nyc_1787325668647.jpg';
import goaImage from '../assets/images/goa_paradise_sunset_1787497986190.jpg';

interface HomeViewProps {
  lang: LanguageCode;
  destinations: Destination[];
  onSelectDestination: (dest: Destination) => void;
  onStartPlanning: () => void;
  onToggleWishlist: (destId: string) => void;
  wishlistIds: string[];
}

export default function HomeView({
  lang,
  destinations,
  onSelectDestination,
  onStartPlanning,
  onToggleWishlist,
  wishlistIds,
}: HomeViewProps) {
  const t = translations[lang] || translations.en;

  // Split destinations for popular and trending
  const popular = destinations.slice(0, 6);
  const trending = destinations.slice(6, 12);

  const accordionGalleryItems = destinations.slice(0, 8).map(dest => ({
    id: dest.id,
    image: dest.image,
    label: `${dest.name} • ${dest.country}`,
    alt: `${dest.name}, ${dest.country} - ${dest.tagline}`,
  }));

  const weekendEscapes = [
    { title: 'Times Square & Broadway Night Lights', duration: '3 Days', cost: 'Luxury', image: timesSquareImage },
    { title: 'Palolem Beach & Latin Quarter Susegad', duration: '4 Days', cost: 'Budget', image: goaImage },
    { title: 'Santorini Caldera Sunset Sailing', duration: '3 Days', cost: 'Luxury', image: santoriniImage },
    { title: 'Barcelona Gothic & Tapas Crawl', duration: '3 Days', cost: 'Moderate', image: barcelonaImage },
    { title: 'Dal Lake Shikara & Pine Valley Retreat', duration: '4 Days', cost: 'Moderate', image: kashmirImage },
    { title: 'Bondi Coastal & Harbour Cruise', duration: '3 Days', cost: 'Moderate', image: sydneyImage },
    { title: 'Chic Kyoto Teahouse Walk', duration: '2 Days', cost: 'Moderate', image: kyotoImage },
    { title: 'Path of the Gods Hike', duration: '3 Days', cost: 'Luxury', image: amalfiCoastImage },
    { title: 'Camps Bay Sunset Coastal Drive', duration: '3 Days', cost: 'Luxury', image: capetownImage },
    { title: 'Volcanic Hotspring Escape', duration: '3 Days', cost: 'Moderate', image: reykjavikImage },
  ];

  const [selectedReviewCategory, setSelectedReviewCategory] = React.useState<string>('all');
  const [helpfulLikes, setHelpfulLikes] = React.useState<Record<string, boolean>>({});

  const customerReviews = [
    {
      id: 'rev-1',
      author: 'Elena Rostova',
      role: 'Digital Nomad & Photographer',
      location: 'Berlin, Germany',
      destination: 'Kyoto, Japan',
      category: 'solo',
      date: 'August 2026',
      rating: 5,
      headline: 'Uncovered secret teahouses and quiet bamboo groves',
      content: 'Atlasly is an absolute masterpiece for mindful travelers. I generated a 5-day Kyoto itinerary and the AI recommended local tofu spots, zen rock gardens, and quiet Gion backstreets that I would have never found myself. The drag-and-drop planner and weather forecasts saved our entire trip!',
      avatarInitials: 'ER',
      avatarBg: 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300',
      helpfulCount: 42,
      verified: true,
    },
    {
      id: 'rev-2',
      author: 'Marcus Vance',
      role: 'Creative Director & Jetsetter',
      location: 'New York, USA',
      destination: 'Amalfi Coast, Italy',
      category: 'luxury',
      date: 'July 2026',
      rating: 5,
      headline: 'Feels like having a bespoke private concierge in your pocket',
      content: 'As someone used to high-end travel agents, I was skeptical about automated travel tools. But Atlasly feels like a five-star private concierge. The printable magazine PDF layouts and cliffside sunset restaurant tips made our Italian escape completely effortless.',
      avatarInitials: 'MV',
      avatarBg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300',
      helpfulCount: 38,
      verified: true,
    },
    {
      id: 'rev-3',
      author: 'Chloé & Antoine Moreau',
      role: 'Architects & Wine Lovers',
      location: 'Paris, France',
      destination: 'Cape Town, South Africa',
      category: 'honeymoon',
      date: 'June 2026',
      rating: 5,
      headline: 'Flawless coastal drives and Stellenbosch vineyard routes',
      content: 'The Cape Town guide seamlessly balanced hiking Lion’s Head at dawn with leisurely tastings in Franschhoek. Having currency conversion, packing lists, and local customs readily available on mobile gave us complete peace of mind throughout our entire honeymoon.',
      avatarInitials: 'CM',
      avatarBg: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300',
      helpfulCount: 29,
      verified: true,
    },
    {
      id: 'rev-4',
      author: 'Siddharth & Priya Nair',
      role: 'Founders & Wellness Seekers',
      location: 'Singapore',
      destination: 'Bali, Indonesia',
      category: 'culture',
      date: 'May 2026',
      rating: 5,
      headline: 'Deep spiritual immersions and tranquil eco-villas in Ubud',
      content: 'We wanted a restorative retreat away from crowded tourist hubs. The custom budget tracker and curated temple etiquette tips made our 10-day Bali journey smooth, enriching, and culturally respectful. The AI chatbot answered every question instantly.',
      avatarInitials: 'SN',
      avatarBg: 'bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300',
      helpfulCount: 35,
      verified: true,
    },
    {
      id: 'rev-5',
      author: 'Ingrid Lindqvist',
      role: 'Geology Lecturer & Wilderness Hiker',
      location: 'Stockholm, Sweden',
      destination: 'Reykjavik, Iceland',
      category: 'solo',
      date: 'March 2026',
      rating: 5,
      headline: 'Thermal springs and Northern Lights caught at peak visibility',
      content: 'The real-time climate forecasts and gear recommendations were spot-on for winter in Iceland. Packing thermal layers according to the smart checklist kept me comfortable through midnight aurora expeditions and glacier hikes.',
      avatarInitials: 'IL',
      avatarBg: 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300',
      helpfulCount: 31,
      verified: true,
    },
    {
      id: 'rev-7',
      author: 'Aria & Liam Sterling',
      role: 'Travel Photographers & Newlyweds',
      location: 'London, UK',
      destination: 'Santorini, Greece',
      category: 'honeymoon',
      date: 'June 2026',
      rating: 5,
      headline: 'Unforgettable caldera sunsets and secluded Amoudi Bay tavernas',
      content: 'The Oia sunset photography tips and secret cliff paths away from cruise crowds made our Santorini honeymoon transcendent. The curated catamaran sailing and Assyrtiko wine tasting notes were 100% accurate.',
      avatarInitials: 'AS',
      avatarBg: 'bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300',
      helpfulCount: 39,
      verified: true,
    },
    {
      id: 'rev-8',
      author: 'Carlos Mendes',
      role: 'Urban Planner & Architecture Enthusiast',
      location: 'Lisbon, Portugal',
      destination: 'Barcelona, Spain',
      category: 'culture',
      date: 'May 2026',
      rating: 5,
      headline: 'Gaudí architectural genius and authentic El Born tapas crawl',
      content: 'Atlasly helped us skip every tourist trap paella joint on Las Ramblas and led us straight to authentic cava bars in El Born and the panoramic sunset view from Bunkers del Carmel. Exceptional curation!',
      avatarInitials: 'CM',
      avatarBg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300',
      helpfulCount: 34,
      verified: true,
    },
    {
      id: 'rev-9',
      author: 'Ananya & Rohan Sharma',
      role: 'Nature Seekers & Documentary Filmmakers',
      location: 'Mumbai, India',
      destination: 'Jammu & Kashmir, India',
      category: 'luxury',
      date: 'April 2026',
      rating: 5,
      headline: 'Pristine Dal Lake Shikara mornings and Gulmarg gondola peaks',
      content: 'Staying on the heritage Sukoon houseboat with warm Saffron Kahwa at sunrise was pure magic. The detailed safety guidelines and local handicraft verification tips gave our family supreme confidence.',
      avatarInitials: 'RS',
      avatarBg: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300',
      helpfulCount: 46,
      verified: true,
    },
    {
      id: 'rev-10',
      author: 'Charlotte Cooper',
      role: 'Triathlete & Coastal Explorer',
      location: 'San Francisco, USA',
      destination: 'Sydney, Australia',
      category: 'solo',
      date: 'February 2026',
      rating: 5,
      headline: 'Bondi to Coogee cliffside walk and iconic Opera Bar views',
      content: 'The surf safety advice, ferry timetable integration, and flat white cafe recommendations made navigating Sydney an absolute breeze for a solo traveler. Truly top-tier.',
      avatarInitials: 'CC',
      avatarBg: 'bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300',
      helpfulCount: 29,
      verified: true,
    },
    {
      id: 'rev-12',
      author: 'Priya & Neil Deshmukh',
      role: 'Coastal Wanderers & Food Writers',
      location: 'Bengaluru, India',
      destination: 'Goa, India',
      category: 'honeymoon',
      date: 'January 2026',
      rating: 5,
      headline: 'Serene Palolem sunsets and delicious authentic Kingfish Thalis',
      content: 'Atlasly led us away from congested commercial strips straight to the peaceful pastel lanes of Fontainhas Latin Quarter and the pristine coves of South Goa. Susegad at its finest!',
      avatarInitials: 'PD',
      avatarBg: 'bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300',
      helpfulCount: 41,
      verified: true,
    }
  ];

  const reviewCategories = [
    { id: 'all', label: `All Reviews (${customerReviews.length || 10})` },
    { id: 'solo', label: 'Solo Explorers' },
    { id: 'luxury', label: 'Luxury Escapes' },
    { id: 'honeymoon', label: 'Couples & Honeymoon' },
    { id: 'culture', label: 'Culture & Culinary' }
  ];

  const filteredReviews = selectedReviewCategory === 'all'
    ? customerReviews
    : customerReviews.filter(rev => rev.category === selectedReviewCategory);

  const toggleHelpful = (id: string) => {
    setHelpfulLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="flex flex-col w-full pb-16">
      
      {/* Hero Section with Summer Archive as Background behind Title, Subtitle, and Explore Guide */}
      <section className="relative w-full overflow-hidden border-b border-[#ded6c5] dark:border-stone-800 transition-colors">
        
        {/* Background Image Container - Highly Visible 2016 Summer Archive */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          <img
            src={nostalgicSummerImage}
            alt="A cinematic nostalgic summer afternoon that feels like a lost memory from 2016"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center brightness-100 contrast-105 transition-transform duration-1000"
          />
          {/* Subtle balanced gradient allowing rich colors, bicycles, storefronts, and golden sky to show clearly */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-black/25 to-black/40" />
          <div className="absolute inset-0 bg-stone-950/20" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 sm:py-28 lg:py-32 flex flex-col items-center text-center text-white">
          
          {/* Top Pill / Summer '16 Archive Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 shadow-xl mb-6"
          >
            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-[10px] sm:text-xs uppercase tracking-wider">
              <Sun className="h-3.5 w-3.5 text-amber-400" />
              <span>Summer &apos;16 Archive</span>
            </div>
            <span className="text-stone-400 text-xs hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5 text-stone-100 text-[10px] sm:text-xs font-semibold tracking-wide">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              <span>Personal AI Travel Companion</span>
            </div>
          </motion.div>

          {/* Frosted Text Capsule for Absolute Legibility while Revealing the Picture */}
          <div className="flex flex-col items-center max-w-4xl p-4 sm:p-8 rounded-3xl backdrop-blur-[2px] bg-black/20 border border-white/10 shadow-2xl">
            
            {/* Hero Heading - High Contrast & Distinct */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] max-w-3xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]"
            >
              {t.heroTitle}
            </motion.h1>

            {/* Subtitle - Crisp & Legible */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-5 text-sm sm:text-base text-stone-100 max-w-2xl font-medium leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            >
              {t.heroSubtitle}
            </motion.p>

            {/* Archive Metadata Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[11px] sm:text-xs font-semibold text-stone-200"
            >
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 shadow-md">
                <MapPin className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <span>Iconic Sunlit Boulevards &amp; Hidden Cafés</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 shadow-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>40+ Curated City Itineraries</span>
              </div>
            </motion.div>

            {/* CTA Buttons: Get Started & Explore Kyoto Guide */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onStartPlanning}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-7 py-3.5 text-xs font-bold text-white hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/30 active:scale-95 cursor-pointer"
              >
                <span>{t.getStarted}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onSelectDestination(destinations[0])}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-stone-900/90 hover:bg-stone-900 border border-white/30 px-7 py-3.5 text-xs font-bold text-white backdrop-blur-md transition-all shadow-xl hover:border-white/50 active:scale-95 cursor-pointer"
              >
                <Compass className="h-4 w-4 text-blue-400" />
                <span>Explore Kyoto Guide</span>
              </button>
            </motion.div>

          </div>

        </div>
      </section>

      {/* Popular Destinations Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Handpicked retreats</span>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white mt-1">
              {t.popularDestinations}
            </h2>
          </div>
          <button 
            onClick={onStartPlanning}
            className="text-xs font-bold text-stone-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <span>Create custom plan</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popular.map((dest, idx) => {
            const isWishlisted = wishlistIds.includes(dest.id);
            return (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#e4ddd0] bg-[#fcfbf7] shadow-sm hover:shadow-xl transition-all duration-300 dark:border-stone-800 dark:bg-stone-900"
              >
                {/* Photo frame */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  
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
                    <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-300">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{dest.city}, {dest.country}</span>
                    </div>
                  </div>
                </div>

                {/* Content info */}
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-sans text-lg font-bold text-stone-900 dark:text-white">
                      {dest.name}
                    </h3>
                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400 font-medium">
                      {dest.tagline}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-stone-400 line-clamp-2">
                      {dest.overview}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#ede7dc] flex items-center justify-between dark:border-stone-800 text-[11px] font-bold">
                    <span className="text-stone-500 dark:text-stone-400 uppercase tracking-wider">Level: {dest.budgetLevel}</span>
                    <button
                      onClick={() => onSelectDestination(dest)}
                      className="text-stone-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Explore details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Banner highlight */}
      <section className="bg-[#ede7da] border-y border-[#ded6c5] dark:bg-stone-900 dark:border-stone-800 py-16 text-stone-900 dark:text-white w-full transition-colors">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#ded5c4] dark:border-white/10 text-stone-900 dark:text-white shadow-sm">
              <Shield className="h-6 w-6 text-amber-600 dark:text-amber-300" />
            </div>
            <h4 className="font-sans text-base font-bold tracking-tight">Verified Expert Advice</h4>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed max-w-xs">
              Every curated place features emergency contacts, cultural etiquette, airport instructions, and safety profiles.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#ded5c4] dark:border-white/10 text-stone-900 dark:text-white shadow-sm">
              <Award className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="font-sans text-base font-bold tracking-tight">Unsolicited Hidden Gems</h4>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed max-w-xs">
              Avoid commercial tourist traps. We provide secret moss temples, hidden gorges, and authentic street markets.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-white/5 border border-[#ded5c4] dark:border-white/10 text-stone-900 dark:text-white shadow-sm">
              <Compass className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="font-sans text-base font-bold tracking-tight">Interactive Timelines</h4>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed max-w-xs">
              Drag-and-drop actions let you arrange travel itineraries seamlessly, syncing budget cost limits in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* Trending Destinations Accordion Gallery Layout */}
      <section className="mx-auto max-w-7xl px-6 py-20 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Interactive Spotlight</span>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white mt-1">
              {t.trendingDestinations}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              Hover across destinations to expand panels with dynamic 3D perspective, or click any card to explore the full guide.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-semibold text-stone-600 dark:text-stone-300 bg-[#f4eee3] dark:bg-stone-900 px-3.5 py-1.5 rounded-full border border-[#ded6c5] dark:border-stone-800">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            <span>Hover to expand • Click to explore</span>
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-3xl p-2.5 sm:p-3.5 bg-[#f4eee3] dark:bg-stone-900/60 border border-[#e2d9ca] dark:border-stone-800 shadow-sm">
          <AccordionGallery
            items={accordionGalleryItems}
            defaultIndex={0}
            expandRatio={0.5}
            height={490}
            gap={14}
            radius={20}
            accentColor="#d4af37"
            overlayColor="#05030a"
            textColor="#ffffff"
            grayscale={false}
            duration={0.8}
            ease="expo.out"
            parallax={0.65}
            tilt={14}
            stagger={0.08}
            trigger="hover"
            onItemSelect={(item) => {
              const dest = destinations.find(d => d.id === item.id);
              if (dest) onSelectDestination(dest);
            }}
          />
        </div>
      </section>

      {/* Weekend Getaways Section */}
      <section className="bg-[#ede7da] border-y border-[#ded6c5] py-20 w-full dark:bg-stone-900/30 dark:border-stone-800 transition-colors">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center md:text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Quick Escapes</span>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-stone-900 dark:text-white mt-1">
              Weekend Getaway Ideas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {weekendEscapes.map((esc, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-4 rounded-xl bg-[#fcfbf7] p-4 border border-[#e4ddd0] shadow-sm dark:bg-stone-900 dark:border-stone-800"
              >
                <img
                  src={esc.image}
                  alt={esc.title}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-lg object-cover shrink-0"
                />
                <div>
                  <h4 className="font-sans text-xs font-bold text-stone-900 dark:text-white line-clamp-1">
                    {esc.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-stone-500 dark:text-stone-400 font-bold uppercase">
                    <span>{esc.duration}</span>
                    <span>•</span>
                    <span>{esc.cost}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Testimonials Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Aesthetics in practice</span>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white mt-1">
              Endorsed by Explorers
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-xl">
              Authentic stories and recommendations from wanderers, cultural historians, and luxury jetsetters who plan with Atlasly.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#f4eee3] dark:bg-stone-900 px-4 py-2.5 rounded-2xl border border-[#ded6c5] dark:border-stone-800 shrink-0">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <div className="text-left border-l border-stone-300 dark:border-stone-700 pl-3">
              <div className="font-bold text-xs text-stone-900 dark:text-white">4.9 / 5.0 Average</div>
              <div className="text-[10px] text-stone-500 dark:text-stone-400">3,400+ Verified Expeditions</div>
            </div>
          </div>
        </div>

        {/* Review Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {reviewCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedReviewCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedReviewCategory === cat.id
                  ? 'bg-stone-900 text-white shadow-sm dark:bg-stone-100 dark:text-stone-900'
                  : 'bg-[#f4eee3] text-stone-600 hover:bg-[#eae2d3] border border-[#ded6c5] dark:bg-stone-900 dark:text-stone-300 dark:border-stone-800 dark:hover:bg-stone-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => {
            const isLiked = !!helpfulLikes[review.id];
            const currentHelpfulCount = review.helpfulCount + (isLiked ? 1 : 0);

            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="flex flex-col justify-between rounded-2xl border border-[#e4ddd0] bg-[#fcfbf7] p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900 transition-all hover:shadow-md hover:border-stone-400/50 dark:hover:border-stone-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 bg-[#ede7da] dark:bg-stone-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <MapPin className="h-2.5 w-2.5 text-rose-500" />
                      {review.destination}
                    </span>
                  </div>

                  <h4 className="font-sans text-sm font-bold text-stone-900 dark:text-white leading-snug mb-2">
                    &quot;{review.headline}&quot;
                  </h4>

                  <p className="font-sans text-xs leading-relaxed text-stone-600 dark:text-stone-300 line-clamp-4">
                    {review.content}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ede7da] dark:border-stone-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-inner ${review.avatarBg}`}>
                      {review.avatarInitials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <h5 className="font-sans text-xs font-bold text-stone-900 dark:text-white line-clamp-1">
                          {review.author}
                        </h5>
                        {review.verified && (
                          <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-[10px] text-stone-500 dark:text-stone-400 font-medium line-clamp-1">
                        {review.role} • {review.location}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleHelpful(review.id)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors shrink-0 ${
                      isLiked
                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400'
                        : 'bg-[#f4eee3] text-stone-500 hover:text-stone-800 dark:bg-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
                    }`}
                    title="Mark review as helpful"
                  >
                    <ThumbsUp className={`h-3 w-3 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{currentHelpfulCount}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global Explorer Trust & Community Note */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#efeae1] via-[#f7f4ed] to-[#efeae1] dark:from-stone-900 dark:via-stone-900/80 dark:to-stone-900 p-6 border border-[#ded6c5] dark:border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-stone-900 dark:text-white">Have you traveled with Atlasly recently?</h4>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">Share your field notes and photos to be featured on our curated explorer board.</p>
            </div>
          </div>
          <button
            onClick={onStartPlanning}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white dark:bg-stone-100 dark:hover:bg-white dark:text-stone-900 text-xs font-bold rounded-xl transition-all shadow-sm shrink-0 flex items-center gap-1.5"
          >
            <span>Plan Your Next Journey</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

    </div>
  );
}

