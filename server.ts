/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// API Routes FIRST

// 1. AI Itinerary Generation
app.post('/api/generate-itinerary', async (req, res) => {
  try {
    const {
      destination,
      daysCount,
      budget,
      travelersCount,
      travelStyle,
      preferredActivities,
      foodPref,
      transportPref,
      accommodationType,
    } = req.body;

    if (!destination || !daysCount) {
      return res.status(400).json({ error: 'Destination and Days Count are required' });
    }

    const prompt = `Create a detailed, highly curated day-by-day travel itinerary for a trip to "${destination}".
Trip Details:
- Number of Days: ${daysCount}
- Budget Level: ${budget} USD total estimation
- Number of Travelers: ${travelersCount}
- Travel Style: ${travelStyle}
- Preferred Activities: ${preferredActivities?.join(', ') || 'Any'}
- Food Preferences: ${foodPref || 'Local cuisine'}
- Transportation Preference: ${transportPref || 'Public transport / walking'}
- Accommodation Style: ${accommodationType || 'Boutique hotels'}

Provide a high-fidelity list of ${daysCount} sequential days. Each day must have a distinct theme/title and precisely 3 premium activities (1 morning, 1 afternoon, 1 evening). Each activity must contain realistic locations, highly detailed but concise descriptions, reasonable estimated cost values in USD, and a mock mapsUrl search string (e.g. "https://www.google.com/maps/search/?api=1&query=Shibuya+Crossing+Tokyo"). Ensure the total cost of all activities aligns gracefully with the budget.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are Atlasly’s AI trip planner, a luxury travel concierge. You generate highly realistic, authentic, and culturally rich travel itineraries with actual landmarks, famous local cafes, and safety-conscious schedules.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          description: 'A list of days representing the trip itinerary',
          items: {
            type: Type.OBJECT,
            properties: {
              day: { type: Type.INTEGER, description: 'The sequential day number starting from 1' },
              title: { type: Type.STRING, description: 'An elegant theme/title for this day, e.g. "Historic Teahouses & Zen Gardens"' },
              activities: {
                type: Type.ARRAY,
                description: 'The three curated activities of the day',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING, description: 'A unique string id for the activity' },
                    title: { type: Type.STRING, description: 'Visual name of the activity or attraction' },
                    timeOfDay: { type: Type.STRING, description: 'Must be one of: morning, afternoon, evening' },
                    description: { type: Type.STRING, description: 'A detailed 1-2 sentence description highlighting local tips and food advice' },
                    location: { type: Type.STRING, description: 'Exact name of the venue, temple, park, or restaurant' },
                    estimatedCost: { type: Type.NUMBER, description: 'Estimated cost in USD (0 for free attractions)' },
                    mapsUrl: { type: Type.STRING, description: 'Search link for Google Maps' },
                    type: { type: Type.STRING, description: 'Must be one of: attraction, food, hotel, transport, activity' }
                  },
                  required: ['id', 'title', 'timeOfDay', 'description', 'location', 'estimatedCost', 'type']
                }
              }
            },
            required: ['day', 'title', 'activities']
          }
        }
      }
    });

    const textResult = response.text;
    if (!textResult) {
      throw new Error('Empty response from AI model');
    }

    const parsedItinerary = JSON.parse(textResult);
    res.json({ itinerary: parsedItinerary });
  } catch (error: any) {
    console.error('Error generating itinerary:', error);
    res.status(500).json({ error: 'Failed to generate itinerary. Please try again.', details: error.message });
  }
});

// 2. AI Packing List Generator
app.post('/api/generate-packing-list', async (req, res) => {
  try {
    const { destination, weatherStyle, travelStyle, daysCount } = req.body;

    if (!destination) {
      return res.status(400).json({ error: 'Destination is required' });
    }

    const prompt = `Create a customized packing checklist for a ${daysCount || 5}-day trip to "${destination}".
Details:
- Weather/Climate Category: ${weatherStyle || 'Temperate'}
- Travel Style: ${travelStyle || 'Casual/Exploration'}

Generate a list of 12-15 highly specific, practical packing items. Distribute them across 4 clear categories: "Clothing", "Toiletries & Self-Care", "Electronics & Gear", and "Documents & Essentials". Set "packed" to false for all of them. Ensure the items are highly tailored (e.g. if weather is "Snow", include thermal base layers; if "Beach", include reef-safe sunscreen).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are Atlasly’s packing coordinator, helping travelers pack perfectly for different climates and lifestyles without overpacking.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: 'A unique item ID' },
              name: { type: Type.STRING, description: 'Name of the item, e.g. "Reef-safe Sunscreen SPF 50"' },
              category: { type: Type.STRING, description: 'Must be one of: Clothing, Toiletries, Electronics, Essentials' },
              packed: { type: Type.BOOLEAN, description: 'Should be false' }
            },
            required: ['id', 'name', 'category', 'packed']
          }
        }
      }
    });

    const textResult = response.text;
    if (!textResult) {
      throw new Error('Empty response from packing generator');
    }

    const parsedList = JSON.parse(textResult);
    res.json({ packingList: parsedList });
  } catch (error: any) {
    console.error('Error generating packing list:', error);
    res.status(500).json({ error: 'Failed to generate packing list.', details: error.message });
  }
});

// 3. AI Travel Assistant Chatbot
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, destinationContext } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages history is required' });
    }

    // Format the conversation context for Gemini
    let formattedContents = '';
    if (destinationContext) {
      formattedContents += `[Context: The user is currently planning or viewing a trip to ${destinationContext}]\n\n`;
    }

    messages.forEach((msg: any) => {
      const sender = msg.sender === 'user' ? 'User' : 'Atlasly Travel Expert';
      formattedContents += `${sender}: ${msg.text}\n`;
    });

    formattedContents += `Atlasly Travel Expert:`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: formattedContents,
      config: {
        systemInstruction: `You are Atlasly's personal 24/7 travel concierge. You are a highly professional, polite, luxurious, and deeply knowledgeable travel advisor.
- Keep your answers highly practical, concise, and beautifully formatted (use short paragraphs and bullets).
- Provide local recommendations, hidden dining spots, currency advice, visa hacks, and safety warnings.
- Suggest actual landmarks, local transportation tricks, and interesting cultural rules for their destination.
- Refuse to answer non-travel topics with a polite redirection (e.g., "I can guide you through any street market in Paris, but I must stay on track as your personal travel assistant! Let's talk about your next adventure.").`,
      },
    });

    const responseText = response.text || 'I am happy to assist you with your travels! What destination can we explore today?';
    res.json({ text: responseText });
  } catch (error: any) {
    console.error('Chatbot error:', error);
    res.status(500).json({ error: 'Failed to query chatbot assistant.', details: error.message });
  }
});

// Integrate Vite Middleware for Dev and serve static assets in Prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
