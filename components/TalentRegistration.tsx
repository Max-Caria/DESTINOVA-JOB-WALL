import React, { useState } from 'react';
import { UploadCloud, CheckCircle, User, Award, ArrowRight, Sparkles, X, FileText, Layout, Loader2, Edit3, Eye } from 'lucide-react';
import VoiceInput from './VoiceInput';
import { Experience, Education } from '../types';

interface TalentRegistrationProps {
    onRegister?: (data: any) => void;
    onNavigate?: (view: any) => void;
}

const TalentRegistration: React.FC<TalentRegistrationProps> = ({ onRegister, onNavigate }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Form Data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    bio: '',
    skills: [] as string[],
    experience: [] as Experience[],
    education: [] as Education[],
    cvFile: null as File | null,
    template: 'modern' as 'europass' | 'modern' | 'minimal'
  });

  const [currentSkill, setCurrentSkill] = useState('');

  // --- HANDLERS ---

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData({ ...formData, cvFile: file });
      
      // Simulate Analysis
      setIsAnalyzing(true);
      setTimeout(() => {
          // Mock Extraction Heuristics based on filename
          const name = file.name.toLowerCase();
          
          let extractedSkills = ["Project Management", "Inglese B2", "Team Leadership"];
          let extractedBio = "Professionista motivato con esperienza nel settore turistico e gestione eventi. Cerco nuove sfide in ambito DMO.";
          let extractedExp: Experience[] = [];
          let extractedEdu: Education[] = [{ id: 301, degree: "Diploma Turistico", institution: "ITET", year: "2018" }];

          if (name.includes('senior') || name.includes('manager')) {
              extractedBio = "Destination Manager con oltre 10 anni di esperienza nella governance territoriale e gestione fondi complessi.";
              extractedSkills = ["Governance Territoriale", "Budgeting PNRR", "Team Leadership", "Inglese C2"];
              extractedExp = [
                  { id: 101, role: "Direttore Operativo", company: "DMO Visit Region", period: "2019 - Presente", description: "Coordinamento risorse e budget." },
                  { id: 102, role: "Senior Project Manager", company: "Agenzia Sviluppo", period: "2015 - 2019", description: "Responsabile progetti Interreg." }
              ];
              extractedEdu = [
                   { id: 201, degree: "Master in Tourism Management", institution: "SDA Bocconi", year: "2014" }
              ];
          } else {
              extractedExp = [
                   { id: 101, role: "Social Media Specialist", company: "Agenzia Creativa", period: "2021 - Presente", description: "Gestione canali social." }
              ];
          }
          
          setFormData(prev => ({
              ...prev,
              skills: extractedSkills,
              bio: extractedBio,
              experience: extractedExp,
              education: extractedEdu
          }));
          setIsAnalyzing(false);
          setStep(3); // Go to Preview/Edit Step
      }, 2500);
    }
  };

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentSkill.trim()) {
      e.preventDefault();
      if (!formData.skills.includes(currentSkill.trim())) {
        setFormData({ ...formData, skills: [...formData.skills, currentSkill.trim()] });
      }
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skillToRemove) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onRegister) {
        onRegister(formData);
    }
    setIsSubmitted(true);
  };

  // --- RENDER HELPERS ---

  const renderCVPreview = () => {
      const { template, firstName, lastName, email, role, bio, skills, experience, education } = formData;
      const fullName = `${firstName} ${lastName}`;

      if (template === 'europass') {
          return (
              <div className="bg-white shadow-lg p-0 w-full aspect-[210/297] text-xs flex overflow-hidden border border-slate-200">
                  <div className="w-1/3 bg-[#0e4194] text-white p-4 flex flex-col">
                      <div className="font-bold text-lg mb-4">europass</div>
                      <div className="mb-4">
                          <div className="font-bold uppercase opacity-70 mb-1">Contatti</div>
                          <p>{email}</p>
                          <p>Bolzano, IT</p>
                      </div>
                      <div>
                          <div className="font-bold uppercase opacity-70 mb-1">Competenze</div>
                          <ul className="list-disc pl-3 space-y-1">
                              {skills.map(s => <li key={s}>{s}</li>)}
                          </ul>
                      </div>
                      <div className="mt-4">
                          <div className="font-bold uppercase opacity-70 mb-1">Istruzione</div>
                          {education.map(e => (
                              <div key={e.id} className="mb-2">
                                  <div className="font-bold">{e.degree}</div>
                                  <div className="text-[10px] opacity-80">{e.institution}</div>
                              </div>
                          ))}
                      </div>
                  </div>
                  <div className="w-2/3 p-6 text-slate-800">
                      <h2 className="text-xl font-bold uppercase text-[#0e4194] mb-1">{fullName}</h2>
                      <p className="text-[#0e4194] font-medium mb-4">{role || 'Ruolo Target'}</p>
                      
                      <div className="mb-4">
                          <h3 className="font-bold border-b border-slate-300 mb-2 pb-1 text-[#0e4194]">PROFILO PERSONALE</h3>
                          <p className="leading-relaxed">{bio || 'Bio non inserita.'}</p>
                      </div>
                      
                      <div className="mb-4">
                          <h3 className="font-bold border-b border-slate-300 mb-2 pb-1 text-[#0e4194]">ESPERIENZA LAVORATIVA</h3>
                          {experience.length > 0 ? (
                              experience.map(exp => (
                                  <div key={exp.id} className="mb-3">
                                      <div className="flex justify-between font-bold text-sm">
                                          <span>{exp.role}</span>
                                          <span className="text-xs text-slate-500">{exp.period}</span>
                                      </div>
                                      <div className="text-brand-accent text-xs font-semibold">{exp.company}</div>
                                      <p className="text-xs text-slate-600 mt-1">{exp.description}</p>
                                  </div>
                              ))
                          ) : (
                              <p className="italic text-slate-500">Nessuna esperienza rilevata.</p>
                          )}
                      </div>
                  </div>
              </div>
          );
      }

      if (template === 'minimal') {
        return (
            <div className="bg-white shadow-lg p-8 w-full aspect-[210/297] text-xs flex flex-col border border-slate-200 font-mono">
                <div className="border-b-2 border-black pb-4 mb-6">
                    <h1 className="text-2xl font-bold uppercase tracking-widest">{fullName}</h1>
                    <div className="flex justify-between mt-2 text-slate-500">
                        <span>{role}</span>
                        <span>{email}</span>
                    </div>
                </div>
                <div className="mb-6">
                    <h3 className="font-bold uppercase mb-2 bg-slate-100 p-1">Summary</h3>
                    <p>{bio}</p>
                </div>
                <div className="mb-6">
                    <h3 className="font-bold uppercase mb-2 bg-slate-100 p-1">Experience</h3>
                     {experience.map(exp => (
                          <div key={exp.id} className="mb-2 grid grid-cols-4">
                              <div className="col-span-1 text-slate-500">{exp.period}</div>
                              <div className="col-span-3">
                                  <div className="font-bold">{exp.role}</div>
                                  <div>{exp.company}</div>
                              </div>
                          </div>
                      ))}
                </div>
                <div className="mb-6">
                    <h3 className="font-bold uppercase mb-2 bg-slate-100 p-1">Skills</h3>
                    <p>{skills.join(' • ')}</p>
                </div>
            </div>
        );
      }

      // Modern (Default)
      return (
        <div className="bg-white shadow-lg p-0 w-full aspect-[210/297] text-xs flex flex-col border border-slate-200">
            <div className="bg-slate-800 text-white p-6">
                <h1 className="text-2xl font-bold mb-1">{fullName}</h1>
                <p className="text-brand-accent font-medium">{role}</p>
            </div>
            <div className="p-6 grid grid-cols-3 gap-6 flex-1">
                <div className="col-span-2 space-y-4">
                    <div>
                        <h3 className="font-bold text-slate-800 uppercase tracking-wider mb-2 border-b border-slate-200 pb-1">Profilo</h3>
                        <p className="text-slate-600 leading-relaxed">{bio}</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800 uppercase tracking-wider mb-2 border-b border-slate-200 pb-1">Esperienza</h3>
                         {experience.length > 0 ? (
                              experience.map(exp => (
                                  <div key={exp.id} className="mb-3">
                                      <div className="font-bold text-slate-800">{exp.role}</div>
                                      <div className="text-brand-accent text-[10px] font-semibold mb-1">{exp.company} • {exp.period}</div>
                                      <p className="text-slate-600">{exp.description}</p>
                                  </div>
                              ))
                          ) : (
                              <div className="text-slate-500 italic">Estratto dal CV...</div>
                          )}
                    </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg h-fit">
                    <h3 className="font-bold text-slate-800 mb-3">Info</h3>
                    <p className="mb-4 text-slate-600">{email}</p>
                    <h3 className="font-bold text-slate-800 mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-1 mb-4">
                        {skills.map(s => (
                            <span key={s} className="bg-white border border-slate-200 px-2 py-1 rounded text-[10px]">{s}</span>
                        ))}
                    </div>
                     <h3 className="font-bold text-slate-800 mb-3">Formazione</h3>
                     {education.map(e => (
                          <div key={e.id} className="mb-2 text-slate-600">
                              <div className="font-bold">{e.degree}</div>
                              <div className="text-[10px]">{e.institution}</div>
                          </div>
                      ))}
                </div>
            </div>
        </div>
      );
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in duration-300">
           <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-brand-primary mb-4">Profilo Creato con Successo!</h2>
        <p className="text-slate-500 mb-8 text-lg">
          Grazie per esserti unito al Talent Pool di Destinova. 
          <br />
          Il tuo CV in formato <strong>{formData.template.charAt(0).toUpperCase() + formData.template.slice(1)}</strong> è stato salvato e sei ora loggato.
        </p>
        <button 
           onClick={() => onNavigate && onNavigate('dashboard')}
           className="px-8 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-2 mx-auto"
        >
           Vai alla tua Dashboard <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <span className="text-brand-accent font-bold tracking-wider text-xs uppercase bg-brand-accent/10 px-3 py-1 rounded-full">Talent Pool</span>
        <h2 className="text-3xl font-bold text-brand-primary mt-3 mb-2">Inserisci il tuo Profilo</h2>
        <p className="text-slate-500 max-w-xl mx-auto">
          Crea il tuo profilo professionale in 3 semplici step.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Progress Bar */}
        <div className="h-2 bg-slate-100 w-full flex">
          <div className={`h-full bg-brand-accent transition-all duration-500 ${step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'}`}></div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-10">
          
          {/* STEP 1: PERSONAL DATA */}
          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right duration-300 max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <User className="w-5 h-5 text-brand-accent" />
                Step 1: Dati Personali
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Nome</label>
                  <input 
                    type="text" required 
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-slate-50"
                    placeholder="Mario"
                    value={formData.firstName}
                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Cognome</label>
                  <input 
                    type="text" required 
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-slate-50"
                    placeholder="Rossi" 
                    value={formData.lastName}
                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Professionale</label>
                <input 
                    type="email" required 
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-slate-50"
                    placeholder="mario.rossi@email.com" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Ruolo Target</label>
                <input 
                    type="text" 
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 bg-slate-50"
                    placeholder="es. Junior Destination Manager" 
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                />
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  type="button" 
                  onClick={() => setStep(2)}
                  className="px-8 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  Continua <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: UPLOAD */}
          {step === 2 && (
             <div className="animate-in slide-in-from-right duration-300 max-w-2xl mx-auto">
                 <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-6">
                    <UploadCloud className="w-5 h-5 text-brand-accent" />
                    Step 2: Carica CV per Analisi
                  </h3>

                  {!isAnalyzing ? (
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center hover:bg-slate-50 transition-colors relative bg-white cursor-pointer group">
                        <input 
                        type="file" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleFileUpload}
                        accept=".pdf,.doc,.docx"
                        />
                        <div className="pointer-events-none flex flex-col items-center">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <UploadCloud className="w-8 h-8 text-blue-500" />
                            </div>
                            <h4 className="font-bold text-lg text-slate-700">Trascina il tuo CV qui</h4>
                            <p className="text-slate-500 mb-6">Supportiamo PDF e Word (Max 5MB)</p>
                            <span className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-600 shadow-sm">
                                Seleziona dal dispositivo
                            </span>
                        </div>
                    </div>
                  ) : (
                      <div className="py-20 flex flex-col items-center justify-center text-center">
                          <Loader2 className="w-12 h-12 text-brand-accent animate-spin mb-4" />
                          <h4 className="text-xl font-bold text-brand-primary">Analisi AI in corso...</h4>
                          <p className="text-slate-500">Stiamo estraendo le tue competenze e generando l'anteprima.</p>
                      </div>
                  )}

                  <div className="flex justify-between pt-8">
                     <button type="button" onClick={() => setStep(1)} className="text-slate-500 font-medium hover:text-brand-primary">Indietro</button>
                     <button type="button" onClick={() => setStep(3)} className="text-xs text-slate-400 hover:text-slate-600">Salta upload (Demo)</button>
                  </div>
             </div>
          )}

          {/* STEP 3: PREVIEW & EDIT */}
          {step === 3 && (
            <div className="animate-in slide-in-from-right duration-300 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                
                {/* LEFT: Editor */}
                <div className="space-y-6">
                     <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                            <Edit3 className="w-5 h-5 text-brand-accent" />
                            Revisione Dati
                        </h3>
                     </div>

                     <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <label className="block text-sm font-bold text-slate-700 mb-2">Bio Estratta (Modificabile)</label>
                        <textarea 
                            className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                            rows={4}
                            value={formData.bio}
                            onChange={(e) => setFormData({...formData, bio: e.target.value})}
                            placeholder="Descrivi brevemente il tuo profilo..."
                        />
                         <div className="mt-2 flex justify-end">
                            <VoiceInput onTranscript={text => setFormData(prev => ({...prev, bio: prev.bio + ' ' + text}))} />
                         </div>
                     </div>

                     <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Skill Rilevate</label>
                        <div className="border border-slate-300 rounded-xl px-4 py-3 bg-white flex flex-wrap gap-2 items-center">
                            {formData.skills.map(skill => (
                                <span key={skill} className="bg-brand-accent/10 text-brand-accent px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                {skill}
                                <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-500">
                                    <X className="w-3 h-3" />
                                </button>
                                </span>
                            ))}
                            <input 
                                type="text" 
                                value={currentSkill}
                                onChange={(e) => setCurrentSkill(e.target.value)}
                                onKeyDown={handleAddSkill}
                                className="flex-grow outline-none bg-transparent min-w-[120px] text-sm"
                                placeholder="+ Aggiungi skill"
                            />
                        </div>
                     </div>

                     <div className="pt-4 border-t border-slate-200">
                         <label className="block text-sm font-bold text-slate-700 mb-3">Seleziona Formato CV</label>
                         <div className="grid grid-cols-3 gap-3">
                             <button 
                                type="button"
                                onClick={() => setFormData({...formData, template: 'europass'})}
                                className={`p-3 rounded-xl border text-center transition-all ${formData.template === 'europass' ? 'border-brand-accent bg-brand-accent/5 ring-1 ring-brand-accent' : 'border-slate-200 hover:border-brand-accent'}`}
                             >
                                 <div className="w-full h-8 bg-[#0e4194] mb-2 rounded opacity-50 mx-auto max-w-[40px]"></div>
                                 <span className="text-xs font-bold text-slate-700">Europass</span>
                             </button>
                             <button 
                                type="button"
                                onClick={() => setFormData({...formData, template: 'modern'})}
                                className={`p-3 rounded-xl border text-center transition-all ${formData.template === 'modern' ? 'border-brand-accent bg-brand-accent/5 ring-1 ring-brand-accent' : 'border-slate-200 hover:border-brand-accent'}`}
                             >
                                 <div className="w-full h-8 bg-slate-700 mb-2 rounded opacity-50 mx-auto max-w-[40px]"></div>
                                 <span className="text-xs font-bold text-slate-700">Modern</span>
                             </button>
                             <button 
                                type="button"
                                onClick={() => setFormData({...formData, template: 'minimal'})}
                                className={`p-3 rounded-xl border text-center transition-all ${formData.template === 'minimal' ? 'border-brand-accent bg-brand-accent/5 ring-1 ring-brand-accent' : 'border-slate-200 hover:border-brand-accent'}`}
                             >
                                 <div className="w-full h-8 border border-slate-400 mb-2 rounded opacity-50 mx-auto max-w-[40px]"></div>
                                 <span className="text-xs font-bold text-slate-700">Minimal</span>
                             </button>
                         </div>
                     </div>

                     <div className="flex gap-4 pt-6">
                        <button type="button" onClick={() => setStep(2)} className="flex-1 py-3 border border-slate-300 rounded-xl font-bold text-slate-600 hover:bg-slate-50">Indietro</button>
                        <button type="submit" className="flex-1 py-3 bg-brand-primary text-white rounded-xl font-bold hover:bg-slate-800 shadow-lg">Conferma Profilo</button>
                     </div>
                </div>

                {/* RIGHT: Live Preview */}
                <div className="bg-slate-100 rounded-2xl p-6 lg:p-8 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-2 mb-4 text-slate-500 text-sm font-bold">
                        <Eye className="w-4 h-4" /> Anteprima in tempo reale
                    </div>
                    
                    <div className="w-full max-w-sm shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                        {renderCVPreview()}
                    </div>
                </div>

            </div>
          )}

        </form>
      </div>
    </div>
  );
};

export default TalentRegistration;