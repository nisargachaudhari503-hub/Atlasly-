/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Destination, BlogPost } from '../types';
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

export const curatedDestinations: Destination[] = [
  {
    id: 'kyoto-japan',
    name: 'Kyoto',
    city: 'Kyoto',
    country: 'Japan',
    continent: 'Asia',
    budgetLevel: 'Moderate',
    weatherCategory: 'City',
    image: kyotoImage,
    rating: 4.9,
    tagline: 'Ancient temples, sublime gardens, and traditional teahouses.',
    overview: 'Kyoto, once the capital of Japan, is a city on the island of Honshu. It is famous for its numerous classical Buddhist temples, as well as gardens, imperial palaces, Shinto shrines and traditional wooden houses. It’s also known for formal traditions such as kaiseki dining and geisha entertainers.',
    bestTimeToVisit: 'October to November (Autumn foliage) or April (Cherry blossoms)',
    climate: 'Temperate with distinct seasons. Warm summers and chilly winters.',
    currency: 'Japanese Yen (JPY)',
    language: 'Japanese',
    visaRequirements: 'Visa-free for up to 90 days for over 60 countries (US, EU, UK, etc.)',
    safetyInfo: 'Extremely safe. Low crime rates. Safe to walk alone at night.',
    localTransport: 'Extremely efficient bus and subway system. ICOCA card is highly recommended.',
    airportInfo: 'Access via Kansai International Airport (KIX) or Itami Airport (ITM) in Osaka, then Haruka Express train to Kyoto (75 mins).',
    emergencyContacts: '110 (Police), 119 (Ambulance/Fire), English Helpline: 0570-000-911',
    internetAvailability: 'High-speed Wi-Fi widely available in hotels, cafes, and major stations. Pocket Wi-Fi or eSIM is recommended.',
    localCustoms: 'Bow when greeting. Do not tip in restaurants or taxis. Always take off your shoes when entering homes or temples.',
    thingsToAvoid: 'Do not chase or take photos of Geishas on private streets in Gion. Do not walk and eat at the same time.',
    culturalEtiquette: 'Speak softly in public transport. Keep left on escalators. Handle cash/cards with both hands.',
    famousFoods: ['Kaiseki Ryori (Traditional multi-course)', 'Matcha Soft Serve', 'Y豆腐 (Yudofu - Tofu hotpot)', 'Ramen (Kyoto style)'],
    streetFoodGuide: 'Explore Nishiki Market for octopus skewers with quail eggs, soy milk donuts, and fresh sashimi.',
    shoppingMarkets: ['Nishiki Market', 'Shijo-dori', 'Kyoto Handicraft Center'],
    hiddenGems: ['Otagi Nenbutsu-ji Temple (1200 stone statues)', 'Gio-ji Moss Temple', 'Kurama to Kibune hiking trail'],
    touristTraps: ['Overpriced restaurants on main Gion streets', 'Arashiyama Bamboo Forest at midday (visit at 7 AM instead)'],
    photographySpots: ['Fushimi Inari Shrine (Torii gates)', 'Kinkaku-ji (Golden Pavilion)', 'Yasaka Pagoda at twilight'],
    sunsetSpots: ['Kiyomizu-dera Temple wooden stage', 'Shogunzuka Mound Viewpoint'],
    hikingTrails: ['Mount Hiei', 'Kurama-Kibune Trail', 'Daimonji-yama Trail'],
    museums: ['Kyoto National Museum', 'Kyoto International Manga Museum'],
    historicalPlaces: ['Nijo Castle', 'Fushimi Inari-taisha', 'Kinkaku-ji', 'Kiyomizu-dera'],
    hotels: [
      { name: 'Sowaka Ryokan', type: 'luxury', price: 650 },
      { name: 'The Thousand Kyoto', type: 'family', price: 280 },
      { name: 'Kyoto Hostel Ryokan', type: 'budget', price: 45 }
    ],
    restaurants: [
      { name: 'Gyoza Hohei', type: 'Budget Gyoza', specialty: 'Ginger Gyoza' },
      { name: 'Hyotei', type: '3-star Kaiseki', specialty: 'Hyotei Egg & Kaiseki' },
      { name: 'Monk', type: 'Wood-fired Hearth', specialty: '7-course tasting menu' }
    ]
  },
  {
    id: 'amalfi-coast-italy',
    name: 'Amalfi Coast',
    city: 'Positano',
    country: 'Italy',
    continent: 'Europe',
    budgetLevel: 'Luxury',
    weatherCategory: 'Beach',
    image: amalfiCoastImage,
    rating: 4.8,
    tagline: 'Cascading coastal towns, sun-drenched cliffs, and azure seas.',
    overview: 'The Amalfi Coast is a 50-kilometer stretch of coastline along the southern edge of Italy’s Sorrentine Peninsula, in the Campania region. It is a popular holiday destination, characterized by sheer cliffs and a rugged shoreline dotted with small beaches and pastel-colored fishing villages.',
    bestTimeToVisit: 'May to September (Warm summer sun) or April/October (fewer crowds)',
    climate: 'Mediterranean. Hot, dry summers and mild, wet winters.',
    currency: 'Euro (EUR)',
    language: 'Italian. English widely spoken in tourist zones.',
    visaRequirements: 'Schengen Visa rules apply. Visa-free for EU citizens, US/CA citizens for up to 90 days.',
    safetyInfo: 'Very safe. Be aware of pickpockets on crowded SITA buses and busy train stations in Sorrento.',
    localTransport: 'SITA Buses, regional ferries, or private drivers. Driving a rental car is extremely challenging due to narrow winding roads.',
    airportInfo: 'Fly into Naples International Airport (NAP), then take a shuttle to Sorrento, and a SITA bus or ferry to Positano/Amalfi.',
    emergencyContacts: '112 (General European Emergency Number)',
    internetAvailability: 'Good in hotels and cafes, but cell coverage can be spotty in deep limestone gorges.',
    localCustoms: 'Say "Buongiorno" when entering a shop. Enjoy meals slowly; dinner starts late around 8:30 PM.',
    thingsToAvoid: 'Do not buy fake lemon products on the street. Avoid driving a wide car during peak season.',
    culturalEtiquette: 'Dress modestly when entering churches (knees and shoulders covered). Cover charge (coperto) is standard in sit-down restaurants.',
    famousFoods: ['Scialatielli ai Frutti di Mare (Seafood pasta)', 'Delizia al Limone (Lemon dessert)', 'Limoncello liqueur'],
    streetFoodGuide: 'Cuoppo d’Amalfi (mixed fried seafood served in a paper cone), Lemon sorbet served inside a giant local lemon.',
    shoppingMarkets: ['Positano Linen Boutiques', 'Ceramiche d’Arte (local hand-painted ceramics)'],
    hiddenGems: ['Fiordo di Furore (hidden coastal cove)', 'Ravello cliffside gardens', 'Path of the Gods (Sentiero degli Dei) hiking trail'],
    touristTraps: ['Beach chairs at main Positano beach costing over €50/day (walk to Fornillo beach instead)'],
    photographySpots: ['Spiaggia Grande view from Positano cliffs', 'Infinity Terrace at Villa Cimbrone (Ravello)'],
    sunsetSpots: ['Franco’s Bar (Positano)', 'Sita Bus winding around Praiano cliffs'],
    hikingTrails: ['Path of the Gods', 'Valle delle Ferriere'],
    museums: ['Museo della Carta (Paper museum in Amalfi)'],
    historicalPlaces: ['Duomo di Amalfi', 'Villa Rufolo in Ravello'],
    hotels: [
      { name: 'Le Sirenuse Positano', type: 'luxury', price: 1200 },
      { name: 'Hotel Margherita Praiano', type: 'family', price: 350 },
      { name: 'Ostello Brikette', type: 'budget', price: 60 }
    ],
    restaurants: [
      { name: 'Da Adolfo', type: 'Beachside Seafood', specialty: 'Mozzarella grilled on lemon leaves' },
      { name: 'La Sponda', type: 'Michelin Star', specialty: 'Candle-lit coastal regional menu' },
      { name: 'Collina Positano Bakery', type: 'Local cafe', specialty: 'Sfogliatella & Cappuccino' }
    ]
  },
  {
    id: 'reykjavik-iceland',
    name: 'Reykjavík',
    city: 'Reykjavík',
    country: 'Iceland',
    continent: 'Europe',
    budgetLevel: 'Luxury',
    weatherCategory: 'Snow',
    image: reykjavikImage,
    rating: 4.7,
    tagline: 'Northern lights, geothermal lagoons, and volcanic marvels.',
    overview: 'Reykjavík, on the coast of Iceland, is the country’s capital and largest city. It’s home to the National and Saga museums, tracing Iceland’s Viking history. The striking concrete Hallgrimskirkja church and rotating Perlan glass dome offer sweeping views of the sea and nearby hills.',
    bestTimeToVisit: 'September to March (Northern Lights) or June to August (Midnight sun and lush green landscapes)',
    climate: 'Subpolar oceanic. Cool summers and relatively mild winters for its latitude, tempered by the Gulf Stream.',
    currency: 'Icelandic Króna (ISK)',
    language: 'Icelandic. Fluent English is spoken by nearly everyone.',
    visaRequirements: 'Schengen Area rules apply.',
    safetyInfo: 'Ranked the safest country in the world. Extremely low crime. Tap water is among the purest in the world.',
    localTransport: 'Strætó city buses are clean. renting a 4x4 car is highly recommended for exploring the Golden Circle and South Coast.',
    airportInfo: 'Keflavík International Airport (KEF) is 45 minutes from Reykjavík. Flybus operates frequent schedules.',
    emergencyContacts: '112 (Emergency)',
    internetAvailability: 'High-speed Wi-Fi and 4G/5G coverage is virtually universal, even in remote volcanic fields.',
    localCustoms: 'Always shower thoroughly without a swimsuit before entering thermal pools. Do not tip.',
    thingsToAvoid: 'Do not buy bottled water (tap water is perfect). Do not drive off-road (illegal and damages fragile moss).',
    culturalEtiquette: 'Be prepared for sudden weather changes. Respect warning signs at black sand beaches (sneaker waves).',
    famousFoods: ['Kjötsúpa (Lamb meat soup)', 'Plokkfiskur (Fish stew)', 'Skyr (Yogurt-like dairy)', 'Fermented Shark (Hákarl - for the brave)'],
    streetFoodGuide: 'Bæjarins Beztu Pylsur (famous lamb-based hot dog stand operating since 1937).',
    shoppingMarkets: ['Laugavegur shopping street', 'Kolaportið Flea Market (weekends)'],
    hiddenGems: ['Nauthólsvík Geothermal Beach', 'Grótta Lighthouse foot bath', 'Reykjadalur Hot Spring River'],
    touristTraps: ['Overpriced Blue Lagoon packages (Laugarvatn Fontana or Sky Lagoon are quieter alternatives)'],
    photographySpots: ['Hallgrímskirkja Church', 'Harpa Concert Hall glass facade', 'Solfar (Sun Voyager) Sculpture'],
    sunsetSpots: ['Seltjarnarnes Peninsula', 'Perlan observation deck'],
    hikingTrails: ['Mount Esja', 'Reykjadalur Valley Trail'],
    museums: ['National Museum of Iceland', 'Perlan Museum'],
    historicalPlaces: ['Þingvellir (Thingvellir) National Park (Viking parliament site)'],
    hotels: [
      { name: 'The Reykjavík EDITION', type: 'luxury', price: 550 },
      { name: 'Sand Hotel', type: 'family', price: 240 },
      { name: 'Kex Hostel', type: 'budget', price: 50 }
    ],
    restaurants: [
      { name: 'Messinn', type: 'Seafood Buffet', specialty: 'Atlantic fish pans fried in butter' },
      { name: 'Dill Restaurant', type: 'New Nordic Michelin', specialty: 'Hyper-local smoked and cured items' },
      { name: 'Bæjarins Beztu', type: 'Hot Dog Stand', specialty: 'Hot dog with "the works"' }
    ]
  },
  {
    id: 'paris-france',
    name: 'Paris',
    city: 'Paris',
    country: 'France',
    continent: 'Europe',
    budgetLevel: 'Luxury',
    weatherCategory: 'City',
    image: parisImage,
    rating: 4.8,
    tagline: 'Art, haute couture, world-class gastronomy, and romantic bistros.',
    overview: 'Paris, France’s capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine. Beyond such landmarks as the Eiffel Tower and the 12th-century, Gothic Notre-Dame cathedral, the city is known for its cafe culture and designer boutiques.',
    bestTimeToVisit: 'April to June (Springtime blooms) or September to October (Crisp autumn days)',
    climate: 'Temperate oceanic. Mild summers and cool winters.',
    currency: 'Euro (EUR)',
    language: 'French. English widely spoken in core attractions.',
    visaRequirements: 'Schengen visa requirements apply.',
    safetyInfo: 'Generally safe, but remain highly vigilant about pickpockets around Eiffel Tower, Louvre, and Montmartre.',
    localTransport: 'Superb Metro and RER train system. Use "Navigo Easy" pass or Bonjour RATP app.',
    airportInfo: 'Charles de Gaulle Airport (CDG) and Orly Airport (ORY). CDG is connected to central Paris by RER B train (35 mins).',
    emergencyContacts: '112 (General Emergency), 15 (Medical), 17 (Police)',
    internetAvailability: 'High-speed Wi-Fi available everywhere. Public parks offer municipal "Paris_Wi-Fi".',
    localCustoms: 'Say "Bonjour" or "Bonsoir" when greeting anyone. Try to use a few French phrases.',
    thingsToAvoid: 'Do not accept friendship bracelets or gold rings offered on the street (scams). Avoid eating right next to tourist landmarks.',
    culturalEtiquette: 'Keep your voice down in restaurants and trains. Request the bill with "L’addition s’il vous plaît".',
    famousFoods: ['Croissant & Pain au Chocolat', 'Beef Bourguignon', 'Escargots', 'Macarons'],
    streetFoodGuide: 'Crêpes from street-side crêperies (Nutella-banana or savory ham-cheese), Falafel in Le Marais.',
    shoppingMarkets: ['Les Puces de Saint-Ouen (flea market)', 'Rue Montorgueil food street', 'Galeries Lafayette'],
    hiddenGems: ['La Petite Ceinture (abandoned railway walk)', 'Musée de l’Orangerie (Water Lilies)', 'Canal Saint-Martin cafes'],
    touristTraps: ['Paying €20 for a cafe near Eiffel Tower', 'Long queues at the Eiffel Tower summit (Trocadéro view is better)'],
    photographySpots: ['Rue de l’Abreuvoir (Montmartre)', 'Pont Alexandre III', 'Trocadéro Gardens looking at Eiffel Tower'],
    sunsetSpots: ['Steps of Sacré-Cœur basilica (Montmartre)', 'Seine River Cruise'],
    hikingTrails: ['Bois de Boulogne paths', 'Bois de Vincennes'],
    museums: ['Musée du Louvre', 'Musée d’Orsay', 'Centre Pompidou'],
    historicalPlaces: ['Sainte-Chapelle', 'Arc de Triomphe', 'Eiffel Tower', 'Catacombs of Paris'],
    hotels: [
      { name: 'Hôtel Plaza Athénée', type: 'luxury', price: 1400 },
      { name: 'Hôtel Regina Louvre', type: 'family', price: 380 },
      { name: 'Les Piaules Hostel', type: 'budget', price: 45 }
    ],
    restaurants: [
      { name: 'L’As du Fallafel', type: 'Budget Falafel', specialty: 'Special Falafel Pita' },
      { name: 'Le Comptoir du Relais', type: 'Classic Bistro', specialty: 'Foie gras & braised beef' },
      { name: 'Frenchie', type: 'Modern Gastronomy', specialty: 'Seasonal tasting menu' }
    ]
  },
  {
    id: 'cape-town-south-africa',
    name: 'Cape Town (Camps Bay & Table Mountain)',
    city: 'Cape Town',
    country: 'South Africa',
    continent: 'Africa',
    budgetLevel: 'Moderate',
    weatherCategory: 'Mountains',
    image: capetownImage,
    rating: 4.8,
    tagline: 'Spectacular Camps Bay white sand shores, Table Mountain ridges, and rolling coastal vineyards.',
    overview: 'Cape Town is an iconic port city on South Africa’s southwest coast beneath Table Mountain and the Twelve Apostles. Along the pristine Atlantic seaboard, Camps Bay features world-famous white sandy beaches lined with swaying palm trees, tidal pools, and glamorous sunset cafe promenades. Slowly rotating cable cars climb to Table Mountain’s flat top with sweeping ocean views, while scenic coastal drives curve toward Chapman’s Peak and Cape Point.',
    bestTimeToVisit: 'November to March (Warm summer weather, perfect for Camps Bay beach days and coastal hikes)',
    climate: 'Warm-summer Mediterranean climate. Mild, moderately wet winters and dry, sunny summers with refreshing ocean breezes.',
    currency: 'South African Rand (ZAR)',
    language: 'English, Afrikaans, isiXhosa.',
    visaRequirements: 'Many nationalities (US, EU, UK) receive a free 90-day tourist visa on arrival.',
    safetyInfo: 'Exercise caution. Avoid walking alone at night. Stick to populated tourist areas like Camps Bay strip and V&A Waterfront. Use Uber for point-to-point transport.',
    localTransport: 'MyCiTi buses connect Camps Bay and the CBD safely, while Uber is ubiquitous, safe, and extremely affordable.',
    airportInfo: 'Cape Town International Airport (CPT). Located 20km from city center and 25km from Camps Bay, easily reached via Uber.',
    emergencyContacts: '10111 (Police), 10177 (Ambulance), Cell Emergency: 112',
    internetAvailability: 'Good 4G/5G coverage. High-speed Wi-Fi common across Camps Bay cafes, boutique beach villas, and guest houses.',
    localCustoms: 'Tipping of 10% to 15% is standard at sit-down restaurants. "Braai" (barbecue) is an essential social custom.',
    thingsToAvoid: 'Do not hike Table Mountain alone or late afternoon. Avoid swimming in unmonitored Atlantic rip currents.',
    culturalEtiquette: 'Be open, conversational, and respect local histories and diverse communities.',
    famousFoods: ['Fresh Cape Rock Lobster (Camps Bay)', 'Biltong (Cured meat)', 'Bobotie (Spiced minced meat dish)', 'Koeksisters (Sweet donuts)', 'Fresh Atlantic Kingklip'],
    streetFoodGuide: 'Gatsby sandwich (giant submarine roll filled with fries, steak, sauce, and salad), Snoek fish and chips by the coast.',
    shoppingMarkets: ['Camps Bay Beachfront Craft Market', 'V&A Waterfront', 'The Old Biscuit Mill (Neighbourgoods Market on Saturdays)'],
    hiddenGems: ['Camps Bay Tidal Pool at sunset', 'Beta Beach in Bakoven', 'Kalk Bay fishing village', 'Clifton Second Beach cove'],
    touristTraps: ['Overpriced souvenir stalls at central squares (buy at Greenmarket Square and negotiate instead)'],
    photographySpots: ['Camps Bay palm promenade & Twelve Apostles', 'Lion’s Head Summit looking over Camps Bay', 'Bo-Kaap colorful houses', 'Boulders Beach penguins', 'Chapman’s Peak Drive'],
    sunsetSpots: ['Camps Bay Sunset Promenade & Tidal Pool', 'Signal Hill lookout point', 'Lion’s Head Summit'],
    hikingTrails: ['Lion’s Head from Kloof Nek', 'Table Mountain via Platteklip Gorge', 'Kirstenbosch Gorge skeleton walk', 'Camps Bay Pipe Track trail'],
    museums: ['Zeitz MOCAA (Modern African Art)', 'District Six Museum'],
    historicalPlaces: ['Robben Island (where Nelson Mandela was imprisoned)', 'Castle of Good Hope'],
    hotels: [
      { name: 'The Marly Boutique Hotel Camps Bay', type: 'luxury', price: 680 },
      { name: 'Camps Bay Retreat & Nature Sanctuary', type: 'luxury', price: 450 },
      { name: 'The Silo Hotel V&A', type: 'luxury', price: 900 },
      { name: 'Never@Home Green Point', type: 'budget', price: 30 }
    ],
    restaurants: [
      { name: 'The Bungalow Camps Bay', type: 'Coastal Mediterranean', specialty: 'Seafood platters & sunset cocktails overlooking the Atlantic' },
      { name: 'The Cod Father Camps Bay', type: 'Seafood & Sushi', specialty: 'Fresh seafood selection weighted per gram' },
      { name: 'Surfshack Camps Bay Diner', type: 'Oceanfront Dining', specialty: 'Gourmet burgers & grilled calamari' },
      { name: 'Fyn', type: 'African-Japanese fusion', specialty: 'Multi-course kaiseki' }
    ]
  },
  {
    id: 'bali-indonesia',
    name: 'Bali',
    city: 'Ubud',
    country: 'Indonesia',
    continent: 'Asia',
    budgetLevel: 'Budget',
    weatherCategory: 'Islands',
    image: baliImage,
    rating: 4.8,
    tagline: 'Terraced rice fields, sacred Hindu temples, and tropical beaches.',
    overview: 'Bali is a province of Indonesia and the westernmost of the Lesser Sunda Islands. East of Java and west of Lombok, the province includes the island of Bali and a few smaller neighbouring islands. It is a world-famous retreat, known for yoga, volcanic forested mountains, iconic beaches, and coral reefs.',
    bestTimeToVisit: 'April to October (Dry season, ideal for outdoor hikes and surfing)',
    climate: 'Tropical. Warm and humid year-round, with dry and wet monsoon seasons.',
    currency: 'Indonesian Rupiah (IDR)',
    language: 'Indonesian, Balinese. English is widely understood.',
    visaRequirements: 'Visa on Arrival (VoA) is standard for 90+ countries (€30, valid for 30 days, extendable once).',
    safetyInfo: 'Very safe overall. Beware of motorbike purse-snatching in crowded areas. Never drink tap water (use bottled/filtered).',
    localTransport: 'Motorbike rental is cheap but requires an international driving permit. Ride-hailing apps Grab and Gojek are incredibly useful and cheap.',
    airportInfo: 'Ngurah Rai International Airport (DPS) in Denpasar. Highly accessible from Ubud, Seminyak, or Uluwatu.',
    emergencyContacts: '112 (General Emergency), 110 (Police), 118 (Ambulance)',
    internetAvailability: 'High-speed Wi-Fi in every cafe. Great 4G/5G coverage via local SIM cards (Telkomsel is best).',
    localCustoms: 'Dress respectfully when entering temples (sarong and sash are mandatory, usually provided at entry). Do not step on "Canang Sari" (daily flower leaf offerings on pavements).',
    thingsToAvoid: 'Avoid "Arak" (local moonshine) from unverified vendors. Do not swim where red flags are fly.',
    culturalEtiquette: 'Never touch someone’s head. Do not use your left hand to hand items to locals.',
    famousFoods: ['Nasi Goreng & Mie Goreng', 'Babi Guling (Suckling pig)', 'Sate Lilit (Minced fish satay)', 'Gado-Gado (Peanut salad)'],
    streetFoodGuide: 'Savor chicken satay skewers grilled over coconut husks at night markets, accompanied by sweet peanut sauce.',
    shoppingMarkets: ['Ubud Art Market', 'Sukawati Art Market', 'Love Anchor Bazaar (Canggu)'],
    hiddenGems: ['Sidemen Valley (quiet terraced hills)', 'Sekumpul Waterfall', 'Peguyangan Waterfall cliff stairs (Nusa Penida)'],
    touristTraps: ['Lempuyang Temple "fake glass mirror photograph" line (can wait up to 4 hours)', 'Overpriced luwak coffee plantations with caged civets'],
    photographySpots: ['Tegalalang Rice Terraces at sunrise', 'Uluwatu Temple cliff edge', 'Nusa Penida T-Rex Kelingking beach'],
    sunsetSpots: ['Tanah Lot Sea Temple', 'Single Fin cliff bar (Uluwatu)', 'Seminyak beanbag beach clubs'],
    hikingTrails: ['Mount Batur sunrise hike', 'Campuhan Ridge Walk'],
    museums: ['Museum Puri Lukisan', 'Neka Art Museum'],
    historicalPlaces: ['Uluwatu Temple', 'Tanah Lot', 'Besakih Mother Temple', 'Tirta Empul Holy Water Temple'],
    hotels: [
      { name: 'Four Seasons Sayan Ubud', type: 'luxury', price: 950 },
      { name: 'Maya Ubud Resort & Spa', type: 'family', price: 260 },
      { name: 'Lay Day Surf Hostel Canggu', type: 'budget', price: 15 }
    ],
    restaurants: [
      { name: 'Warung Lokal', type: 'Budget Nasi Campur', specialty: 'Pork belly & crispy tempeh' },
      { name: 'Locavore', type: 'Fine Dining Ingredient-first', specialty: '18-course hyper-local Balinese tasting menu' },
      { name: 'Clear Cafe Ubud', type: 'Healthy Cafe', specialty: 'Dragonfruit smoothie bowls & jackfruit tacos' }
    ]
  },
  {
    id: 'nyc-usa',
    name: 'New York City',
    city: 'New York City',
    country: 'USA',
    continent: 'North America',
    budgetLevel: 'Luxury',
    weatherCategory: 'City',
    image: nycImage,
    rating: 4.9,
    tagline: 'Broadway energy, iconic soaring skylines, Central Park, and world-class dining.',
    overview: 'New York City comprises 5 boroughs sitting where the Hudson River meets the Atlantic Ocean. At its core is Manhattan, a densely populated borough that’s among the world’s major commercial, financial and cultural centers. Its iconic sites include skyscrapers such as the Empire State Building, sprawling Central Park, Broadway theater in neon-lit Times Square, and world-class culinary innovation.',
    bestTimeToVisit: 'September to November (Crisp autumn foliage & fashion week) or April to June (Springtime mild weather)',
    climate: 'Humid continental. Hot, energetic summers and crisp, snowy winter holiday seasons.',
    currency: 'US Dollar (USD)',
    language: 'English (over 800 languages spoken across boroughs)',
    visaRequirements: 'ESTA for Visa Waiver Program countries; standard B1/B2 tourist visa for other passport holders.',
    safetyInfo: 'Generally very safe in tourist areas, Midtown, and Lower Manhattan. Practice standard big-city awareness late at night on subways.',
    localTransport: '24/7 NYC Subway (MTA OMNY contactless tap-to-pay), iconic Yellow Cabs, and Citi Bike share network.',
    airportInfo: 'John F. Kennedy (JFK), Newark Liberty (EWR), and LaGuardia (LGA). AirTrain links JFK and EWR to subway and rail networks.',
    emergencyContacts: '911 (Police, Fire, Ambulance)',
    internetAvailability: 'High-speed 5G connectivity everywhere; free LinkNYC Wi-Fi kiosks on street corners.',
    localCustoms: 'Walk with purpose and keep to the right on sidewalks. Tipping 18% to 22% is standard in restaurants and bars.',
    thingsToAvoid: 'Avoid getting into unmarked taxis at airports. Do not stop abruptly in the middle of crowded Manhattan pedestrian sidewalks.',
    culturalEtiquette: 'Always stand to the right on subway escalators so hurried commuters can pass on the left.',
    famousFoods: ['New York Style Thin-Crust Pizza', 'Pastrami on Rye (Katz’s)', 'Everything Bagel with Lox and Cream Cheese', 'New York Cheesecake'],
    streetFoodGuide: 'Grab warm soft pretzels and spicy Halal street carts (chicken and lamb gyro over yellow rice with white sauce on 53rd & 6th).',
    shoppingMarkets: ['Chelsea Market', 'SoHo Designer Boutiques', 'Fifth Avenue Flagships', 'DUMBO Flea Market (Brooklyn)'],
    hiddenGems: ['The High Line elevated park garden', 'The Morgan Library & Museum', 'Cloisters in Fort Tryon Park', 'Roosevelt Island Tramway view'],
    touristTraps: ['Overpriced souvenir shops in Times Square', 'Pedicabs charging exorbitant per-minute fees in Central Park'],
    photographySpots: ['Top of the Rock observation deck', 'DUMBO Washington Street framing Manhattan Bridge', 'Brooklyn Bridge pedestrian boardwalk at sunrise', 'Central Park Bow Bridge'],
    sunsetSpots: ['Sunset Park Brooklyn overlooking Manhattan skyline', 'Edge Hudson Yards glass sky deck', 'Staten Island Ferry at dusk'],
    hikingTrails: ['Central Park Rambles & Reservoir loop', 'Hudson River Greenway (11 miles)', 'Inwood Hill Park Forest Trail'],
    museums: ['The Metropolitan Museum of Art (The Met)', 'Museum of Modern Art (MoMA)', 'American Museum of Natural History', 'Whitney Museum'],
    historicalPlaces: ['Statue of Liberty & Ellis Island', 'Empire State Building', 'Grand Central Terminal', '9/11 Memorial & Museum'],
    hotels: [
      { name: 'The Plaza Hotel Fifth Avenue', type: 'luxury', price: 1100 },
      { name: '1 Hotel Brooklyn Bridge', type: 'luxury', price: 650 },
      { name: 'Pod 39 Midtown', type: 'budget', price: 140 }
    ],
    restaurants: [
      { name: 'Joe’s Pizza Greenwich Village', type: 'Iconic Pizza Slice', specialty: 'Classic Cheese & Pepperoni Slice' },
      { name: 'Katz’s Delicatessen', type: 'Historic Jewish Deli', specialty: 'Hand-carved Hot Pastrami on Rye' },
      { name: 'Le Bernardin', type: '3-Star Michelin Seafood', specialty: 'Chef Eric Ripert’s Poached Halibut & Caviar' }
    ]
  },
  {
    id: 'dubai-uae',
    name: 'Dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    continent: 'Middle East',
    budgetLevel: 'Luxury',
    weatherCategory: 'City',
    image: dubaiImage,
    rating: 4.8,
    tagline: 'Futuristic architectural wonders, desert dune safaris, and golden souks.',
    overview: 'Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa, an 830m-tall tower, dominates the skyscraper-filled skyline. At its foot lies Dubai Fountain, with jets and lights choreographed to music. On artificial islands just offshore is Atlantis, The Palm, a resort with water and marine-animal parks.',
    bestTimeToVisit: 'November to April (Pleasantly warm winter sunshine, ideal for beach clubs, outdoor cafes, and desert glamping)',
    climate: 'Subtropical desert climate. Extremely sunny year-round with warm winters and very hot summers.',
    currency: 'UAE Dirham (AED)',
    language: 'Arabic (official), English is the primary language of business and daily life.',
    visaRequirements: 'Visa on arrival for citizens of 70+ nations (US, EU, UK, GCC, Canada, Australia) or easy 30/60-day e-Visa.',
    safetyInfo: 'Ranked among the safest metropolitan cities on earth. Strict laws and extremely low crime rates.',
    localTransport: 'Dubai Metro (clean, air-conditioned, with driverless trains and Gold Class cabins), Careem & Uber apps, and traditional Abra water taxis.',
    airportInfo: 'Dubai International Airport (DXB) — one of the world’s busiest global transit hubs with direct Metro access.',
    emergencyContacts: '999 (Police), 998 (Ambulance), 997 (Fire)',
    internetAvailability: 'Ultra-fast 5G networks across the entire city and complimentary high-speed Wi-Fi in malls, hotels, and airports.',
    localCustoms: 'Dress modestly in government buildings and traditional neighborhoods; alcohol is served in licensed hotels and restaurants.',
    thingsToAvoid: 'Do not photograph government buildings or individuals without consent. Avoid public displays of aggression.',
    culturalEtiquette: 'Accept coffee and dates with your right hand. Greet locals with a polite "As-salamu alaykum".',
    famousFoods: ['Shawarma & Shish Tawook', 'Machboos (Spiced rice with slow-cooked meat)', 'Luqaimat (Golden date syrup dumplings)', 'Camel milk chocolate & Arabic coffee'],
    streetFoodGuide: 'Al Mallah on 2nd December Street for authentic chicken shawarma with garlic sauce, fresh pomegranate juices, and falafel.',
    shoppingMarkets: ['Gold Souk & Spice Souk (Deira)', 'The Dubai Mall (world’s largest retail center)', 'Souk Madinat Jumeirah'],
    hiddenGems: ['Al Fahidi Historical Neighborhood & Coffee Museum', 'Moon Island desert sandbar', 'Hatta Dam emerald kayak waters'],
    touristTraps: ['Overpriced unauthorized desert safari resellers (book certified operators with dune conservation permits)'],
    photographySpots: ['Burj Khalifa & Dubai Fountain promenade', 'Museum of the Future calligraphy ring', 'Wings of Mexico statue framing Burj Khalifa', 'The View at The Palm'],
    sunsetSpots: ['Atmosphere Lounge (Burj Khalifa Level 122)', 'Sunset Beach Jumeirah (framing Burj Al Arab)', 'Al Qudra Desert Love Lakes'],
    hikingTrails: ['Hatta Mountain Trails (Wadi Hub)', 'Showka Gorge Hike'],
    museums: ['Museum of the Future', 'Etihad Museum', 'Dubai Museum at Al Fahidi Fort'],
    historicalPlaces: ['Al Fahidi Historic District', 'Al Shindagha Historic Birthplace', 'Jumeirah Mosque'],
    hotels: [
      { name: 'Burj Al Arab Jumeirah', type: 'luxury', price: 1800 },
      { name: 'Atlantis The Royal Palm', type: 'luxury', price: 950 },
      { name: 'Rove Downtown Dubai', type: 'budget', price: 85 }
    ],
    restaurants: [
      { name: 'Al Ustad Special Kabab', type: 'Historic Persian Kababs', specialty: 'Mutton & Yogurt-marinated Chicken Kababs' },
      { name: 'Atmosphere Burj Khalifa', type: 'Fine Dining High-Altitude', specialty: 'Wagyu Beef & Gold leaf desserts at 442m elevation' },
      { name: 'Ossiano Underwater Restaurant', type: 'Michelin Star Seafood', specialty: 'Progressive seafood surrounded by giant stingrays & sharks' }
    ]
  },
  {
    id: 'santorini-greece',
    name: 'Santorini',
    city: 'Oia & Fira',
    country: 'Greece',
    continent: 'Europe',
    budgetLevel: 'Luxury',
    weatherCategory: 'Islands',
    image: santoriniImage,
    rating: 4.9,
    tagline: 'Cobalt-blue church domes, whitewashed cliffside caves, and Aegean caldera sunsets.',
    overview: 'Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged caldera landscape. The whitewashed, cubiform houses of its 2 principal towns, Fira and Oia, cling to cliffs above an underwater caldera (crater). They overlook the sea, small islands to the west and beaches made up of black, red and white lava pebbles.',
    bestTimeToVisit: 'May to June or September to October (Warm sunny weather, dazzling Aegean waters, and comfortable strolling without peak July crowds)',
    climate: 'Mediterranean arid climate with over 300 sunny days per year and refreshing "Meltemi" Aegean summer breezes.',
    currency: 'Euro (EUR)',
    language: 'Greek. English is spoken fluently by virtually all hospitality staff.',
    visaRequirements: 'Schengen Visa rules apply (90 days visa-free for US, UK, Canada, Australia, EU).',
    safetyInfo: 'Extremely safe island environment. Wear sturdy shoes on steep cobblestone cliff staircases.',
    localTransport: 'KTEL public island buses connecting Fira to Oia, ATV/quad rentals, and catamaran sailing yachts.',
    airportInfo: 'Santorini National Airport (JTR) or high-speed sea ferries from Athens Piraeus port arriving at Athinios Port.',
    emergencyContacts: '112 (European Emergency), 100 (Police), 166 (Ambulance)',
    internetAvailability: 'Strong 4G/5G and reliable hotel Wi-Fi across all cliffside villages.',
    localCustoms: 'Savor long, relaxed dinners with Greek meze and Assyrtiko white wine as the sun dips into the caldera.',
    thingsToAvoid: 'Do not step or climb onto private church roofs or blue domes for photos. Avoid riding tired donkeys up the steep Fira stairs.',
    culturalEtiquette: 'Respect private villa boundary gates and marked footpaths in Oia.',
    famousFoods: ['Tomatokeftedes (Santorini tomato fritters)', 'Fava me Koukia (Yellow split pea purée with capers)', 'Fresh Grilled Aegean Octopus', 'Santorini Assyrtiko Wine & Baklava'],
    streetFoodGuide: 'Gyros wrapped in warm pita with spiced pork or chicken, tzatziki, crisp fries, and ripe Greek tomatoes at Pitogyros in Oia.',
    shoppingMarkets: ['Oia High-End Jewelry & Linen Boutiques', 'Fira Gold Street', 'Santo Wines Collective'],
    hiddenGems: ['Megalochori traditional preserved village', 'Pyrgos medieval hilltop castle', 'Red Beach volcanic cove', 'Amoudi Bay cliff jump'],
    touristTraps: ['€30 cliffside cocktails with poor views (book reputable reservations early at sunset lounges)'],
    photographySpots: ['Three Blue Domes of Oia', 'Kastro Byzantine Castle ruins at sunset', 'Imerovigli Skaros Rock vista', 'Amoudi Bay orange volcanic cliffs'],
    sunsetSpots: ['Oia Castle Sunset Lookout', 'Imerovigli Caldera path', 'Akrotiri Lighthouse cliff edge'],
    hikingTrails: ['Fira to Oia Caldera Rim Hike (6.5 miles of cliffside panoramas)', 'Skaros Rock trail'],
    museums: ['Museum of Prehistoric Thera', 'Akrotiri Archaeological Excavations'],
    historicalPlaces: ['Ancient Akrotiri (Minoan Bronze Age ruins)', 'Panagia Episkopi Byzantine Church'],
    hotels: [
      { name: 'Canaves Oia Suites & Spa', type: 'luxury', price: 1350 },
      { name: 'Grace Hotel Auberge Imerovigli', type: 'luxury', price: 1100 },
      { name: 'Caveland Hostel Karterados', type: 'budget', price: 40 }
    ],
    restaurants: [
      { name: 'Pitogyros Oia', type: 'Budget Traditional Gyro', specialty: 'Pork & Chicken Gyro with homemade tzatziki' },
      { name: 'Dimitris Amoudi Taverna', type: 'Caldera Waterside Seafood', specialty: 'Sun-dried grilled octopus & lobster pasta' },
      { name: 'Selene Restaurant', type: 'Michelin Guide Fine Dining', specialty: 'Modern Cycladic gastronomy in a 18th-century monastery' }
    ]
  },
  {
    id: 'barcelona-spain',
    name: 'Barcelona',
    city: 'Barcelona',
    country: 'Spain',
    continent: 'Europe',
    budgetLevel: 'Moderate',
    weatherCategory: 'Beach',
    image: barcelonaImage,
    rating: 4.8,
    tagline: 'Gaudí architectural genius, Gothic quarters, world-class tapas, and Mediterranean shores.',
    overview: 'Barcelona, the cosmopolitan capital of Spain’s Catalonia region, is known for its art and architecture. The fantastical Sagrada Família church and other modernist landmarks designed by Antoni Gaudí dot the city. Museu Picasso and Fundació Joan Miró feature modern art by their namesakes. City history museum MUHBA, includes several Roman archaeological sites beneath the Gothic Quarter.',
    bestTimeToVisit: 'May to June or September to October (Warm beach weather, lively outdoor terraces, and pleasant strolling temperatures)',
    climate: 'Mediterranean climate with mild winters and sunny, warm summers tempered by coastal breezes.',
    currency: 'Euro (EUR)',
    language: 'Spanish and Catalan (both official). English is widely understood in tourist and restaurant districts.',
    visaRequirements: 'Schengen Area visa rules apply (90 days visa-free for eligible passports).',
    safetyInfo: 'Violent crime is rare, but Barcelona is infamous for stealthy pickpockets around Las Ramblas, metro cars, and Barceloneta beach.',
    localTransport: 'Extremely well-connected TMB Metro, tram network, Bicing bike-share, and clean, inexpensive black-and-yellow city cabs.',
    airportInfo: 'Josep Tarradellas Barcelona-El Prat Airport (BCN) connected to Plaça de Catalunya via the efficient Aerobús (30 mins).',
    emergencyContacts: '112 (Universal Emergency), 092 (Guàrdia Urbana Police)',
    internetAvailability: 'High-speed Wi-Fi throughout hotels, cafes, and municipal "Barcelona WiFi" outdoor hotspots.',
    localCustoms: 'Lunch is between 2:00 PM and 4:00 PM; dinner starts late around 9:00 PM or 10:00 PM. Enjoy "vermut" with olives before meals.',
    thingsToAvoid: 'Never leave smartphones or bags unattended on outdoor restaurant tables or on the beach sand.',
    culturalEtiquette: 'Say "Hola" and "Gràcies / Gracias" when entering shops. Tipping 5% to 10% is appreciated for good service.',
    famousFoods: ['Paella Valenciana & Seafood Paella', 'Patatas Bravas (Spicy crispy potatoes)', 'Jamón Ibérico de Bellota', 'Pan con Tomate (Bread with grated tomato & olive oil)', 'Crema Catalana'],
    streetFoodGuide: 'Sample fresh Jamón Ibérico paper cones, razor clams, and tropical fruit juices inside Mercat de la Boqueria.',
    shoppingMarkets: ['Mercat de la Boqueria', 'Passeig de Gràcia (Luxury fashion)', 'El Born artisan designer boutiques', 'Mercat de Sant Antoni'],
    hiddenGems: ['Bunkers del Carmel (360-degree hilltop viewpoint)', 'Hospital de Sant Pau (Art Nouveau complex)', 'Labyrinth Park of Horta', 'Plaça de Sant Felip Neri'],
    touristTraps: ['Eating overpriced frozen paella on Las Ramblas promenade (walk into El Born or Gràcia instead)'],
    photographySpots: ['Sagrada Família reflection from Plaça de Gaudí pond', 'Park Güell mosaic serpentine bench', 'Casa Batlló organic facade', 'Gothic Quarter Bishop’s Bridge'],
    sunsetSpots: ['Bunkers del Carmel panoramic summit', 'Montjuïc Castle terrace', 'W Barcelona Beach Boardwalk'],
    hikingTrails: ['Carretera de les Aigües (Collserola Natural Park)', 'Montjuïc Hill coastal gardens walk'],
    museums: ['Picasso Museum', 'Fundació Joan Miró', 'MNAC (National Art Museum of Catalonia)', 'MACBA Contemporary Art'],
    historicalPlaces: ['Basílica de la Sagrada Família', 'Barcelona Cathedral (La Seu)', 'Park Güell', 'Casa Milà (La Pedrera)'],
    hotels: [
      { name: 'Hotel Arts Barcelona (The Ritz-Carlton)', type: 'luxury', price: 750 },
      { name: 'Cotton House Hotel Autograph Collection', type: 'luxury', price: 420 },
      { name: 'Yeah Hostel Barcelona', type: 'budget', price: 38 }
    ],
    restaurants: [
      { name: 'El Xampanyet', type: 'Traditional Tapas Bar', specialty: 'Cava sparkling wine & Cantabrian cured anchovies' },
      { name: 'Cervecería Catalana', type: 'Bustling Tapas Institution', specialty: 'Beef tenderloin with foie gras & grilled razor clams' },
      { name: 'Disfrutar Barcelona', type: 'World 50 Best / 3-Star Michelin', specialty: 'Revolutionary avant-garde Mediterranean tasting menu' }
    ]
  },
  {
    id: 'jammu-kashmir-india',
    name: 'Jammu & Kashmir',
    city: 'Srinagar & Gulmarg',
    country: 'India',
    continent: 'Asia',
    budgetLevel: 'Moderate',
    weatherCategory: 'Mountains',
    image: kashmirImage,
    rating: 4.9,
    tagline: 'Paradise on Earth: Mirror-like Dal Lake Shikaras, snow-clad Himalayas, and saffron meadows.',
    overview: 'Jammu and Kashmir, often referred to as "Paradise on Earth", is a breathtaking region in northern India renowned for its dramatic snow-capped Pir Panjal mountain ranges, serene Dal Lake houseboats, emerald pine valleys, and centuries-old Mughal gardens. From the tranquil waters of Srinagar and the alpine ski slopes of Gulmarg to the picturesque shepherd valleys of Pahalgam and Sonamarg, Kashmir captivates travelers with legendary hospitality, rich handicraft heritage, and soul-stirring natural splendor.',
    bestTimeToVisit: 'March to May (Lush green valleys & blooming tulips in Srinagar) or December to February (Snow sports in Gulmarg & winter wonderland)',
    climate: 'Alpine mountain climate. Crisp, sunny springs, pleasant mild summers, and scenic snowy winters with below-freezing temperatures.',
    currency: 'Indian Rupee (INR)',
    language: 'Kashmiri, Urdu, Hindi, and English (widely understood in tourism services).',
    visaRequirements: 'Indian e-Tourist Visa (30-day, 1-year, or 5-year options available online for over 160 countries).',
    safetyInfo: 'Tourist circuits (Srinagar, Gulmarg, Pahalgam, Sonamarg) are welcoming, peaceful, and well-regulated. Follow registered local guides and state tourism guidelines.',
    localTransport: 'Traditional hand-carved Shikara boats on Dal Lake, prepaid taxis for inter-city mountain transfers, and pony rides in alpine valleys.',
    airportInfo: 'Sheikh ul-Alam International Airport in Srinagar (SXR), with direct daily flights from New Delhi and Mumbai.',
    emergencyContacts: '112 (National Emergency), 100 (Police), 102 (Ambulance), J&K Tourism Helpline: 1800-103-1060',
    internetAvailability: 'Postpaid mobile SIM cards and broadband Wi-Fi in hotels and houseboats (Note: Prepaid Indian SIMs from outside J&K do not roam due to regulations).',
    localCustoms: 'Accepting "Kahwa" (saffron-infused green tea garnished with crushed almonds and cardamom) is a sacred symbol of warm Kashmiri hospitality.',
    thingsToAvoid: 'Avoid littering in pristine alpine streams or Dal Lake. Do not purchase unregistered pashmina shawls without certified GI tags.',
    culturalEtiquette: 'Remove shoes when boarding houseboats or entering shrines. Dress respectfully in holy places.',
    famousFoods: ['Wazwan (Multi-course royal feast: Rogan Josh, Rista, Gushtaba)', 'Kahwa (Saffron & almond tea)', 'Dum Aloo Kashmiri', 'Modur Pulao (Sweet saffron rice with nuts)', 'Kashmiri Naan & Sheermal'],
    streetFoodGuide: 'Savor roasted spiced mutton seekh kebabs and hot crispy Lavasa flatbreads at Khayam Chowk in Srinagar.',
    shoppingMarkets: ['Lal Chowk Srinagar', 'Floating Vegetable & Flower Market on Dal Lake (5:30 AM)', 'Government Arts Emporium for authentic Pashmina shawls, walnut wood carvings, and hand-knotted silk carpets'],
    hiddenGems: ['Doodhpathri (Valley of Milk)', 'Aru Valley near Pahalgam', 'Manasbal Lake (deepest lake with giant water lilies)', 'Char Chinar island'],
    touristTraps: ['Hawkers selling synthetic polyester as 100% pure Pashmina (look for GI registration stamp and authentic ring-test)'],
    photographySpots: ['Dal Lake Shikara ride at golden sunrise', 'Indira Gandhi Memorial Tulip Garden (Asia’s largest)', 'Gulmarg Gondola Phase 2 panoramic Himalayan summit (13,780 ft)', 'Betaab Valley pine meadows'],
    sunsetSpots: ['Pari Mahal (Palace of Fairies) overlooking Dal Lake', 'Shankaracharya Hilltop Temple', 'Nigeen Lake tranquil western banks'],
    hikingTrails: ['Kashmir Great Lakes Trek (7-day alpine wonderland)', 'Tarsar Marsar alpine lake trail', 'Apharwat Peak ridge walk in Gulmarg'],
    museums: ['Sri Pratap Singh (SPS) Museum in Srinagar', 'Kashmir Craft Safari artisan quarters'],
    historicalPlaces: ['Shalimar Bagh & Nishat Bagh (Emperor Jahangir’s Mughal Gardens)', 'Hari Parbat Fort', 'Jamia Masjid Srinagar (massive deodar wood architecture)'],
    hotels: [
      { name: 'The Khyber Himalayan Resort & Spa Gulmarg', type: 'luxury', price: 580 },
      { name: 'Sukoon Luxury Heritage Houseboat (Dal Lake)', type: 'luxury', price: 320 },
      { name: 'Zostel Srinagar', type: 'budget', price: 25 }
    ],
    restaurants: [
      { name: 'Ahdoos Restaurant Srinagar', type: 'Historic Wazwan Pioneer (Est. 1918)', specialty: 'Authentic Rogan Josh & Tabak Maaz' },
      { name: 'Mughal Darbar', type: 'Traditional Kashmiri Feast', specialty: 'Full Wazwan thali & Gushtaba meatballs in yogurt gravy' },
      { name: 'Chai Jaai Tea Room', type: 'Artisan Waterfront Cafe', specialty: 'Saffron Kahwa, Noon Chai (Pink salty tea), and bakery treats' }
    ]
  },
  {
    id: 'sydney-australia',
    name: 'Sydney',
    city: 'Sydney',
    country: 'Australia',
    continent: 'Oceania',
    budgetLevel: 'Moderate',
    weatherCategory: 'Beach',
    image: sydneyImage,
    rating: 4.8,
    tagline: 'Iconic Opera House sails, world-famous Bondi beach waves, and dazzling sparkling harbours.',
    overview: 'Sydney, capital of New South Wales and one of Australia’s largest cities, is best known for its harbourfront Sydney Opera House, with a distinctive sail-like design. Massive Darling Harbour and the smaller Circular Quay port are hubs of waterside life, with the arched Harbour Bridge and esteemed Royal Botanic Garden nearby. Sydney Tower’s outdoor platform, the Skywalk, offers 360-degree views of the city and suburbs.',
    bestTimeToVisit: 'September to November (Springtime floral displays & mild surf) or December to February (Peak Aussie summer beach season & harbour festivities)',
    climate: 'Sunny temperate climate with warm summers and mild winters. Averages over 300 sunny days each year.',
    currency: 'Australian Dollar (AUD)',
    language: 'English (Australian English with unique slang like "G’day" and "No worries").',
    visaRequirements: 'eVisitor (subclass 651) or Electronic Travel Authority (ETA subclass 601) available online for most travelers.',
    safetyInfo: 'Very high safety index. Pay strict attention to surf safety flags ("swim between the red and yellow flags") at ocean beaches.',
    localTransport: 'Opal contactless payment card or contactless bank cards on Sydney Ferries, Light Rail, trains, and double-decker buses.',
    airportInfo: 'Sydney Kingsford Smith Airport (SYD) — just 8 km from downtown, linked by Airport Link train in 13 minutes.',
    emergencyContacts: '000 (Triple Zero: Police, Ambulance, Fire)',
    internetAvailability: 'High-speed 5G mobile networks and complimentary Wi-Fi across public ferries, libraries, and cafes.',
    localCustoms: 'Coffee culture is a lifestyle: try a Flat White at a beachside cafe. Always clean up after yourself at public beach barbecues.',
    thingsToAvoid: 'Never swim outside the patrolled red & yellow flags due to dangerous ocean rip currents. Always apply high-SPF sunscreen.',
    culturalEtiquette: 'Be friendly and informal. Tipping is not mandatory in Australia, though 10% is welcomed for attentive table service.',
    famousFoods: ['Sydney Rock Oysters', 'Barramundi with lemon myrtle', 'Classic Australian Meat Pie with mushy peas', 'Lamingtons & Pavlova', 'Aussie Flat White Coffee & Sourdough Avocado Toast'],
    streetFoodGuide: 'Enjoy fish and chips wrapped in paper at Manly Wharf or fresh sushi rolls and salt-and-pepper squid at Sydney Fish Market.',
    shoppingMarkets: ['The Rocks Historic Weekend Markets', 'Queen Victoria Building (QVB)', 'Paddington Markets (fashion & art)', 'Sydney Fish Market'],
    hiddenGems: ['Wendy’s Secret Garden in Lavender Bay', 'Milk Beach overlooking harbour skyline', 'Gordon’s Bay underwater nature trail', 'Cockatoo Island'],
    touristTraps: ['Overpriced tourist restaurants along central Darling Harbour strip without checking reviews'],
    photographySpots: ['Mrs Macquarie’s Chair (framing both Opera House and Harbour Bridge)', 'Bondi Icebergs ocean pool', 'Sydney Harbour Bridge Pylon Lookout', 'Hornby Lighthouse at South Head'],
    sunsetSpots: ['Opera Bar with cocktails right beneath the Opera sails', 'Manly Ferry ride back to Circular Quay at dusk', 'Dudley Page Reserve (Dover Heights)'],
    hikingTrails: ['Bondi to Coogee Coastal Walk (3.7 miles of sheer ocean cliffs and golden coves)', 'Spit Bridge to Manly scenic walk (6 miles)', 'Hermitage Foreshore Track'],
    museums: ['Museum of Contemporary Art Australia (MCA)', 'Australian National Maritime Museum', 'Art Gallery of New South Wales'],
    historicalPlaces: ['The Rocks historic convict heritage district', 'Sydney Opera House (UNESCO World Heritage)', 'Fort Denison Island'],
    hotels: [
      { name: 'Park Hyatt Sydney (Harbourfront)', type: 'luxury', price: 980 },
      { name: 'The Fullerton Hotel Sydney (Heritage Post Office)', type: 'luxury', price: 340 },
      { name: 'Wake Up! Sydney Central Hostel', type: 'budget', price: 42 }
    ],
    restaurants: [
      { name: 'Quay Restaurant', type: 'Fine Dining Australian', specialty: 'Peter Gilmore’s iconic White Coral & smoked duck' },
      { name: 'Icebergs Dining Room and Bar', type: 'Oceanfront Italian-Aussie', specialty: 'Handmade pasta & kingfish crudo overlooking Bondi waves' },
      { name: 'Bourke Street Bakery Surry Hills', type: 'Artisan Bakery', specialty: 'Gourmet pork & fennel sausage rolls & ginger brulée tarts' }
    ]
  },
  {
    id: 'goa-india',
    name: 'Goa',
    city: 'Panaji & South Goa',
    country: 'India',
    continent: 'Asia',
    budgetLevel: 'Budget',
    weatherCategory: 'Beach',
    image: goaImage,
    rating: 4.8,
    tagline: 'Sun-drenched Arabian Sea coastlines, golden palm beaches, Portuguese villas, and vibrant coastal shacks.',
    overview: 'Goa is a state in western India with coastlines stretching along the Arabian Sea. Its long history as a Portuguese colony prior to 1961 is evident in its preserved 17th-century churches and the area’s tropical spice plantations. Goa is world-renowned for its laid-back bohemian beaches, from lively North Goa party strips to serene, pristine South Goa crescents like Palolem and Agonda.',
    bestTimeToVisit: 'November to February (Cool, pleasant tropical winter breeze and perfect beach weather)',
    climate: 'Tropical monsoon climate. Hot and humid summers, vibrant monsoons from June to September, and mild, warm dry winters.',
    currency: 'Indian Rupee (INR / ₹)',
    language: 'Konkani (official), English, Hindi, Marathi, Portuguese heritage.',
    visaRequirements: 'e-Visa available online for citizens of over 160 countries prior to travel.',
    safetyInfo: 'Very friendly and safe tourist environment. Rent scooters only with helmets and valid licenses; avoid isolated beaches after dark.',
    localTransport: 'Renting gearless scooters/motorbikes is the quintessential Goan way to explore. GoaMiles app and prepaid tourist taxis are also widely available.',
    airportInfo: 'Manohar International Airport, Mopa (GOX) in North Goa and Dabolim Airport (GOI) in South Goa.',
    emergencyContacts: '112 (National Emergency Helpline), 100 (Police), 108 (Ambulance)',
    internetAvailability: 'Good 4G/5G mobile connectivity across all beaches; high-speed Wi-Fi common in beach shacks, boutique resorts, and co-working cafes.',
    localCustoms: 'Embrace "Susegad" — the relaxed, contented Goan concept of living at an unhurried, peaceful pace. Dress modestly when visiting ancient churches and temples.',
    thingsToAvoid: 'Never swim near rocky breakwaters during rough seas or when red warning flags are posted. Avoid unmetered street taxis without negotiating upfront.',
    culturalEtiquette: 'Remove shoes before entering temples and local residences. Respect sacred rituals in Old Goa heritage churches.',
    famousFoods: ['Goan Fish Curry Thali with Rice', 'Pork Vindaloo / Chicken Xacuti', 'Bebinca (Multi-layered Goan coconut dessert)', 'Rava Fried Prawns', 'Pao with Goan Chorizo'],
    streetFoodGuide: 'Indulge in crispy Rava-fried Kingfish and stuffed crab at beachfront shacks, warm Poi bread with spicy sausages, and fresh tender coconut water.',
    shoppingMarkets: ['Anjuna Flea Market (Wednesdays)', 'Arpora Saturday Night Market', 'Panaji Fontainhas Latin Quarter Boutiques', 'Mapusa Friday Local Market'],
    hiddenGems: ['Fontainhas Latin Quarter colorful lanes', 'Galgibaga Turtle Beach', 'Divar Island ferry loop', 'Chorão Island Salim Ali Bird Sanctuary', 'Cabo de Rama Fort cliff view'],
    touristTraps: ['Overpriced water sports touts on crowded Calangute beach (book with certified operators in South Goa instead)'],
    photographySpots: ['Palolem beach leaning coconut palms at sunset', 'Fontainhas vibrant pastel Portuguese mansions', 'Chapora Fort ("Dil Chahta Hai" viewpoint)', 'Basilica of Bom Jesus red laterite facade', 'Cabo de Rama sea cliffs'],
    sunsetSpots: ['Palolem Beach rocky cove', 'Cabo de Rama cliff top', 'Thalassa cliff terrace at Siolim', 'Ashwem Beach golden sands'],
    hikingTrails: ['Dudhsagar Waterfall forest trek', 'Netravali Wildlife Sanctuary nature trail', 'Tambdi Surla waterfall hike'],
    museums: ['Museum of Goa (MOG) in Pilerne', 'Houses of Goa architectural museum', 'Goa Chitra ethnographic museum'],
    historicalPlaces: ['Basilica of Bom Jesus (UNESCO World Heritage)', 'Se Cathedral Old Goa', 'Fort Aguada & Lighthouse', 'Cabo de Rama Fort'],
    hotels: [
      { name: 'Taj Exotica Resort & Spa Benaulim', type: 'luxury', price: 380 },
      { name: 'Ahilya by the Sea (Boutique Heritage)', type: 'luxury', price: 320 },
      { name: 'Zostel South Goa / Palolem Beach Huts', type: 'budget', price: 20 }
    ],
    restaurants: [
      { name: 'Fisherman’s Wharf', type: 'Riverside Goan Cuisine', specialty: 'Signature Kingfish Peri-Peri & Crab Xec Xec' },
      { name: 'Gunpowder Assagao', type: 'Peninsular South Indian', specialty: 'Kerala Beef Roast, Appams & Pandi Curry' },
      { name: 'Vinayak Family Restaurant Assagao', type: 'Authentic Goan Thali', specialty: 'Fresh daily catch Fish Thali with spicy Sol Kadi' }
    ]
  }
];

export const staticBlogs: BlogPost[] = [
  {
    id: 'best-places-2026',
    title: 'The Ultimate Guide to Kyoto: Hidden Temples and Hidden Alleyways',
    category: 'Solo Travel',
    excerpt: 'Kyoto is so much more than just the Golden Pavilion. Dive into the secret moss gardens, bamboo walkways, and local teahouses that tourists miss.',
    content: `Kyoto, the ancient cultural heart of Japan, is home to thousands of classical Buddhist temples, Shinto shrines, and zen gardens. While iconic destinations like Kinkaku-ji and Fushimi Inari-taisha are absolute must-visits, they often brim with tourists by mid-morning.
    
    If you want to experience the true, peaceful soul of Kyoto, you must venture off the beaten path.
    
    ### 1. Gio-ji Moss Temple
    Hidden deep within the Arashiyama forest, Gio-ji is a tiny, serene temple known for its lush moss garden and tall bamboo trees. Unlike the bustling main bamboo path, Gio-ji feels like a scene straight out of a Studio Ghibli film.
    
    ### 2. Otagi Nenbutsu-ji Temple
    Further up the road from Gio-ji lies Otagi Nenbutsu-ji. This temple is famous for its 1,200 stone statues of Rakan (disciples of Buddha), each carved with a unique, whimsical facial expression—some are laughing, some are drinking sake, and some are holding tennis rackets.
    
    ### 3. Exploring Nishijin
    Instead of shopping on Shijo-dori, wander through Nishijin, Kyoto's traditional weaving district. Here, you'll walk past old wooden Machiya townhouses and discover quiet, artisan workshops where gorgeous Kimono silks are still hand-woven.`,
    readTime: '5 min read',
    date: 'April 12, 2026',
    author: 'Aiko Tanaka',
    image: kyotoImage
  },
  {
    id: 'budget-destinations',
    title: 'How to Backpacker Through Bali on a €30 Daily Budget',
    category: 'Budget Travel',
    excerpt: 'Yes, Bali has world-class luxury villas, but it is also a backpacker paradise. Learn where to eat, stay, and how to travel around for cheap.',
    content: `Bali remains one of the most affordable and beautiful tropical islands in the world. Even as fashionable beach clubs rise in Canggu, you can easily live like a king on less than €30 a day. Here is exactly how.
    
    ### 1. Ditch the Hotels: Stay in Homestays or Lay Day Surf Hostels
    Balinese family homestays (known as "pondok wisata") offer an incredible window into local life. For €10-€15 a night, you get a clean private room, air conditioning, and often a delicious homemade banana pancake breakfast.
    
    ### 2. Eat at Local "Warungs"
    Skip the western-styled cafes and head straight to a local Warung (family restaurant). Order "Nasi Campur" (mixed rice with pork, chicken, tempeh, and vegetables). A mountain of food will cost you between €1.50 and €2.50.
    
    ### 3. Master Grab & Gojek Apps
    Renting motorbikes is extremely cheap (€5/day), but if you are not comfortable riding on Bali's hectic roads, use Grab or Gojek. You can hail motorbikes ("GrabBike") for fractions of a euro to zip you safely through traffic.`,
    readTime: '4 min read',
    date: 'June 8, 2026',
    author: 'Liam Evans',
    image: baliImage
  },
  {
    id: 'packing-checklist-italy',
    title: 'The Amalfi Coast Packing Guide: Editorial Chic on Italian Cliffs',
    category: 'Packing Guides',
    excerpt: 'Planning your dream Amalfi trip? Master the art of packing light so you can comfortably scale Sorrento stairs and Positano ferry boards.',
    content: `Packing for the Amalfi Coast is about blending style with mobility. You will be walking up cliffside stairs, boarding high-speed ferries, and riding winding SITA buses with your luggage. Here is how to pack like a local.
    
    ### 1. Linen is King
    Pack breathable linen button-downs, trousers, and flowy dresses. They keep you cool under the Mediterranean sun while looking effortlessly elegant.
    
    ### 2. Wear Footwear with Grip
    Positano is a vertical city. Leave your stiletto heels at home; cobblestones and steep cliff stairs demand high-quality leather sandals, boat shoes, or stylish low-profile sneakers.
    
    ### 3. Keep Luggage Light
    We highly recommend traveling with a spacious, premium backpack or a compact carry-on roller. Carrying a giant 30kg suitcase up 300 stairs to your Praiano villa is a recipe for physical exhaustion.`,
    readTime: '6 min read',
    date: 'May 1, 2026',
    author: 'Sofia Rossi',
    image: amalfiCoastImage
  }
];
