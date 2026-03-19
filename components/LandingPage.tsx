import React from 'react';
import { ArrowRight, Users, Briefcase, GraduationCap, Building2, Search, UploadCloud } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (view: 'jobs' | 'post-job' | 'talent-reg' | 'talent-board') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      
      {/* Hero / Value Proposition */}
      <section className="bg-brand-primary pt-20 pb-24 md:pt-32 md:pb-40 relative overflow-hidden">
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-brand-accent text-sm font-semibold mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
              </span>
              Il Marketplace del Lavoro Turistico
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              Colleghiamo <span className="text-brand-accent">Talenti</span>, <br/>
              Lavoro e <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Territori.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              La piattaforma verticale dove i professionisti del turismo costruiscono la loro carriera e le destinazioni trovano le competenze per crescere.
            </p>
        </div>
      </section>

      {/* Split Section: The Two Souls of the Platform */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          
          {/* Card: For CANDIDATES */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-300">
            <div className="p-8 md:p-10 flex-1">
              <div className="w-14 h-14 bg-brand-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-brand-accent" />
              </div>
              <h2 className="text-3xl font-bold text-brand-primary mb-3">Per Candidati</h2>
              <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                Cerchi opportunità nel Destination Management? Accedi a posizioni esclusive, formazione mirata e certifica le tue competenze.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 p-1 rounded-full"><div className="w-2 h-2 bg-green-500 rounded-full"></div></div>
                  <div>
                    <h4 className="font-bold text-brand-primary">Job Wall Dedicato</h4>
                    <p className="text-sm text-slate-500">Bandi e posizioni tradotti dal burocratese.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 p-1 rounded-full"><div className="w-2 h-2 bg-green-500 rounded-full"></div></div>
                  <div>
                    <h4 className="font-bold text-brand-primary">Profilo Certificato</h4>
                    <p className="text-sm text-slate-500">Carica il tuo CV e renditi visibile alle DMO.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onNavigate('jobs')}
                className="flex-1 px-6 py-3 bg-white border border-slate-200 text-brand-primary font-bold rounded-xl hover:border-brand-accent hover:text-brand-accent transition-colors flex justify-center items-center gap-2"
              >
                <Search className="w-4 h-4" /> Cerca Lavoro
              </button>
              <button 
                onClick={() => onNavigate('talent-reg')}
                className="flex-1 px-6 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-slate-800 transition-colors flex justify-center items-center gap-2"
              >
                <UploadCloud className="w-4 h-4" /> Carica CV
              </button>
            </div>
          </div>

          {/* Card: For COMPANIES / DESTINATIONS */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-300">
             <div className="p-8 md:p-10 flex-1">
              <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-brand-primary" />
              </div>
              <h2 className="text-3xl font-bold text-brand-primary mb-3">Per Aziende & DMO</h2>
              <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                Hai bisogno di figure qualificate? Pubblica le tue posizioni aperte o cerca direttamente nel nostro database di talenti.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-blue-100 p-1 rounded-full"><div className="w-2 h-2 bg-blue-500 rounded-full"></div></div>
                  <div>
                    <h4 className="font-bold text-brand-primary">Pubblicazione Assistita AI</h4>
                    <p className="text-sm text-slate-500">Crea bandi perfetti in pochi minuti.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-blue-100 p-1 rounded-full"><div className="w-2 h-2 bg-blue-500 rounded-full"></div></div>
                  <div>
                    <h4 className="font-bold text-brand-primary">Database Talenti</h4>
                    <p className="text-sm text-slate-500">Accesso diretto ai migliori profili del settore.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
               <button 
                onClick={() => onNavigate('post-job')}
                className="flex-1 px-6 py-3 bg-brand-accent text-white font-bold rounded-xl hover:bg-teal-500 transition-colors flex justify-center items-center gap-2"
              >
                Pubblica Offerta
              </button>
              <button 
                onClick={() => onNavigate('talent-board')}
                className="flex-1 px-6 py-3 bg-white border border-slate-200 text-brand-primary font-bold rounded-xl hover:border-brand-primary transition-colors flex justify-center items-center gap-2"
              >
                <Users className="w-4 h-4" /> Sfoglia CV
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Trust / Stats Section */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <h3 className="text-slate-400 font-semibold uppercase tracking-widest text-sm mb-10">Lavoriamo con i migliori territori</h3>
           <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Mock Logos */}
              <div className="flex items-center gap-2 text-xl font-bold text-slate-700"><div className="w-8 h-8 bg-slate-300 rounded"></div> Visit Piemonte</div>
              <div className="flex items-center gap-2 text-xl font-bold text-slate-700"><div className="w-8 h-8 bg-slate-300 rounded"></div> GAL Terra d'Otranto</div>
              <div className="flex items-center gap-2 text-xl font-bold text-slate-700"><div className="w-8 h-8 bg-slate-300 rounded"></div> Dolomiti UNESCO</div>
              <div className="flex items-center gap-2 text-xl font-bold text-slate-700"><div className="w-8 h-8 bg-slate-300 rounded"></div> PromoTuscia</div>
           </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;