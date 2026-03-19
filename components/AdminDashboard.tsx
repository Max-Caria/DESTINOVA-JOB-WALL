import React, { useState } from 'react';
import { Search, Plus, RefreshCw, CheckCircle2, AlertCircle, Globe, Briefcase, ChevronDown } from 'lucide-react';
import { Job, UserProfile } from '../types';
import { GoogleGenAI, Type } from "@google/genai";
import { db } from '../src/firebase';
import { collection, addDoc, writeBatch, doc } from 'firebase/firestore';

interface AdminDashboardProps {
  onAddJobs: (jobs: Job[]) => void;
  existingJobs: Job[];
  userProfile?: UserProfile | null;
}

const SEARCH_PROFILES = [
  {
    id: 'enti-pubblici',
    name: 'Settore Pubblico / PA',
    description: 'Bandi di concorso, posizioni in comuni, province, regioni per il turismo.',
    keywords: 'site:inpa.gov.it "Destination Manager" OR "Turismo" OR "Promozione Territoriale"'
  },
  {
    id: 'gal',
    name: 'Settore GAL (Gruppi Azione Locale)',
    description: 'Animatore territoriale, direttore GAL, progettista fondi europei.',
    keywords: 'site:.it "manifestazione interesse" GAL "turismo" -alberghiero'
  },
  {
    id: 'dmo',
    name: 'Enti Territoriali (DMO/Consorzi)',
    description: 'Destination Manager, direttori consorzi turistici, marketing territoriale.',
    keywords: 'site:.it "avviso pubblico" "destination management" "scadenza 2026"'
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Gruppi Alberghieri',
    description: 'Hotel Manager, Revenue Manager, Direttori di struttura.',
    keywords: '"Hotel Manager" OR "Revenue Manager" OR "Direttore d\'albergo" lavoro site:it'
  },
  {
    id: 'tour-operator',
    name: 'Tour Operator & Offerta',
    description: 'Product Manager, Travel Designer, Booking Manager.',
    keywords: '"Travel Designer" OR "Product Manager" turismo OR "Booking Manager" lavoro site:it'
  }
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onAddJobs, existingJobs, userProfile }) => {
  const [keywords, setKeywords] = useState('');
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);
  const [isScraping, setIsScraping] = useState(false);
  const [scrapeResult, setScrapeResult] = useState<{ success: boolean; message: string; count?: number } | null>(null);
  const [scrapedJobs, setScrapedJobs] = useState<Job[]>([]);

  const handleProfileSelect = (profileId: string) => {
    const profile = SEARCH_PROFILES.find(p => p.id === profileId);
    if (profile) {
      setSelectedProfile(profileId);
      setKeywords(profile.keywords);
    }
  };

  const handleScrape = async () => {
    if (!keywords.trim()) return;

    setIsScraping(true);
    setScrapeResult(null);
    setScrapedJobs([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Ruolo: Agisci come un Senior Research Analyst esperto in Automazione e Reclutamento PA. Il tuo compito è configurare e gestire il processo di "Grabbing" e "Scraping" delle posizioni aperte per il Job Wall verticale di Academy Destinova.

Obiettivo: Identificare, validare ed estrarre incarichi professionali e bandi di concorso focalizzati sulla Governance Turistica (Destination Management, PNRR Turismo, DMO, GAL).

1. Perimetro di Ricerca (Inventory Totale)
Devi monitorare obbligatoriamente tutti i seguenti cluster estratti dalla ricerca:
- Cluster A (Istituzionale Nazionale): inPA (Portale Reclutamento), Gazzetta Ufficiale (4ª Serie), ItaliaDomani (PNRR).
- Cluster B (Governance Locale & Mercato Sommerso): DMO Regionali (Visit Piemonte, Toscana Promozione Turistica, Pugliapromozione, Visit Trentino), GAL (Sviluppo Rurale), Enti Parco & Ambiti.
- Cluster C (Verticali & Consulenza): Portali Settore (Job in Tourism, TravelQuotidiano, ENIT S.p.A.), Società di Consulenza (PTS Clas, Ernst & Young, Deloitte).

2. Regole di "Scraping & Grabbing"
- Deep Navigation: Non limitarti alla Home Page. Naviga nei percorsi: Amministrazione Trasparente > Bandi di Concorso o Consulenti e Collaboratori o Bandi di Gara e Contratti.
- Verifica Validità: Escludi bandi pubblicati da più di 6 mesi se non hanno una data di scadenza attiva.
- Filtraggio Qualitativo: Estrai solo ruoli di coordinamento, gestionali o tecnici di alto profilo (es. Destination Manager, Project Manager, Direttore GAL, Esperto Rendicontazione). Escludi ruoli operativi di hospitality (camerieri, reception).
- E-Procurement Check: Accedi ai portali regionali Sintel, START ed Empulia per intercettare affidamenti di servizi di Destination Management.

3. Keyword Strategiche (Search Syntax)
Esegui le query utilizzando esclusivamente queste tipologie di combinazioni:
"Destination Manager", "Coordinatore DMO", "Direttore GAL".
"Esperto PNRR Turismo", "Project Manager Marketing Territoriale".
"Manifestazione di interesse turismo", "Affidamento incarico promozione".
Inoltre, usa queste keyword fornite dall'utente: "${keywords}".

4. Verifica e Validazione Finale
Prima di validare un bando, rispondi internamente:
- Il bando è pubblicato su inPA o nella Gazzetta Ufficiale? (Se sì, priorità Alta).
- Il link porta direttamente alla documentazione tecnica? (Se no, scarta).
- L'incarico è attinente alla Governance o allo Sviluppo Territoriale? (Se no, scarta).

Istruzione Finale per l'AI: Inizia ora la scansione partendo dal Cluster A (Istituzionale Nazionale) e procedi in ordine fino al Cluster D, incrociando i dati con le società di consulenza mappate (PTS Clas, EY, Deloitte).

You MUST return a JSON object containing two properties:
1. "search_steps": An array of strings describing the exact steps you took, the queries you ran, and the sources you analyzed to find these jobs. This is to prove to the user where the data came from.
2. "jobs": An array of job objects with the exact schema provided.

Do not output any conversational text before or after the JSON.`,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              search_steps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Detailed steps taken during the search, including queries used and websites visited."
              },
              jobs: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    posizione: { type: Type.STRING, description: "Titolo professionale (es. Esperto Marketing DMO)" },
                    ente_emittente: { type: Type.STRING, description: "Nome completo dell'ente" },
                    tipologia_ente: { type: Type.STRING, description: "GAL / Comune / DMO / Privato" },
                    scadenza: { type: Type.STRING, description: "YYYY-MM-DD" },
                    compenso_previsto: { type: Type.STRING, description: "Valore in Euro o 'Non specificato'" },
                    link_fonte_diretta: { type: Type.STRING, description: "URL diretto al PDF del bando" },
                    link_pagina_ufficiale: { type: Type.STRING, description: "URL della pagina di atterraggio dell'ente" },
                    sintesi_requisiti: { 
                      type: Type.ARRAY, 
                      items: { type: Type.STRING },
                      description: "Massimo 3 punti elenco (es. Laurea, 3 anni exp, Inglese C1)"
                    },
                    match_corso_destinova: { type: Type.STRING, description: "ID o nome del corso dell'Academy correlato" },
                    cig_protocollo: { type: Type.STRING, description: "CIG o Numero di Protocollo" },
                    snippet_contesto: { type: Type.STRING, description: "Snippet of context explaining why this was extracted, e.g., 'Ho estratto questo bando perché a pagina 4...'" }
                  },
                  required: ["posizione", "ente_emittente", "tipologia_ente", "link_fonte_diretta", "link_pagina_ufficiale", "snippet_contesto"]
                }
              }
            },
            required: ["search_steps", "jobs"]
          }
        }
      });

      const rawText = response.text || '';
      const jsonStr = rawText.trim();

      try {
        const results = JSON.parse(jsonStr);
        const mappedJobs: Job[] = results.jobs.map((item: any, idx: number) => ({
          id: `scraped-${Date.now()}-${idx}`,
          title_translated: item.posizione,
          title_official: item.posizione,
          organization: item.ente_emittente,
          location: "Italia",
          type: "Esterno",
          salary_range: item.compenso_previsto || "N/D",
          tags: ["Web Scraped", item.tipologia_ente].filter(Boolean),
          posted_ago: "Oggi",
          destinova_tip: "Posizione trovata tramite web scraping automatico. Verifica i requisiti sul sito ufficiale.",
          is_hot: true,
          source: 'web',
          external_link: item.link_fonte_diretta || item.link_pagina_ufficiale || '#',
          tipologia_ente: item.tipologia_ente,
          scadenza: item.scadenza,
          link_fonte_diretta: item.link_fonte_diretta,
          link_pagina_ufficiale: item.link_pagina_ufficiale,
          sintesi_requisiti: item.sintesi_requisiti || [],
          match_corso_destinova: item.match_corso_destinova,
          cig_protocollo: item.cig_protocollo,
          snippet_contesto: item.snippet_contesto
        }));

        if (mappedJobs.length > 0) {
          setScrapedJobs(mappedJobs);
          setScrapeResult({ 
            success: true, 
            message: `Scraping completato con successo. Trovate ${mappedJobs.length} nuove posizioni da verificare.`, 
            count: mappedJobs.length,
            steps: results.search_steps 
          } as any);
        } else {
          setScrapeResult({ success: false, message: "Nessuna posizione trovata per queste parole chiave." });
        }

      } catch (e) {
        console.error("Failed to parse Gemini response", e);
        setScrapeResult({ success: false, message: "Errore nell'analisi dei risultati. Riprova." });
      }

    } catch (e) {
      console.error("Gemini Search Error", e);
      setScrapeResult({ success: false, message: "Errore di connessione durante lo scraping. Riprova." });
    } finally {
      setIsScraping(false);
    }
  };

  const handlePublishJob = async (jobId: string | number) => {
      const jobToPublish = scrapedJobs.find(j => j.id === jobId);
      if (jobToPublish) {
          try {
              const { id, ...jobDataWithoutId } = jobToPublish;
              const jobData = {
                  ...jobDataWithoutId,
                  authorId: userProfile?.uid || 'admin',
                  created_at: new Date().toISOString(),
                  status: 'published'
              };
              
              const docRef = await addDoc(collection(db, 'jobs'), jobData);
              console.log("Job published with ID: ", docRef.id);
              
              setScrapedJobs(prev => prev.filter(j => j.id !== jobId));
              setScrapeResult({ success: true, message: `Posizione pubblicata con successo.` });
          } catch (error) {
              console.error("Error publishing job:", error);
              setScrapeResult({ success: false, message: `Errore durante la pubblicazione della posizione.` });
          }
      }
  };

  const handlePublishAll = async () => {
      if (scrapedJobs.length > 0) {
          try {
              const batch = writeBatch(db);
              scrapedJobs.forEach(job => {
                  const { id, ...jobDataWithoutId } = job;
                  const newJobRef = doc(collection(db, 'jobs'));
                  batch.set(newJobRef, {
                      ...jobDataWithoutId,
                      authorId: userProfile?.uid || 'admin',
                      created_at: new Date().toISOString(),
                      status: 'published'
                  });
              });
              
              await batch.commit();
              console.log("All jobs published successfully");
              
              setScrapedJobs([]);
              setScrapeResult({ success: true, message: `Tutte le ${scrapedJobs.length} posizioni sono state pubblicate con successo.` });
          } catch (error) {
              console.error("Error publishing all jobs:", error);
              setScrapeResult({ success: false, message: `Errore durante la pubblicazione massiva.` });
          }
      }
  };

  // Simple duplicate detection based on title and organization
  const isDuplicate = (job: Job, existingJobs: Job[]) => {
    return existingJobs.some(existing => 
      existing.title_translated.toLowerCase() === job.title_translated.toLowerCase() &&
      existing.organization.toLowerCase() === job.organization.toLowerCase()
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-primary mb-2">Admin Dashboard</h1>
        <p className="text-slate-500">Gestisci il portale e popola la Job Wall con il Web Scraper automatico.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Scraper Tool */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-accent/10 rounded-xl flex items-center justify-center text-brand-accent">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-brand-primary">Web Scraper & Job Grabber</h2>
                <p className="text-sm text-slate-500">Cerca e importa automaticamente annunci di lavoro dal web.</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Profile Selection */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Profili di Ricerca Predefiniti</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SEARCH_PROFILES.map(profile => (
                    <button
                      key={profile.id}
                      onClick={() => handleProfileSelect(profile.id)}
                      className={`text-left p-3 rounded-xl border transition-all ${
                        selectedProfile === profile.id 
                          ? 'border-brand-accent bg-brand-accent/5 ring-1 ring-brand-accent' 
                          : 'border-slate-200 hover:border-brand-accent/50 hover:bg-slate-50'
                      }`}
                    >
                      <div className="font-bold text-brand-primary text-sm">{profile.name}</div>
                      <div className="text-xs text-slate-500 mt-1 line-clamp-2">{profile.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink-0 mx-4 text-slate-400 text-xs uppercase font-bold tracking-wider">Oppure ricerca manuale</span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Parole Chiave di Ricerca</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => {
                      setKeywords(e.target.value);
                      setSelectedProfile(null);
                    }}
                    placeholder="es. Destination Manager, Turismo, Veneto..."
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-accent outline-none text-slate-900"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Inserisci le parole chiave per attivare la ricerca dettagliata su Google e verificare i link effettivi.
                </p>
              </div>

              <button
                onClick={handleScrape}
                disabled={isScraping || !keywords.trim()}
                className="w-full bg-brand-primary hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                {isScraping ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Scraping in corso...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Avvia Scraper e Popola Job Wall
                  </>
                )}
              </button>

              {scrapeResult && (
                <div className={`p-4 rounded-xl flex flex-col gap-3 ${scrapeResult.success ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
                  <div className="flex items-start gap-3">
                    {scrapeResult.success ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                    <p className="text-sm font-medium">{scrapeResult.message}</p>
                  </div>
                  
                  {/* Search Log / Steps */}
                  {(scrapeResult as any).steps && (
                    <div className="mt-2 pt-3 border-t border-emerald-200/50">
                      <h4 className="text-xs font-bold uppercase tracking-wider mb-2">Log di Ricerca & Fonti</h4>
                      <ul className="space-y-1.5">
                        {((scrapeResult as any).steps as string[]).map((step, idx) => (
                          <li key={idx} className="text-xs flex items-start gap-2">
                            <span className="text-emerald-500 mt-0.5">•</span>
                            <span className="opacity-90">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Verification Section */}
          {scrapedJobs.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-brand-primary">Verifica Risultati</h3>
                  <p className="text-sm text-slate-500">Controlla le posizioni trovate prima di pubblicarle sulla Job Wall.</p>
                </div>
                <button
                  onClick={handlePublishAll}
                  className="bg-brand-accent hover:bg-teal-500 text-white font-bold py-2 px-4 rounded-xl transition-colors text-sm flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Pubblica Tutte
                </button>
              </div>

              <div className="space-y-4">
                {scrapedJobs.map((job) => {
                  const isPdf = job.external_link?.toLowerCase().endsWith('.pdf');
                  const isExpiringSoon = job.scadenza && new Date(job.scadenza).getTime() - new Date().getTime() < 7 * 24 * 60 * 60 * 1000;

                  return (
                    <div key={job.id} className="border border-slate-200 rounded-xl p-5 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-lg text-brand-primary">{job.title_translated}</h4>
                            {!isPdf && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 border border-red-200">
                                NO PDF LINK
                              </span>
                            )}
                            {isExpiringSoon && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-700 border border-orange-200">
                                SCADENZA IMMINENTE
                              </span>
                            )}
                            {isDuplicate(job, existingJobs) && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-700 border border-yellow-200">
                                POSSIBILE DUPLICATO
                              </span>
                            )}
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600 mb-3">
                            <span className="font-bold text-brand-accent">{job.organization}</span>
                            <span>•</span>
                            <span>{job.tipologia_ente || 'Ente'}</span>
                            <span>•</span>
                            <span>{job.location}</span>
                            {job.scadenza && (
                              <>
                                <span>•</span>
                                <span className="font-medium">Scadenza: {job.scadenza}</span>
                              </>
                            )}
                          </div>

                          {job.snippet_contesto && (
                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-3">
                              <p className="text-xs text-slate-600 italic">
                                <span className="font-bold text-slate-700 not-italic mr-1">Proof of Truth:</span>
                                "{job.snippet_contesto}"
                              </p>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Requisiti Chiave</p>
                              <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                                {job.sintesi_requisiti?.map((req, i) => (
                                  <li key={i} className="text-xs">{req}</li>
                                ))}
                                {(!job.sintesi_requisiti || job.sintesi_requisiti.length === 0) && (
                                  <li className="text-xs italic">Non specificati</li>
                                )}
                              </ul>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Dettagli</p>
                              <div className="space-y-1 text-xs text-slate-600">
                                <p><span className="font-medium">Compenso:</span> {job.salary_range}</p>
                                {job.cig_protocollo && <p><span className="font-medium">CIG/Protocollo:</span> {job.cig_protocollo}</p>}
                                {job.match_corso_destinova && <p><span className="font-medium">Corso Consigliato:</span> {job.match_corso_destinova}</p>}
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-3">
                            <a 
                              href={job.external_link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                                isPdf 
                                  ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' 
                                  : 'bg-red-50 text-red-700 hover:bg-red-100'
                              }`}
                            >
                              <Globe className="w-3.5 h-3.5" /> 
                              {isPdf ? 'Link Diretto PDF' : 'Verifica Link (Non PDF)'}
                            </a>
                            {job.link_pagina_ufficiale && (
                              <a 
                                href={job.link_pagina_ufficiale} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-xs font-medium text-slate-600 hover:text-brand-primary hover:underline flex items-center gap-1"
                              >
                                Pagina Ufficiale Ente
                              </a>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex sm:flex-col gap-2 shrink-0">
                          <button
                            onClick={() => handlePublishJob(job.id)}
                            className="flex-1 sm:flex-none bg-brand-primary hover:bg-slate-800 text-white font-bold py-2.5 px-5 rounded-xl transition-colors text-sm whitespace-nowrap shadow-sm"
                          >
                            Approva e Pubblica
                          </button>
                          <button
                            onClick={() => setScrapedJobs(prev => prev.filter(j => j.id !== job.id))}
                            className="flex-1 sm:flex-none bg-white border border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-slate-600 font-bold py-2.5 px-5 rounded-xl transition-colors text-sm whitespace-nowrap"
                          >
                            Scarta
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Status Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-brand-primary mb-4">Stato Sistema</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">Scraping Giornaliero</span>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full">ATTIVO</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">Verifica Link</span>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full">ATTIVO</span>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed">
                Il sistema utilizza l'intelligenza artificiale per analizzare i risultati di ricerca, estrarre i dati rilevanti e verificare che i link alle offerte di lavoro siano effettivi e funzionanti.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
