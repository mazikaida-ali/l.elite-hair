/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MapPin, Calendar, Clock, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data';
import { motion } from 'motion/react';

interface HeaderProps {
  onBookClick: () => void;
  onMyAppointmentsClick: () => void;
  activeBookingsCount: number;
}

export const Header: React.FC<HeaderProps> = ({ 
  onBookClick, 
  onMyAppointmentsClick, 
  activeBookingsCount 
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0c0a09]/95 border-b border-[#292524] backdrop-blur-md">
      {/* Top Bar for contact info */}
      <div className="hidden md:block bg-[#1c1917] text-[#a8a29e] text-xs py-2 border-b border-[#292524]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5 text-[#d49e3b]" />
              {SALON_INFO.address}
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Clock className="w-3.5 h-3.5 text-[#d49e3b]" />
              {SALON_INFO.workingHours}
            </span>
          </div>
          <div className="flex items-center gap-4 font-medium tracking-wider">
            <a href={`tel:${SALON_INFO.phone.replace(/[\s\(\)-]/g, '')}`} className="flex items-center gap-1 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#d49e3b]" />
              {SALON_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-20 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group focus:outline-none">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#d49e3b] to-[#bd812a] opacity-30 group-hover:opacity-100 blur transition-opacity duration-500"></div>
            <div className="relative w-10 h-10 rounded-full bg-[#1c1917] flex items-center justify-center border border-[#d49e3b]/40">
              <Sparkles className="w-5 h-5 text-[#d49e3b]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-[0.2em] text-white font-semibold leading-none group-hover:text-[#d49e3b] transition-colors">{SALON_INFO.name}</span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#a8a29e] mt-1">HAIR EXTENSIONS SALON</span>
          </div>
        </a>

        {/* Quick Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-neutral-300 text-xs font-medium uppercase tracking-[0.15em]">
          <a href="#services" className="hover:text-[#d49e3b] transition-colors">Услуги</a>
          <a href="#portfolio" className="hover:text-[#d49e3b] transition-colors">Портфолио</a>
          <a href="#masters" className="hover:text-[#d49e3b] transition-colors">Мастера</a>
          <a href="#calculator" className="hover:text-[#d49e3b] transition-colors">Калькулятор стоимости</a>
          <a href="#reviews" className="hover:text-[#d49e3b] transition-colors">Отзывы</a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* My Appointments Button */}
          <button
            onClick={onMyAppointmentsClick}
            className="relative px-3.5 py-2 rounded bg-neutral-900 border border-[#292524] text-[#a8a29e] hover:text-white hover:border-[#a8a29e]/40 transition-all text-xs flex items-center gap-2 shadow-inner group"
            title="Мои записи"
          >
            <Calendar className="w-4 h-4 text-[#d49e3b] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline text-[11px] font-medium tracking-wider uppercase">Мои записи</span>
            {activeBookingsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-[#d49e3b] text-neutral-950 font-sans font-bold text-[9px] flex items-center justify-center border border-[#0c0a09]">
                {activeBookingsCount}
              </span>
            )}
          </button>

          {/* Book Appointment CTA Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBookClick}
            className="px-5 py-2.5 rounded bg-gradient-to-r from-[#d49e3b] to-[#bd812a] text-neutral-950 hover:from-[#dfb75f] hover:to-[#d49e3b] transition-all text-[11px] font-bold tracking-widest uppercase shadow-lg shadow-[#d49e3b]/10 hover:shadow-[#d49e3b]/20 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Записаться</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};
