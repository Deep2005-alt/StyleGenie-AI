import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Save, User, Ruler } from 'lucide-react';

interface ProfilePageProps {
  user: UserProfile;
  onUpdate: (user: UserProfile) => void;
}

const BODY_TYPES = ['Hourglass', 'Pear', 'Apple', 'Rectangle', 'Inverted Triangle', 'Athletic', 'Slim'];
const SKIN_TONES = ['Fair', 'Light', 'Medium', 'Olive', 'Tan', 'Dark', 'Deep'];

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState<UserProfile>(user);
  const [saved, setSaved] = useState(false);

  const updateField = (field: keyof UserProfile, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto fade-in">
      <div className="bg-white rounded-3xl shadow-sm border border-genie-100 overflow-hidden">
        <div className="bg-gradient-to-r from-genie-50 to-pink-50 p-8 border-b border-genie-100">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-genie-200 text-genie-700 flex items-center justify-center text-3xl font-display font-bold">
              {formData.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold text-gray-800">{formData.name}</h1>
              <p className="text-gray-500">{formData.email}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          
          {/* Section 1: Demographics */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <User size={20} className="text-genie-500" /> Personal Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-500">Gender</label>
                 <select 
                    value={formData.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-genie-400 outline-none"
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
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-genie-400 outline-none"
                 />
               </div>
            </div>
          </div>

          <div className="h-px bg-gray-100 w-full"></div>

          {/* Section 2: Measurements */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Ruler size={20} className="text-genie-500" /> Body Measurements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-500">Height</label>
                    <input 
                        type="text"
                        value={formData.height}
                        onChange={(e) => updateField('height', e.target.value)}
                        placeholder="e.g. 5'6"
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-genie-400 outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-500">Weight</label>
                    <input 
                        type="text"
                        value={formData.weight}
                        onChange={(e) => updateField('weight', e.target.value)}
                        placeholder="e.g. 60kg"
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-genie-400 outline-none"
                    />
                </div>
            </div>
            
            <div className="mt-6 space-y-2">
              <label className="text-sm font-semibold text-gray-500">Body Type</label>
              <div className="flex flex-wrap gap-2">
                {BODY_TYPES.map(bt => (
                  <button
                    key={bt}
                    type="button"
                    onClick={() => updateField('bodyType', bt)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      formData.bodyType === bt 
                        ? 'bg-genie-500 text-white shadow-md' 
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {bt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <label className="text-sm font-semibold text-gray-500">Skin Tone</label>
              <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
                {SKIN_TONES.map(st => (
                  <button
                    key={st}
                    type="button"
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

          <div className="pt-4 flex items-center justify-between">
            <span className={`text-green-600 font-medium transition-opacity ${saved ? 'opacity-100' : 'opacity-0'}`}>
                Changes saved successfully!
            </span>
            <button 
                type="submit"
                className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
                <Save size={18} /> Save Profile
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
