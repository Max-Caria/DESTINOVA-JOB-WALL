import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import JobCard from './components/JobCard';
import JobModal from './components/JobModal';
import JobSubmission from './components/JobSubmission';
import LandingPage from './components/LandingPage';
import LandingPageDMO from './components/LandingPageDMO';
import TalentRegistration from './components/TalentRegistration';
import TalentBoard from './components/TalentBoard';
import VoiceInput from './components/VoiceInput';
import AuthModal from './components/AuthModal';
import Pricing from './components/Pricing';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import { ALL_TAGS } from './constants';
import { Job, UserProfile } from './types';
import { GoogleGenAI, Type } from "@google/genai";
import { auth, db } from './src/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, doc, getDoc, setDoc } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from './src/utils/firestoreErrors';

type ViewState = 'landing' | 'landing-dmo' | 'jobs' | 'post-job' | 'talent-reg' | 'talent-board' | 'dashboard' | 'admin-dashboard';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // User State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | undefined>(undefined);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);
  
  // Search & Jobs State
  const [searchMode, setSearchMode] = useState<'internal' | 'web'>('internal');
  const [externalJobs, setExternalJobs] = useState<Job[]>([]);
  const [isSearchingWeb, setIsSearchingWeb] = useState(false);
  const [internalJobsData, setInternalJobsData] = useState<Job[]>([]);

  // Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsLoggedIn(true);
        try {
          const userDocRef = doc(db, 'users', user.uid);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            setUserProfile(userDocSnap.data() as UserProfile);
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
        }
      } else {
        setIsLoggedIn(false);
        setUserProfile(undefined);
      }
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Firebase Jobs Listener
  useEffect(() => {
    if (!isAuthReady) return;
    
    const unsubscribe = onSnapshot(collection(db, 'jobs'), (snapshot) => {
      const jobs: Job[] = [];
      snapshot.forEach((doc) => {
        jobs.push({ id: doc.id, ...doc.data() } as Job);
      });
      // Sort by created_at descending (newest first)
      jobs.sort((a, b) => {
        const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return dateB - dateA;
      });
      setInternalJobsData(jobs);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'jobs');
    });

    return () => unsubscribe();
  }, [isAuthReady]);

  // Gemini Search Functionality - Real Analysis
  const performWebSearch = async (query: string) => {
     if(!query) return;

     // 1. Check Login
     if (!isLoggedIn || !userProfile) {
         setShowAuthModal(true);
         return;
     }

     // 2. Check Limits (1 Free Search per month)
     if (userProfile.subscription_tier === 'free' && userProfile.usage_stats.web_searches_month >= 1) {
         setShowPricing(true);
         return;
     }

     setIsSearchingWeb(true);
     try {
         const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
         const response = await ai.models.generateContent({
             model: 'gemini-3-flash-preview',
             contents: `Perform a real analysis of open job positions in Italy for the tourism governance sector based on these keywords: "${query}".
                        Look for roles like Destination Manager, Tourism Expert, Administrative Officer in Tourism.
                        Consider the location if mentioned in the query.
                        
                        You MUST return a JSON array. Do not output any conversational text before or after the JSON.
                        `,
             config: {
                 tools: [{googleSearch: {}}],
                 responseMimeType: 'application/json',
                 responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title_translated: { type: Type.STRING },
                            organization: { type: Type.STRING },
                            location: { type: Type.STRING },
                            salary_range: { type: Type.STRING },
                            posted_ago: { type: Type.STRING },
                            external_link: { type: Type.STRING }
                        }
                    }
                 }
             }
         });
         
         const rawText = response.text || '';
         const jsonStr = rawText.trim();
         
         try {
             const results = JSON.parse(jsonStr);
             const mappedJobs: Job[] = results.map((item: any, idx: number) => ({
                 id: `ext-${Date.now()}-${idx}`,
                 title_translated: item.title_translated,
                 title_official: item.title_translated,
                 organization: item.organization,
                 location: item.location,
                 type: "Esterno",
                 salary_range: item.salary_range || "N/D",
                 tags: ["Web Analysis", "Scraped"],
                 posted_ago: item.posted_ago,
                 destinova_tip: "Posizione trovata tramite analisi web. Verifica i requisiti sul sito ufficiale.",
                 is_hot: false,
                 source: 'web',
                 external_link: item.external_link || '#'
             }));
             setExternalJobs(mappedJobs);

             // 3. Increment Usage Count in Firestore
             const updatedProfile = {
                 ...userProfile,
                 usage_stats: {
                     ...userProfile.usage_stats,
                     web_searches_month: userProfile.usage_stats.web_searches_month + 1
                 }
             };
             try {
                await setDoc(doc(db, 'users', userProfile.uid), updatedProfile);
                setUserProfile(updatedProfile);
             } catch (err) {
                handleFirestoreError(err, OperationType.UPDATE, `users/${userProfile.uid}`);
             }

         } catch (e) {
             console.error("Failed to parse Gemini response", e);
             console.log("Raw response:", rawText);
         }

     } catch (e) {
         console.error("Gemini Search Error", e);
     } finally {
         setIsSearchingWeb(false);
     }
  };

  React.useEffect(() => {
      if (searchMode === 'web' && searchTerm.length > 3) {
          const timer = setTimeout(() => {
              performWebSearch(searchTerm);
          }, 1000);
          return () => clearTimeout(timer);
      }
  }, [searchMode, searchTerm]);

  // Filter Logic (Internal)
  const filteredInternalJobs = useMemo(() => {
    return internalJobsData.filter(job => {
      const matchesSearch = 
        job.title_translated.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.organization.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesTag = selectedTag ? job.tags.includes(selectedTag) : true;

      return matchesSearch && matchesTag;
    });
  }, [searchTerm, selectedTag, internalJobsData]);

  const displayJobs = searchMode === 'web' ? externalJobs : filteredInternalJobs;

  const handleLogin = (role: 'talent' | 'dmo' | 'admin', profile: any) => {
      setIsLoggedIn(true);
      setUserProfile(profile);
      setShowAuthModal(false);
      
      // If DMO, go to dashboard or post job
      if(profile.role === 'dmo') setCurrentView('dashboard');
      if(profile.role === 'admin') setCurrentView('admin-dashboard');
  };

  const handleTalentRegistration = async (data: any) => {
      // With real auth, this would ideally happen after Google Sign In
      // For now, we just close the modal if they try to register manually
      setShowAuthModal(true);
  };

  const handleSaveJob = async (newJob: Job) => {
      // 1. Check Login
      if (!isLoggedIn || !userProfile) {
          setShowAuthModal(true);
          return;
      }

      try {
        // Save to Firestore
        const jobId = newJob.id.toString();
        await setDoc(doc(db, 'jobs', jobId), {
          ...newJob,
          authorId: userProfile.uid,
          created_at: new Date().toISOString()
        });

        // Update User Profile (Persistence & Usage Count)
        const updatedProfile = {
            ...userProfile,
            usage_stats: {
                ...userProfile.usage_stats,
                jobs_posted_month: userProfile.usage_stats.jobs_posted_month + 1
            }
        };
        await setDoc(doc(db, 'users', userProfile.uid), updatedProfile);
        setUserProfile(updatedProfile);
        
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `jobs/${newJob.id}`);
      }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-brand-text flex flex-col">
      <Header 
        onNavigate={setCurrentView} 
        currentView={currentView} 
        isLoggedIn={isLoggedIn}
        userProfile={userProfile}
        onLoginClick={() => setShowAuthModal(true)}
        onPricingClick={() => setShowPricing(true)}
      />
      
      <main className="flex-grow">
        
        {currentView === 'landing' && (
          <LandingPage onNavigate={(view) => {
              if (view === 'talent-board' && !isLoggedIn) {
                  setShowAuthModal(true); 
              } else {
                  setCurrentView(view);
              }
          }} />
        )}

        {/* New B2B Landing Page */}
        {currentView === 'landing-dmo' && (
          <LandingPageDMO onNavigate={(view) => {
             if (view === 'talent-board' && !isLoggedIn) {
                setShowAuthModal(true);
             } else {
                setCurrentView(view);
             }
          }} />
        )}

        {currentView === 'talent-reg' && (
          <TalentRegistration 
            onRegister={handleTalentRegistration}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'talent-board' && (
          <TalentBoard />
        )}

        {currentView === 'dashboard' && userProfile && (
           <Dashboard user={userProfile} onNavigate={setCurrentView} />
        )}

        {currentView === 'admin-dashboard' && userProfile && userProfile.role === 'admin' && (
           <AdminDashboard 
             onAddJobs={(jobs) => setInternalJobsData([...jobs, ...internalJobsData])} 
             existingJobs={internalJobsData}
             userProfile={userProfile}
           />
        )}

        {currentView === 'jobs' && (
          <>
            <Hero 
              searchTerm={searchTerm} 
              setSearchTerm={setSearchTerm} 
              selectedTag={selectedTag} 
              setSelectedTag={setSelectedTag}
              allTags={ALL_TAGS}
              searchMode={searchMode}
              setSearchMode={setSearchMode}
              isLoggedIn={isLoggedIn}
              onTriggerAuth={() => setShowAuthModal(true)}
              userProfile={userProfile}
            />

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-brand-primary">
                    {searchMode === 'web' ? 'Risultati Analisi Web' : 'Posizioni Aperte'}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    {isSearchingWeb 
                        ? 'Analisi in corso...' 
                        : `Mostrando ${displayJobs.length} risultati`}
                  </p>
                </div>
                
                {!isSearchingWeb && (
                    <div className="hidden sm:block">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-full">
                            Fonte: {searchMode === 'web' ? 'Google Search' : 'Destinova Verified'}
                        </span>
                    </div>
                )}
              </div>

              {isSearchingWeb ? (
                  <div className="flex justify-center py-20">
                      <div className="animate-pulse flex flex-col items-center">
                          <div className="h-12 w-12 bg-slate-200 rounded-full mb-4"></div>
                          <div className="h-4 w-48 bg-slate-200 rounded"></div>
                          <p className="text-xs text-slate-400 mt-4">Analisi semantica posizioni...</p>
                      </div>
                  </div>
              ) : displayJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayJobs.map(job => (
                    <JobCard 
                      key={job.id} 
                      job={job} 
                      onClick={setSelectedJob} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
                  <h3 className="text-lg font-medium text-brand-primary">Nessun risultato trovato</h3>
                  <p className="text-slate-500 max-w-sm mx-auto mt-2">
                    {searchMode === 'web' ? 'Prova a cercare termini più specifici.' : 'Prova a modificare i filtri.'}
                  </p>
                </div>
              )}
            </section>
          </>
        )}
        
        {currentView === 'post-job' && (
          <JobSubmission onSaveJob={handleSaveJob} userProfile={userProfile} />
        )}

      </main>

      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
          <div className="mb-6">
             <span className="font-bold text-3xl tracking-tight text-white">Destin<span className="text-brand-accent">o</span>va</span>
          </div>
          <div className="space-y-2 text-sm text-slate-500">
             <p>&copy; 2026 - Destinova</p>
             <p>Via S. Osvaldo 41 - 39100 - Bolzano (BZ)</p>
             <p>P.iva 02960630214</p>
          </div>
        </div>
      </footer>

      {selectedJob && (
        <JobModal 
          job={selectedJob} 
          onClose={() => setSelectedJob(null)} 
        />
      )}

      {showAuthModal && (
          <AuthModal 
            onClose={() => setShowAuthModal(false)} 
            onLogin={handleLogin}
          />
      )}

      {showPricing && (
          <Pricing onClose={() => setShowPricing(false)} />
      )}
    </div>
  );
};

export default App;