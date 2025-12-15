import React from 'react';
import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin, ExternalLink, ArrowUpCircle, Settings } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#333333] text-white pt-16 pb-8 border-t-4 border-[#d6af00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Logo & About */}
          <div>
            <div className="flex items-center mb-6">
               <div className="w-10 h-10 bg-[#d6af00] rounded-lg flex items-center justify-center mr-3">
                 <span className="font-sans font-bold text-[#555555] text-xl">R</span>
               </div>
               <div>
                 <h3 className="font-sans font-bold text-xl leading-none">Richtpunt</h3>
                 <p className="text-xs uppercase tracking-wider text-gray-200 mt-1">Campus Ninove-Zottegem</p>
               </div>
            </div>
            <p className="text-gray-200 text-sm leading-relaxed mb-6">
              LEDO Education Studio is de creatieve Stemstudio van Richtpunt campus Zottegem voor het basisonderwijs. Samen bouwen aan de toekomst van morgen.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/richtpuntcampuszottegem9620" target="_blank" rel="noreferrer" className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center hover:bg-[#d6af00] hover:text-[#555555] transition-colors">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/richtpuntcampuszottegem/" target="_blank" rel="noreferrer" className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center hover:bg-[#d6af00] hover:text-[#555555] transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://www.linkedin.com/company/richtpunt-ninove-zottegem/" target="_blank" rel="noreferrer" className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center hover:bg-[#d6af00] hover:text-[#555555] transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Contact Zottegem */}
          <div>
            <h4 className="font-sans font-bold text-lg mb-6 border-b border-gray-400 pb-2 inline-block text-[#d6af00]">
              Campus Zottegem
            </h4>
            <ul className="space-y-4 text-sm text-gray-100">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-[#d6af00] shrink-0" />
                <span>Sabina van Beierenlaan 35<br/>9620 Zottegem</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-[#d6af00] shrink-0" />
                <span>09 360 19 93</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-[#d6af00] shrink-0" />
                <a href="mailto:info@richtpuntzottegem.be" className="hover:text-white transition-colors">info@richtpuntzottegem.be</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Links */}
          <div>
            <h4 className="font-sans font-bold text-lg mb-6 border-b border-gray-400 pb-2 inline-block text-[#d6af00]">
              Snel naar
            </h4>
            <ul className="space-y-3 text-sm text-gray-100">
              <li>
                <button onClick={() => onNavigate('HOME')} className="flex items-center hover:text-[#d6af00] transition-colors text-left">
                  <ArrowUpCircle size={14} className="mr-2" /> Terug naar start
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('WORKSHOPS')} className="flex items-center hover:text-[#d6af00] transition-colors text-left">
                  <ExternalLink size={14} className="mr-2" /> Onze Workshops
                </button>
              </li>
              <li>
                <a href="https://richtpunt.be/ninovezottegem/" target="_blank" rel="noreferrer" className="flex items-center hover:text-[#d6af00] transition-colors">
                  <ExternalLink size={14} className="mr-2" /> Website Richtpunt
                </a>
              </li>
              <li>
                <button onClick={() => onNavigate('ADMIN')} className="flex items-center text-gray-400 hover:text-[#d6af00] transition-colors text-left mt-4 pt-4 border-t border-gray-500 w-full">
                   <Settings size={14} className="mr-2" /> Beheer (Intern)
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-400 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-300">
          <div className="flex items-center mb-4 md:mb-0">
             <span className="mr-2 font-semibold">Onderwijs Provincie Oost-Vlaanderen</span>
          </div>
          <div className="flex space-x-6">
            <a href="https://richtpunt.be/ninovezottegem/privacybeleid/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Privacybeleid</a>
            <a href="https://richtpunt.be/ninovezottegem/webtoegankelijkheid/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Webtoegankelijkheid</a>
            <span>&copy; {new Date().getFullYear()} Richtpunt Campus Ninove-Zottegem</span>
          </div>
        </div>
      </div>
    </footer>
  );
};