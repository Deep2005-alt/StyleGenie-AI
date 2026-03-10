import React, { useState, useEffect } from 'react';
import { OutfitRecommendation } from '../types';
import { Trash2, Calendar, Sparkles, Heart, Share2, Camera } from 'lucide-react';

interface SavedLooksProps {
  outfits: OutfitRecommendation[];
  onRemove: (id: string) => void;
  onEmpty: () => void;
}

export const SavedLooks: React.FC<SavedLooksProps> = ({ outfits, onRemove, onEmpty }) => {
  const [selectedOutfit, setSelectedOutfit] = useState<OutfitRecommendation | null>(null);

  // Set initial selected outfit when outfits load or change
  useEffect(() => {
    if (outfits.length > 0 && !selectedOutfit) {
      setSelectedOutfit(outfits[0]);
    } else if (outfits.length === 0) {
      setSelectedOutfit(null);
    } else if (selectedOutfit && !outfits.find(o => o.id === selectedOutfit.id)) {
      // If selected outfit was removed, select the first one available
      setSelectedOutfit(outfits[0]);
    }
  }, [outfits, selectedOutfit]);

  const handleOutfitChange = (outfit: OutfitRecommendation) => {
    setSelectedOutfit(outfit);
  };

  if (outfits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] fade-in">
        <div className="w-24 h-24 bg-genie-50 rounded-full flex items-center justify-center mb-6">
          <span className="text-4xl">👗</span>
        </div>
        <h3 className="text-2xl font-display font-bold text-gray-800 mb-2">No saved looks yet</h3>
        <p className="text-gray-500 max-w-sm text-center">Start styling with Genie and save your favorite recommendations here!</p>
        <button onClick={onEmpty} className="mt-6 text-genie-600 font-bold hover:text-genie-800">
          Create a New Look
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto fade-in pb-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-display font-bold text-gray-800">My Wardrobe</h2>
          <p className="text-gray-500">Your collection of favorite styles.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Outfit Selector */}
        <div className="lg:col-span-4 space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          {outfits.map((rec) => (
            <button
              key={rec.id}
              onClick={() => handleOutfitChange(rec)}
              className={`w-full text-left p-5 rounded-3xl border transition-all duration-300 relative overflow-hidden group ${selectedOutfit?.id === rec.id
                  ? 'bg-white border-genie-400 shadow-lg shadow-genie-200/50 scale-100'
                  : 'bg-white/60 border-transparent hover:bg-white hover:border-genie-200 scale-[0.98]'
                }`}
            >
              {selectedOutfit?.id === rec.id && (
                <div className="absolute top-0 left-0 w-1.5 h-full bg-genie-500"></div>
              )}
              <div className="flex items-start justify-between pl-2">
                <div className="flex-1 min-w-0 pr-2">
                  <h3 className={`font-display font-bold text-lg truncate ${selectedOutfit?.id === rec.id ? 'text-genie-900' : 'text-gray-700'}`}>
                    {rec.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-1 mb-1">
                    <Calendar size={10} />
                    <span>{new Date(rec.generatedDate || Date.now()).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed opacity-80">{rec.description}</p>
                </div>
                {selectedOutfit?.id === rec.id ? (
                  <Sparkles size={20} className="text-genie-500 fill-genie-200 flex-shrink-0" />
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(rec.id);
                    }}
                    className="text-gray-300 hover:text-red-400 transition-colors p-1"
                    title="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Right Column: Main Card */}
        <div className="lg:col-span-8">
          {selectedOutfit && (
            <div className="glass-card rounded-4xl overflow-hidden shadow-2xl shadow-genie-100 animate-in fade-in duration-500">
              {/* Action Bar */}
              <div className="p-4 flex justify-between items-center border-b border-white/50 bg-white/30 backdrop-blur-sm">
                <span className="text-xs font-bold tracking-widest text-genie-600 uppercase bg-genie-100 px-3 py-1 rounded-full">
                  Saved Look
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => onRemove(selectedOutfit.id)}
                    className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all"
                    title="Remove from Wardrobe"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              <div className="flex flex-col md:flex-row">
                {/* Visualizer Placeholder */}
                <div className="md:w-5/12 min-h-[300px] bg-gray-50 relative group border-r border-white/50">
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-genie-50/50">
                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4 text-genie-300 transform group-hover:-rotate-12 transition-transform">
                      <Camera size={28} />
                    </div>
                    <p className="text-sm text-gray-500 max-w-[150px]">Re-generate this look in the Results view to see the model.</p>
                  </div>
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
                      <div className="bg-white/50 p-3 rounded-2xl border border-white p-4">
                        <span className="text-xs text-genie-500 font-bold block mb-1 uppercase tracking-wide">Top</span>
                        <span className="text-sm text-gray-800 font-medium leading-tight block">{selectedOutfit.items.top}</span>
                      </div>
                      <div className="bg-white/50 p-3 rounded-2xl border border-white p-4">
                        <span className="text-xs text-genie-500 font-bold block mb-1 uppercase tracking-wide">Bottom</span>
                        <span className="text-sm text-gray-800 font-medium leading-tight block">{selectedOutfit.items.bottom}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Styling & Details</h4>
                      <div className="space-y-3">
                        <div className="flex gap-3 items-start bg-white/30 p-2 rounded-lg">
                          <span className="bg-genie-100 text-genie-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase mt-0.5 whitespace-nowrap">Shoes</span>
                          <span className="text-sm text-gray-700 font-medium">{selectedOutfit.items.footwear}</span>
                        </div>
                        <div className="flex gap-3 items-start bg-white/30 p-2 rounded-lg">
                          <span className="bg-pink-100 text-pink-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase mt-0.5 whitespace-nowrap">Hair</span>
                          <span className="text-sm text-gray-700 font-medium">{selectedOutfit.items.hairstyle}</span>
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
          )}
        </div>
      </div>
    </div>
  );
};
