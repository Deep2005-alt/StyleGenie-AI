import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';

interface AuthPageProps {
  onLogin: (user: UserProfile) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isLogin) {
      // Simulation: Check against local storage
      const stored = localStorage.getItem('styleGenie_user');
      if (stored) {
        const user = JSON.parse(stored) as UserProfile;
        if (user.email.toLowerCase() === email.toLowerCase()) {
          // Password check skipped for simulation, or we could store it
          onLogin(user);
        } else {
          setError("User not found on this device. Please sign up.");
        }
      } else {
        setError("No user profile found. Please create an account.");
      }
    } else {
      // Signup: Create new profile
      if (!name || !email || !password) {
        setError("Please fill in all fields.");
        return;
      }
      
      const newUser: UserProfile = {
        name,
        email,
        gender: '',
        age: '',
        height: '',
        weight: '',
        bodyType: '',
        skinTone: ''
      };
      
      // Save to LS handled by App or here? 
      // App handles session, but we persist the "database" here for simulation
      localStorage.setItem('styleGenie_user', JSON.stringify(newUser));
      onLogin(newUser);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center fade-in px-4">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden w-full max-w-4xl flex flex-col md:flex-row border border-genie-100">
        
        {/* Left Side - Visual */}
        <div className="md:w-1/2 bg-gradient-to-br from-genie-500 to-genie-800 p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-genie-400 rounded-full blur-3xl opacity-50"></div>
          
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center mb-6">
              <Sparkles size={24} />
            </div>
            <h2 className="text-3xl font-display font-bold mb-4">
              {isLogin ? "Welcome Back!" : "Join the Revolution"}
            </h2>
            <p className="text-genie-100 leading-relaxed">
              {isLogin 
                ? "Your personal AI stylist is ready to curate your next perfect look." 
                : "Create your profile to get personalized outfit recommendations based on your unique style and body type."}
            </p>
          </div>
          
          <div className="relative z-10 mt-10">
             <div className="flex gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-white/40"></div>
                <div className="h-1.5 w-1.5 rounded-full bg-white/40"></div>
                <div className="h-1.5 w-8 rounded-full bg-white"></div>
             </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center bg-white">
           <h3 className="text-2xl font-display font-bold text-gray-800 mb-6">
             {isLogin ? "Sign In" : "Create Account"}
           </h3>

           <form onSubmit={handleSubmit} className="space-y-4">
             {!isLogin && (
               <div className="space-y-1">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
                 <div className="relative">
                   <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
                   <input 
                     type="text" 
                     value={name}
                     onChange={(e) => setName(e.target.value)}
                     className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-genie-500 outline-none transition-all"
                     placeholder="Jane Doe"
                   />
                 </div>
               </div>
             )}

             <div className="space-y-1">
               <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
               <div className="relative">
                 <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                 <input 
                   type="email" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-genie-500 outline-none transition-all"
                   placeholder="jane@example.com"
                 />
               </div>
             </div>

             <div className="space-y-1">
               <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Password</label>
               <div className="relative">
                 <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                 <input 
                   type="password" 
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-genie-500 outline-none transition-all"
                   placeholder="••••••••"
                 />
               </div>
             </div>

             {error && (
               <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
                 {error}
               </div>
             )}

             <button 
               type="submit"
               className="w-full bg-black text-white py-3 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-2 mt-4 shadow-lg hover:shadow-xl"
             >
               {isLogin ? "Log In" : "Sign Up"} <ArrowRight size={20} />
             </button>
           </form>

           <div className="mt-8 text-center">
             <p className="text-gray-500 text-sm">
               {isLogin ? "Don't have an account?" : "Already have an account?"}
               <button 
                 onClick={() => { setIsLogin(!isLogin); setError(null); }}
                 className="ml-2 text-genie-600 font-bold hover:underline"
               >
                 {isLogin ? "Sign Up" : "Log In"}
               </button>
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};
