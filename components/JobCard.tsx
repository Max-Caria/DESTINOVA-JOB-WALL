import React, { useState } from 'react';
import { MapPin, Briefcase, Building2, Lightbulb, ChevronRight, Clock, Info, Globe, ExternalLink, Linkedin } from 'lucide-react';
import { Job } from '../types';

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  const [showTip, setShowTip] = useState(false);

  // Stop propagation to prevent card click when clicking the tip button
  const toggleTip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowTip(!showTip);
  };

  const isExternal = job.source && job.source !== 'destinova';

  return (
    <div 
      onClick={() => onClick(job)}
      className={`group bg-white rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full relative ${isExternal ? 'border-brand-accent/30' : 'border-slate-200'}`}
    >
      {/* Hot Badge */}
      {job.is_hot && !isExternal && (
        <div className="absolute top-0 right-0 bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-bl-xl border-l border-b border-orange-200 z-10">
          HOT 🔥
        </div>
      )}
      
      {/* External Badge */}
      {isExternal && (
        <div className="absolute top-0 right-0 bg-slate-100 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-slate-200 z-10 flex items-center gap-1">
           {job.source === 'linkedin' ? <Linkedin className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
           EXTERNAL
        </div>
      )}

      <div className="p-6 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
             <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg border ${isExternal ? 'bg-white border-brand-accent text-brand-accent' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
               {job.organization.charAt(0)}
             </div>
             <div>
                <h4 className="text-xs font-bold text-brand-primary uppercase tracking-wider line-clamp-1">{job.organization}</h4>
                <div className="flex items-center text-slate-400 text-xs gap-1 mt-0.5">
                    <Clock className="w-3 h-3" /> {job.posted_ago}
                </div>
             </div>
          </div>
        </div>

        {/* Titles Section: The Core "Translation" Logic */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-brand-primary group-hover:text-brand-accent transition-colors mb-1 line-clamp-2">
            {job.title_translated}
          </h3>
          {!isExternal && (
            <div className="flex items-start gap-1.5 p-2 bg-slate-50 rounded-md border border-slate-100">
                <Info className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-slate-500 font-mono leading-relaxed line-clamp-2">
                <span className="font-semibold text-slate-600">Bando Ufficiale:</span> {job.title_official}
                </p>
            </div>
          )}
          {isExternal && (
             <div className="flex items-center gap-1 text-xs text-slate-400 mt-2">
                <ExternalLink className="w-3 h-3" /> Trovato sul web
             </div>
          )}
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-600 mb-5">
           <div className="flex items-center gap-2">
             <MapPin className="w-4 h-4 text-brand-accent" />
             {job.location}
           </div>
           <div className="flex items-center gap-2">
             <Briefcase className="w-4 h-4 text-brand-accent" />
             {job.type}
           </div>
           <div className="flex items-center gap-2 col-span-2">
             <Building2 className="w-4 h-4 text-brand-accent" />
             <span className="font-semibold text-brand-primary">{job.salary_range}</span>
           </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {job.tags.map((tag, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer / Insight Section */}
      <div className={`border-t p-4 ${isExternal ? 'bg-white border-slate-100' : 'bg-slate-50/50 border-slate-100'}`}>
        {isExternal ? (
            <button className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-brand-primary font-bold text-xs rounded-lg border border-slate-200 transition-colors flex items-center justify-center gap-2">
                Vedi Fonte Originale <ExternalLink className="w-3 h-3" />
            </button>
        ) : (
            <>
                {showTip ? (
                <div className="bg-brand-accent/10 border border-brand-accent/20 rounded-lg p-3 animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-brand-accent flex items-center gap-1">
                            <Lightbulb className="w-3 h-3" /> DESTINOVA INSIGHT
                        </span>
                        <button onClick={toggleTip} className="text-xs text-slate-400 hover:text-slate-600">Chiudi</button>
                    </div>
                    <p className="text-xs text-brand-primary leading-relaxed">
                        {job.destinova_tip}
                    </p>
                </div>
                ) : (
                <div className="flex justify-between items-center">
                    <button 
                        onClick={toggleTip}
                        className="flex items-center gap-2 text-xs font-semibold text-brand-primary hover:text-brand-accent transition-colors"
                    >
                        <div className="bg-brand-primary text-white p-1 rounded-full">
                            <Lightbulb className="w-3 h-3" />
                        </div>
                        Sblocca Insight
                    </button>
                    <span className="text-brand-accent hover:translate-x-1 transition-transform">
                        <ChevronRight className="w-5 h-5" />
                    </span>
                </div>
                )}
            </>
        )}
      </div>
    </div>
  );
};

export default JobCard;