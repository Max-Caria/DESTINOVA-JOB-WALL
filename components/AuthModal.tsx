import React, { useState } from 'react';
import { X, Linkedin, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (type: 'talent' | 'dmo') => void;
  initialMode?: 'signup' | 'login';
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin, initialMode = 'signup' }) => {
  const [role, setRole] = useState<'talent' | 'dmo'>('talent');
  const [step, setStep] = useState(1); // 1: Role/Social, 2: Email (Lead Gen)

  const handleSocialLogin = () => {
    // Simulate LinkedIn OAuth flow
    setTimeout(() => {
        setStep(2);
    }, 500);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {step === 1 && (
            <>
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-brand-primary mb-2">Benvenuto in Destinova</h2>
                    <p className="text-slate-500">Il punto d'incontro per la governance turistica.</p>
                </div>

                {/* Role Toggle */}
                <div className="bg-slate-100 p-1 rounded-xl flex mb-6">
                    <button 
                        onClick={() => setRole('talent')}
                        className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${role === 'talent' ? 'bg-white shadow text-brand-primary' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Sono un Talento
                    </button>
                    <button 
                        onClick={() => setRole('dmo')}
                        className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${role === 'dmo' ? 'bg-white shadow text-brand-primary' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Sono una DMO
                    </button>
                </div>

                <button 
                    onClick={handleSocialLogin}
                    className="w-full bg-[#0077b5] hover:bg-[#006396] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-3 transition-colors mb-4"
                >
                    <Linkedin className="w-5 h-5" />
                    Continua con LinkedIn
                </button>

                <div className="relative my-6 text-center">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
                    <span className="relative bg-white px-3 text-xs text-slate-400 font-medium">OPPURE</span>
                </div>

                <button 
                    onClick={() => setStep(2)}
                    className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-brand-primary font-bold py-3 rounded-xl flex items-center justify-center gap-3 transition-colors"
                >
                    <Mail className="w-5 h-5" />
                    Usa la tua email
                </button>
            </>
          )}

          {step === 2 && (
             <form onSubmit={handleEmailSubmit}>
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Mail className="w-8 h-8 text-brand-accent" />
                    </div>
                    <h2 className="text-2xl font-bold text-brand-primary mb-2">Crea il tuo account</h2>
                    <p className="text-slate-500 text-sm">
                        Inserisci la tua email per accedere alle funzionalità {role === 'talent' ? 'di Job Grabbing.' : 'di Headhunting.'}
                    </p>
                </div>

                <div className="space-y-4 mb-6">
                    <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Professionale</label>
                        <input type="email" required autoFocus className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-accent outline-none text-slate-900" placeholder="nome@azienda.com" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Password</label>
                        <input type="password" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-accent outline-none text-slate-900" placeholder="••••••••" />
                    </div>
                </div>

                <div className="flex items-start gap-2 mb-6">
                    <input type="checkbox" required id="privacy" className="mt-1" />
                    <label htmlFor="privacy" className="text-xs text-slate-500">
                        Accetto la Privacy Policy e acconsento alla profilazione per ricevere offerte di lavoro pertinenti.
                    </label>
                </div>

                <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                    Crea Account Gratuito <ArrowRight className="w-4 h-4" />
                </button>
             </form>
          )}
        </div>
        
        <div className="bg-slate-50 p-4 text-center text-xs text-slate-400 border-t border-slate-100">
            Già registrato? <button className="text-brand-accent font-bold hover:underline">Accedi qui</button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;