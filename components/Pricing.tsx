import React from 'react';
import { CheckCircle2, Zap, Globe, Shield, Lock, Search } from 'lucide-react';

const Pricing: React.FC<{onClose: () => void}> = ({onClose}) => {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/90 backdrop-blur-sm py-12 px-4 animate-in fade-in duration-200">
      <div className="max-w-5xl mx-auto relative">
        <button onClick={onClose} className="absolute -top-12 right-0 text-white hover:text-brand-accent font-bold">Chiudi</button>
        
        <div className="text-center mb-16">
            <span className="text-brand-accent font-bold tracking-widest text-sm uppercase">Piani e Abbonamenti</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6">Sblocca il Potenziale Completo</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Scegli il piano giusto per le tue esigenze. La pubblicazione è gratuita per permettere la crescita del network.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* FREE TIER / POSTING */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 flex flex-col hover:border-brand-accent transition-colors">
                <div className="mb-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Per DMO & Aziende</span>
                </div>
                <h3 className="text-3xl font-bold text-brand-primary mb-2">Gratis</h3>
                <p className="text-slate-500 text-sm mb-6">Per pubblicare posizioni e attrarre candidati.</p>
                <div className="flex-1 space-y-4 mb-8">
                    <li className="flex items-start gap-3 text-sm text-slate-800 font-bold">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                        Pubblicazione Bandi Illimitata
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-800 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                        Wizard AI per scrittura bandi
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-800">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                        Pagina Vetrina DMO
                    </li>
                     <li className="flex items-start gap-3 text-sm text-slate-400">
                        <Lock className="w-5 h-5 text-slate-300 flex-shrink-0" />
                        Accesso Database Talenti (Limitato)
                    </li>
                </div>
                <button className="w-full py-3 rounded-xl bg-brand-primary text-white font-bold hover:bg-slate-800 transition-colors">
                    Inizia a Pubblicare
                </button>
            </div>

            {/* TALENT PRO (Job Search) */}
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-2xl relative flex flex-col">
                 <div className="mb-4">
                    <span className="bg-brand-accent/20 text-brand-accent px-3 py-1 rounded-full text-xs font-bold uppercase">Per Talenti</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">€ 9<span className="text-lg text-slate-400">/mese</span></h3>
                <p className="text-slate-400 text-sm mb-6">Per cercare lavoro con l'IA.</p>
                <div className="flex-1 space-y-4 mb-8">
                    <li className="flex items-start gap-3 text-sm text-white font-bold">
                        <Globe className="w-5 h-5 text-brand-accent flex-shrink-0" />
                        Ricerche Web AI Illimitate
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-300">
                        <Zap className="w-5 h-5 text-brand-accent flex-shrink-0" />
                        Analisi CV & Ottimizzazione
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-300">
                        <CheckCircle2 className="w-5 h-5 text-brand-accent flex-shrink-0" />
                        Alert Nuovi Bandi in tempo reale
                    </li>
                </div>
                <button className="w-full py-3 rounded-xl bg-brand-accent text-white font-bold hover:bg-teal-500 transition-colors shadow-lg shadow-brand-accent/20">
                    Abbonati
                </button>
            </div>

             {/* DMO ENTERPRISE (Headhunting) */}
             <div className="bg-white rounded-2xl p-8 border-2 border-purple-100 flex flex-col relative transform md:-translate-y-4 shadow-xl">
                 <div className="absolute top-0 right-0 bg-purple-600 text-white px-3 py-1 rounded-bl-xl text-xs font-bold">
                    CONSIGLIATO
                </div>
                <div className="mb-4">
                    <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs font-bold uppercase">Scouting & Ricerca</span>
                </div>
                <h3 className="text-3xl font-bold text-brand-primary mb-2">€ 49<span className="text-lg text-slate-400">/mese</span></h3>
                <p className="text-slate-500 text-sm mb-6">Per trovare attivamente i candidati.</p>
                <div className="flex-1 space-y-4 mb-8">
                    <li className="flex items-start gap-3 text-sm text-purple-700 font-bold">
                        <Search className="w-5 h-5 text-purple-500 flex-shrink-0" />
                        Accesso Completo Database Talenti
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                        <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0" />
                        Contatti Diretti Illimitati
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                        <Shield className="w-5 h-5 text-purple-500 flex-shrink-0" />
                        Badge "Azienda Verificata"
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-600">
                        <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0" />
                        Supporto HR Dedicato
                    </li>
                </div>
                <button className="w-full py-3 rounded-xl border-2 border-purple-600 text-purple-600 font-bold hover:bg-purple-50 transition-colors">
                    Attiva Scouting
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;