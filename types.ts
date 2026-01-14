export interface UserPreferences {
  gender: string;
  age: string;
  height: string;
  weight: string;
  bodyType: string;
  skinTone: string;
  occasion: string;
  style: string;
  budget: string;
  colors: string[];
  weather: string;
}

export interface UserProfile {
  name: string;
  email: string;
  gender: string;
  age: string;
  height: string;
  weight: string;
  bodyType: string;
  skinTone: string;
}

export interface OutfitRecommendation {
  id: string; // Added for saving functionality
  name: string;
  description: string;
  items: {
    top: string;
    bottom: string;
    footwear: string;
    accessories: string[];
  };
  colors: string[];
  hairstyle: string;
  reasoning: string;
  generatedDate?: string;
}

export interface RecommendationResponse {
  recommendations: OutfitRecommendation[];
}
