import React from 'react';
import { Workshop } from '../types';
import { Users, ArrowRight } from 'lucide-react';

interface WorkshopCardProps {
  workshop: Workshop;
  onClick: () => void;
  colorTheme?: 'pink' | 'green' | 'orange' | 'blue' | 'yellow';
}

export const WorkshopCard: React.FC<WorkshopCardProps> = ({ workshop, onClick, colorTheme = 'pink' }) => {
  
  const colors = {
    pink: { // Kiempunt Roos
      border: 'border-kiempunt-pink', 
      bg: 'bg-pink-50', 
      text: 'text-kiempunt-pink', 
      btnBg: 'bg-kiempunt-pink',
      btnText: 'text-white'
    },
    blue: { // VCO Blauw
      border: 'border-vco-blue', 
      bg: 'bg-cyan-50', 
      text: 'text-vco-blue', 
      btnBg: 'bg-vco-blue',
      btnText: 'text-white'
    },
    green: { // OLC Groen
      border: 'border-olc-green', 
      bg: 'bg-lime-50', 
      text: 'text-olc-green', 
      btnBg: 'bg-olc-green',
      btnText: 'text-white'
    },
    orange: { // Provinciaal Oranje (formerly replaced purple/grey)
      border: 'border-provincial-orange', 
      bg: 'bg-orange-50', 
      text: 'text-provincial-orange', 
      btnBg: 'bg-provincial-orange',
      btnText: 'text-white'
    },
    yellow: { 
      border: 'border-richtpunt-yellow', 
      bg: 'bg-yellow-50', 
      text: 'text-richtpunt-yellow', 
      btnBg: 'bg-richtpunt-yellow',
      btnText: 'text-white'
    },
  };

  // Fallback if an invalid theme is passed
  // @ts-ignore - allow legacy 'grey' string to map to orange if passed accidentally
  const theme = colors[colorTheme] || (colorTheme === 'grey' ? colors.orange : colors.pink);

  return (
    <div className={`bg-white rounded-2xl border-2 border-slate-100 ${theme.border} border-b-[6px] overflow-hidden flex flex-col h-full hover:-translate-y-1 transition-transform duration-300`}>
      <div className="relative h-56 overflow-hidden">
        <img
          src={workshop.image}
          alt={workshop.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white text-slate-900 px-3 py-1 rounded-lg text-xs font-bold font-display shadow-md border-b-2 border-slate-200">
          {workshop.duration}
        </div>
        
        {/* Decorative Studs */}
        <div className={`absolute bottom-0 left-0 w-full h-4 ${theme.bg} opacity-80`}></div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-3">
            {workshop.tags.slice(0, 3).map((tag, idx) => (
                <span key={tag} className={`text-[10px] uppercase font-bold tracking-wide ${idx % 2 === 0 ? 'text-slate-600 bg-slate-100' : `${theme.text} ${theme.bg}`} px-2 py-1 rounded-md`}>
                    {tag}
                </span>
            ))}
        </div>
        
        <h3 className="text-xl font-display font-bold text-[#555555] mb-3 leading-tight">
          {workshop.title}
        </h3>
        
        <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">
          {workshop.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center text-slate-500 text-xs font-semibold">
            <Users className="h-4 w-4 mr-1.5" />
            <span className="truncate max-w-[120px]">{workshop.targetGroups[0]}</span>
          </div>
          
          <button 
            onClick={onClick}
            className={`w-10 h-10 flex items-center justify-center rounded-full ${theme.btnBg} ${theme.btnText} hover:scale-110 transition-transform`}
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};