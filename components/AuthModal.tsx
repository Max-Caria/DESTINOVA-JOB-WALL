import React, { useState } from 'react';
import { X, Mail, ArrowRight } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../src/firebase';
import { handleFirestoreError, OperationType } from '../src/utils/firestoreErrors';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (role: 'talent' | 'dmo' | 'admin', profile: any) => void;
  initialMode?: 'signup' | 'login';
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin, initialMode = 'signup' }) => {
  const [role, setRole] = useState<'talent' | 'dmo'>('talent');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Check if user profile exists in Firestore
      const userDocRef = doc(db, 'users', user.uid);
      let userDocSnap;
      try {
        userDocSnap = await getDoc(userDocRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
        return;
      }

      let userProfile;

      if (userDocSnap?.exists()) {
        userProfile = userDocSnap.data();
      } else {
        // Create new user profile
        // Max is admin by default based on rules
        const isDefaultAdmin = user.email === 'max@intellitalia.it';
        const assignedRole = isDefaultAdmin ? 'admin' : role;

        userProfile = {
          uid: user.uid,
          role: assignedRole,
          name: user.displayName || 'Nuovo Utente',
          email: user.email || '',
          subscription_tier: 'free',
          usage_stats: {
            jobs_posted_month: 0,
            web_searches_month: 0
          },
          saved_jobs: []
        };

        try {
          await setDoc(userDocRef, userProfile);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}`);
          return;
        }
      }

      onLogin(userProfile.role as 'talent' | 'dmo' | 'admin', userProfile);
      onClose();
    } catch (err: any) {
      console.error("Auth Error:", err);
      setError(err.message || "Errore durante l'autenticazione.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-2">Benvenuto in Destinova</h2>
              <p className="text-slate-500">Il punto d'incontro per la governance turistica.</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 border border-red-100">
              {error}
            </div>
          )}

          <div className="mb-6">
            <p className="text-sm font-bold text-slate-700 mb-2 text-center">Se sei un nuovo utente, scegli il tuo ruolo:</p>
            <div className="bg-slate-100 p-1 rounded-xl flex">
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
          </div>

          <button 
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl flex items-center justify-center gap-3 transition-colors shadow-sm disabled:opacity-50"
          >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              {loading ? 'Accesso in corso...' : 'Continua con Google'}
          </button>
          
          <p className="text-xs text-slate-400 text-center mt-6">
            Accedendo, accetti i nostri Termini di Servizio e la Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;