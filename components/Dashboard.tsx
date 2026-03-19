import React, { useState } from 'react';
import { User, FileText, Briefcase, Settings, Download, PlusCircle, Building2, UploadCloud, Trash2, PenTool, Sparkles, GraduationCap, X, Save, Loader2, CheckCircle, Eye, Edit3, Layout } from 'lucide-react';
import { Job, UserProfile, Experience, Education } from '../types';
import VoiceInput from './VoiceInput';

interface DashboardProps {
  user: UserProfile;
  onNavigate: (view: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user: initialUser, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'saved'>('overview');
  const [user, setUser] = useState<UserProfile>(initialUser);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  
  // Form States for adding new items
  const [newSkill, setNewSkill] = useState('');
  const [showAddExp, setShowAddExp] = useState(false);
  const [showAddEdu, setShowAddEdu] = useState(false);
  
  // Temporary state for new experience entry
  const [tempExp, setTempExp] = useState<Experience>({ id: 0, role: '', company: '', period: '', description: '' });
  const [tempEdu, setTempEdu] = useState<Education>({ id: 0, degree: '', institution: '', year: '' });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUser(prev => ({ ...prev, cv_file: file.name }));
      
      // Start Simulation of AI Parsing
      setIsAnalyzing(true);
      
      setTimeout(() => {
          // Mock heuristics based on filename
          const name = file.name.toLowerCase();
          let extractedBio = "Giovane professionista del turismo con forte motivazione e competenze digitali. Cerco opportunità per crescere nel Destination Management.";
          let extractedSkills = ["Social Media", "Inglese B2", "Office Suite"];
          let extractedExp: Experience[] = [];
          let extractedEdu: Education[] = [{ id: 301, degree: "Diploma Turistico", institution: "ITET", year: "2018" }];

          if (name.includes('senior') || name.includes('manager')) {
              extractedBio = "Destination Manager con oltre 10 anni di esperienza nella governance territoriale e gestione fondi complessi. Comprovata capacità di leadership e visione strategica.";
              extractedSkills = ["Governance Territoriale", "Budgeting PNRR", "Team Leadership", "Inglese C2", "Stakeholder Management"];
              extractedExp = [
                  { id: 101, role: "Direttore Operativo", company: "DMO Visit Region", period: "2019 - Presente", description: "Coordinamento di 15 risorse, gestione budget €2M, sviluppo piano strategico triennale." },
                  { id: 102, role: "Senior Project Manager", company: "Agenzia Sviluppo Locale", period: "2015 - 2019", description: "Responsabile progetti Interreg e cooperazione transfrontaliera." }
              ];
              extractedEdu = [
                  { id: 201, degree: "Master in Tourism Management", institution: "SDA Bocconi", year: "2014" },
                  { id: 202, degree: "Laurea Magistrale Economia", institution: "Università di Bologna", year: "2012" }
              ];
          } else {
              // Default / Mid profile
              extractedBio = "Specialista in Marketing Territoriale con 4 anni di esperienza. Focus su creazione contenuti, gestione community e organizzazione eventi locali.";
              extractedSkills = ["Content Creation", "Copywriting", "Inglese C1", "Google Analytics", "Event Management"];
              extractedExp = [
                  { id: 101, role: "Social Media Specialist", company: "Agenzia Creativa Turismo", period: "2021 - Presente", description: "Gestione canali social per 3 comuni, crescita follower +40%." },
                  { id: 102, role: "Junior Event Planner", company: "Pro Loco Eventi", period: "2019 - 2021", description: "Supporto logistico e segreteria organizzativa." }
              ];
              extractedEdu = [
                  { id: 201, degree: "Laurea in Scienze del Turismo", institution: "Università Bicocca", year: "2020" }
              ];
          }

          setUser(prev => ({
              ...prev,
              bio: extractedBio,
              skills: extractedSkills,
              experience: extractedExp,
              education: extractedEdu,
              cv_template: 'modern'
          }));
          
          setIsAnalyzing(false);
          setAnalysisComplete(true);
          
          // Auto-switch to profile tab after a short delay to show success
          setTimeout(() => {
            setActiveTab('profile');
            setAnalysisComplete(false); // Reset for next time
          }, 1500);

      }, 2500);
    }
  };

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      e.preventDefault();
      const skills = user.skills || [];
      if (!skills.includes(newSkill.trim())) {
        setUser({ ...user, skills: [...skills, newSkill.trim()] });
      }
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setUser({ ...user, skills: (user.skills || []).filter(s => s !== skillToRemove) });
  };

  const addExperience = () => {
    if (tempExp.role && tempExp.company) {
      setUser({
        ...user,
        experience: [...(user.experience || []), { ...tempExp, id: Date.now() }]
      });
      setTempExp({ id: 0, role: '', company: '', period: '', description: '' });
      setShowAddExp(false);
    }
  };

  const addEducation = () => {
    if (tempEdu.degree && tempEdu.institution) {
      setUser({
        ...user,
        education: [...(user.education || []), { ...tempEdu, id: Date.now() }]
      });
      setTempEdu({ id: 0, degree: '', institution: '', year: '' });
      setShowAddEdu(false);
    }
  };

  const generateCV = () => {
    // Generate a simple text representation of the CV
    const skillsList = (user.skills || []).join(', ');
    const expList = (user.experience || []).map(e => 
      `\n- ${e.role} presso ${e.company} (${e.period})\n  ${e.description}`
    ).join('');
    const eduList = (user.education || []).map(e => 
        `\n- ${e.degree}, ${e.institution} (${e.year})`
      ).join('');

    const cvContent = `CURRICULUM VITAE (${user.cv_template?.toUpperCase() || 'STANDARD'}) - ${user.name.toUpperCase()}
Email: ${user.email}

PROFILO
${user.bio || 'Nessuna bio inserita.'}

COMPETENZE
${skillsList}

ESPERIENZA LAVORATIVA${expList || '\nNessuna esperienza inserita.'}

FORMAZIONE${eduList || '\nNessuna formazione inserita.'}

LETTERA DI PRESENTAZIONE
${user.cover_letter || 'Nessuna lettera inserita.'}
    `;

    const element = document.createElement("a");
    const file = new Blob([cvContent], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `CV_${user.name.replace(' ', '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const renderVisualPreview = () => {
      const t = user.cv_template || 'modern';
      
      if (t === 'europass') return (
          <div className="bg-white shadow-lg w-full max-w-[21cm] mx-auto aspect-[210/297] text-xs flex overflow-hidden border border-slate-200">
              <div className="w-1/3 bg-[#0e4194] text-white p-6 flex flex-col">
                  <div className="font-bold text-lg mb-4">europass</div>
                  <div className="mb-4">
                      <div className="font-bold uppercase opacity-70 mb-1">Contatti</div>
                      <p>{user.email}</p>
                      <p>Italia</p>
                  </div>
              </div>
              <div className="w-2/3 p-8 text-slate-800">
                  <h2 className="text-xl font-bold uppercase text-[#0e4194] mb-2">{user.name}</h2>
                  <div className="mb-4">
                      <h3 className="font-bold border-b border-slate-300 mb-2 pb-1 text-[#0e4194]">PROFILO</h3>
                      <p className="leading-relaxed">{user.bio || 'Nessuna bio.'}</p>
                  </div>
                   <div className="mb-4">
                      <h3 className="font-bold border-b border-slate-300 mb-2 pb-1 text-[#0e4194]">ESPERIENZA</h3>
                      {user.experience?.map(e => (
                          <div key={e.id} className="mb-2">
                              <div className="font-bold">{e.role}</div>
                              <div className="text-slate-500 text-[10px]">{e.company} | {e.period}</div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      );

      if (t === 'minimal') return (
          <div className="bg-white shadow-lg w-full max-w-[21cm] mx-auto aspect-[210/297] text-xs flex flex-col border border-slate-200 font-mono p-10">
              <div className="border-b-2 border-black pb-4 mb-6">
                  <h1 className="text-3xl font-bold uppercase tracking-widest">{user.name}</h1>
                  <p className="text-slate-500 mt-2">{user.email}</p>
              </div>
              <div className="mb-6">
                  <h3 className="font-bold uppercase mb-2 bg-slate-100 p-1">Summary</h3>
                  <p>{user.bio}</p>
              </div>
              <div className="mb-6">
                  <h3 className="font-bold uppercase mb-2 bg-slate-100 p-1">Experience</h3>
                  {user.experience?.map(e => (
                      <div key={e.id} className="mb-2 grid grid-cols-4">
                          <div className="col-span-1 text-slate-500">{e.period}</div>
                          <div className="col-span-3">
                              <div className="font-bold">{e.role}</div>
                              <div>{e.company}</div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      );

      // Modern
      return (
        <div className="bg-white shadow-lg w-full max-w-[21cm] mx-auto aspect-[210/297] text-xs flex flex-col border border-slate-200">
            <div className="bg-slate-800 text-white p-8">
                <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
                <p className="text-brand-accent font-medium">{user.role === 'talent' ? 'Professionista del Turismo' : user.role}</p>
            </div>
            <div className="p-8 grid grid-cols-3 gap-8 flex-1">
                <div className="col-span-2 space-y-6">
                    <div>
                        <h3 className="font-bold text-slate-800 uppercase tracking-wider mb-2 border-b border-slate-200 pb-1">Profilo</h3>
                        <p className="text-slate-600 leading-relaxed">{user.bio}</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800 uppercase tracking-wider mb-2 border-b border-slate-200 pb-1">Esperienza</h3>
                         {user.experience?.map(e => (
                            <div key={e.id} className="mb-4">
                                <div className="font-bold text-slate-800 text-sm">{e.role}</div>
                                <div className="text-brand-accent font-medium mb-1">{e.company} • {e.period}</div>
                                <p className="text-slate-600">{e.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="space-y-6">
                     <div>
                        <h3 className="font-bold text-slate-800 uppercase tracking-wider mb-2 border-b border-slate-200 pb-1">Skills</h3>
                        <div className="flex flex-wrap gap-1">
                            {user.skills?.map(s => (
                                <span key={s} className="bg-slate-100 px-2 py-1 rounded text-slate-600 font-medium">{s}</span>
                            ))}
                        </div>
                    </div>
                     <div>
                        <h3 className="font-bold text-slate-800 uppercase tracking-wider mb-2 border-b border-slate-200 pb-1">Formazione</h3>
                         {user.education?.map(e => (
                            <div key={e.id} className="mb-2">
                                <div className="font-bold text-slate-700">{e.degree}</div>
                                <div className="text-slate-500">{e.institution}</div>
                                <div className="text-slate-400">{e.year}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg">
            {user.name.charAt(0)}
        </div>
        <div>
            <h1 className="text-3xl font-bold text-brand-primary">Area Personale</h1>
            <p className="text-slate-500">Bentornato, {user.name} ({user.role === 'dmo' ? user.organization : 'Talent Account'})</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: MENU */}
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-slate-700">
                    Menu Navigazione
                </div>
                <nav className="p-2 space-y-1">
                    <button 
                        onClick={() => setActiveTab('overview')}
                        className={`w-full text-left px-4 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors ${activeTab === 'overview' ? 'bg-brand-accent/10 text-brand-accent' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                        <Briefcase className="w-4 h-4" /> {user.role === 'dmo' ? 'I Miei Bandi' : 'Panoramica'}
                    </button>
                    {user.role === 'talent' && (
                        <button 
                            onClick={() => setActiveTab('profile')}
                            className={`w-full text-left px-4 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors ${activeTab === 'profile' ? 'bg-brand-accent/10 text-brand-accent' : 'text-slate-600 hover:bg-slate-50'}`}
                        >
                            <FileText className="w-4 h-4" /> Profilo & CV Builder
                        </button>
                    )}
                    <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-50 text-slate-600 font-medium flex items-center gap-2">
                        <Settings className="w-4 h-4" /> Impostazioni Account
                    </button>
                </nav>
            </div>

            {/* Stats / Quick Info */}
            <div className="bg-gradient-to-br from-brand-primary to-slate-800 rounded-xl p-6 text-white shadow-lg">
                <h3 className="font-bold text-lg mb-2">Stato Profilo</h3>
                <div className="w-full bg-white/20 h-2 rounded-full mb-2">
                    <div className="bg-brand-accent h-2 rounded-full" style={{width: user.role === 'talent' ? '75%' : '40%'}}></div>
                </div>
                <p className="text-xs text-slate-300 mb-4">Completa il tuo profilo per aumentare la visibilità.</p>
                {user.role === 'talent' && (
                     <button onClick={() => setActiveTab('profile')} className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors">
                        Completa Ora
                     </button>
                )}
            </div>
        </div>

        {/* RIGHT COLUMN: CONTENT AREA */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* --- TAB: OVERVIEW (DMO & Talent) --- */}
            {activeTab === 'overview' && (
                <>
                    {user.role === 'dmo' ? (
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                             <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-brand-primary flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-brand-accent" />
                                    Posizioni Gestite
                                </h2>
                                <button 
                                    onClick={() => onNavigate('post-job')}
                                    className="px-4 py-2 bg-brand-primary text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-2"
                                >
                                    <PlusCircle className="w-4 h-4" /> Nuova Posizione
                                </button>
                            </div>
                             {(!user.my_jobs || user.my_jobs.length === 0) ? (
                                <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                                    <p className="text-slate-500 mb-2">Non hai ancora creato posizioni.</p>
                                    <button onClick={() => onNavigate('post-job')} className="text-brand-accent font-bold hover:underline">Crea la prima ora</button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {user.my_jobs.map((job) => (
                                        <div key={job.id} className="border border-slate-200 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-bold text-brand-primary">{job.title_translated}</h3>
                                                    {job.status === 'draft' ? (
                                                        <span className="bg-yellow-100 text-yellow-700 text-[10px] px-2 py-0.5 rounded font-bold uppercase">Bozza</span>
                                                    ) : (
                                                        <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded font-bold uppercase">Pubblicato</span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-500">Creato il: {job.created_at || 'Oggi'}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="p-2 text-slate-400 hover:text-brand-primary border border-slate-200 rounded-lg">
                                                    <Settings className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <h2 className="text-xl font-bold text-brand-primary mb-6 flex items-center gap-2">
                                <FileText className="w-5 h-5 text-brand-accent" />
                                Il Tuo CV
                            </h2>
                            
                            {!isAnalyzing && !analysisComplete && (
                                <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-100 transition-colors cursor-pointer relative group">
                                    <input type="file" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" accept=".pdf,.doc,.docx" />
                                    <div className="bg-white p-4 rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                        <UploadCloud className="w-8 h-8 text-brand-accent" />
                                    </div>
                                    <h4 className="font-bold text-slate-700 mb-1 text-lg">
                                        {user.cv_file ? 'Sostituisci CV' : 'Carica il tuo CV (PDF)'}
                                    </h4>
                                    <p className="text-sm text-slate-500 max-w-xs">
                                        L'AI estrarrà automaticamente competenze ed esperienze per popolare il tuo profilo.
                                    </p>
                                    {user.cv_file && (
                                        <span className="mt-3 text-xs bg-brand-primary text-white px-2 py-1 rounded">
                                            File attuale: {user.cv_file}
                                        </span>
                                    )}
                                </div>
                            )}

                            {isAnalyzing && (
                                <div className="bg-white border border-brand-accent/30 rounded-xl p-12 flex flex-col items-center justify-center text-center shadow-inner bg-brand-accent/5">
                                    <div className="relative mb-4">
                                        <div className="absolute inset-0 bg-brand-accent/30 rounded-full animate-ping"></div>
                                        <div className="bg-white p-3 rounded-full relative z-10">
                                            <Loader2 className="w-8 h-8 text-brand-accent animate-spin" />
                                        </div>
                                    </div>
                                    <h4 className="font-bold text-brand-primary text-lg animate-pulse">Analisi CV in corso...</h4>
                                    <p className="text-xs text-slate-500 mt-2">Estrazione skill, cronologia ed educazione.</p>
                                </div>
                            )}

                            {analysisComplete && (
                                <div className="bg-green-50 border border-green-200 rounded-xl p-12 flex flex-col items-center justify-center text-center">
                                    <div className="bg-white p-3 rounded-full mb-4 shadow-sm">
                                        <CheckCircle className="w-8 h-8 text-green-500" />
                                    </div>
                                    <h4 className="font-bold text-green-700 text-lg">Analisi Completata!</h4>
                                    <p className="text-xs text-green-600 mt-2">Reindirizzamento al profilo...</p>
                                </div>
                            )}

                            <div className="mt-6 bg-yellow-50 border border-yellow-100 rounded-xl p-4">
                                <h4 className="font-bold text-yellow-800 text-sm mb-1">Candidature Salvate</h4>
                                <p className="text-xs text-yellow-700">
                                    Non hai posizioni salvate al momento. Vai al Job Wall per esplorare.
                                </p>
                            </div>
                         </div>
                    )}
                </>
            )}

            {/* --- TAB: PROFILE BUILDER (Talent Only) --- */}
            {activeTab === 'profile' && user.role === 'talent' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Header Actions */}
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                             <h2 className="text-2xl font-bold text-brand-primary">CV Builder</h2>
                             <div className="flex bg-slate-100 rounded-lg p-1 ml-4">
                                 <button 
                                    onClick={() => setPreviewMode(false)}
                                    className={`px-3 py-1 rounded text-xs font-bold transition-all ${!previewMode ? 'bg-white shadow text-brand-primary' : 'text-slate-500 hover:text-slate-700'}`}
                                 >
                                     <Edit3 className="w-3 h-3 inline mr-1" /> Modifica
                                 </button>
                                 <button 
                                    onClick={() => setPreviewMode(true)}
                                    className={`px-3 py-1 rounded text-xs font-bold transition-all ${previewMode ? 'bg-white shadow text-brand-accent' : 'text-slate-500 hover:text-slate-700'}`}
                                 >
                                     <Eye className="w-3 h-3 inline mr-1" /> Anteprima
                                 </button>
                             </div>
                        </div>
                        <div className="flex gap-2">
                             <button 
                                onClick={generateCV}
                                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50 transition-colors"
                             >
                                <Download className="w-4 h-4 text-brand-accent" /> Scarica
                             </button>
                             <button className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white font-bold rounded-lg hover:bg-slate-800 transition-colors">
                                <Save className="w-4 h-4" /> Salva
                             </button>
                        </div>
                    </div>
                    
                    {previewMode ? (
                        // PREVIEW MODE
                        <div className="bg-slate-100 rounded-2xl p-8 flex justify-center border border-slate-200 min-h-[500px]">
                            {renderVisualPreview()}
                        </div>
                    ) : (
                        // EDIT MODE
                        <>
                             {/* TEMPLATE SELECTION */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                                <h3 className="text-lg font-bold text-brand-primary mb-4 flex items-center gap-2">
                                    <Layout className="w-5 h-5 text-brand-accent" /> Stile CV
                                </h3>
                                <div className="grid grid-cols-3 gap-4">
                                     {['europass', 'modern', 'minimal'].map(t => (
                                         <button 
                                            key={t}
                                            onClick={() => setUser({...user, cv_template: t as any})}
                                            className={`p-4 rounded-xl border text-center transition-all ${user.cv_template === t ? 'border-brand-accent bg-brand-accent/5 ring-1 ring-brand-accent' : 'border-slate-200 hover:border-brand-accent'}`}
                                         >
                                             <span className="capitalize font-bold text-slate-700">{t}</span>
                                         </button>
                                     ))}
                                </div>
                            </div>

                            {/* BIO SECTION */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden group">
                                {user.bio && <div className="absolute top-0 right-0 w-2 h-full bg-brand-accent"></div>}
                                <h3 className="text-lg font-bold text-brand-primary mb-4 flex items-center gap-2">
                                    <User className="w-5 h-5 text-brand-accent" /> Bio Professionale
                                </h3>
                                <div className="relative">
                                    <textarea 
                                        className="w-full border border-slate-300 rounded-xl p-4 text-sm text-slate-700 focus:ring-2 focus:ring-brand-accent outline-none"
                                        rows={4}
                                        placeholder="Racconta chi sei in poche righe..."
                                        value={user.bio || ''}
                                        onChange={(e) => setUser({...user, bio: e.target.value})}
                                    />
                                    <div className="absolute right-2 bottom-2">
                                        <VoiceInput onTranscript={text => setUser({...user, bio: (user.bio || '') + ' ' + text})} />
                                    </div>
                                </div>
                            </div>

                            {/* EXPERIENCE SECTION */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-bold text-brand-primary flex items-center gap-2">
                                        <Briefcase className="w-5 h-5 text-brand-accent" /> Esperienza
                                    </h3>
                                    <button onClick={() => setShowAddExp(!showAddExp)} className="text-sm text-brand-accent font-bold hover:underline flex items-center gap-1">
                                        <PlusCircle className="w-4 h-4" /> Aggiungi
                                    </button>
                                </div>
                                
                                {(user.experience || []).length === 0 && (
                                    <p className="text-sm text-slate-400 italic">Nessuna esperienza inserita. Carica il CV per l'autofill.</p>
                                )}

                                {(user.experience || []).map((exp) => (
                                    <div key={exp.id} className="mb-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                                        <div className="flex justify-between">
                                            <h4 className="font-bold text-slate-800">{exp.role}</h4>
                                            <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">{exp.period}</span>
                                        </div>
                                        <p className="text-sm text-brand-accent font-medium mb-1">{exp.company}</p>
                                        <p className="text-sm text-slate-600">{exp.description}</p>
                                    </div>
                                ))}

                                {showAddExp && (
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-4 animate-in fade-in slide-in-from-top-2">
                                        <div className="grid grid-cols-2 gap-3 mb-3">
                                            <input 
                                                type="text" placeholder="Ruolo (es. Manager)" 
                                                className="border rounded-lg p-2 text-sm"
                                                value={tempExp.role} onChange={e => setTempExp({...tempExp, role: e.target.value})}
                                            />
                                            <input 
                                                type="text" placeholder="Azienda" 
                                                className="border rounded-lg p-2 text-sm"
                                                value={tempExp.company} onChange={e => setTempExp({...tempExp, company: e.target.value})}
                                            />
                                            <input 
                                                type="text" placeholder="Periodo (es. 2020 - 2023)" 
                                                className="border rounded-lg p-2 text-sm"
                                                value={tempExp.period} onChange={e => setTempExp({...tempExp, period: e.target.value})}
                                            />
                                        </div>
                                        <textarea 
                                            placeholder="Descrizione mansioni..." 
                                            className="w-full border rounded-lg p-2 text-sm mb-3"
                                            value={tempExp.description} onChange={e => setTempExp({...tempExp, description: e.target.value})}
                                        />
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => setShowAddExp(false)} className="text-slate-500 text-sm px-3 py-1">Annulla</button>
                                            <button onClick={addExperience} className="bg-brand-primary text-white text-sm px-4 py-1.5 rounded-lg font-bold">Salva</button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* EDUCATION SECTION */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-bold text-brand-primary flex items-center gap-2">
                                        <GraduationCap className="w-5 h-5 text-brand-accent" /> Formazione
                                    </h3>
                                    <button onClick={() => setShowAddEdu(!showAddEdu)} className="text-sm text-brand-accent font-bold hover:underline flex items-center gap-1">
                                        <PlusCircle className="w-4 h-4" /> Aggiungi
                                    </button>
                                </div>
                                
                                {(user.education || []).map((edu) => (
                                    <div key={edu.id} className="mb-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                                        <div className="flex justify-between">
                                            <h4 className="font-bold text-slate-800">{edu.degree}</h4>
                                            <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">{edu.year}</span>
                                        </div>
                                        <p className="text-sm text-slate-600">{edu.institution}</p>
                                    </div>
                                ))}

                                {showAddEdu && (
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-4 animate-in fade-in slide-in-from-top-2">
                                        <div className="grid grid-cols-2 gap-3 mb-3">
                                            <input 
                                                type="text" placeholder="Titolo (es. Laurea Triennale)" 
                                                className="border rounded-lg p-2 text-sm"
                                                value={tempEdu.degree} onChange={e => setTempEdu({...tempEdu, degree: e.target.value})}
                                            />
                                            <input 
                                                type="text" placeholder="Istituto" 
                                                className="border rounded-lg p-2 text-sm"
                                                value={tempEdu.institution} onChange={e => setTempEdu({...tempEdu, institution: e.target.value})}
                                            />
                                            <input 
                                                type="text" placeholder="Anno (es. 2019)" 
                                                className="border rounded-lg p-2 text-sm"
                                                value={tempEdu.year} onChange={e => setTempEdu({...tempEdu, year: e.target.value})}
                                            />
                                        </div>
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => setShowAddEdu(false)} className="text-slate-500 text-sm px-3 py-1">Annulla</button>
                                            <button onClick={addEducation} className="bg-brand-primary text-white text-sm px-4 py-1.5 rounded-lg font-bold">Salva</button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* SKILLS SECTION */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                                <h3 className="text-lg font-bold text-brand-primary mb-4 flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-brand-accent" /> Competenze
                                </h3>
                                <div className="border border-slate-300 rounded-xl px-4 py-3 bg-white focus-within:ring-2 focus-within:ring-brand-accent flex flex-wrap gap-2 items-center">
                                    {(user.skills || []).map(skill => (
                                        <span key={skill} className="bg-brand-accent/10 text-brand-accent px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                                        {skill}
                                        <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-500">
                                            <X className="w-3 h-3" />
                                        </button>
                                        </span>
                                    ))}
                                    <input 
                                        type="text" 
                                        value={newSkill}
                                        onChange={(e) => setNewSkill(e.target.value)}
                                        onKeyDown={handleAddSkill}
                                        className="flex-grow outline-none bg-transparent min-w-[150px] text-slate-900"
                                        placeholder="Aggiungi skill e premi Invio..."
                                    />
                                </div>
                            </div>

                            {/* COVER LETTER SECTION */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                                <h3 className="text-lg font-bold text-brand-primary mb-4 flex items-center gap-2">
                                    <PenTool className="w-5 h-5 text-brand-accent" /> Lettera di Presentazione
                                </h3>
                                <div className="relative">
                                    <textarea 
                                        className="w-full border border-slate-300 rounded-xl p-4 text-sm text-slate-700 focus:ring-2 focus:ring-brand-accent outline-none font-mono"
                                        rows={6}
                                        placeholder="Scrivi una lettera di presentazione standard..."
                                        value={user.cover_letter || ''}
                                        onChange={(e) => setUser({...user, cover_letter: e.target.value})}
                                    />
                                    <div className="absolute right-2 bottom-2">
                                        <VoiceInput onTranscript={text => setUser({...user, cover_letter: (user.cover_letter || '') + ' ' + text})} />
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                </div>
            )}

        </div>
      </div>
    </div>
  );
};

export default Dashboard;