import React from 'react';
import { UserPreferences } from '../types';
import { ChevronRight, ChevronLeft, Check, User, Ruler, Palette, CloudSun, DollarSign } from 'lucide-react';

interface StepWizardProps {
  formData: UserPreferences;
  setFormData: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onSubmit: () => void;
}

const BODY_TYPES = ['Hourglass', 'Pear', 'Apple', 'Rectangle', 'Inverted Triangle', 'Athletic', 'Slim'];
const SKIN_TONES = ['Fair', 'Light', 'Medium', 'Olive', 'Tan', 'Dark', 'Deep'];
const OCCASIONS = ['Party', 'Office', 'Wedding', 'Casual', 'Date Night', 'Photoshoot', 'Vacation'];
const STYLES = ['Gen-Z / Trendy', 'Old Money', 'Streetwear', 'Bohemian', 'Minimalist', 'Formal', 'K-Pop', 'Y2K'];
const WEATHERS = ['Sunny', 'Rainy', 'Cold', 'Snowy', 'Humid', 'Mild'];
const BUDGETS = ['Budget', 'Mid-Range', 'Premium', 'Luxury'];

export const StepWizard: React.FC<StepWizardProps> = ({ formData, setFormData, onSubmit }) => {
  const [step, setStep] = React.useState(1);

  const updateField = <K extends keyof UserPreferences>(field: K, value: UserPreferences[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleColor = (color: string) => {
    setFormData(prev => {
      const colors = prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color];
      return { ...prev, colors };
    });
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const isStepValid = () => {
    if (step === 1) return formData.gender && formData.age && formData.bodyType;
    if (step === 2) return formData.height && formData.weight && formData.skinTone;
    if (step === 3) return formData.occasion && formData.weather && formData.budget;
    if (step === 4) return formData.style && formData.colors.length > 0;
    return false;
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass-card rounded-4xl shadow-xl overflow-hidden fade-in relative">
      {/* Decorative Blob */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-genie-300 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

      {/* Progress */}
      <div className="px-8 pt-8">
        <div className="flex gap-2 mb-2">
            {[1, 2, 3, 4].map(i => (
                <div key={i} className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${step >= i ? 'bg-genie-500' : 'bg-genie-100'}`} />
            ))}
        </div>
        <div className="text-xs font-bold text-genie-400 uppercase tracking-widest text-right">Step {step} of 4</div>
      </div>

      <div className="p-8 md:p-10">
        
        {/* Step 1: The Basics */}
        {step === 1 && (
          <div className="space-y-6 fade-in">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-pastel-pink flex items-center justify-center text-genie-600">
                    <User size={20} />
                </div>
                <h2 className="text-2xl font-display font-bold text-gray-800">The Basics</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-500">Gender</label>
                 <select 
                    value={formData.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    className="w-full p-3 bg-white/50 border border-genie-200 rounded-2xl focus:ring-2 focus:ring-genie-400 outline-none"
                 >
                    <option value="">Select</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Non-Binary">Non-Binary</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-500">Age</label>
                 <input 
                    type="number"
                    value={formData.age}
                    onChange={(e) => updateField('age', e.target.value)}
                    placeholder="25"
                    className="w-full p-3 bg-white/50 border border-genie-200 rounded-2xl focus:ring-2 focus:ring-genie-400 outline-none"
                 />
               </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-500">Body Type</label>
              <div className="flex flex-wrap gap-2">
                {BODY_TYPES.map(bt => (
                  <button
                    key={bt}
                    onClick={() => updateField('bodyType', bt)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      formData.bodyType === bt 
                        ? 'bg-genie-500 text-white shadow-lg shadow-genie-200 transform scale-105' 
                        : 'bg-white text-gray-600 border border-genie-100 hover:bg-genie-50'
                    }`}
                  >
                    {bt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Measurements & Skin */}
        {step === 2 && (
          <div className="space-y-6 fade-in">
             <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-pastel-blue flex items-center justify-center text-blue-500">
                    <Ruler size={20} />
                </div>
                <h2 className="text-2xl font-display font-bold text-gray-800">Your Stats</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-500">Height</label>
                    <input 
                        type="text"
                        value={formData.height}
                        onChange={(e) => updateField('height', e.target.value)}
                        placeholder="e.g. 5'6"
                        className="w-full p-3 bg-white/50 border border-genie-200 rounded-2xl focus:ring-2 focus:ring-genie-400 outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-500">Weight</label>
                    <input 
                        type="text"
                        value={formData.weight}
                        onChange={(e) => updateField('weight', e.target.value)}
                        placeholder="e.g. 60kg"
                        className="w-full p-3 bg-white/50 border border-genie-200 rounded-2xl focus:ring-2 focus:ring-genie-400 outline-none"
                    />
                </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-500">Skin Tone</label>
              <div className="grid grid-cols-4 gap-2">
                {SKIN_TONES.map(st => (
                  <button
                    key={st}
                    onClick={() => updateField('skinTone', st)}
                    className={`p-2 rounded-xl text-xs font-medium transition-all border ${
                      formData.skinTone === st 
                        ? 'border-genie-500 bg-genie-50 text-genie-900 ring-1 ring-genie-500' 
                        : 'border-genie-100 bg-white text-gray-500'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Occasion & Context */}
        {step === 3 && (
          <div className="space-y-6 fade-in">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-pastel-mint flex items-center justify-center text-green-600">
                    <CloudSun size={20} />
                </div>
                <h2 className="text-2xl font-display font-bold text-gray-800">The Context</h2>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-500">Occasion</label>
              <select
                value={formData.occasion}
                onChange={(e) => updateField('occasion', e.target.value)}
                className="w-full p-3 bg-white/50 border border-genie-200 rounded-2xl focus:ring-2 focus:ring-genie-400 outline-none"
              >
                 <option value="" disabled>Where are you going?</option>
                 {OCCASIONS.map(occ => <option key={occ} value={occ}>{occ}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-500">Weather</label>
                    <select
                        value={formData.weather}
                        onChange={(e) => updateField('weather', e.target.value)}
                        className="w-full p-3 bg-white/50 border border-genie-200 rounded-2xl focus:ring-2 focus:ring-genie-400 outline-none"
                    >
                        <option value="">Forecast</option>
                        {WEATHERS.map(w => <option key={w} value={w}>{w}</option>)}
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-500">Budget</label>
                    <select
                        value={formData.budget}
                        onChange={(e) => updateField('budget', e.target.value)}
                        className="w-full p-3 bg-white/50 border border-genie-200 rounded-2xl focus:ring-2 focus:ring-genie-400 outline-none"
                    >
                        <option value="">Spend</option>
                        {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                </div>
            </div>
          </div>
        )}

        {/* Step 4: Style & Colors */}
        {step === 4 && (
          <div className="space-y-6 fade-in">
             <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-genie-100 flex items-center justify-center text-genie-600">
                    <Palette size={20} />
                </div>
                <h2 className="text-2xl font-display font-bold text-gray-800">Your Vibe</h2>
            </div>

            <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-500">Style Aesthetic</label>
                <div className="flex flex-wrap gap-2">
                    {STYLES.map(s => (
                        <button
                            key={s}
                            onClick={() => updateField('style', s)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                            formData.style === s 
                                ? 'bg-black text-white transform scale-105' 
                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-500">Colors (Pick at least 1)</label>
                <div className="flex flex-wrap gap-3">
                    {['Black', 'White', 'Beige', 'Pastel Pink', 'Lavender', 'Navy', 'Red', 'Sage Green', 'Baby Blue', 'Gold', 'Silver'].map(c => (
                        <button
                            key={c}
                            onClick={() => toggleColor(c)}
                            className={`px-4 py-2 rounded-xl text-sm transition-all border ${
                            formData.colors.includes(c) 
                                ? 'border-genie-500 bg-genie-50 text-genie-700 font-bold shadow-sm' 
                                : 'border-gray-200 bg-white text-gray-600 hover:border-genie-300'
                            }`}
                        >
                            {c} {formData.colors.includes(c) && '✨'}
                        </button>
                    ))}
                </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-8 mt-4 border-t border-genie-100/50">
          {step > 1 ? (
            <button
              onClick={prevStep}
              className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:text-genie-700 transition-colors font-medium"
            >
              <ChevronLeft size={20} /> Back
            </button>
          ) : (
            <div></div>
          )}
          
          <button
            onClick={step === 4 ? onSubmit : nextStep}
            disabled={!isStepValid()}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold shadow-lg transition-all ${
              isStepValid() 
                ? 'bg-gradient-to-r from-genie-500 to-genie-400 text-white hover:shadow-genie-300/50 hover:scale-105' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {step === 4 ? 'Style Me!' : 'Next'}
            {step !== 4 && <ChevronRight size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};
