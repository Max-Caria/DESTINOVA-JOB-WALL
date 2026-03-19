import React from 'react';
import { Search, MapPin, Globe, LayoutGrid, Lock, Zap } from 'lucide-react';
import VoiceInput from './VoiceInput';
import { UserProfile } from '../types';

interface HeroProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedTag: string | null;
  setSelectedTag: (tag: string | null) => void;
  allTags: string[];
  searchMode: 'internal' | 'web';
  setSearchMode: (mode: 'internal' | 'web') => void;
  isLoggedIn: boolean;
  onTriggerAuth: () => void;
  userProfile?: UserProfile;
}

const Hero: React.FC<HeroProps> = ({ 
  searchTerm, setSearchTerm, selectedTag, setSelectedTag, allTags, 
  searchMode, setSearchMode, isLoggedIn, onTriggerAuth, userProfile
}) => {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-brand-primary mb-4 tracking-tight">
            Il Primo Job Wall per la <br />
            <span className="text-brand-accent">Governance Turistica</span>
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Trova la tua strada nel Destination Management. Cerca tra le nostre offerte esclusive o <span className="font-semibold text-brand-primary">scansiona il web</span> per nuove opportunità.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="max-w-4xl mx-auto">
          
          {/* Search Mode Toggles with Limit Badge */}
          <div className="flex flex-col items-center mb-4 gap-2">
            <div className="bg-slate-100 p-1 rounded-lg inline-flex">
                <button 
                    onClick={() => setSearchMode('internal')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all ${searchMode === 'internal' ? 'bg-white shadow text-brand-primary' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    <LayoutGrid className="w-4 h-4" /> Offerte Destinova
                </button>
                <button 
                    onClick={() => {
                        if(!isLoggedIn) {
                            onTriggerAuth();
                        } else {
                            setSearchMode('web');
                        }
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all ${searchMode === 'web' ? 'bg-white shadow text-brand-accent' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    {isLoggedIn ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    Web Grabbing (AI)
                </button>
            </div>
            
            {/* LIMIT INDICATOR */}
            {searchMode === 'web' && isLoggedIn && userProfile?.subscription_tier === 'free' && (
                <div className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 ${userProfile.usage_stats.web_searches_month >= 1 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>
                    <Zap className="w-3 h-3" />
                    {userProfile.usage_stats.web_searches_month >= 1 
                        ? "Limite Mensile Raggiunto (Passa a Premium)" 
                        : "1 Ricerca Gratuita Disponibile"}
                </div>
            )}
          </div>

          <div className={`p-2 rounded-2xl shadow-lg border border-slate-100 flex flex-col md:flex-row gap-2 transition-colors ${searchMode === 'web' ? 'bg-brand-accent/5 border-brand-accent/20' : 'bg-white'}`}>
            
            {/* Search Input */}
            <div className="flex-1 relative flex items-center">
              <Search className={`absolute left-4 w-5 h-5 ${searchMode === 'web' ? 'text-brand-accent' : 'text-slate-400'}`} />
              <input 
                type="text"
                placeholder={searchMode === 'web' ? "Cerca nel web (es. 'Bando Turismo Veneto')..." : "Cerca ruolo (es. Destination Manager)..."}
                className={`w-full pl-11 pr-12 py-3 rounded-xl border border-transparent focus:ring-2 outline-none text-slate-900 transition-all ${searchMode === 'web' ? 'bg-white focus:border-brand-accent focus:ring-brand-accent/20' : 'bg-slate-50 md:bg-white focus:border-brand-primary focus:ring-brand-primary/20'}`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute right-2">
                <VoiceInput onTranscript={(text) => setSearchTerm(text)} />
              </div>
            </div>

            {/* Region Filter Simulation */}
            <div className="relative flex items-center md:w-1/4">
              <MapPin className={`absolute left-4 w-5 h-5 ${searchMode === 'web' ? 'text-brand-accent' : 'text-slate-400'}`} />
              <select className={`w-full pl-11 pr-8 py-3 rounded-xl border-none outline-none text-slate-900 cursor-pointer appearance-none transition-colors ${searchMode === 'web' ? 'bg-white hover:bg-slate-50' : 'bg-slate-50 hover:bg-slate-100'}`}>
                <option value="">Ovunque</option>
                <option value="nord">Nord Italia</option>
                <option value="centro">Centro Italia</option>
                <option value="sud">Sud & Isole</option>
              </select>
            </div>

            <button className={`px-8 py-3 rounded-xl font-medium transition-colors shadow-md text-white ${searchMode === 'web' ? 'bg-brand-accent hover:bg-teal-500' : 'bg-brand-primary hover:bg-slate-800'}`}>
              {searchMode === 'web' ? 'Scansiona' : 'Cerca'}
            </button>
          </div>

          {/* Quick Tags (Only for internal) */}
          {searchMode === 'internal' && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="text-sm text-slate-400 font-medium py-1">Filtri rapidi:</span>
                {allTags.map(tag => (
                <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                    className={`px-3 py-1 text-xs font-medium rounded-full border transition-all ${
                    selectedTag === tag
                        ? 'bg-brand-accent text-white border-brand-accent'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-brand-accent hover:text-brand-accent'
                    }`}
                >
                    {tag}
                </button>
                ))}
                {selectedTag && (
                <button onClick={() => setSelectedTag(null)} className="px-3 py-1 text-xs font-medium text-slate-400 hover:text-red-500 underline">
                    Reset
                </button>
                )}
            </div>
          )}
          
          {searchMode === 'web' && (
            <div className="mt-4 text-center">
                <p className="text-xs text-brand-accent font-medium flex items-center justify-center gap-1">
                    <Globe className="w-3 h-3" />
                    Stai usando la tecnologia Google Gemini per trovare posizioni esterne
                </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Hero;