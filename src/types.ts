/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Activity {
  id: string;
  title: string;
  timeOfDay: 'morning' | 'afternoon' | 'evening';
  description: string;
  location: string;
  estimatedCost: number;
  mapsUrl?: string;
  type: 'attraction' | 'food' | 'hotel' | 'transport' | 'activity';
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: Activity[];
}

export interface Expense {
  id: string;
  category: 'Flights' | 'Hotels' | 'Food' | 'Transport' | 'Shopping' | 'Activities' | 'Visa' | 'Insurance' | 'Emergency' | 'Miscellaneous';
  amount: number;
  description: string;
  date: string;
}

export interface PackingItem {
  id: string;
  name: string;
  category: string;
  packed: boolean;
}

export interface TravelGoal {
  id: string;
  title: string;
  target: string;
  progress: number; // 0 to 100
  category: string;
}

export interface Trip {
  id: string;
  destination: string;
  destinationDetails?: Destination;
  startDate: string;
  endDate: string;
  daysCount: number;
  budget: number;
  travelersCount: number;
  travelStyle: string;
  activities: string[];
  foodPref: string;
  transportPref: string;
  accommodationType: string;
  itinerary: ItineraryDay[];
  expenses: Expense[];
  packingList: PackingItem[];
  goals: TravelGoal[];
}

export interface Destination {
  id: string;
  name: string;
  city: string;
  country: string;
  continent: string;
  budgetLevel: 'Budget' | 'Moderate' | 'Luxury';
  weatherCategory: 'Beach' | 'Mountains' | 'Snow' | 'Islands' | 'Nature' | 'City';
  image: string;
  rating: number;
  tagline: string;
  
  // Immersive Details
  overview: string;
  bestTimeToVisit: string;
  climate: string;
  currency: string;
  language: string;
  visaRequirements: string;
  safetyInfo: string;
  localTransport: string;
  airportInfo: string;
  emergencyContacts: string;
  internetAvailability: string;
  localCustoms: string;
  thingsToAvoid: string;
  culturalEtiquette: string;
  famousFoods: string[];
  streetFoodGuide: string;
  shoppingMarkets: string[];
  hiddenGems: string[];
  touristTraps: string[];
  photographySpots: string[];
  sunsetSpots: string[];
  beaches?: string[];
  hikingTrails?: string[];
  museums?: string[];
  historicalPlaces?: string[];
  hotels: { name: string; type: 'budget' | 'luxury' | 'family'; price: number }[];
  restaurants: { name: string; type: string; specialty: string }[];
}

export interface WeatherForecast {
  day: string;
  temp: number;
  condition: string;
  rainfall: string;
  humidity: number;
  windSpeed: string;
  uvIndex: number;
  airQuality: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
}
