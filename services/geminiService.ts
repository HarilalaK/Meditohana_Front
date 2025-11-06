
import { GoogleGenAI } from "@google/genai";
import { GroundingChunk } from '../types';

export const findNearbyMedicalCenters = async (latitude: number, longitude: number): Promise<GroundingChunk[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Trouve les hôpitaux et centres médicaux à proximité de cet endroit. Fournis une brève description pour chacun.",
      config: {
        tools: [{ googleMaps: {} }],
      },
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: latitude,
            longitude: longitude
          }
        }
      }
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    if (groundingChunks && Array.isArray(groundingChunks)) {
        // Filter out any chunks that don't have the 'maps' property
        return groundingChunks.filter(chunk => 'maps' in chunk) as GroundingChunk[];
    }
    
    return [];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to fetch data from Gemini API.");
  }
};
