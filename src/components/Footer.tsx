/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SALON_INFO } from '../data';
import { 
  Phone, Mail, MapPin, Clock, Sparkles, Send, 
  Instagram, ShieldCheck, Heart, ArrowUpCircle 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090706] text-neutral-400 py-16 border-t border-[#292524] relative overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-[#292524]/20 pointer-events-none hidden lg:block"></div>
      <div className="absolute top-0 bottom-0 right-12 w-[1px] bg-[#292524]/20 pointer-events-none hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-[#292524]">
          
          {/* Brand block (cols 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-full bg-[#1c1917] flex items-center justify-center border border-[#d49e3b]/30">
                <Sparkles className="w-4.5 h-4.5 text-[#d49e3b]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-[0.2em] text-white font-semibold leading-none">{SALON_INFO.name}</span>
                <span className="text-[8px] uppercase tracking-[0.3em] text-[#a8a29e] mt-1">HAIR EXTENSIONS SALON</span>
              </div>
            </a>
            
            <p className="text-xs font-light leading-relaxed text-[#a8a29e] max-w-sm">
              Премиальное ателье-салон по наращиванию волос на Патриарших прудах. Полный спектр безопасных капсульных и холодных технологий. Восхитительное обслуживание с заботой о структуре Ваших волос.
            </p>

            <div className="flex items-center gap-3.5 pt-2">
              <a 
                href={`https://instagram.com/${SALON_INFO.socials.instagram.replace('@','')}`} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-900 border border-[#292524] flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#ebd18b] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href={`https://${SALON_INFO.socials.telegram}`} 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-900 border border-[#292524] flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#ebd18b] transition-all"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links block (cols 5-8) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 text-xs text-neutral-300">
            <div className="space-y-3">
              <h4 className="text-white uppercase font-bold tracking-wider text-[10px] text-neutral-400">Навигация</h4>
              <ul className="space-y-2 font-light">
                <li><a href="#services" className="hover:text-[#ebd18b] transition-colors">Услуги ателье</a></li>
                <li><a href="#portfolio" className="hover:text-[#ebd18b] transition-colors">Портфолио</a></li>
                <li><a href="#masters" className="hover:text-[#ebd18b] transition-colors">Наши стилисты</a></li>
                <li><a href="#calculator" className="hover:text-[#ebd18b] transition-colors">Калькулятор цен</a></li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-white uppercase font-bold tracking-wider text-[10px] text-neutral-400">Контакты</h4>
              <ul className="space-y-2 font-light text-neutral-400">
                <li className="flex items-center gap-1.5 p-0.5 hover:text-white transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#d49e3b]" />
                  <a href={`tel:${SALON_INFO.phone}`}>{SALON_INFO.phone}</a>
                </li>
                <li className="flex items-center gap-1.5 p-0.5 hover:text-white transition-colors">
                  <Mail className="w-3.5 h-3.5 text-[#d49e3b]" />
                  <a href={`mailto:${SALON_INFO.email}`}>{SALON_INFO.email}</a>
                </li>
                <li className="flex items-center gap-1.5 p-0.5">
                  <Clock className="w-3.5 h-3.5 text-[#d49e3b]" />
                  <span>{SALON_INFO.workingHours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Address and mock map widget container (cols 9-12) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white uppercase font-bold tracking-wider text-[10px] text-neutral-400">
              Локация на Патриарших
            </h4>
            <div className="flex items-start gap-1.5 text-xs text-neutral-300">
              <MapPin className="w-4 h-4 text-[#d49e3b] shrink-0 mt-0.5" />
              <p>{SALON_INFO.address}</p>
            </div>

            {/* Simulated premium elegant vector illustration of Moscow Map segment or direct high-end block */}
            <div className="h-28 rounded-xl bg-neutral-900 border border-[#292524] relative overflow-hidden group">
              <div className="absolute inset-0 bg-neutral-950/80 group-hover:bg-neutral-950/40 transition-colors z-10 flex flex-col justify-center items-center text-center p-4">
                <span className="text-[#ebd18b] font-serif text-xs font-semibold tracking-wide">Малая Бронная, 22</span>
                <span className="text-[9px] text-neutral-500 mt-1 uppercase tracking-widest">Проложить маршрут на картах</span>
              </div>
              {/* Elegant client-side lines inside map segment representing Patriki streets */}
              <svg className="w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <line x1="10" y1="50" x2="300" y2="50" stroke="#d49e3b" strokeWidth="1" />
                <line x1="100" y1="10" x2="100" y2="200" stroke="#d49e3b" strokeWidth="1" />
                <line x1="220" y1="10" x2="220" y2="200" stroke="#d49e3b" strokeWidth="1.5" />
                <circle cx="220" cy="50" r="5" fill="#d49e3b" />
              </svg>
            </div>
          </div>

        </div>

        {/* Lower row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-neutral-500 gap-4">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>&copy; 2026 {SALON_INFO.name} Moscow. Лицензированные медицинские трихологические протоколы.</span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Разработано с <Heart className="w-3 h-3 text-[#d49e3b] fill-[#d49e3b]" /> для ценителей эстетики
            </span>
            <button 
              onClick={handleScrollToTop}
              className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer focus:outline-none"
              title="Наверх"
            >
              <ArrowUpCircle className="w-4 h-4 text-[#d49e3b]" />
              <span>Наверх</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
