import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Sparkles, CheckCircle, ArrowRight, X, PenTool, Download, FileType, LayoutTemplate, Euro, Banknote, MapPin, Calendar, Briefcase, ListChecks, Save, Zap, AlertTriangle } from 'lucide-react';
import VoiceInput from './VoiceInput';
import { Job, UserProfile } from '../types';

type SubmissionMode = 'select' | 'upload' | 'wizard';

interface JobSubmissionProps {
  onSaveJob: (job: Job) => void;
  userProfile?: UserProfile;
}

const JobSubmission: React.FC<JobSubmissionProps> = ({ onSaveJob, userProfile }) => {
  const [mode, setMode] = useState<SubmissionMode>('select');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Focus ref for editing
  const officialTextRef = useRef<HTMLTextAreaElement>(null);

  // Extended Wizard State
  const [wizardData, setWizardData] = useState({
    roleName: '',
    seniority: 'junior',
    area: 'marketing',
    keywords: '',
    budget: '',
    location: '',
    contractType: 'determinato',
    deadline: '',
    requirements: ''
  });

  // Result State
  const [generatedContent, setGeneratedContent] = useState({
    officialTitle: '',
    marketingTitle: '',
    officialText: '',
    marketingText: '',
    salaryRange: ''
  });

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelection = (file: File) => {
    setUploadedFile(file);
    startAutoFillAnalysis(file);
  };

  // 1. AUTOFILL LOGIC: Simulates parsing the file to pre-fill the wizard
  const startAutoFillAnalysis = (file: File) => {
    setIsAnalyzing(true);
    setTimeout(() => {
        // SIMULATION: Extracting data from "Arezzo In Tour" PDF (or similar)
        // In a real app, this would send the file to an OCR + LLM endpoint
        
        console.log("Analyzing file:", file.name);

        // Default extracted data (matching the Arezzo PDF example provided)
        const extractedData = {
            roleName: "Destination Manager",
            seniority: 'senior',
            area: 'governance',
            keywords: "Pianificazione strategica, coordinamento stakeholder, promozione turistica, monitoraggio KPI",
            budget: "60.000€ + 10.000€ premio",
            location: "Arezzo",
            contractType: "determinato", // "durata annuale, rinnovabile"
            deadline: "2018-08-07", // Original date from PDF
            requirements: "Esperienza comprovata in ruoli apicali DMO, Inglese fluente, Capacità di relazione con PA"
        };
        
        // Adjust deadline to be in the future for the prototype to look "active"
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + 30);
        extractedData.deadline = futureDate.toISOString().split('T')[0];

        // Simple heuristics to vary data if the user uploads a different file name
        const name = file.name.toLowerCase();
        if(name.includes('social') || name.includes('community')) {
            extractedData.roleName = "Social Media Manager";
            extractedData.area = "marketing";
            extractedData.budget = "28.000€";
            extractedData.requirements = "Copywriting, Meta Ads, Gestione Community";
        } else if (name.includes('tecnico') || name.includes('admin')) {
             extractedData.roleName = "Istruttore Amministrativo";
             extractedData.area = "admin";
             extractedData.budget = "24.000€";
        }
        
        // Pre-fill the wizard state
        setWizardData({
            roleName: extractedData.roleName,
            seniority: extractedData.seniority,
            area: extractedData.area,
            keywords: extractedData.keywords,
            budget: extractedData.budget,
            location: extractedData.location,
            contractType: extractedData.contractType,
            deadline: extractedData.deadline,
            requirements: extractedData.requirements
        });

        setIsAnalyzing(false);
        setMode('wizard'); // Switch to wizard mode so user can edit the pre-filled data
        setStep(1);
    }, 2000); // Slightly longer delay to simulate "reading"
  };

  const handleDownload = (filename: string, content: string) => {
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const generateDocuments = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
        const budgetText = wizardData.budget ? `${wizardData.budget}` : 'Da definire';
        const seniorityText = wizardData.seniority === 'senior' ? '5+ anni' : wizardData.seniority === 'mid' ? '3-5 anni' : '0-2 anni';
        const locationText = wizardData.location || "Sede";
        const deadlineText = wizardData.deadline ? new Date(wizardData.deadline).toLocaleDateString('it-IT') : "30 giorni dalla pubblicazione";
        const contractLabel = wizardData.contractType === 'indeterminato' ? 'Tempo Indeterminato' : wizardData.contractType === 'determinato' ? 'Tempo Determinato (Rinnovabile)' : 'Incarico Professionale (P.IVA)';
        
        const officialDoc = `FONDAZIONE ${locationText.toUpperCase()} IN TOUR
AVVISO PUBBLICO PER LA NOMINA DEL ${wizardData.roleName.toUpperCase()}

PREMESSO CHE
La Fondazione è stata costituita per assumere un ruolo di primaria importanza nell'ambito della gestione del turismo della città di ${locationText}.

SI RENDE NOTO
Che è indetta una selezione per la nomina del ${wizardData.roleName}, figura chiave per lo sviluppo dell'attrattività turistica.

1. COMPITI E FUNZIONI
Il ${wizardData.roleName} è responsabile del coordinamento della promozione e del rilancio turistico.
Le principali mansioni includono:
${wizardData.keywords.split(',').map(k => `- ${k.trim()}`).join('\n')}
- Analisi della situazione turistica territoriale.
- Definizione delle strategie più adeguate con processo condiviso.
- Implementazione dell'offerta turistica segmentata ed esperienziale.

2. REQUISITI DI PARTECIPAZIONE
Possono partecipare alla procedura di nomina chi possiede:
- ${wizardData.requirements}
- ${seniorityText} di esperienza nel settore.
- Assenza di cause di incompatibilità con l'incarico.

3. TRATTAMENTO ECONOMICO
L'incarico avrà durata coerente con il mandato (${contractLabel}).
Compenso annuo previsto: ${budgetText}.

4. SCADENZA E PRESENTAZIONE DOMANDE
Le domande dovranno pervenire entro il ${deadlineText} tramite la piattaforma online.`;

        const marketingDoc = `🚀 Stiamo cercando un ${wizardData.roleName} per ${locationText}!

Sei un professionista del turismo con visione strategica? 
La Fondazione ${locationText} In Tour apre le selezioni per una figura apicale capace di guidare il rilancio della destinazione.

✅ CHI CERCHIAMO
Un esperto con ${seniorityText} di esperienza, capace di:
${wizardData.keywords.split(',').map(k => `• ${k.trim()}`).join('\n')}

💼 COSA OFFRIAMO
- Ruolo: ${wizardData.roleName}
- Contratto: ${contractLabel}
- Compenso: ${budgetText}
- Sede: ${locationText}

🎯 REQUISITI
${wizardData.requirements}

📅 Candidati entro il ${deadlineText}!
#turismo #destinationmanagement #${locationText.toLowerCase()} #jobopp`;
        
        setGeneratedContent({
          officialTitle: `Avviso di Selezione: ${wizardData.roleName}`,
          marketingTitle: `Cercasi ${wizardData.roleName} per ${locationText}`,
          officialText: officialDoc,
          marketingText: marketingDoc,
          salaryRange: budgetText
        });
        
        setIsAnalyzing(false);
        setStep(2);
    }, 2000);
  };

  const handleSaveAndPublish = () => {
      const newJob: Job = {
          id: Date.now(),
          title_translated: generatedContent.marketingTitle,
          title_official: generatedContent.officialTitle,
          organization: "Fondazione Arezzo In Tour", // Simulated org
          location: wizardData.location,
          type: wizardData.contractType,
          salary_range: wizardData.budget,
          tags: [wizardData.area, "Nuovo"],
          posted_ago: "Appena pubblicato",
          destinova_tip: "Posizione creata tramite AI Assistant.",
          is_hot: true,
          status: 'published',
          created_at: new Date().toLocaleDateString()
      };
      
      onSaveJob(newJob);
      setStep(3);
  };

  const handleEditOfficial = () => {
    if(officialTextRef.current) {
        officialTextRef.current.focus();
    }
  };

  const resetFlow = () => {
    setMode('select');
    setStep(1);
    setUploadedFile(null);
    setWizardData({ 
        roleName: '', seniority: 'junior', area: 'marketing', keywords: '', budget: '',
        location: '', contractType: 'determinato', deadline: '', requirements: ''
    });
  };

  // LIMIT CHECK LOGIC
  const limitReached = userProfile?.subscription_tier === 'free' && (userProfile?.usage_stats?.jobs_posted_month || 0) >= 1;

  // VIEW: SELECTION SCREEN
  if (mode === 'select') {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16">
        {/* Limit Banner */}
        {userProfile && (
            <div className={`max-w-4xl mx-auto mb-8 p-4 rounded-xl border flex items-center gap-3 ${limitReached ? 'bg-orange-50 border-orange-200 text-orange-800' : 'bg-green-50 border-green-200 text-green-800'}`}>
                {limitReached ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
                <div className="flex-1">
                    <p className="font-bold text-sm">
                        {limitReached ? 'Limite Pubblicazioni Raggiunto (1/1)' : '1 Bando Gratuito Disponibile'}
                    </p>
                    <p className="text-xs opacity-80">
                        {limitReached ? 'Puoi creare il bando in bozza, ma sarà necessario un upgrade per pubblicarlo.' : 'Il tuo piano Free include 1 pubblicazione al mese.'}
                    </p>
                </div>
            </div>
        )}

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-primary mb-3">Nuova Posizione</h2>
          <p className="text-slate-500 text-lg">Come vuoi creare il tuo annuncio oggi?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Card 1: Upload */}
          <div 
            onClick={() => setMode('upload')}
            className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-brand-accent hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <UploadCloud className="w-24 h-24 text-brand-accent" />
            </div>
            <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <UploadCloud className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-brand-primary mb-2">Carica Bando Esistente</h3>
            <p className="text-slate-500 leading-relaxed">
              Carica il PDF/DOC. <strong>L'AI estrarrà i dati automaticamente</strong> e compilerà il wizard per te.
            </p>
          </div>

          {/* Card 2: AI Wizard */}
          <div 
            onClick={() => setMode('wizard')}
            className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-brand-accent hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles className="w-24 h-24 text-brand-accent" />
            </div>
            <div className="bg-teal-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-colors">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-brand-primary mb-2">Crea con Assistente AI</h3>
            <p className="text-slate-500 leading-relaxed">
              Parti da zero. Rispondi alle domande e genereremo noi i testi legali e di marketing.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // VIEW: ANALYSIS LOADER
  if (isAnalyzing) {
     return (
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
            <div className="relative mb-8 inline-block">
                <div className="absolute inset-0 bg-brand-accent/20 rounded-full animate-ping"></div>
                <div className="bg-white p-6 rounded-full border border-brand-accent relative z-10 shadow-lg">
                    <Sparkles className="w-10 h-10 text-brand-accent" />
                </div>
            </div>
            <h3 className="text-2xl font-bold text-brand-primary mb-3">
                {mode === 'upload' ? 'Analisi Documento & Autofill...' : 'Generazione Documenti in corso...'}
            </h3>
            <p className="text-slate-500 max-w-md mx-auto">
                {mode === 'upload' ? 'Estrazione dati dal file...' : 'Redazione automatica bandi...'}
            </p>
        </div>
     );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      
      {/* Header with Back Button */}
      <div className="mb-8 flex items-center gap-4">
        <button onClick={resetFlow} className="text-slate-400 hover:text-brand-primary flex items-center gap-1 text-sm font-medium">
            <ArrowRight className="w-4 h-4 rotate-180" /> Indietro
        </button>
        <div className="h-4 w-px bg-slate-300"></div>
        <span className="text-slate-500 text-sm">
            {mode === 'upload' ? 'Upload Bando' : 'Creazione & Modifica'}
        </span>
      </div>

      {/* STEP 1: INPUTS */}
      {step === 1 && (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 p-8 md:p-12">
           
           {/* MODE: UPLOAD */}
           {mode === 'upload' && (
             <>
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-brand-primary">Carica il Documento</h2>
                </div>
                <div 
                  className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center transition-all cursor-pointer bg-white ${
                    isDragging ? 'border-brand-accent bg-brand-accent/5' : 'border-slate-300 hover:border-brand-accent hover:bg-slate-50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  <div className="bg-slate-100 p-4 rounded-full mb-4">
                    <UploadCloud className="w-8 h-8 text-brand-primary" />
                  </div>
                  <p className="text-lg font-medium text-brand-primary mb-1">Clicca o trascina qui il file</p>
                  <p className="text-slate-400 text-sm mb-6">PDF, DOCX (Max 10MB)</p>
                  <input 
                    id="file-upload" 
                    type="file" 
                    className="hidden" 
                    accept=".pdf,.doc,.docx" 
                    onChange={(e) => e.target.files?.[0] && handleFileSelection(e.target.files[0])}
                  />
                  <button className="px-6 py-2 bg-white border border-slate-300 rounded-lg text-slate-600 font-medium shadow-sm hover:text-brand-accent transition-colors">
                    Seleziona File
                  </button>
                </div>
             </>
           )}

           {/* MODE: WIZARD (Also used after upload) */}
           {mode === 'wizard' && (
               <>
                <div className="text-center mb-10">
                    <div className="inline-flex items-center gap-2 bg-teal-50 px-3 py-1 rounded-full text-brand-accent text-xs font-bold uppercase tracking-wide mb-3">
                        <Sparkles className="w-3 h-3" /> {uploadedFile ? 'Dati Estratti (Modificabili)' : 'Assistente AI'}
                    </div>
                    <h2 className="text-2xl font-bold text-brand-primary">Dettagli Posizione</h2>
                    <p className="text-slate-500 mt-2">
                        {uploadedFile 
                         ? 'Abbiamo pre-compilato i campi dal tuo file. Verifica e completa se necessario.' 
                         : 'Compila i dettagli chiave per generare un bando completo.'}
                    </p>
                </div>

                <div className="space-y-6">
                    {/* Row 1: Role & Area */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="relative">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Nome Ruolo *</label>
                            <input 
                                type="text" 
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 pr-10 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                                placeholder="es. Destination Manager"
                                value={wizardData.roleName}
                                onChange={(e) => setWizardData({...wizardData, roleName: e.target.value})}
                            />
                            <div className="absolute right-2 top-[34px]">
                                <VoiceInput onTranscript={text => setWizardData(prev => ({...prev, roleName: text}))} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Area Funzionale</label>
                            <select 
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                                value={wizardData.area}
                                onChange={(e) => setWizardData({...wizardData, area: e.target.value})}
                            >
                                <option value="marketing">Marketing & Promozione</option>
                                <option value="admin">Amministrazione & Gare</option>
                                <option value="tech">Digital & Dati</option>
                                <option value="governance">Direzione & Governance</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 2: Location & Contract */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         <div className="relative">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Luogo di Lavoro *</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input 
                                    type="text" 
                                    className="w-full border border-slate-300 rounded-xl pl-10 pr-10 py-3 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                                    placeholder="Città o Regione"
                                    value={wizardData.location}
                                    onChange={(e) => setWizardData({...wizardData, location: e.target.value})}
                                />
                                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                                    <VoiceInput onTranscript={text => setWizardData(prev => ({...prev, location: text}))} />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Tipo Contratto</label>
                            <div className="relative">
                                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <select 
                                    className="w-full border border-slate-300 rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                                    value={wizardData.contractType}
                                    onChange={(e) => setWizardData({...wizardData, contractType: e.target.value})}
                                >
                                    <option value="determinato">Tempo Determinato</option>
                                    <option value="indeterminato">Tempo Indeterminato</option>
                                    <option value="piva">Incarico P.IVA</option>
                                    <option value="stage">Stage / Tirocinio</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Scadenza Bando</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input 
                                    type="date"
                                    className="w-full border border-slate-300 rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                                    value={wizardData.deadline}
                                    onChange={(e) => setWizardData({...wizardData, deadline: e.target.value})}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Row 3: Budget & Seniority */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="relative">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Budget Annuale (RAL / Compenso)</label>
                            <div className="relative">
                                <Banknote className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input 
                                    type="text" 
                                    className="w-full border border-slate-300 rounded-xl pl-12 py-3 pr-10 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                                    placeholder="Es. 35.000€"
                                    value={wizardData.budget}
                                    onChange={(e) => setWizardData({...wizardData, budget: e.target.value})}
                                />
                                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                                    <VoiceInput onTranscript={text => setWizardData(prev => ({...prev, budget: text}))} />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Seniority Richiesta</label>
                            <select 
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                                value={wizardData.seniority}
                                onChange={(e) => setWizardData({...wizardData, seniority: e.target.value})}
                            >
                                <option value="junior">Junior (0-2 anni)</option>
                                <option value="mid">Mid-Level (3-5 anni)</option>
                                <option value="senior">Senior / Dirigente</option>
                            </select>
                        </div>
                    </div>

                    <div className="relative">
                        <label className="block text-sm font-bold text-slate-700 mb-2">Responsabilità e Parole Chiave (Opzionale)</label>
                        <textarea 
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 pr-10 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                            rows={3}
                            placeholder="Es. Gestione fondi PNRR, Coordinamento social media, Rendicontazione..."
                            value={wizardData.keywords}
                            onChange={(e) => setWizardData({...wizardData, keywords: e.target.value})}
                        />
                        <div className="absolute right-2 top-[34px]">
                           <VoiceInput onTranscript={text => setWizardData(prev => ({...prev, keywords: prev.keywords + ' ' + text}))} />
                        </div>
                    </div>

                     <div className="relative">
                        <label className="block text-sm font-bold text-slate-700 mb-2">Requisiti Specifici (Titoli Studio/Lingue)</label>
                         <div className="relative">
                            <ListChecks className="absolute left-4 top-3 w-5 h-5 text-slate-400" />
                            <textarea 
                                className="w-full border border-slate-300 rounded-xl pl-12 px-4 py-3 pr-10 focus:ring-2 focus:ring-brand-accent outline-none bg-white text-slate-900"
                                rows={2}
                                placeholder="Es. Laurea in Economia, Inglese C1..."
                                value={wizardData.requirements}
                                onChange={(e) => setWizardData({...wizardData, requirements: e.target.value})}
                            />
                         </div>
                        <div className="absolute right-2 top-[34px]">
                           <VoiceInput onTranscript={text => setWizardData(prev => ({...prev, requirements: prev.requirements + ' ' + text}))} />
                        </div>
                    </div>

                    <button 
                        onClick={generateDocuments}
                        disabled={!wizardData.roleName || !wizardData.location}
                        className="w-full bg-brand-primary disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 mt-4"
                    >
                        <Sparkles className="w-5 h-5" /> Genera Bando e Annuncio
                    </button>
                </div>
               </>
           )}
        </div>
      )}

      {/* STEP 2: REVIEW & EXPORT */}
      {step === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <div className="lg:col-span-12 flex justify-between items-center bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                        <h2 className="font-bold text-brand-primary text-lg">Documenti Generati</h2>
                        <p className="text-sm text-slate-500">Rivedi il testo burocratico e quello promozionale prima di procedere.</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={handleEditOfficial}
                        className="hidden md:flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-brand-primary border border-slate-300 rounded-lg bg-white transition-colors"
                    >
                        <PenTool className="w-4 h-4" /> Modifica Testo
                    </button>
                </div>
            </div>

            {/* Left Column: Official Document */}
            <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-slate-400" />
                        Testo Amministrativo (Bando Ufficiale)
                    </h3>
                </div>
                
                <div className="bg-white border border-slate-300 rounded-xl shadow-sm overflow-hidden flex flex-col h-[600px]">
                    <div className="bg-slate-50 border-b border-slate-200 p-3 flex justify-between items-center">
                        <span className="text-xs font-mono text-slate-500">bando_ufficiale.txt</span>
                        <button 
                            onClick={() => handleDownload('bando_ufficiale.txt', generatedContent.officialText)}
                            className="text-brand-accent text-xs font-bold hover:underline flex items-center gap-1"
                        >
                            <Download className="w-3 h-3" /> Scarica
                        </button>
                    </div>
                    <textarea 
                        ref={officialTextRef}
                        className="flex-1 p-6 font-mono text-sm text-slate-700 leading-relaxed outline-none resize-none bg-white focus:bg-yellow-50/20 transition-colors"
                        value={generatedContent.officialText}
                        onChange={(e) => setGeneratedContent({...generatedContent, officialText: e.target.value})}
                    />
                </div>
            </div>

            {/* Right Column: Destinova Card */}
            <div className="lg:col-span-5 space-y-4">
                 <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <LayoutTemplate className="w-5 h-5 text-brand-accent" />
                        Anteprima Job Wall
                    </h3>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-4">
                        <div className="flex justify-between items-start mb-2">
                             <div className="w-8 h-8 rounded bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-400">D</div>
                             <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded">NEW</span>
                        </div>
                        <h4 className="font-bold text-brand-primary text-lg mb-1">{generatedContent.marketingTitle}</h4>
                        <p className="text-xs text-slate-400 font-mono mb-3">{generatedContent.officialTitle.substring(0, 40)}...</p>
                        <div className="flex gap-2 mb-3">
                            <span className="text-[10px] bg-slate-100 px-2 py-1 rounded text-slate-600">{wizardData.area}</span>
                            <span className="text-[10px] bg-slate-100 px-2 py-1 rounded text-slate-600">{wizardData.contractType}</span>
                        </div>
                        <div className="border-t border-slate-100 pt-3 mt-3">
                            <p className="text-xs text-slate-600 line-clamp-3 whitespace-pre-wrap">{generatedContent.marketingText}</p>
                        </div>
                    </div>
                </div>

                <button 
                  onClick={handleSaveAndPublish}
                  className="w-full bg-brand-primary text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20"
                >
                  <Save className="w-5 h-5" />
                  Salva nell'Area Personale
                </button>
            </div>
        </div>
      )}

      {/* STEP 3: SUCCESS */}
      {step === 3 && (
        <div className="max-w-xl mx-auto text-center py-12">
           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
           </div>
           <h2 className="text-3xl font-bold text-brand-primary mb-4">Posizione Salvata!</h2>
           <p className="text-slate-500 mb-8 text-lg">
             La posizione <strong>{generatedContent.marketingTitle}</strong> è ora disponibile nella tua dashboard.
           </p>
           <div className="flex justify-center gap-4">
              <button 
                onClick={() => window.location.reload()} 
                className="px-6 py-3 bg-brand-primary text-white font-bold rounded-xl hover:bg-slate-800 transition-colors"
              >
                Torna alla Home
              </button>
              <button 
                onClick={resetFlow}
                className="px-6 py-3 bg-white border border-slate-200 text-brand-primary font-medium rounded-xl hover:bg-slate-50 transition-colors"
              >
                Crea nuovo annuncio
              </button>
           </div>
        </div>
      )}

    </div>
  );
};

export default JobSubmission;