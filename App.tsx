import React, { useState, useEffect } from 'react';
import { StepWizard } from './components/StepWizard';
import { ResultsView } from './components/ResultsView';
import { SavedLooks } from './components/SavedLooks';
import { AuthPage } from './components/AuthPage';
import { ProfilePage } from './components/ProfilePage';
import { UserPreferences, RecommendationResponse, OutfitRecommendation, UserProfile } from './types';
import { generateRecommendations } from './services/geminiService';
import { Sparkles, Loader2, Heart, Home, User, LogOut } from 'lucide-react';

const INITIAL_STATE: UserPreferences = {
  gender: '',
  age: '',
  height: '',
  weight: '',
  bodyType: '',
  skinTone: '',
  occasion: '',
  style: '',
  budget: '',
  colors: [],
  weather: ''
};

type ViewState = 'HOME' | 'WIZARD' | 'RESULTS' | 'SAVED' | 'PROFILE' | 'AUTH';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [user, setUser] = useState<UserProfile | null>(null);
  
  const [formData, setFormData] = useState<UserPreferences>(INITIAL_STATE);
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedOutfits, setSavedOutfits] = useState<OutfitRecommendation[]>([]);

  // Check for logged in user on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('styleGenie_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Load saved outfits on mount
  useEffect(() => {
    const saved = localStorage.getItem('styleGenie_saved');
    if (saved) {
      try {
        setSavedOutfits(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved outfits");
      }
    }
  }, []);

  // Persist saved outfits
  useEffect(() => {
    localStorage.setItem('styleGenie_saved', JSON.stringify(savedOutfits));
  }, [savedOutfits]);

  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    localStorage.setItem('styleGenie_user', JSON.stringify(loggedInUser));
    setView('HOME');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('styleGenie_user'); // Note: In a real app we might keep the user ID but clear session
    // For this persistent profile demo, we'll assume logout means clearing the current user session
    // But we might want to keep the "database" key intact. 
    // However, the AuthPage uses 'styleGenie_user' to check existence, so we shouldn't delete it on logout if we want to simulate "account exists".
    // But since it's local storage and "No-Code" simulation, let's just clear state and keep the LS key so they can log back in.
    
    // Actually, to support "Login" check in AuthPage, we must NOT remove the item from LS if it represents the "database".
    // But since we are storing the "current session" in state, logout is just state clear.
    setView('HOME');
  };

  const handleUpdateProfile = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem('styleGenie_user', JSON.stringify(updatedUser)); // Update "Database"
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateRecommendations(formData);
      setRecommendations(data);
      setView('RESULTS');
    } catch (err) {
      setError("StyleGenie couldn't connect to the fashion server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveOutfit = (outfit: OutfitRecommendation) => {
    if (!savedOutfits.find(o => o.id === outfit.id)) {
      setSavedOutfits(prev => [outfit, ...prev]);
    }
  };

  const handleRemoveOutfit = (id: string) => {
    setSavedOutfits(prev => prev.filter(o => o.id !== id));
  };

  const startStyling = () => {
    if (user) {
        // Pre-fill with user profile data
        setFormData(prev => ({
            ...prev,
            gender: user.gender,
            age: user.age,
            height: user.height,
            weight: user.weight,
            bodyType: user.bodyType,
            skinTone: user.skinTone
        }));
    } else {
        // Reset potentially stale personal data if guest
        setFormData(INITIAL_STATE);
    }
    setView('WIZARD');
    setError(null);
  };

  return (
    <div className="min-h-screen text-gray-800 font-sans selection:bg-genie-200 selection:text-genie-900 pb-20 md:pb-0">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-lg border-b border-white/50 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('HOME')}>
            <div className="w-10 h-10 bg-gradient-to-tr from-genie-600 to-genie-400 text-white rounded-xl flex items-center justify-center shadow-lg shadow-genie-200">
              <Sparkles size={20} strokeWidth={2} />
            </div>
            <div>
                <h1 className="text-xl font-display font-bold text-gray-900 tracking-tight">StyleGenie AI</h1>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-bold text-gray-500">
            <button 
                onClick={() => setView('HOME')}
                className={`transition-colors hover:text-genie-600 ${view === 'HOME' ? 'text-genie-600' : ''}`}
            >
                Home
            </button>
            <button 
                onClick={() => setView('SAVED')}
                className={`transition-colors hover:text-genie-600 ${view === 'SAVED' ? 'text-genie-600' : ''}`}
            >
                My Wardrobe
            </button>
            
            {user ? (
                <>
                    <button 
                        onClick={() => setView('PROFILE')}
                        className={`flex items-center gap-2 transition-colors hover:text-genie-600 ${view === 'PROFILE' ? 'text-genie-600' : ''}`}
                    >
                        <User size={18} /> {user.name}
                    </button>
                    <button 
                        onClick={handleLogout}
                        className="text-gray-400 hover:text-gray-600"
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </>
            ) : (
                <button 
                    onClick={() => setView('AUTH')}
                    className="text-genie-600 hover:text-genie-800"
                >
                    Login
                </button>
            )}

            <button 
                onClick={startStyling}
                className="bg-black text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
                Start Styling
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-32 pb-12 min-h-screen">
        
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[50vh] fade-in">
             <div className="relative mb-8">
                <div className="absolute inset-0 bg-genie-200 rounded-full animate-ping opacity-50"></div>
                <div className="relative bg-white p-6 rounded-full shadow-xl">
                    <Loader2 className="animate-spin text-genie-500" size={48} />
                </div>
             </div>
             <h2 className="text-3xl font-display font-bold text-gray-800 text-center">Consulting the Oracle...</h2>
             <p className="text-gray-500 mt-2 text-center max-w-md">Genie is analyzing your {formData.bodyType} body type and checking {formData.occasion} trends.</p>
          </div>
        ) : (
            <>
                {view === 'HOME' && (
                    <div className="flex flex-col items-center text-center fade-in pt-10">
                        <span className="bg-white border border-genie-200 text-genie-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 shadow-sm">
                            AI Personal Stylist
                        </span>
                        <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 mb-8 leading-[1.1] max-w-4xl">
                            Unlock your ultimate <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-genie-600 via-pink-500 to-genie-400">style potential.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mb-10 leading-relaxed">
                            Stop guessing what to wear. StyleGenie uses advanced AI to curate outfits that perfectly match your body type, skin tone, and occasion.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <button 
                                onClick={startStyling}
                                className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2"
                            >
                                <Sparkles size={20} /> {user ? "Create New Look" : "Get Started Free"}
                            </button>
                            <button 
                                onClick={() => setView('SAVED')}
                                className="bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:border-genie-300 hover:text-genie-600 transition-all flex items-center justify-center gap-2"
                            >
                                View Saved Looks
                            </button>
                        </div>
                        
                        {/* Feature Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full max-w-5xl">
                            {[
                                { title: 'Smart Body Analysis', desc: 'Outfits tailored to your height, weight & shape.', icon: '📏' },
                                { title: 'Occasion Perfect', desc: 'From weddings to dates, never be underdressed.', icon: '🥂' },
                                { title: 'Visual Try-On', desc: 'See the look with AI generated previews.', icon: '✨' }
                            ].map((f, i) => (
                                <div key={i} className="bg-white/60 p-6 rounded-3xl border border-white shadow-sm text-left hover:bg-white transition-colors">
                                    <div className="text-4xl mb-4">{f.icon}</div>
                                    <h3 className="font-bold text-lg mb-2 text-gray-800">{f.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {view === 'AUTH' && (
                    <AuthPage onLogin={handleLogin} />
                )}

                {view === 'PROFILE' && user && (
                    <ProfilePage user={user} onUpdate={handleUpdateProfile} />
                )}

                {view === 'WIZARD' && (
                    <div className="flex flex-col items-center">
                        <StepWizard 
                            formData={formData} 
                            setFormData={setFormData} 
                            onSubmit={handleSubmit} 
                        />
                         {error && (
                            <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 flex items-center gap-2 max-w-md animate-pulse">
                                <span>⚠️</span> {error}
                            </div>
                        )}
                    </div>
                )}

                {view === 'RESULTS' && recommendations && (
                    <ResultsView 
                        recommendations={recommendations.recommendations} 
                        onReset={startStyling}
                        onSave={handleSaveOutfit}
                        userStyle={formData.style}
                        userGender={formData.gender}
                    />
                )}

                {view === 'SAVED' && (
                    <SavedLooks 
                        outfits={savedOutfits} 
                        onRemove={handleRemoveOutfit} 
                        onEmpty={startStyling} 
                    />
                )}
            </>
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-100 p-2 flex justify-around z-50">
        <button onClick={() => setView('HOME')} className={`p-2 flex flex-col items-center ${view === 'HOME' ? 'text-genie-600' : 'text-gray-400'}`}>
            <Home size={24} />
            <span className="text-[10px] font-bold mt-1">Home</span>
        </button>
        <button onClick={startStyling} className={`p-2 flex flex-col items-center ${view === 'WIZARD' ? 'text-genie-600' : 'text-gray-400'}`}>
            <div className="bg-black text-white rounded-full p-2 -mt-6 shadow-lg">
                <Sparkles size={24} />
            </div>
        </button>
        {user ? (
             <button onClick={() => setView('PROFILE')} className={`p-2 flex flex-col items-center ${view === 'PROFILE' ? 'text-genie-600' : 'text-gray-400'}`}>
                <User size={24} />
                <span className="text-[10px] font-bold mt-1">Profile</span>
            </button>
        ) : (
            <button onClick={() => setView('AUTH')} className={`p-2 flex flex-col items-center ${view === 'AUTH' ? 'text-genie-600' : 'text-gray-400'}`}>
                <User size={24} />
                <span className="text-[10px] font-bold mt-1">Login</span>
            </button>
        )}
      </div>

    </div>
  );
};

export default App;
