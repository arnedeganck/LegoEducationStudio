import React from 'react';
import { Workshop } from '../types';
import { ArrowLeft, Clock, Users, Tag, CheckCircle, Calendar, BookOpen, ExternalLink } from 'lucide-react';

interface WorkshopDetailProps {
  workshop: Workshop;
  onBack: () => void;
  onContact: () => void;
}

export const WorkshopDetail: React.FC<WorkshopDetailProps> = ({ workshop, onBack, onContact }) => {
  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20">
      {/* Hero Header */}
      <div className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden">
        <img 
          src={workshop.image} 
          alt={workshop.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent"></div>
        
        <div className="absolute top-6 left-6 z-20">
           <button 
             onClick={onBack}
             className="bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-slate-900 px-4 py-2 rounded-xl font-bold flex items-center transition-all"
           >
             <ArrowLeft className="mr-2 h-5 w-5" /> Terug
           </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white z-10">
           <div className="max-w-7xl mx-auto">
             <div className="flex flex-wrap gap-3 mb-4">
                {workshop.targetGroups.map(tg => (
                    <span key={tg} className="bg-[#d6af00] text-white px-3 py-1 rounded-lg text-sm font-bold font-display shadow-sm">
                        {tg}
                    </span>
                ))}
             </div>
             <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 leading-tight shadow-black drop-shadow-lg">
                {workshop.title}
             </h1>
             <div className="flex flex-wrap items-center gap-6 text-sm md:text-base font-medium">
                <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-[#d6af00]" />
                    {workshop.duration}
                </div>
                <div className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-[#d6af00]" />
                    Max 24 leerlingen
                </div>
             </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
         <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
               
               {/* Description */}
               <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-slate-100">
                  <h2 className="text-2xl font-display font-bold text-[#555555] mb-4">Over deze workshop</h2>
                  <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line">
                    {workshop.description}
                  </p>
                  
                  <div className="mt-6 flex flex-wrap gap-2">
                     {workshop.tags.map(tag => (
                        <span key={tag} className="flex items-center text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-sm">
                           <Tag className="w-3 h-3 mr-2" /> {tag}
                        </span>
                     ))}
                  </div>
               </div>

               {/* Program - Updated Blue -> Kiempunt Pink */}
               <div className="bg-pink-50 p-8 rounded-3xl border-2 border-pink-100">
                  <div className="flex items-center mb-4">
                     <div className="bg-pink-100 p-2 rounded-lg mr-3">
                        <Calendar className="w-6 h-6 text-kiempunt-pink" />
                     </div>
                     <h2 className="text-2xl font-display font-bold text-[#555555]">Verloop van de sessie</h2>
                  </div>
                  <div className="text-slate-700 leading-relaxed whitespace-pre-line">
                     {workshop.program || "Geen programma details beschikbaar."}
                  </div>
               </div>

            </div>

            {/* Sidebar */}
            <div className="space-y-8">
               
               {/* Objectives - Updated Green -> OLC Green */}
               <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-slate-100">
                  <div className="flex items-center mb-6">
                     <div className="bg-lime-100 p-2 rounded-lg mr-3">
                        <BookOpen className="w-6 h-6 text-olc-green" />
                     </div>
                     <h2 className="text-xl font-display font-bold text-[#555555]">Doelstellingen</h2>
                  </div>
                  
                  <ul className="space-y-3">
                     {(workshop.objectives && workshop.objectives.length > 0) ? (
                         workshop.objectives.map((obj, idx) => (
                            <li key={idx} className="flex items-start">
                                <CheckCircle className="w-5 h-5 text-olc-green mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-slate-600">{obj}</span>
                            </li>
                         ))
                     ) : (
                        <li className="text-slate-400 italic">Geen specifieke doelstellingen opgegeven.</li>
                     )}
                  </ul>
               </div>

               {/* CTA Card */}
               <div className="bg-[#555555] text-white p-8 rounded-3xl shadow-xl sticky top-28">
                  <h3 className="text-2xl font-display font-bold mb-2">Interesse?</h3>
                  <p className="text-slate-300 mb-6">Boek deze workshop direct online via onze planningstool.</p>
                  
                  <button 
                    onClick={onContact}
                    className="w-full bg-[#d6af00] hover:bg-[#b59300] text-white text-lg px-6 py-4 rounded-xl font-bold font-display shadow-[0_4px_0_#947900] hover:shadow-[0_2px_0_#947900] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px] transition-all flex items-center justify-center"
                  >
                    Nu Boeken <ExternalLink className="ml-2 w-5 h-5" />
                  </button>
               </div>

            </div>
         </div>
      </div>
    </div>
  );
};