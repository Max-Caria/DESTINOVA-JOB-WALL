import React, { useState } from 'react';
import { Search, MapPin, Award, CheckCircle2, User, Mail } from 'lucide-react';
import { Candidate } from '../types';
import VoiceInput from './VoiceInput';

// Mock Data for Candidates
const CANDIDATES_DATA: Candidate[] = [
  {
    id: 1,
    name: "Giulia Bianchi",
    role_target: "Destination Manager",
    experience_level: "Senior (7+ anni)",
    location: "Milano / Remoto",
    skills: ["Piano Strategico", "Management DMO", "Lingua Inglese C2"],
    bio_short: "Esperta in riorganizzazione di DMO regionali con focus su sostenibilità e digitalizzazione.",
    available_from: "Immediata",
    verified: true
  },
  {
    id: 2,
    name: "Marco Rossi",
    role_target: "Esperto Marketing Territoriale",
    experience_level: "Mid (4 anni)",
    location: "Toscana",
    skills: ["Social Media", "Content Creation", "Eventi"],
    bio_short: "Specializzato nella narrazione digitale dei borghi minori. Portfolio con +10 comuni gestiti.",
    available_from: "1 Mese",
    verified: true
  },
  {
    id: 3,
    name: "Elena Verdi",
    role_target: "Project Manager PNRR",
    experience_level: "Senior (10+ anni)",
    location: "Sud Italia / Isole",
    skills: ["Rendicontazione", "Bandi Europei", "Legal"],
    bio_short: "PM certificata con esperienza specifica nella gestione amministrativa di fondi strutturali.",
    available_from: "Immediata",
    verified: false
  },
  {
    id: 4,
    name: "Luca Neri",
    role_target: "Community Manager",
    experience_level: "Junior",
    location: "Bologna",
    skills: ["Community Engagement", "Copywriting"],
    bio_short: "Laureato in Scienze del Turismo, tesi su Community Hub e rigenerazione urbana.",
    available_from: "Immediata",
    verified: true
  }
];

const TalentBoard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCandidates = CANDIDATES_DATA.filter(c => 
    c.role_target.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      {/* Header Section */}
      <div className="bg-brand-primary text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Trova i Migliori <span className="text-brand-accent">Talenti del Turismo</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Accedi al database curato di professionisti certificati da Destinova Academy. 
            Filtra per competenze, ruolo e disponibilità.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-200 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cerca per ruolo (es. Manager) o skill..." 
              className="w-full pl-12 pr-12 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none text-slate-900 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <VoiceInput onTranscript={(text) => setSearchTerm(text)} />
            </div>
          </div>
          <button className="w-full md:w-auto px-8 py-3 bg-brand-accent text-white font-bold rounded-lg hover:bg-teal-500 transition-colors">
            Cerca Talenti
          </button>
        </div>
      </div>

      {/* Candidates Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-xl font-bold text-brand-primary">Profili Disponibili</h2>
          <span className="text-sm text-slate-500">{filteredCandidates.length} risultati</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCandidates.map((candidate) => (
            <div key={candidate.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                        <User className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-brand-primary text-lg leading-tight">{candidate.name}</h3>
                        <p className="text-sm text-brand-accent font-medium">{candidate.role_target}</p>
                      </div>
                   </div>
                   {candidate.verified && (
                     <div className="text-brand-accent" title="Profilo Verificato">
                       <CheckCircle2 className="w-5 h-5" />
                     </div>
                   )}
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Award className="w-4 h-4 text-slate-400" />
                    {candidate.experience_level}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    {candidate.location}
                  </div>
                </div>

                <p className="text-sm text-slate-500 mb-6 line-clamp-2">
                  {candidate.bio_short}
                </p>

                <div className="flex flex-wrap gap-2">
                  {candidate.skills.slice(0, 3).map(skill => (
                    <span key={skill} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded border border-slate-100">
                      {skill}
                    </span>
                  ))}
                  {candidate.skills.length > 3 && (
                    <span className="px-2 py-1 bg-slate-50 text-slate-400 text-xs font-medium rounded border border-slate-100">
                      +{candidate.skills.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  Disponibile: {candidate.available_from}
                </span>
                <button className="text-sm font-bold text-brand-primary hover:text-brand-accent flex items-center gap-1 transition-colors">
                  <Mail className="w-4 h-4" /> Contatta
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TalentBoard;