import React from 'react';
import { OutfitRecommendation } from '../types';
import { Trash2, Calendar } from 'lucide-react';

interface SavedLooksProps {
  outfits: OutfitRecommendation[];
  onRemove: (id: string) => void;
  onEmpty: () => void;
}

export const SavedLooks: React.FC<SavedLooksProps> = ({ outfits, onRemove, onEmpty }) => {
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
    <div className="fade-in max-w-5xl mx-auto">
      <h2 className="text-3xl font-display font-bold text-gray-800 mb-8">My Wardrobe</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {outfits.map((outfit) => (
          <div key={outfit.id} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow border border-genie-100 relative group">
            <button 
                onClick={() => onRemove(outfit.id)}
                className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-400 transition-colors"
                title="Remove"
            >
                <Trash2 size={18} />
            </button>
            
            <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-genie-50 text-genie-600 text-xs font-bold rounded-full mb-2">
                    {outfit.items.top.split(' ')[0]} Look
                </span>
                <h3 className="text-xl font-bold text-gray-800 leading-tight">{outfit.name}</h3>
                <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                    <Calendar size={12} />
                    <span>{new Date(outfit.generatedDate || Date.now()).toLocaleDateString()}</span>
                </div>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{outfit.description}</p>

            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-genie-300"></div>
                    <span className="text-xs text-gray-500 font-medium truncate">{outfit.items.footwear}</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-pink-300"></div>
                    <span className="text-xs text-gray-500 font-medium truncate">{outfit.items.accessories[0]}</span>
                </div>
            </div>
            
            <div className="flex gap-1 pt-4 border-t border-gray-50">
                {outfit.colors.map((c, i) => (
                    <div key={i} className="w-6 h-6 rounded-full border border-gray-100" style={{backgroundColor: c.toLowerCase()}} title={c}></div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
