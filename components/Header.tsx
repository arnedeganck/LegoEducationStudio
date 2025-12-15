import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageView } from '../types';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const BOOKING_URL = 'https://outlook.office.com/book/LegoEducationStudio@richtpuntzottegem.be/';

  const navItems: { label: string; value: PageView }[] = [
    { label: 'Home', value: 'HOME' },
    { label: 'Workshops', value: 'WORKSHOPS' },
  ];

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  const handleBookingClick = () => {
    window.open(BOOKING_URL, '_blank');
    setIsMenuOpen(false);
  };

  // LEGO Brick Button Component
  const LegoButton = ({ onClick, className = "" }: { onClick: () => void, className?: string }) => (
    <button 
      onClick={onClick}
      className={`group relative outline-none ${className}`}
    >
      <div className="relative bg-[#c86c02] text-white px-6 py-2.5 rounded-lg font-bold font-display shadow-[0_4px_0_#8f4d02] group-hover:shadow-[0_2px_0_#8f4d02] group-hover:translate-y-[2px] group-active:shadow-none group-active:translate-y-[4px] transition-all">
          <span className="relative z-10">Boek een Workshop</span>
      </div>
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-4 border-[#d6af00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo Section */}
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={() => handleNavClick('HOME')}
          >
            {/* Playful Logo Block */}
            <div className="relative mr-3 transition-transform transform group-hover:scale-110 duration-200">
                <div className="w-10 h-10 bg-[#d6af00] rounded-lg shadow-[0_4px_0_#b59300]"></div>
                <div className="absolute top-1 left-1 w-3 h-3 bg-[#f0c400] rounded-full opacity-50"></div>
                <div className="absolute top-1 right-1 w-3 h-3 bg-[#f0c400] rounded-full opacity-50"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 bg-[#f0c400] rounded-full opacity-50"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 bg-[#f0c400] rounded-full opacity-50"></div>
            </div>
            
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl text-[#555555] tracking-tight">
                LEGO Education
              </span>
              <div className="flex items-center">
                 <span className="text-[10px] bg-[#c86c02] text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider mr-1">
                    Richtpunt
                 </span>
                 <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    Studio
                 </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`text-base font-display font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
                  currentPage === item.value
                    ? 'bg-gray-100 text-[#c86c02]'
                    : 'text-slate-600 hover:bg-yellow-50 hover:text-[#d6af00]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <LegoButton onClick={handleBookingClick} className="ml-4" />
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-[#d6af00] focus:outline-none"
            >
              {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b-4 border-slate-100 absolute w-full z-50">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`block w-full text-left px-4 py-4 rounded-xl text-lg font-display font-bold ${
                  currentPage === item.value
                    ? 'bg-gray-100 text-[#c86c02]'
                    : 'bg-slate-50 text-slate-600 hover:bg-yellow-50'
                }`}
              >
                {item.label}
              </button>
            ))}
             <div className="pt-4">
               <LegoButton onClick={handleBookingClick} className="w-full" />
             </div>
          </div>
        </div>
      )}
    </header>
  );
};