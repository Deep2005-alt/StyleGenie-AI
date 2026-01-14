import React, { useState, useEffect } from 'react';
import { OutfitRecommendation } from '../types';
import { generateOutfitImage } from '../services/geminiService';
import { Sparkles, RefreshCcw, Camera, Loader2, Heart, Share2 } from 'lucide-react';

interface ResultsViewProps {
  recommendations: OutfitRecommendation[];
  onReset: () => void;
  onSave: (outfit: OutfitRecommendation) => void;
  userStyle: string;
  userGender: string;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ recommendations, onReset, onSave, userStyle, userGender }) => {
  const [selectedOutfit, setSelectedOutfit] = useState<OutfitRecommendation>(recommendations[0]);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (recommendations.length > 0) {
      setSelectedOutfit(recommendations[0]);
      setGeneratedImage(null);
    }
  }, [recommendations]);

  const handleGenerateImage = async () => {
    if (isGeneratingImage || !selectedOutfit) return;
    setIsGeneratingImage(true);
    const image = await generateOutfitImage(selectedOutfit.description, userStyle, userGender);
    setGeneratedImage(image);
    setIsGeneratingImage(false);
  };

  const handleOutfitChange = (outfit: OutfitRecommendation) => {
    if (outfit.name === selectedOutfit.name) return;
    setSelectedOutfit(outfit);
    setGeneratedImage(null);
  };

  const handleSave = () => {
    onSave(selectedOutfit);
    setSavedIds(prev => new Set(prev).add(selectedOutfit.id));
  };

  return (
    <div className="w-full max-w-6xl mx-auto fade-in pb-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
            <h2 className="text-3xl font-display font-bold text-gray-800">Your Genie Recommendations</h2>
            <p className="text-gray-500">Curated specifically for your profile.</p>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 px-5 py-2.5 bg-white text-gray-600 rounded-full shadow-sm hover:shadow-md transition-all text-sm font-semibold border border-gray-100"
        >
          <RefreshCcw size={16} /> New Request
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Outfit Selector */}
        <div className="lg:col-span-4 space-y-4">
          {recommendations.map((rec, idx) => (
            <button
              key={rec.id}
              onClick={() => handleOutfitChange(rec)}
              className={`w-full text-left p-5 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                selectedOutfit.id === rec.id
                  ? 'bg-white border-genie-400 shadow-lg shadow-genie-200/50 scale-100'
                  : 'bg-white/60 border-transparent hover:bg-white hover:border-genie-200 scale-[0.98]'
              }`}
            >
              {selectedOutfit.id === rec.id && (
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-genie-500"></div>
              )}
              <div className="flex items-start justify-between pl-2">
                <div>
                  <h3 className={`font-display font-bold text-lg ${selectedOutfit.id === rec.id ? 'text-genie-900' : 'text-gray-700'}`}>
                    {rec.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed opacity-80">{rec.description}</p>
                </div>
                {selectedOutfit.id === rec.id && <Sparkles size={20} className="text-genie-500 fill-genie-200" />}
              </div>
            </button>
          ))}
        </div>

        {/* Right Column: Main Card */}
        <div className="lg:col-span-8">
          <div className="glass-card rounded-4xl overflow-hidden shadow-2xl shadow-genie-100">
            {/* Action Bar */}
            <div className="p-4 flex justify-between items-center border-b border-white/50 bg-white/30 backdrop-blur-sm">
                <span className="text-xs font-bold tracking-widest text-genie-600 uppercase bg-genie-100 px-3 py-1 rounded-full">
                    AI Outfit Match
                </span>
                <div className="flex gap-2">
                    <button 
                        onClick={handleSave}
                        disabled={savedIds.has(selectedOutfit.id)}
                        className={`p-2 rounded-full transition-all ${
                            savedIds.has(selectedOutfit.id) 
                                ? 'bg-pink-100 text-pink-500' 
                                : 'hover:bg-pink-50 text-gray-400 hover:text-pink-500'
                        }`}
                        title="Save to My Looks"
                    >
                        <Heart size={20} className={savedIds.has(selectedOutfit.id) ? "fill-current" : ""} />
                    </button>
                    <button className="p-2 rounded-full hover:bg-blue-50 text-gray-400 hover:text-blue-500 transition-all">
                        <Share2 size={20} />
                    </button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row">
                {/* Visualizer */}
                <div className="md:w-5/12 min-h-[300px] bg-gray-50 relative group">
                    {generatedImage ? (
                        <img 
                            src={generatedImage} 
                            alt={selectedOutfit.name} 
                            className="w-full h-full object-cover animate-in fade-in duration-700"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-genie-50/50">
                            {isGeneratingImage ? (
                                <div className="flex flex-col items-center">
                                    <Loader2 className="animate-spin text-genie-500 mb-4" size={40} />
                                    <p className="text-genie-700 font-medium text-sm">Designing...</p>
                                </div>
                            ) : (
                                <>
                                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4 text-genie-300 transform group-hover:-rotate-12 transition-transform">
                                        <Camera size={28} />
                                    </div>
                                    <p className="text-sm max-w-[150px] mb-6">See this look on a virtual model.</p>
                                    <button 
                                        onClick={handleGenerateImage}
                                        className="bg-white text-gray-800 border border-gray-200 px-5 py-2 rounded-full text-sm font-bold hover:border-genie-400 hover:text-genie-600 transition-all shadow-sm flex items-center gap-2"
                                    >
                                        <Sparkles size={14} /> Generate
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="md:w-7/12 p-8">
                    <h1 className="text-3xl font-display font-bold text-gray-800 mb-4">{selectedOutfit.name}</h1>
                    
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">The Look</h4>
                            <p className="text-gray-600 leading-relaxed text-sm">{selectedOutfit.description}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/50 p-3 rounded-2xl border border-white">
                                <span className="text-xs text-genie-500 font-bold block mb-1">Top</span>
                                <span className="text-sm text-gray-700 font-medium leading-tight block">{selectedOutfit.items.top}</span>
                            </div>
                            <div className="bg-white/50 p-3 rounded-2xl border border-white">
                                <span className="text-xs text-genie-500 font-bold block mb-1">Bottom</span>
                                <span className="text-sm text-gray-700 font-medium leading-tight block">{selectedOutfit.items.bottom}</span>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Styling & Details</h4>
                            <div className="space-y-2">
                                <div className="flex gap-2 items-start">
                                    <span className="bg-genie-100 text-genie-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase mt-0.5">Shoes</span>
                                    <span className="text-sm text-gray-600">{selectedOutfit.items.footwear}</span>
                                </div>
                                <div className="flex gap-2 items-start">
                                    <span className="bg-pink-100 text-pink-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase mt-0.5">Hair</span>
                                    <span className="text-sm text-gray-600">{selectedOutfit.hairstyle}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Genie's Reasoning</h4>
                             <p className="text-xs text-gray-500 italic bg-gray-50 p-3 rounded-xl border border-gray-100">
                                "{selectedOutfit.reasoning}"
                             </p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
