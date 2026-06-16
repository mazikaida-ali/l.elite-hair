/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO } from '../data';
import { Sparkles, ArrowLeftRight, Clock, Award, Scissors, Check } from 'lucide-react';

interface PortfolioProps {
  onSelectMasterFromPortfolio: (masterId: string) => void;
  onBookClick: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectMasterFromPortfolio, onBookClick }) => {
  // We can track the active portfolio card before-after slider values per item ID.
  // Instead of complex map, we store the sliding percentage (0 to 100) for each portfolio item ID.
  const [sliderPositions, setSliderPositions] = useState<{ [key: string]: number }>({
    "work-1": 50,
    "work-2": 50,
    "work-3": 50
  });

  const handleSliderChange = (itemId: string, val: number) => {
    setSliderPositions(prev => ({ ...prev, [itemId]: val }));
  };

  return (
    <section id="portfolio" className="bg-[#0c0a09] py-20 border-b border-[#292524] relative">
      <div className="absolute top-1/2 right-10 w-[200px] h-[200px] rounded-full bg-[#bd812a]/5 blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-[#d49e3b] tracking-[0.2em] uppercase font-semibold">ШЕДЕВРЫ ТРАНСФОРМАЦИИ</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-white font-medium tracking-tight mt-2">
            Портфолио &amp; До / После
          </h2>
          <div className="w-16 h-[1px] bg-[#d49e3b]/50 mx-auto mt-4"></div>
          <p className="text-neutral-400 text-sm mt-4 font-light leading-relaxed">
            Почувствуйте разницу. Проведите слайдер влево и вправо на каждой фотографии, чтобы увидеть детальный результат преображения, густоту прядей и незаметность переходов длины.
          </p>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PORTFOLIO.map((item) => {
            const sliderPos = sliderPositions[item.id] !== undefined ? sliderPositions[item.id] : 50;
            return (
              <div 
                key={item.id} 
                className="bg-[#1c1917]/50 border border-[#292524] rounded-2xl p-5 hover:border-[#a8a29e]/30 transition-all flex flex-col justify-between group h-full"
              >
                {/* 1. Double Image Split Slider Container */}
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden select-none mb-6">
                  {/* AFTER IMAGE (Back layer - stays full width) */}
                  <img 
                    src={item.afterImage} 
                    alt="Результат ПОСЛЕ" 
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-[#d49e3b] to-[#bd812a] text-neutral-950 font-bold text-[9px] tracking-wider uppercase px-2.5 py-1 rounded shadow-md">
                    ПОСЛЕ
                  </div>

                  {/* BEFORE IMAGE (Front layer - width clipped by slider percentage) */}
                  <div 
                    className="absolute inset-y-0 left-0 overflow-hidden" 
                    style={{ width: `${sliderPos}%` }}
                  >
                    <img 
                      src={item.beforeImage} 
                      alt="Исходное состояние ДО" 
                      // Force scale and width so the image does not compress as the container shrinks
                      className="absolute inset-0 h-full object-cover pointer-events-none"
                      style={{ width: "100%", maxWidth: "none", minWidth: "100%" }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute top-3 left-3 z-10 bg-neutral-950/85 text-white font-bold text-[9px] tracking-wider uppercase px-2.5 py-1 rounded border border-white/10 shadow-md">
                    ДО
                  </div>

                  {/* Range Slider Overlay Control */}
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={sliderPos}
                    onChange={(e) => handleSliderChange(item.id, Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
                  />

                  {/* Visual Divider Line */}
                  <div 
                    className="absolute inset-y-0 w-0.5 bg-gradient-to-b from-[#d49e3b] via-[#ebd18b] to-[#bd812a] pointer-events-none z-20"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-neutral-950/90 border border-[#d49e3b] shadow-xl flex items-center justify-center pointer-events-none">
                      <ArrowLeftRight className="w-3.5 h-3.5 text-[#d49e3b]" />
                    </div>
                  </div>

                  {/* Prompt Text Float */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 bg-neutral-950/70 py-1.5 px-3 rounded-full text-[9px] text-[#a8a29e] uppercase font-bold tracking-widest pointer-events-none backdrop-blur-sm group-hover:opacity-100 transition-opacity">
                    Проведите для сравнения
                  </div>
                </div>

                {/* 2. Portfolio Item Specs */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-white text-base font-serif font-medium tracking-wide group-hover:text-[#ebd18b] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-neutral-400 text-xs font-light mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Specs Grid badges */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-400 font-medium">
                    <div className="bg-[#1c1917] p-2 rounded border border-[#292524] flex flex-col justify-center">
                      <span className="text-[#a8a29e] uppercase text-[8px] tracking-wider">Тип волос:</span>
                      <span className="text-white font-semibold mt-0.5">{item.hairType}</span>
                    </div>
                    <div className="bg-[#1c1917] p-2 rounded border border-[#292524] flex flex-col justify-center">
                      <span className="text-[#a8a29e] uppercase text-[8px] tracking-wider">Длина волос:</span>
                      <span className="text-white font-semibold mt-0.5">{item.lengthCm} см</span>
                    </div>
                    <div className="bg-[#1c1917] p-2 rounded border border-[#292524] flex flex-col justify-center">
                      <span className="text-[#a8a29e] uppercase text-[8px] tracking-wider">Кол-во капсул:</span>
                      <span className="text-white font-semibold mt-0.5">{item.strandsCount} прядей</span>
                    </div>
                    <div className="bg-[#1c1917] p-2 rounded border border-[#292524] flex flex-col justify-center">
                      <span className="text-[#a8a29e] uppercase text-[8px] tracking-wider">Длительность визита:</span>
                      <span className="text-white font-semibold mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#d49e3b]" />
                        {item.durationHours} ч.
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#292524] flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest mt-1 block">Автор работы:</span>
                      <span className="text-[#a8a29e] text-xs font-medium">{item.masterName}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest mt-1 block">Общая стоимость:</span>
                      <span className="text-[#ebd18b] text-sm font-mono font-bold tracking-wide">{item.price.toLocaleString('ru-RU')} ₽</span>
                    </div>
                  </div>

                  {/* Interactive cards CTA */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => onSelectMasterFromPortfolio(item.masterId)}
                      className="py-2.5 rounded bg-neutral-900 border border-[#292524] text-[#a8a29e] hover:text-white hover:border-[#a8a29e]/40 transition-[colors,border] text-[10px] font-bold uppercase tracking-wider text-center cursor-pointer"
                    >
                      К стилисту
                    </button>
                    <button
                      onClick={onBookClick}
                      className="py-2.5 rounded bg-[#d49e3b]/10 border border-[#d49e3b]/30 text-[#ebd18b] hover:bg-[#d49e3b] hover:text-neutral-950 transition-colors text-[10px] font-bold uppercase tracking-wider text-center cursor-pointer"
                    >
                      Хочу такое же
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
