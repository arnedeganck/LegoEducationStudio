import React, { useState } from 'react';
import { Bot, Send, Loader2 } from 'lucide-react';
import { getWorkshopRecommendation } from '../services/geminiService';
import { Workshop } from '../types';

interface AISuggesterProps {
  workshops: Workshop[];
}

export const AISuggester: React.FC<AISuggesterProps> = ({ workshops }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);
    
    const result = await getWorkshopRecommendation(query, workshops);
    
    setResponse(result);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-slate-100 shadow-xl overflow-hidden relative">
      {/* Header bar styled like a lego plate */}
      <div className="bg-[#d6af00] p-6 flex items-center justify-center relative overflow-hidden">
         {/* Studs pattern overlay */}
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/circles.png')]"></div>
         
         <div className="bg-white p-3 rounded-2xl shadow-lg mr-4 rotate-3">
            <Bot className="h-8 w-8 text-[#d6af00]" />
         </div>
         <div className="text-white relative z-10">
             <h2 className="text-2xl font-display font-bold">Vraag het de Bouwmeester!</h2>
             <p className="text-yellow-100 text-sm opacity-90">Hulp nodig bij het kiezen?</p>
         </div>
      </div>

      <div className="p-8">
        <form onSubmit={handleAskAI} className="relative mb-6">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bijv: 'Ik zoek iets met robots voor het 5de leerjaar'"
            className="w-full py-4 pl-6 pr-14 bg-slate-50 border-2 border-slate-200 rounded-2xl text-[#555555] font-medium focus:outline-none focus:border-[#d6af00] focus:ring-0 transition-colors placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={isLoading || !query}
            className="absolute right-2 top-2 bottom-2 bg-kiempunt-pink hover:bg-pink-500 text-white rounded-xl w-12 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-[0_3px_0_#9d6b83] active:shadow-none active:translate-y-[3px]"
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          </button>
        </form>

        {response && (
          <div className="bg-pink-50 border-2 border-pink-100 rounded-2xl p-6 relative animate-fade-in">
            {/* Speech bubble triangle */}
            <div className="absolute -top-3 left-10 w-4 h-4 bg-pink-50 border-t-2 border-l-2 border-pink-100 transform rotate-45"></div>
            
            <h4 className="font-display font-bold text-kiempunt-pink mb-2 flex items-center">
                Advies:
            </h4>
            <p className="text-slate-700 leading-relaxed text-sm md:text-base">
              {response}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};