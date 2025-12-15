import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WorkshopCard } from './components/WorkshopCard';
import { AdminDashboard } from './components/AdminDashboard';
import { WorkshopDetail } from './components/WorkshopDetail';
import { WorkshopService } from './services/workshopService';
import { PageView, TargetGroup, Workshop } from './types';
import { ArrowRight, Star, Heart, Zap, Shapes, GraduationCap, Info, Loader2 } from 'lucide-react';
import { WORKSHOPS as DEFAULT_WORKSHOPS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('HOME');
  const [selectedFilter, setSelectedFilter] = useState<TargetGroup | 'ALL'>('ALL');
  
  const [allWorkshops, setAllWorkshops] = useState<Workshop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedWorkshopId, setSelectedWorkshopId] = useState<string | null>(null);
  
  const BOOKING_URL = 'https://outlook.office.com/book/LegoEducationStudio@richtpuntzottegem.be/';
  
  // State for the animated headline word
  const [wordIndex, setWordIndex] = useState(0);

  const rotatingWords = [
    { text: "de toekomst", color: "from-[#d6af00] to-yellow-500", underline: "text-yellow-300" },
    { text: "teamwork", color: "from-vco-blue to-cyan-600", underline: "text-cyan-300" },     
    { text: "creativiteit", color: "from-kiempunt-pink to-pink-500", underline: "text-pink-300" },  
    { text: "oplossingen", color: "from-olc-green to-lime-600", underline: "text-lime-300" }, 
    { text: "verbinding", color: "from-provincial-orange to-orange-600", underline: "text-orange-300" }  
  ];

  // Load workshops from Firebase on mount
  useEffect(() => {
    const fetchWorkshops = async () => {
      setIsLoading(true);
      const data = await WorkshopService.getAll();
      // If DB is empty (first run), maybe show defaults or just empty
      if (data.length === 0) {
        // Optional: you could seed the DB here, but let's just use constants for display if DB fails/empty
        // setAllWorkshops(DEFAULT_WORKSHOPS); 
        setAllWorkshops([]);
      } else {
        setAllWorkshops(data);
      }
      setIsLoading(false);
    };

    fetchWorkshops();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const currentWord = rotatingWords[wordIndex];

  // Function to refresh workshops when they change in Admin
  const handleWorkshopUpdate = async () => {
    const data = await WorkshopService.getAll();
    setAllWorkshops(data);
  };

  const filteredWorkshops = selectedFilter === 'ALL'
    ? allWorkshops
    : allWorkshops.filter(w => w.targetGroups.includes(selectedFilter));

  const navigateTo = (page: PageView) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(page);
    if (page !== 'WORKSHOP_DETAIL') {
        setSelectedWorkshopId(null);
    }
  };

  const openWorkshopDetail = (id: string) => {
      setSelectedWorkshopId(id);
      navigateTo('WORKSHOP_DETAIL');
  };

  const getColor = (index: number) => {
      const colors = ['pink', 'blue', 'green', 'orange'] as const;
      return colors[index % colors.length];
  }

  if (isLoading) {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
              <Loader2 className="w-12 h-12 text-[#d6af00] animate-spin mb-4" />
              <p className="text-slate-500 font-bold font-display">Studio wordt geladen...</p>
          </div>
      )
  }

  const renderHome = () => (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-10 pb-20 lg:pt-20 lg:pb-28">
         <div className="absolute inset-0 bg-lego-pattern opacity-40 pointer-events-none"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
                <div className="inline-flex items-center bg-[#F3F4F6] border border-[#d6af00] text-provincial-orange text-sm font-bold px-4 py-1.5 rounded-full mb-8 shadow-sm transform rotate-[-2deg]">
                    <Star className="w-4 h-4 mr-2 fill-current" />
                    Voor alle lagere scholen!
                </div>
                
                <h1 className="font-display text-5xl md:text-7xl font-bold text-[#555555] mb-8 leading-tight flex flex-col items-center justify-center">
                    <div className="w-full flex flex-wrap items-center justify-center gap-x-3 md:gap-x-4 transition-all duration-300">
                        <span className="whitespace-nowrap">Bouw aan</span>
                        <span className="inline-block">
                            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentWord.color} relative inline-block transition-all duration-500`}>
                                {currentWord.text}
                                <svg className={`absolute w-full h-3 -bottom-1 left-0 ${currentWord.underline} opacity-50 transition-colors duration-500`} viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                                </svg>
                            </span>
                        </span>
                    </div>
                    <span className="mt-2 block">blokje per blokje.</span>
                </h1>
                
                <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Welkom in de LEDO Education Studio van Richtpunt. 
                    Wij maken techniek en wetenschap tastbaar. Van <strong>onderzoeken</strong> en <strong>ontwerpen</strong> tot verbindend leren.
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button 
                        onClick={() => navigateTo('WORKSHOPS')}
                        className="bg-[#d6af00] hover:bg-[#b59300] text-white text-lg px-8 py-4 rounded-xl font-bold font-display shadow-[0_4px_0_#947900] hover:shadow-[0_2px_0_#947900] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px] transition-all flex items-center justify-center"
                    >
                        Ontdek Workshops <Shapes className="ml-2 h-5 w-5" />
                    </button>
                    <button 
                         onClick={() => navigateTo('CONTACT')}
                         className="bg-white hover:bg-slate-50 text-slate-700 text-lg px-8 py-4 rounded-xl font-bold font-display border-2 border-slate-200 shadow-sm hover:border-slate-300 transition-colors"
                    >
                        Contacteer Ons
                    </button>
                </div>
            </div>
         </div>
      </section>

      {/* Playful Features */}
      <section className="py-20 bg-gray-50 relative border-y-4 border-dashed border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { icon: Zap, color: 'text-richtpunt-yellow', bg: 'bg-yellow-100', title: "Actie & Fun", desc: "Geen saaie theorie, maar direct aan de slag met LEGO." },
                    { icon: Shapes, color: 'text-kiempunt-pink', bg: 'bg-pink-100', title: "Creatief Denken", desc: "Leerlingen lossen problemen op door te bouwen." },
                    { icon: GraduationCap, color: 'text-vco-blue', bg: 'bg-cyan-100', title: "Voor Leerkrachten", desc: "Volg eerst zelf een opleiding voor je met de klas komt." }
                ].map((feature, i) => (
                    <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border-2 border-white hover:border-slate-200 transition-colors">
                        <div className={`w-16 h-16 ${feature.bg} ${feature.color} rounded-2xl flex items-center justify-center mb-6 rotate-3`}>
                            <feature.icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-display font-bold text-[#555555] mb-3">{feature.title}</h3>
                        <p className="text-slate-600 font-medium">{feature.desc}</p>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* Featured Workshops */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                <div>
                    <span className="text-provincial-orange font-bold tracking-wide uppercase text-sm mb-2 block">Onze favorieten</span>
                    <h2 className="text-4xl font-display font-bold text-[#555555]">Populaire Bouwprojecten</h2>
                </div>
                <button 
                    onClick={() => navigateTo('WORKSHOPS')}
                    className="text-slate-500 font-bold hover:text-[#d6af00] flex items-center transition-colors group"
                >
                    Bekijk alle workshops <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
                {allWorkshops.length > 0 ? (
                    allWorkshops.filter(w => !w.title.includes('Opleiding')).slice(0, 3).map((w, idx) => (
                        <WorkshopCard key={w.id} workshop={w} onClick={() => openWorkshopDetail(w.id)} colorTheme={getColor(idx)} />
                    ))
                ) : (
                    <p className="text-slate-500 italic">Geen workshops gevonden.</p>
                )}
            </div>
        </div>
      </section>
    </div>
  );

  const renderWorkshops = () => (
    <div className="animate-fade-in pb-20 bg-slate-50 min-h-screen">
      <div className="bg-[#d6af00] py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-lego-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Kies je Avontuur</h1>
          <p className="text-xl text-yellow-50 font-medium max-w-2xl">
            Van startende bouwers tot ervaren ingenieurs.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        
        <div className="bg-white border-l-8 border-vco-blue rounded-r-2xl shadow-md p-6 mb-8 flex items-start animate-fade-in-up">
            <div className="bg-cyan-100 p-2 rounded-full mr-4 flex-shrink-0">
                <Info className="w-6 h-6 text-vco-blue" />
            </div>
            <div>
                <h3 className="text-lg font-bold text-[#555555] mb-1">Belangrijk voor leerkrachten</h3>
                <p className="text-slate-600">
                    Wij vinden een goede voorbereiding essentieel. Daarom vragen we dat je als leerkracht 
                    <span className="font-bold text-vco-blue"> eerst zelf de opleiding bij ons volgt</span> voordat je een workshop boekt voor je leerlingen.
                </p>
            </div>
        </div>

        <div className="bg-white p-2 rounded-2xl shadow-lg inline-flex flex-wrap gap-2 mb-12">
            <button
                onClick={() => setSelectedFilter('ALL')}
                className={`px-6 py-3 rounded-xl font-bold font-display text-sm transition-all ${
                    selectedFilter === 'ALL' 
                    ? 'bg-[#555555] text-white shadow-md' 
                    : 'bg-transparent text-slate-500 hover:bg-slate-50'
                }`}
            >
                Allemaal
            </button>
            {Object.values(TargetGroup).map((group) => {
                 if (group === TargetGroup.KLEUTER) return null; 

                 let activeClass = '';
                 let inactiveClass = '';

                 switch (group) {
                    case TargetGroup.GRAAD_1:
                        activeClass = 'bg-kiempunt-pink text-white shadow-md';
                        inactiveClass = 'text-kiempunt-pink hover:bg-pink-50';
                        break;
                    case TargetGroup.GRAAD_2:
                        activeClass = 'bg-olc-green text-white shadow-md';
                        inactiveClass = 'text-olc-green hover:bg-lime-50';
                        break;
                    case TargetGroup.GRAAD_3:
                        activeClass = 'bg-provincial-orange text-white shadow-md';
                        inactiveClass = 'text-provincial-orange hover:bg-orange-50';
                        break;
                    case TargetGroup.LEERKRACHTEN:
                        activeClass = 'bg-vco-blue text-white shadow-md';
                        inactiveClass = 'text-vco-blue hover:bg-cyan-50';
                        break;
                    default:
                        activeClass = 'bg-[#555555] text-white';
                        inactiveClass = 'text-slate-500';
                 }
                 
                 return (
                <button
                    key={group}
                    onClick={() => setSelectedFilter(group)}
                    className={`px-6 py-3 rounded-xl font-bold font-display text-sm transition-all ${
                        selectedFilter === group ? activeClass : `bg-transparent ${inactiveClass}`
                    }`}
                >
                    {group}
                </button>
            )})}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWorkshops.map((w, idx) => (
                <WorkshopCard key={w.id} workshop={w} onClick={() => openWorkshopDetail(w.id)} colorTheme={getColor(idx)} />
            ))}
        </div>
        
        {filteredWorkshops.length === 0 && (
            <div className="text-center py-20">
                <h3 className="text-xl font-bold text-slate-700">Geen workshops gevonden</h3>
                <p className="text-slate-500">Probeer een andere filter.</p>
            </div>
        )}
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="animate-fade-in pb-20 bg-white">
       <div className="bg-slate-900 py-16 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-kiempunt-pink via-olc-green to-vco-blue"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Kom Bouwen!</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Heb je een vraag? Neem gerust contact op.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-slate-100">
                <h2 className="text-2xl font-display font-bold text-[#555555] mb-6">Contactformulier</h2>
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Naam School</label>
                        <input type="text" className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-kiempunt-pink focus:outline-none transition-colors text-[#555555] font-medium placeholder:text-slate-400" placeholder="Basisschool De Toekomst" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Contactpersoon</label>
                            <input type="text" className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-kiempunt-pink focus:outline-none transition-colors text-[#555555] font-medium placeholder:text-slate-400" placeholder="Juf An" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                            <input type="email" className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-kiempunt-pink focus:outline-none transition-colors text-[#555555] font-medium placeholder:text-slate-400" placeholder="an@school.be" />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Jouw Vraag</label>
                        <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-kiempunt-pink focus:outline-none transition-colors text-[#555555] font-medium placeholder:text-slate-400" placeholder="Stel hier je vraag..."></textarea>
                    </div>
                    <button type="button" className="w-full bg-[#d6af00] hover:bg-[#b59300] text-white text-lg font-bold font-display py-4 px-6 rounded-xl shadow-[0_4px_0_#947900] hover:translate-y-[2px] hover:shadow-[0_2px_0_#947900] active:translate-y-[4px] active:shadow-none transition-all">
                        Verstuur Vraag
                    </button>
                </form>
            </div>

            <div className="space-y-8">
                 <div className="bg-yellow-50 p-8 rounded-3xl border-2 border-yellow-100 relative overflow-hidden">
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-yellow-200 rounded-full opacity-50"></div>
                    <h3 className="text-xl font-display font-bold text-[#d6af00] mb-4 relative z-10">Praktisch</h3>
                    <ul className="space-y-4 relative z-10">
                        {[
                            "Workshops in onze studio of op school",
                            "Duur: 2.5 uur tot een halve dag",
                            "Verplichte vooropleiding voor leerkrachten",
                            "Wij voorzien alle LEGO & Laptops",
                            "Prijzen op maat van de groep"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start text-slate-700 font-medium">
                                <div className="w-2 h-2 rounded-full bg-[#d6af00] mr-3 mt-2 flex-shrink-0"></div>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className="bg-[#555555] text-white p-8 rounded-3xl relative overflow-hidden">
                     <div className="relative z-10">
                        <h3 className="text-xl font-display font-bold mb-4">Kom langs!</h3>
                        <p className="text-slate-300 mb-6 font-medium">
                            LEDO Education Studio<br/>
                            <span className="text-[#d6af00]">Richtpunt Campus</span><br/>
                            Centrumlaan 1<br/>
                            9400 Ninove
                        </p>
                        <div className="w-full h-48 bg-slate-700 rounded-2xl flex items-center justify-center text-slate-400 font-bold border-2 border-slate-600 border-dashed">
                           KAART
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header currentPage={currentPage} onNavigate={navigateTo} />
      
      <main className="flex-grow">
        {currentPage === 'HOME' && renderHome()}
        {currentPage === 'WORKSHOPS' && renderWorkshops()}
        {currentPage === 'WORKSHOP_DETAIL' && selectedWorkshopId && allWorkshops.find(w => w.id === selectedWorkshopId) && (
            <WorkshopDetail 
                workshop={allWorkshops.find(w => w.id === selectedWorkshopId)!} 
                onBack={() => navigateTo('WORKSHOPS')}
                onContact={() => window.open(BOOKING_URL, '_blank')}
            />
        )}
        {currentPage === 'CONTACT' && renderContact()}
        {currentPage === 'ADMIN' && <AdminDashboard workshops={allWorkshops} onUpdate={handleWorkshopUpdate} />}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;