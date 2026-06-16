/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MASTERS } from '../data';
import { Star, Award, Sparkles, Check, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Master } from '../types';

interface MasterListProps {
  onSelectMasterToBook: (master: Master) => void;
  selectedMasterId?: string;
}

export const MasterList: React.FC<MasterListProps> = ({ onSelectMasterToBook, selectedMasterId }) => {
  return (
    <section id="masters" className="bg-[#12100e] py-20 border-b border-[#292524] relative">
      <div className="absolute top-1/3 left-10 w-[250px] h-[250px] rounded-full bg-[#d49e3b]/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-[#d49e3b] tracking-[0.2em] uppercase font-semibold">ТОП-СТИЛИСТЫ СТОЛИЦЫ</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-white font-medium tracking-tight mt-2">
            Наши Эксперты по Наращиванию волос
          </h2>
          <div className="w-16 h-[1px] bg-[#d49e3b]/50 mx-auto mt-4"></div>
          <p className="text-neutral-400 text-sm mt-4 font-light leading-relaxed">
            В L&apos;ÉLITE собрана сильнейшая команда Москвы. Каждый мастер прошел строжайшую сертификацию по премиальным капсульным и холодным технологиям укладки, капсуляции и наращивания.
          </p>
        </div>

        {/* Masters Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {MASTERS.map((master) => {
            const isSelected = selectedMasterId === master.id;
            return (
              <div 
                key={master.id} 
                className={`bg-[#1c1917]/50 border rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all relative ${
                  isSelected 
                    ? 'border-[#d49e3b] bg-neutral-900/40 shadow-xl shadow-[#d49e3b]/5' 
                    : 'border-[#292524] hover:border-neutral-700 hover:bg-[#1c1917]/75'
                }`}
              >
                {/* Visual Highlight indicator if selected */}
                {isSelected && (
                  <div className="absolute top-4 right-4 z-10 px-2 py-1 rounded bg-[#d49e3b] text-neutral-950 font-bold text-[9px] tracking-widest uppercase flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    <span>Выбран</span>
                  </div>
                )}

                {/* Profile Header */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#d49e3b]/50 shadow-lg">
                        <img 
                          src={master.avatar} 
                          alt={master.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-neutral-950 border border-[#292524] flex items-center justify-center">
                        <Star className="w-3.5 h-3.5 text-[#d49e3b] fill-[#d49e3b]" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-white text-lg font-serif tracking-wide">{master.name}</h3>
                      <p className="text-[#ebd18b] text-[11px] font-semibold uppercase tracking-wider mt-0.5">{master.role}</p>
                      
                      {/* Experience and Rating */}
                      <div className="flex items-center gap-3 mt-2 text-[10px] text-neutral-400 font-medium">
                        <span className="bg-[#292524]/50 px-2 py-0.5 rounded border border-[#292524]">
                          Стаж: {master.experienceYears} лет
                        </span>
                        <span className="flex items-center gap-0.5 text-white bg-neutral-900 px-2 py-0.5 rounded border border-[#292524]">
                          ★ {master.rating} ({master.reviewsCount} отзывов)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#292524] pt-4">
                    <p className="text-neutral-400 text-xs font-light leading-relaxed italic">
                      &ldquo;{master.bio}&rdquo;
                    </p>
                  </div>

                  {/* Specialty Badges */}
                  <div className="space-y-2.5">
                    <span className="text-white text-[10px] uppercase tracking-widest font-bold block">Специализация:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {master.specialties.map((spec, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] text-neutral-300 bg-neutral-900 border border-[#292524] px-2.5 py-1 rounded"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights popular point */}
                  <div className="p-3 bg-neutral-950/80 rounded-xl border border-[#292524] text-[11px]">
                    <span className="text-[#d49e3b] font-semibold uppercase tracking-wider text-[9px]">Фирменный почерк:</span>
                    <p className="text-neutral-300 mt-1 font-light leading-snug">{master.popularFor}</p>
                  </div>
                </div>

                {/* Selection booking Trigger */}
                <div className="mt-8 pt-4 border-t border-[#292524] flex items-center justify-between">
                  <div className="text-[10px] text-neutral-500 font-mono">
                    <span>График на эту неделю:</span>
                    <span className="font-semibold text-neutral-300 mt-0.5 block">
                      {master.schedule.join(' • ').toUpperCase()}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      onSelectMasterToBook(master);
                      // Scroll to booking form naturally
                      const bookingSection = document.getElementById('booking');
                      if (bookingSection) {
                        bookingSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className={`px-4 py-2.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-emerald-500/10 border border-emerald-500 text-emerald-400' 
                        : 'bg-[#d49e3b] text-neutral-950 hover:bg-[#ebd18b]'
                    }`}
                  >
                    {isSelected ? 'Мастер Выбран ✓' : 'Выбрать Стилиста'}
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
