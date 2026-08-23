/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import L from 'leaflet';
import {
  Search,
  Plane,
  MapPin,
  Compass,
  Layers,
  Sparkles,
  ArrowRight,
  Sun,
  ShieldCheck,
  RotateCcw,
  X,
  Navigation,
  Globe,
  ChevronRight,
  ExternalLink,
  Flame,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { LanguageCode, translations } from '../utils/translation';

// Destination Images
import reykjavikImage from '../assets/images/reykjavik_iceland_1786878325501.jpg';
import amalfiCoastImage from '../assets/images/amalfi_coast_luxury_1786879063368.jpg';
import kyotoImage from '../assets/images/kyoto_japan_sunset_1786880217613.jpg';
import parisImage from '../assets/images/paris_eiffel_perfect_1786888567341.jpg';
import capetownImage from '../assets/images/camps_bay_stunning_beach_1786896037239.jpg';
import baliImage from '../assets/images/bali_paradise_temple_1786889199837.jpg';
import nycImage from '../assets/images/times_square_nyc_1787325668647.jpg';
import dubaiImage from '../assets/images/dubai_burjkhalifa_skyline_1786903084507.jpg';
import santoriniImage from '../assets/images/santorini_oia_cliffs_1786903099745.jpg';
import barcelonaImage from '../assets/images/barcelona_sagrada_city_1786903115446.jpg';
import kashmirImage from '../assets/images/kashmir_dal_lake_1786903129952.jpg';
import sydneyImage from '../assets/images/sydney_harbour_opera_1786903144575.jpg';
import goaImage from '../assets/images/goa_paradise_sunset_1787497986190.jpg';

interface MapViewProps {
  lang: LanguageCode;
  onStartPlanningWithDest: (destName: string) => void;
}

export interface MapDestination {
  id: string;
  name: string;
  city: string;
  country: string;
  continent: string;
  lat: number;
  lng: number;
  rating: number;
  tempC: number;
  weather: string;
  safety: string;
  tagline: string;
  image: string;
  highlight: string;
  mustEat: string;
}

export const MAP_DESTINATIONS: MapDestination[] = [
  {
    id: 'nyc',
    name: 'New York City',
    city: 'New York City',
    country: 'USA',
    continent: 'Americas',
    lat: 40.7128,
    lng: -74.006,
    rating: 4.9,
    tempC: 24,
    weather: 'Sunny & Bright',
    safety: 'Safe (8.6/10)',
    tagline: 'The glowing neon billboards of Times Square and iconic Manhattan skyline.',
    image: nycImage,
    highlight: 'Times Square & Broadway',
    mustEat: 'Folded NY Style Pizza & Bagel with Lox',
  },
  {
    id: 'goa',
    name: 'Goa',
    city: 'Goa',
    country: 'India',
    continent: 'Asia',
    lat: 15.2993,
    lng: 74.124,
    rating: 4.8,
    tempC: 30,
    weather: 'Tropical Sunset Breeze',
    safety: 'Very Safe (9.0/10)',
    tagline: 'Golden palm beaches, relaxed Susegad coastal shacks, and pastel Latin quarters.',
    image: goaImage,
    highlight: 'Palolem Beach & Fontainhas',
    mustEat: 'Goan Kingfish Thali & Rava Prawns',
  },
  {
    id: 'paris',
    name: 'Paris',
    city: 'Paris',
    country: 'France',
    continent: 'Europe',
    lat: 48.8566,
    lng: 2.3522,
    rating: 4.9,
    tempC: 21,
    weather: 'Pleasant & Mild',
    safety: 'Safe (8.5/10)',
    tagline: 'Timeless romantic boulevards, Louvre masterworks, and golden Eiffel Tower lights.',
    image: parisImage,
    highlight: 'Eiffel Tower & Seine Cruise',
    mustEat: 'Warm Butter Croissants & Duck Confit',
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    city: 'Kyoto',
    country: 'Japan',
    continent: 'Asia',
    lat: 35.0116,
    lng: 135.7681,
    rating: 4.9,
    tempC: 19,
    weather: 'Clear Skies',
    safety: 'Extreme Safety (9.8/10)',
    tagline: 'Ancient cedar shrines, golden zen pavilions, and tranquil bamboo groves.',
    image: kyotoImage,
    highlight: 'Fushimi Inari & Golden Pavilion',
    mustEat: 'Traditional Multi-course Kaiseki',
  },
  {
    id: 'bali',
    name: 'Bali',
    city: 'Ubud & Seminyak',
    country: 'Indonesia',
    continent: 'Asia',
    lat: -8.4095,
    lng: 115.1889,
    rating: 4.9,
    tempC: 29,
    weather: 'Tropical Warmth',
    safety: 'Safe (8.7/10)',
    tagline: 'Emerald terraced rice fields, coastal clifftop temples, and serene wellness retreats.',
    image: baliImage,
    highlight: 'Tegallalang Rice Terraces',
    mustEat: 'Nasi Campur & Crispy Duck',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    city: 'Oia & Fira',
    country: 'Greece',
    continent: 'Europe',
    lat: 36.3932,
    lng: 25.4615,
    rating: 4.9,
    tempC: 27,
    weather: 'Aegean Sunshine',
    safety: 'Very Safe (9.4/10)',
    tagline: 'Gleaming white cliffside villas, iconic cobalt domes, and world-famous caldera sunsets.',
    image: santoriniImage,
    highlight: 'Oia Sunset & Caldera Cruise',
    mustEat: 'Tomatokeftedes & Fresh Grilled Octopus',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    continent: 'Asia',
    lat: 25.2048,
    lng: 55.2708,
    rating: 4.8,
    tempC: 33,
    weather: 'Sunny & Warm',
    safety: 'Extremely Safe (9.8/10)',
    tagline: 'Towering architectural marvels, luxury desert safaris, and glowing skylines.',
    image: dubaiImage,
    highlight: 'Burj Khalifa & Desert Safari',
    mustEat: 'Emirati Machboos & Camel Milk Ice Cream',
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    city: 'Barcelona',
    country: 'Spain',
    continent: 'Europe',
    lat: 41.3879,
    lng: 2.1699,
    rating: 4.8,
    tempC: 25,
    weather: 'Mediterranean Breeze',
    safety: 'Safe (8.4/10)',
    tagline: 'Gaudí’s surreal masterpieces, lively Gothic alleyways, and tapas crawl streets.',
    image: barcelonaImage,
    highlight: 'Sagrada Família & Park Güell',
    mustEat: 'Tapas, Patatas Bravas & Paella',
  },
  {
    id: 'kashmir',
    name: 'Kashmir',
    city: 'Srinagar & Gulmarg',
    country: 'India',
    continent: 'Asia',
    lat: 34.0837,
    lng: 74.7973,
    rating: 4.9,
    tempC: 17,
    weather: 'Crisp Mountain Breeze',
    safety: 'Welcoming (8.9/10)',
    tagline: 'Tranquil Dal Lake wooden houseboats, pine valleys, and snow-capped Himalayan peaks.',
    image: kashmirImage,
    highlight: 'Dal Lake Shikara & Gulmarg Gondola',
    mustEat: 'Kashmiri Wazwan & Saffron Kehwa',
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    city: 'Positano',
    country: 'Italy',
    continent: 'Europe',
    lat: 40.6281,
    lng: 14.485,
    rating: 4.9,
    tempC: 26,
    weather: 'Warm Mediterranean Sun',
    safety: 'Very Safe (9.1/10)',
    tagline: 'Pastel cliffside villages tumbling down to azure Tyrrhenian waters and lemon orchards.',
    image: amalfiCoastImage,
    highlight: 'Path of the Gods & Marina Grande',
    mustEat: 'Scialatielli ai Frutti di Mare & Limoncello',
  },
  {
    id: 'reykjavik',
    name: 'Reykjavik',
    city: 'Reykjavik',
    country: 'Iceland',
    continent: 'Europe',
    lat: 64.1466,
    lng: -21.9426,
    rating: 4.9,
    tempC: 6,
    weather: 'Crisp Nordic Breeze',
    safety: 'Exceptional (9.9/10)',
    tagline: 'Surreal volcanic geysers, steaming geothermal lagoons, and glowing Northern Lights.',
    image: reykjavikImage,
    highlight: 'Blue Lagoon & Golden Circle',
    mustEat: 'Icelandic Langoustine Soup',
  },
  {
    id: 'capetown',
    name: 'Cape Town',
    city: 'Cape Town',
    country: 'South Africa',
    continent: 'Africa',
    lat: -33.9249,
    lng: 18.4241,
    rating: 4.8,
    tempC: 23,
    weather: 'Sunny Ocean Breeze',
    safety: 'Standard (7.8/10)',
    tagline: 'Majestic Table Mountain backdrop, dramatic coastal drives, and Camps Bay tidal pools.',
    image: capetownImage,
    highlight: 'Table Mountain Cableway & Boulders Beach',
    mustEat: 'Cape Malay Bobotie & Fresh Seafood',
  },
  {
    id: 'sydney',
    name: 'Sydney',
    city: 'Sydney',
    country: 'Australia',
    continent: 'Oceania',
    lat: -33.8688,
    lng: 151.2093,
    rating: 4.9,
    tempC: 22,
    weather: 'Pleasant Coastal Air',
    safety: 'Exceptional (9.6/10)',
    tagline: 'Iconic Sydney Opera House sails, world-famous Bondi waves, and sparkling harbour waters.',
    image: sydneyImage,
    highlight: 'Sydney Opera House & Bondi Coast Walk',
    mustEat: 'Sydney Rock Oysters & Flat White',
  },
];

// Great-circle Haversine formula calculation
function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

// Generate curved points for flight path
function getCurvedPath(start: [number, number], end: [number, number], numPoints = 80): [number, number][] {
  const points: [number, number][] = [];
  const [lat1, lng1] = start;
  const [lat2, lng2] = end;

  // Midpoint with curve offset
  const midLat = (lat1 + lat2) / 2;
  const midLng = (lng1 + lng2) / 2;

  // Arc height based on distance
  const dist = Math.sqrt((lat2 - lat1) ** 2 + (lng2 - lng1) ** 2);
  const arcHeight = Math.min(Math.max(dist * 0.25, 4), 25);
  
  // Bend northward if both in northern hemisphere, otherwise natural bend
  const bendLat = midLat + arcHeight;

  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints;
    // Quadratic Bezier interpolation
    const lat = (1 - t) * (1 - t) * lat1 + 2 * (1 - t) * t * bendLat + t * t * lat2;
    const lng = (1 - t) * (1 - t) * lng1 + 2 * (1 - t) * t * midLng + t * t * lng2;
    points.push([lat, lng]);
  }
  return points;
}

export default function MapView({ lang, onStartPlanningWithDest }: MapViewProps) {
  const t = translations[lang] || translations.en;
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const flightLayerRef = useRef<L.LayerGroup | null>(null);
  const planeMarkerRef = useRef<L.Marker | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // States: Exactly 3 curated high-fidelity map modes
  const [mapStyle, setMapStyle] = useState<'voyager' | 'satellite' | 'dark'>('voyager');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDest, setSelectedDest] = useState<MapDestination | null>(MAP_DESTINATIONS[0]);
  
  // Flight Simulator State
  const [flightOrigin, setFlightOrigin] = useState<MapDestination>(MAP_DESTINATIONS[0]); // NYC
  const [flightTarget, setFlightTarget] = useState<MapDestination>(MAP_DESTINATIONS[1]); // Goa
  const [isFlying, setIsFlying] = useState<boolean>(false);
  const [flightProgress, setFlightProgress] = useState<number>(0);

  // Filtered destinations for search
  const searchResults = MAP_DESTINATIONS.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 3 Curated, high-fidelity tile layer sources
  const tileLayers = {
    // 1. Google Clean (CartoDB Voyager with crisp POIs & labels)
    voyager: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    // 2. Satellite 3D (ESRI High-res World Satellite Imagery)
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    // 3. Night Radar (CartoDB Dark Matter with high-contrast night aesthetics)
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Create Leaflet map centered globally
    const map = L.map(mapContainerRef.current, {
      center: [25, 20],
      zoom: 3,
      minZoom: 2,
      maxZoom: 18,
      zoomControl: false,
      attributionControl: false,
    });

    // Add CartoDB Voyager by default (Google Clean)
    L.tileLayer(tileLayers.voyager, {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Zoom control in bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Layer group for flight path and airplane
    const flightLayer = L.layerGroup().addTo(map);
    flightLayerRef.current = flightLayer;

    // Custom Google-style Pin Generator with photo avatars & rating badges
    MAP_DESTINATIONS.forEach((dest) => {
      const pinHtml = `
        <div class="group relative flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-120 hover:z-50">
          <div class="flex items-center gap-1.5 pl-1 pr-3 py-1 rounded-full bg-white dark:bg-stone-900 text-stone-900 dark:text-white font-bold text-xs shadow-2xl border-2 border-rose-500/80 dark:border-rose-400 whitespace-nowrap backdrop-blur-md">
            <img src="${dest.image}" class="w-6 h-6 rounded-full object-cover border border-white dark:border-stone-800 shrink-0" />
            <div class="flex flex-col text-left leading-none">
              <span class="text-[11px] font-extrabold tracking-tight">${dest.city}</span>
              <span class="text-[9px] text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-0.5">★ ${dest.rating} • ${dest.tempC}°C</span>
            </div>
          </div>
          <div class="absolute -bottom-1.5 w-3 h-3 bg-white dark:bg-stone-900 border-r-2 border-b-2 border-rose-500/80 dark:border-rose-400 rotate-45"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: pinHtml,
        iconSize: [110, 38],
        iconAnchor: [55, 38],
      });

      const marker = L.marker([dest.lat, dest.lng], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        setSelectedDest(dest);
        map.flyTo([dest.lat, dest.lng], Math.max(map.getZoom(), 5), { duration: 1.2 });
      });
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Tile Layer when style changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    const selectedUrl = tileLayers[mapStyle];
    L.tileLayer(selectedUrl, {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);
  }, [mapStyle]);

  // Trigger smooth flight animation from Origin to Target
  const startFlightAnimation = (origin: MapDestination, target: MapDestination) => {
    if (!mapInstanceRef.current || !flightLayerRef.current) return;
    const map = mapInstanceRef.current;
    const flightLayer = flightLayerRef.current;

    // Clear previous flight overlays
    flightLayer.clearLayers();
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setIsFlying(true);
    setFlightProgress(0);

    const startCoord: [number, number] = [origin.lat, origin.lng];
    const endCoord: [number, number] = [target.lat, target.lng];
    const curvedPathPoints = getCurvedPath(startCoord, endCoord, 120);

    // Fit map bounds to view both points nicely with padding
    const bounds = L.latLngBounds([startCoord, endCoord]);
    map.fitBounds(bounds, { padding: [80, 80], maxZoom: 5, animate: true, duration: 1.2 });

    // Draw dashed great-circle flight line
    const flightPolyline = L.polyline(curvedPathPoints, {
      color: '#e11d48', // rose-600
      weight: 3.5,
      dashArray: '6, 8',
      opacity: 0.85,
    }).addTo(flightLayer);

    // Airplane Icon with Rotation
    const createPlaneIcon = (angle: number) => {
      return L.divIcon({
        className: 'airplane-marker',
        html: `
          <div style="transform: rotate(${angle}deg); transition: transform 0.05s ease;" class="relative flex items-center justify-center w-10 h-10 -ml-5 -mt-5">
            <div class="absolute inset-0 bg-rose-500/20 rounded-full animate-ping"></div>
            <div class="relative bg-rose-600 text-white p-2 rounded-full shadow-2xl border-2 border-white flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
              </svg>
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });
    };

    const planeMarker = L.marker(startCoord, { icon: createPlaneIcon(0) }).addTo(flightLayer);
    planeMarkerRef.current = planeMarker;

    // Animation Loop
    let currentIndex = 0;
    const totalPoints = curvedPathPoints.length;
    const animationDuration = 5000; // 5 seconds
    const intervalTime = animationDuration / totalPoints;
    let lastTime = performance.now();

    const animateStep = (time: number) => {
      if (time - lastTime >= intervalTime) {
        lastTime = time;
        currentIndex++;

        if (currentIndex < totalPoints) {
          const currentPt = curvedPathPoints[currentIndex];
          const prevPt = curvedPathPoints[currentIndex - 1];

          // Compute plane bearing/heading in degrees
          const dLng = currentPt[1] - prevPt[1];
          const dLat = currentPt[0] - prevPt[0];
          const angle = (Math.atan2(dLng, dLat) * 180) / Math.PI;

          planeMarker.setLatLng(currentPt);
          planeMarker.setIcon(createPlaneIcon(angle));

          setFlightProgress(Math.round((currentIndex / totalPoints) * 100));
          animationFrameRef.current = requestAnimationFrame(animateStep);
        } else {
          // Flight Completed
          planeMarker.setLatLng(endCoord);
          setIsFlying(false);
          setFlightProgress(100);
          setSelectedDest(target);
          map.flyTo(endCoord, 5, { duration: 1.5 });
        }
      } else {
        animationFrameRef.current = requestAnimationFrame(animateStep);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animateStep);
  };

  // Distance & Flight Duration Calculation
  const flightDistance = calculateDistanceKm(flightOrigin.lat, flightOrigin.lng, flightTarget.lat, flightTarget.lng);
  const flightHours = Math.floor(flightDistance / 850);
  const flightMins = Math.round(((flightDistance / 850) - flightHours) * 60);

  // Quick pan to city from header search
  const handleSelectCity = (dest: MapDestination) => {
    setSelectedDest(dest);
    setSearchQuery('');
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([dest.lat, dest.lng], 5, { duration: 1.2 });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 w-full flex flex-col gap-6 font-sans">
      
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              <Globe className="h-3 w-3" />
              Atlasly World Navigator
            </span>
            <span className="text-xs text-stone-500 font-medium">13 Curated Destinations</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900 dark:text-white mt-1">
            {t.exploreMaps}
          </h2>
        </div>

        {/* Quick Search & Filter Input (Google Maps Style) */}
        <div className="relative w-full md:w-80">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destination, city, country..."
              className="w-full pl-10 pr-9 py-2 rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-white text-xs font-medium placeholder-stone-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {searchQuery && searchResults.length > 0 && (
            <div className="absolute top-full mt-1.5 left-0 right-0 z-50 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-2xl shadow-xl overflow-hidden max-h-60 overflow-y-auto">
              {searchResults.map((dest) => (
                <button
                  key={dest.id}
                  onClick={() => handleSelectCity(dest)}
                  className="w-full px-4 py-2.5 text-left text-xs font-semibold flex items-center justify-between hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors border-b border-stone-100 dark:border-stone-800 last:border-0"
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                    <div>
                      <div className="font-bold text-stone-900 dark:text-white">{dest.name}</div>
                      <div className="text-[10px] text-stone-500">{dest.country} • {dest.continent}</div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-bold">
                    ★ {dest.rating}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Flight Route Bar (Plane flying from A to B) */}
      <div className="bg-gradient-to-r from-rose-50 via-white to-amber-50 dark:from-stone-900 dark:via-stone-900 dark:to-stone-800/80 p-4 sm:p-5 rounded-3xl border border-rose-200/80 dark:border-stone-700 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-500/20">
            <Plane className={`h-5 w-5 ${isFlying ? 'animate-bounce' : ''}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Live Flight Path Simulator
              </span>
              {isFlying && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 animate-pulse">
                  IN FLIGHT • {flightProgress}%
                </span>
              )}
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
              Watch a plane fly smoothly along great-circle geodesics across continents.
            </p>
          </div>
        </div>

        {/* Flight Route Selectors & Action Button */}
        <div className="flex items-center flex-wrap gap-2.5 w-full lg:w-auto">
          {/* Origin Picker */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-stone-800 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-[11px] font-bold text-stone-400">From:</span>
            <select
              value={flightOrigin.id}
              onChange={(e) => {
                const found = MAP_DESTINATIONS.find((d) => d.id === e.target.value);
                if (found) setFlightOrigin(found);
              }}
              className="bg-transparent text-xs font-bold text-stone-900 dark:text-white focus:outline-none cursor-pointer"
            >
              {MAP_DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id} className="text-stone-900 bg-white">
                  {d.city} ({d.country})
                </option>
              ))}
            </select>
          </div>

          <ArrowRight className="h-4 w-4 text-stone-400 hidden sm:block" />

          {/* Destination Picker */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-stone-800 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-[11px] font-bold text-stone-400">To:</span>
            <select
              value={flightTarget.id}
              onChange={(e) => {
                const found = MAP_DESTINATIONS.find((d) => d.id === e.target.value);
                if (found) setFlightTarget(found);
              }}
              className="bg-transparent text-xs font-bold text-stone-900 dark:text-white focus:outline-none cursor-pointer"
            >
              {MAP_DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id} className="text-stone-900 bg-white">
                  {d.city} ({d.country})
                </option>
              ))}
            </select>
          </div>

          {/* Fly Now Button */}
          <button
            onClick={() => startFlightAnimation(flightOrigin, flightTarget)}
            disabled={isFlying || flightOrigin.id === flightTarget.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-md transition-all cursor-pointer ${
              isFlying
                ? 'bg-stone-400 cursor-not-allowed'
                : flightOrigin.id === flightTarget.id
                ? 'bg-stone-300 dark:bg-stone-700 cursor-not-allowed'
                : 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/30 hover:scale-105 active:scale-95'
            }`}
          >
            <Plane className="h-3.5 w-3.5" />
            <span>{isFlying ? 'Aircraft In Transit...' : 'Fly Route ✈️'}</span>
          </button>
        </div>
      </div>

      {/* Main Map Container + Floating Overlay Card */}
      <div className="relative w-full h-[580px] rounded-3xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-2xl">
        
        {/* Leaflet Map DOM Element */}
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Map Style Selector Controls (Top Right Overlay - 3 Curated Modes) */}
        <div className="absolute top-4 right-4 z-[400] flex items-center gap-1 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md p-1.5 rounded-2xl border border-stone-200/90 dark:border-stone-700 shadow-xl">
          <button
            onClick={() => setMapStyle('voyager')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              mapStyle === 'voyager'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <span>🗺️</span>
            <span>Google Clean</span>
          </button>
          <button
            onClick={() => setMapStyle('satellite')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              mapStyle === 'satellite'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <span>🛰️</span>
            <span>Satellite 3D</span>
          </button>
          <button
            onClick={() => setMapStyle('dark')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              mapStyle === 'dark'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            <span>🌙</span>
            <span>Night Radar</span>
          </button>
        </div>

        {/* Quick Hub Navigation Chips (Top Left Overlay) */}
        <div className="absolute top-4 left-4 z-[400] hidden sm:flex items-center gap-1.5 overflow-x-auto max-w-[55%] no-scrollbar">
          {MAP_DESTINATIONS.slice(0, 6).map((dest) => (
            <button
              key={dest.id}
              onClick={() => handleSelectCity(dest)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border transition-all whitespace-nowrap shadow-sm cursor-pointer ${
                selectedDest?.id === dest.id
                  ? 'bg-rose-600 text-white border-rose-500 shadow-rose-500/30'
                  : 'bg-white/85 dark:bg-stone-900/85 text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:bg-white'
              }`}
            >
              {dest.city}
            </button>
          ))}
        </div>

        {/* Selected Destination Floating Popup Card (Bottom Left Overlay) */}
        {selectedDest && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={selectedDest.id}
            className="absolute bottom-4 left-4 z-[400] w-[90%] sm:w-88 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md rounded-3xl border border-stone-200/90 dark:border-stone-700 shadow-2xl p-4 overflow-hidden"
          >
            {/* Header Image Thumbnail */}
            <div className="relative h-32 w-full rounded-2xl overflow-hidden mb-3">
              <img
                src={selectedDest.image}
                alt={selectedDest.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-amber-400 text-xs font-bold">
                ★ {selectedDest.rating}
              </div>

              <div className="absolute bottom-2.5 left-3 text-white">
                <h4 className="text-base font-extrabold leading-tight">{selectedDest.name}</h4>
                <p className="text-[11px] text-stone-200 font-medium">{selectedDest.country} • {selectedDest.continent}</p>
              </div>
            </div>

            {/* Quick Specs Strip */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="p-2 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-100 dark:border-stone-800">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-stone-400">Weather</span>
                <span className="text-xs font-bold text-stone-900 dark:text-white flex items-center gap-1 mt-0.5">
                  <Sun className="h-3 w-3 text-amber-500" />
                  {selectedDest.tempC}°C • {selectedDest.weather.split(' ')[0]}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-100 dark:border-stone-800">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-stone-400">Safety Index</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="h-3 w-3" />
                  {selectedDest.safety}
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed mb-3 line-clamp-2">
              {selectedDest.tagline}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setFlightTarget(selectedDest);
                  startFlightAnimation(flightOrigin, selectedDest);
                }}
                className="flex-1 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plane className="h-3.5 w-3.5" />
                <span>Fly Here</span>
              </button>

              <button
                onClick={() => onStartPlanningWithDest(selectedDest.name)}
                className="flex-1 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-white dark:hover:bg-stone-100 text-white dark:text-stone-900 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Plan Trip</span>
              </button>
            </div>
          </motion.div>
        )}

      </div>

      {/* Quick Destination Cards Carousel */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-rose-500" />
            Explore Hubs on Map
          </h3>
          <span className="text-xs text-stone-500">Click any card to fly or center map</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {MAP_DESTINATIONS.slice(0, 6).map((dest) => (
            <button
              key={dest.id}
              onClick={() => handleSelectCity(dest)}
              className={`group flex flex-col p-2 rounded-2xl border text-left transition-all cursor-pointer ${
                selectedDest?.id === dest.id
                  ? 'bg-white dark:bg-stone-900 border-rose-500 shadow-md ring-2 ring-rose-500/20'
                  : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 hover:border-stone-300'
              }`}
            >
              <div className="relative h-20 w-full rounded-xl overflow-hidden mb-2">
                <img
                  src={dest.image}
                  alt={dest.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-bold">
                  {dest.tempC}°C
                </span>
              </div>
              <span className="font-bold text-xs text-stone-900 dark:text-white truncate">{dest.name}</span>
              <span className="text-[10px] text-stone-500 truncate">{dest.country}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
