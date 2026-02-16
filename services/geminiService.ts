
import { GoogleGenAI, Type } from "@google/genai";
import { Itinerary } from "../types";

// Always use the recommended initialization with named parameter.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ITINERARY_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    destination: { type: Type.STRING },
    budget: { type: Type.STRING },
    interests: { type: Type.ARRAY, items: { type: Type.STRING } },
    days: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.NUMBER },
          date: { type: Type.STRING },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                time: { type: Type.STRING },
                location: { type: Type.STRING },
                description: { type: Type.STRING },
                lat: { type: Type.NUMBER },
                lng: { type: Type.NUMBER },
                tips: { type: Type.STRING },
                transportToNext: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    details: { type: Type.STRING }
                  },
                  required: ["type", "duration", "details"]
                }
              },
              required: ["id", "time", "location", "description", "lat", "lng"]
            }
          }
        },
        required: ["day", "date", "activities"]
      }
    }
  },
  required: ["destination", "days", "budget", "interests"]
};

export const generateItinerary = async (params: {
  destination: string;
  days: number;
  interests: string[];
  budget: string;
}): Promise<Itinerary> => {
  const prompt = `Plan a highly detailed ${params.days}-day trip to ${params.destination}. 
  Interests: ${params.interests.join(", ")}. 
  Budget level: ${params.budget}. 
  Provide realistic locations with accurate latitude and longitude coordinates.
  Ensure there are 2-4 activities per day. 
  Each activity should include a transportation suggestion to the next location if it's not the last activity of the day.`;

  try {
    // Using gemini-3-pro-preview for complex reasoning task (travel planning)
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: ITINERARY_SCHEMA,
      },
    });

    // Extracting text output directly from the .text property
    const data = JSON.parse(response.text || "{}");
    return data as Itinerary;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw error;
  }
};
