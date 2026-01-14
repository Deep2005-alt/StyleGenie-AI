import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, RecommendationResponse } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is not defined in the environment.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const generateRecommendations = async (
  prefs: UserPreferences
): Promise<RecommendationResponse> => {
  try {
    const modelId = "gemini-3-flash-preview";
    
    // Internal AI Prompt based on Master Spec
    const prompt = `
      Act as "StyleGenie", a world-class fashion stylist. 
      Generate 3 distinct outfit recommendations for a user with the following profile:
      
      User Profile:
      - Gender: ${prefs.gender}
      - Age: ${prefs.age}
      - Height: ${prefs.height}
      - Weight: ${prefs.weight}
      - Body Type: ${prefs.bodyType}
      - Skin Tone: ${prefs.skinTone}
      
      Context:
      - Occasion: ${prefs.occasion}
      - Weather: ${prefs.weather}
      - Style Preference: ${prefs.style}
      - Budget: ${prefs.budget}
      - Preferred Colors: ${prefs.colors.join(", ")}

      For each recommendation, provide:
      1. A catchy name for the look.
      2. A full outfit description including Topwear, Bottomwear (or Dress/Suit), Footwear, and Accessories.
      3. A specific color palette used.
      4. A suitable hairstyle.
      5. Reasoning why this fits the user's specific body type, skin tone, and occasion.

      Return the response in JSON format matching the schema.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  items: {
                    type: Type.OBJECT,
                    properties: {
                        top: { type: Type.STRING },
                        bottom: { type: Type.STRING },
                        footwear: { type: Type.STRING },
                        accessories: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["top", "bottom", "footwear", "accessories"]
                  },
                  colors: { type: Type.ARRAY, items: { type: Type.STRING } },
                  hairstyle: { type: Type.STRING },
                  reasoning: { type: Type.STRING },
                },
                required: ["name", "description", "items", "colors", "hairstyle", "reasoning"],
              },
            },
          },
          required: ["recommendations"],
        },
      },
    });

    const jsonText = response.text || "{}";
    const data = JSON.parse(jsonText) as RecommendationResponse;
    
    // Add IDs for saving
    data.recommendations = data.recommendations.map(r => ({
        ...r, 
        id: crypto.randomUUID(),
        generatedDate: new Date().toISOString()
    }));
    
    return data;
  } catch (error) {
    console.error("Error generating recommendations:", error);
    throw new Error("StyleGenie is having trouble connecting to the fashion verse. Please try again.");
  }
};

export const generateOutfitImage = async (description: string, style: string, gender: string): Promise<string | null> => {
  try {
    const modelId = "gemini-2.5-flash-image";
    const prompt = `Fashion illustration or high quality photo of a ${gender} model wearing: ${description}. Style aesthetic: ${style}. Soft studio lighting, pastel background, 4k resolution.`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        imageConfig: {
          aspectRatio: "3:4",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.warn("Error generating image:", error);
    return null;
  }
};
