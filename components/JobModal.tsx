import React from 'react';
import { X, CheckCircle2, FileText, AlertCircle, Share2, Bookmark } from 'lucide-react';
import { Job } from '../types';

interface JobModalProps {
  job: Job;
  onClose: () => void;
}

const JobModal: React.FC<JobModalProps> = ({ job, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
                 <span className="px-2 py-1 bg-brand-accent/10 text-brand-accent text-xs font-bold rounded uppercase">
                    Job Detail
                 </span>
            </div>
            <div className="flex items-center gap-2">
                 <button className="p-2 text-slate-400 hover:text-brand-primary transition-colors">
                    <Share2 className="w-5 h-5" />
                 </button>
                 <button className="p-2 text-slate-400 hover:text-brand-primary transition-colors">
                    <Bookmark className="w-5 h-5" />
                 </button>
                <button 
                    onClick={onClose}
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-8">
            
            {/* Header Info */}
            <div>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-primary mb-2">
                    {job.title_translated}
                </h2>
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-slate-500 mb-6">
                    <span className="flex items-center gap-1 font-medium text-brand-accent">
                        <CheckCircle2 className="w-4 h-4" /> {job.organization}
                    </span>
                    <span className="hidden md:inline text-slate-300">•</span>
                    <span>{job.location}</span>
                    <span className="hidden md:inline text-slate-300">•</span>
                    <span>{job.type}</span>
                </div>

                {/* The "Translation" Block */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
                        <FileText className="w-4 h-4" /> Denominazione Ufficiale Bando
                    </h4>
                    <p className="text-slate-700 font-mono text-sm md:text-base">
                        "{job.title_official}"
                    </p>
                </div>
            </div>

            {/* Destinova Analysis */}
            <div>
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-px bg-slate-200 flex-1"></div>
                    <span className="text-brand-accent font-bold text-sm tracking-wider uppercase">Analisi Destinova</span>
                    <div className="h-px bg-slate-200 flex-1"></div>
                </div>

                <div className="bg-teal-50 border border-teal-100 rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-teal-100/50 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                    
                    <div className="relative z-10">
                        <h4 className="font-bold text-brand-primary mb-2 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-brand-accent" />
                            Il nostro consiglio
                        </h4>
                        <p className="text-slate-700 leading-relaxed">
                            {job.destinova_tip}
                        </p>
                        
                        <div className="mt-4 pt-4 border-t border-teal-100/50">
                            <h5 className="text-sm font-semibold text-brand-primary mb-2">Perché questa posizione è strategica?</h5>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2 text-sm text-slate-600">
                                    <div className="min-w-[6px] h-[6px] rounded-full bg-brand-accent mt-1.5"></div>
                                    Impatto diretto sulla governance locale.
                                </li>
                                <li className="flex items-start gap-2 text-sm text-slate-600">
                                    <div className="min-w-[6px] h-[6px] rounded-full bg-brand-accent mt-1.5"></div>
                                    Possibilità di gestire budget significativi ({job.tags.includes('PNRR') ? 'Fondi PNRR' : 'Fondi Regionali'}).
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Simulated Content */}
            <div className="space-y-4 text-slate-600 leading-relaxed">
                <h3 className="font-bold text-brand-primary text-lg">Descrizione Sintetica</h3>
                <p>
                    La risorsa selezionata sarà inserita all'interno dell'organico di <strong>{job.organization}</strong> e si occuperà di supportare le attività strategiche e operative. È richiesta una forte attitudine al problem solving e conoscenza delle dinamiche della Pubblica Amministrazione.
                </p>
                <h3 className="font-bold text-brand-primary text-lg">Requisiti Chiave</h3>
                <ul className="list-disc pl-5 space-y-1">
                    <li>Laurea magistrale in discipline economiche, turistiche o giuridiche.</li>
                    <li>Esperienza pregressa in ruoli analoghi (anche nel settore privato).</li>
                    <li>Conoscenza della lingua inglese (Livello B2/C1).</li>
                </ul>
            </div>

        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-white border-t border-slate-100 p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Stipendio Stimato</p>
                <p className="text-xl font-bold text-brand-primary">{job.salary_range}</p>
            </div>
            <div className="flex w-full sm:w-auto gap-3">
                 {job.external_link && job.external_link !== '#' ? (
                     <a 
                        href={job.external_link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-none px-8 py-3 rounded-xl bg-brand-primary text-white font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 text-center"
                     >
                        Vai all'offerta originale
                     </a>
                 ) : (
                     <>
                         <button className="flex-1 sm:flex-none px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors">
                            Scarica Bando PDF
                         </button>
                         <button className="flex-1 sm:flex-none px-8 py-3 rounded-xl bg-brand-primary text-white font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
                            Candidati Ora
                         </button>
                     </>
                 )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default JobModal;
