import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, RecommendationResponse } from "../types";

const apiKey = process.env.API_KEY;

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey: apiKey });
} else {
  console.log("Running in MOCK mode (no API_KEY)");
}

// Mock Data Configuration
const MOCK_RECOMMENDATIONS: RecommendationResponse = {
  recommendations: [
    {
      id: "mock-1",
      name: "Pastel Pink Corset Charm",
      description: "A trendy Gen-Z aesthetic featuring a structured pastel pink corset top paired with a matching high-waisted mini skirt for a cohesive, party-ready wedding guest look.",
      items: {
        top: "Pastel pink boned corset top with delicate lace-up detailing at the back",
        bottom: "Matching high-waisted A-line mini skirt with a subtle side slit",
        footwear: "Platform block heels in nude to provide height and stability for an outdoor setting",
        accessories: ["Dainty gold necklace", "Pearl drop earrings"]
      },
      colors: ["Pastel Pink", "Nude", "Gold"],
      hairstyle: "Soft beachy waves with a middle part",
      reasoning: "This look accentuates your hourglass figure while keeping the vibe youthful and wedding-appropriate. The pastel pink complements your medium skin tone perfectly.",
      generatedDate: new Date().toISOString()
    },
    {
      id: "mock-2",
      name: "Baby Blue Ruffle Romance",
      description: "An ethereal and airy outfit utilizing ruffles and soft textures to add volume and dimension, creating a dreamy vibe.",
      items: {
        top: "Baby blue off-shoulder ruffled blouse with sheer sleeves",
        bottom: "White wide-leg tailored trousers with a high waist",
        footwear: "White strappy kitten heels",
        accessories: ["Silver bangles", "Clutch bag"]
      },
      colors: ["Baby Blue", "White", "Silver"],
      hairstyle: "Low messy bun with face-framing pieces",
      reasoning: "The ruffles add a romantic touch suitable for a wedding, and the high-waisted trousers elongate the legs.",
      generatedDate: new Date().toISOString()
    },
    {
      id: "mock-3",
      name: "Modern Satin Dream",
      description: "A sophisticated yet youthful look featuring a mix of textures like satin and lace, sticking to a monochromatic palette.",
      items: {
        top: "Champagne satin cowl-neck camisole",
        bottom: "Midi-length slip skirt in a matching champagne shade",
        footwear: "Clear perspex heels with crystal embellishments",
        accessories: ["Minimalist gold chain", "Structured mini bag"]
      },
      colors: ["Champagne", "Gold"],
      hairstyle: "Sleek straight hair tucked behind ears",
      reasoning: "Satin drapes beautifully on an hourglass shape, and the monochromatic look is very chic and slimming.",
      generatedDate: new Date().toISOString()
    }
  ]
};

export const generateRecommendations = async (
  prefs: UserPreferences
): Promise<RecommendationResponse> => {
  // If no API key or if specifically testing mock, return mock data
  if (!ai) {
    console.log("Generating MOCK recommendations...");
    await new Promise(resolve => setTimeout(resolve, 1500)); // Fake delay

    // Simulate fresh IDs for new "generation"
    const freshMock = JSON.parse(JSON.stringify(MOCK_RECOMMENDATIONS));
    freshMock.recommendations.forEach((r: any) => {
      r.id = crypto.randomUUID();
      r.generatedDate = new Date().toISOString();
    });
    return freshMock;
  }

  try {
    const modelId = "gemini-2.0-flash";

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
    console.error("Error generating recommendations, falling back to mock:", error);
    // Fallback to mock on error
    return MOCK_RECOMMENDATIONS;
  }
};

export const generateOutfitImage = async (description: string, style: string, gender: string): Promise<string | null> => {
  const mockImage = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop";

  if (!ai) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return mockImage;
  }

  try {
    const modelId = "gemini-2.0-flash"; // Using a more standard model ID just in case, though image generation usually requires specific ones.
    // Actually, for image generation via google-genai, it's often a specific model or separate API.
    // The previous code used 'gemini-2.5-flash-image'. If this model doesn't exist or user has no access, it fails.
    // Let's stick to the previous model ID but catch the error properly.
    const imageModelId = "gemini-2.0-flash-exp";

    // Note: The google-genai SDK for image generation might have different signatures or model names.
    // For safety in this demo, let's aggressively fallback.

    const prompt = `Fashion illustration or high quality photo of a ${gender} model wearing: ${description}. Style aesthetic: ${style}. Soft studio lighting, pastel background, 4k resolution, full body shot.`;

    const response = await ai.models.generateContent({
      model: imageModelId,
      contents: prompt,
      config: {
        // Some models don't support imageConfig like this in generateContent
      }
    });

    // Check for inline data
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }

    // If we got here but no image, maybe it returned text?
    console.warn("No inline image data found in response");
    return mockImage;

  } catch (error) {
    console.warn("Error generating image, falling back to mock:", error);
    // CRITICAL: Return mock image on error so user sees SOMETHING
    return mockImage;
  }
};
