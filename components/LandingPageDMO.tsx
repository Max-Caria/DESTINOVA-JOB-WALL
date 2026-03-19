import React from 'react';
import { ArrowRight, CheckCircle2, Zap, Target, Users, Building2, BarChart3, ShieldCheck } from 'lucide-react';

interface LandingPageDMOProps {
  onNavigate: (view: 'post-job' | 'talent-board' | 'landing') => void;
}

const LandingPageDMO: React.FC<LandingPageDMOProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-white">
      
      {/* HEADER / HERO SECTION */}
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 skew-y-3 origin-top-left translate-y-[-10%] z-0"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-accent/10 rounded-full blur-3xl z-0 translate-x-1/3 -translate-y-1/4"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-accent text-xs font-bold uppercase tracking-wider mb-6">
                    <Zap className="w-3 h-3" /> Per DMO e Enti del Turismo
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                    Trova i Veri Esperti di <br />
                    <span className="text-brand-accent">Governance Turistica.</span>
                </h1>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
                    Smetti di ricevere CV generici. Destinova è l'unica piattaforma verticale che connette le Destinazioni con professionisti certificati nel Destination Management.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                        onClick={() => onNavigate('post-job')}
                        className="px-8 py-4 bg-brand-accent text-white font-bold rounded-xl hover:bg-teal-500 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-accent/20 text-lg"
                    >
                        Pubblica Posizione Gratis <ArrowRight className="w-5 h-5" />
                    </button>
                    <button 
                        onClick={() => onNavigate('talent-board')}
                        className="px-8 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
                    >
                        Cerca Talenti
                    </button>
                </div>
                <p className="mt-4 text-xs text-slate-400">
                    * Offerta lancio: Pubblicazione gratuita illimitata per il primo mese.
                </p>
            </div>

            {/* Right Visual (Mockup) */}
            <div className="relative hidden lg:block">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                    <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-slate-400" />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-800">Visit Destination</h4>
                            <p className="text-xs text-slate-500">Status: Hiring Active</p>
                        </div>
                        <div className="ml-auto bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                            +12 Candidati
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="w-10 h-10 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold">G</div>
                            <div>
                                <p className="font-bold text-sm text-slate-700">Giulia B.</p>
                                <p className="text-xs text-slate-500">Destination Manager Senior</p>
                            </div>
                            <CheckCircle2 className="w-5 h-5 text-brand-accent ml-auto" />
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100 opacity-60">
                            <div className="w-10 h-10 bg-slate-200 text-slate-500 rounded-full flex items-center justify-center font-bold">M</div>
                            <div>
                                <p className="font-bold text-sm text-slate-700">Marco R.</p>
                                <p className="text-xs text-slate-500">Marketing Specialist</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-400 font-mono">AI Matching Score: 98%</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* PAIN POINTS / SOLUTION */}
      <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="text-3xl font-bold text-brand-primary mb-4">Il reclutamento nel turismo è rotto.</h2>
                  <p className="text-slate-500 text-lg">
                      Pubblicare su LinkedIn o Indeed porta centinaia di CV non qualificati. 
                      I concorsi pubblici sono lenti. Destinova cambia le regole.
                  </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-6 text-red-600">
                          <Target className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-xl text-brand-primary mb-3">Solo Profili Verticali</h3>
                      <p className="text-slate-500 leading-relaxed">
                          Il nostro database accetta solo professionisti con esperienza specifica in DMO, GAL, Enti Pubblici e Consorzi.
                      </p>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                          <BarChart3 className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-xl text-brand-primary mb-3">Matching Predittivo</h3>
                      <p className="text-slate-500 leading-relaxed">
                          La nostra AI analizza le competenze tecniche (es. rendicontazione PNRR) e non solo le keyword generiche.
                      </p>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 text-green-600">
                          <ShieldCheck className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-xl text-brand-primary mb-3">Assistente Bandi AI</h3>
                      <p className="text-slate-500 leading-relaxed">
                          Non sai come scrivere l'avviso? Carica i requisiti grezzi e l'AI genererà il bando formale e il post social.
                      </p>
                  </div>
              </div>
          </div>
      </section>

      {/* HOW IT WORKS (Simplified for Populate Phase) */}
      <section className="py-20 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 space-y-8">
                  <h2 className="text-3xl font-bold text-brand-primary">Come funziona per le Destinazioni</h2>
                  
                  <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold">1</div>
                      <div>
                          <h4 className="font-bold text-lg text-slate-800">Crea la posizione (Gratis)</h4>
                          <p className="text-slate-500">Usa il nostro wizard AI per creare un annuncio attrattivo in pochi secondi.</p>
                      </div>
                  </div>
                  
                  <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold">2</div>
                      <div>
                          <h4 className="font-bold text-lg text-slate-800">Ricevi Candidature Certificate</h4>
                          <p className="text-slate-500">I talenti applicano con profili standardizzati e verificati.</p>
                      </div>
                  </div>

                  <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center font-bold">3</div>
                      <div>
                          <h4 className="font-bold text-lg text-slate-800">Scouting Attivo (Premium)</h4>
                          <p className="text-slate-500">Se non vuoi aspettare, cerca attivamente nel database talenti.</p>
                      </div>
                  </div>
              </div>
              
              <div className="flex-1 bg-slate-50 rounded-3xl p-8 border border-slate-200">
                   <div className="text-center mb-8">
                       <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Pricing Lancio</p>
                       <div className="text-5xl font-bold text-brand-primary">€0</div>
                       <p className="text-slate-500 mt-2">Per pubblicazione illimitata posizioni</p>
                   </div>
                   <ul className="space-y-3 mb-8">
                       <li className="flex items-center gap-2 text-sm text-slate-600">
                           <CheckCircle2 className="w-5 h-5 text-green-500" /> Visibilità per 30 giorni
                       </li>
                       <li className="flex items-center gap-2 text-sm text-slate-600">
                           <CheckCircle2 className="w-5 h-5 text-green-500" /> Supporto AI scrittura bando
                       </li>
                       <li className="flex items-center gap-2 text-sm text-slate-600">
                           <CheckCircle2 className="w-5 h-5 text-green-500" /> Dashboard gestione candidati
                       </li>
                   </ul>
                   <button 
                    onClick={() => onNavigate('post-job')}
                    className="w-full py-4 bg-brand-primary text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg"
                   >
                       Inizia Ora
                   </button>
              </div>
          </div>
      </section>
      
    </div>
  );
};

export default LandingPageDMO;