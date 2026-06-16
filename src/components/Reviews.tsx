/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { REVIEWS } from '../data';
import { Star, Quote, Heart, Award } from 'lucide-react';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="bg-[#0c0a09] py-20 border-b border-[#292524] relative">
      {/* Ambient background light */}
      <div className="absolute bottom-0 right-1/4 w-[200px] h-[200px] rounded-full bg-[#d49e3b]/5 blur-[70px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-[#d49e3b] tracking-[0.2em] uppercase font-semibold">ОТЗЫВЫ НАШИХ ГОСТЕЙ</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-white font-medium tracking-tight mt-2">
            Признание и Доверие
          </h2>
          <div className="w-16 h-[1px] bg-[#d49e3b]/50 mx-auto mt-4"></div>
          <p className="text-neutral-400 text-sm mt-4 font-light leading-relaxed">
            Мы бережно храним отзывы каждой прекрасной гостьи. Комфорт во время нахождения в кресле и безукоризненный результат по окончании процедуры — наше главное кредо.
          </p>
        </div>

        {/* Reviews Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <div 
              key={rev.id} 
              className="bg-[#1c1917]/50 border border-[#292524] p-6 sm:p-8 rounded-2xl flex flex-col justify-between relative group hover:border-[#a8a29e]/30 transition-colors h-full"
            >
              {/* Decorative quotation icon */}
              <div className="absolute top-5 right-5 text-[#d49e3b]/10 group-hover:text-[#d49e3b]/20 transition-colors">
                <Quote className="w-12 h-12" />
              </div>

              <div className="space-y-4">
                {/* Five Stars Rating indicator */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#d49e3b] fill-[#d49e3b]" />
                  ))}
                </div>

                {/* Testimonial body text */}
                <p className="text-neutral-300 text-xs sm:text-sm font-light leading-relaxed relative z-10">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              {/* Reviewer details & parameters */}
              <div className="mt-8 pt-4 border-t border-[#292524] flex items-center justify-between text-[11px]">
                <div>
                  <h4 className="text-white font-medium tracking-wide">{rev.clientName}</h4>
                  <span className="text-neutral-500 text-[9px] mt-0.5 block">{rev.date}</span>
                </div>
                
                <div className="text-right">
                  <span className="text-[#ebd18b] font-medium block text-[10px]">{rev.masterName}</span>
                  <span className="text-neutral-500 text-[8px] uppercase tracking-widest block mt-0.5">{rev.serviceName.slice(0, 24)}...</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Award/Certificates banner bottom info */}
        <div className="mt-16 bg-neutral-950 p-6 sm:p-8 rounded-2xl border border-[#292524] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#d49e3b]/10 border border-[#d49e3b]/30 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-[#d49e3b]" />
            </div>
            <div>
              <h4 className="text-white text-sm font-serif font-medium tracking-wide">Рейтинг 5.0 на Яндекс.Картах и 2ГИС</h4>
              <p className="text-neutral-500 text-xs font-light mt-0.5">Наш салон признан лучшей студией по наращиванию волос ЦАО Москвы в 2024-2026 годах.</p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1.5 rounded bg-[#1c1917] border border-[#292524] text-neutral-300 text-[10px] font-bold uppercase tracking-wider">Яндекс 5.0 ★</span>
            <span className="px-3 py-1.5 rounded bg-[#1c1917] border border-[#292524] text-neutral-300 text-[10px] font-bold uppercase tracking-wider">Google 4.9 ★</span>
          </div>
        </div>

      </div>
    </section>
  );
};
