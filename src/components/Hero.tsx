/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MapPin, CheckCircle, Shield, Award } from 'lucide-react';
import { SALON_INFO } from '../data';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section className="relative overflow-hidden bg-[#0c0a09] py-16 lg:py-28 border-b border-[#292524]">
      {/* Background Graphic Lights */}
      <div className="absolute top-1/4 right-[-10%] w-[400px] h-[400px] rounded-full bg-[#d49e3b]/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/8 left-[-10%] w-[350px] h-[350px] rounded-full bg-[#bd812a]/5 blur-[100px] pointer-events-none"></div>
      
      {/* Abstract luxury hair wave background pattern strictly client-side SVG to ensure zero external layout dependencies */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <linearGradient id="wave-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d49e3b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0c0a09" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,100 C150,200 350,50 500,150 C650,250 850,100 1000,200 L1000,1000 L0,1000 Z" fill="url(#wave-grad)" />
          <path d="M0,300 C200,450 400,150 700,300 C1000,450 1200,250 1440,350 L1440,0 L0,0 Z" fill="none" stroke="#d49e3b" strokeWidth="0.5" strokeOpacity="0.2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Block */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1c1917] border border-[#d49e3b]/30 text-xs text-[#ebd18b] tracking-widest uppercase font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#d49e3b] anim-pulse" />
              <span>Элитный стандарт качества &bull; Патриаршие</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif text-white font-medium tracking-tight leading-[1.1]"
            >
              Безупречное<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#dfb75f] via-[#d49e3b] to-[#bd812a] font-normal italic">
                наращивание волос
              </span><br />
              в самом сердце Москвы
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[#a8a29e] text-sm sm:text-base leading-relaxed max-w-xl font-light"
            >
              L&apos;ÉLITE HAIR — это бутик-ателье по созданию идеального объема и роскошной длины на Патриарших прудах. Мы используем только славянские донорские волосы категории детских люкс-срезов и полностью незаметные нанокапсулы. Наша цель — абсолютное здоровье ваших волос и совершенный внешний вид.
            </motion.p>

            {/* Quick trust badges */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3 border-y border-[#292524] max-w-lg"
            >
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#d49e3b] mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-white text-xs font-semibold uppercase tracking-wider">Славянский VIP Срез</h4>
                  <p className="text-neutral-400 text-[11px] mt-0.5 font-light">Донорские хвостики индивидуального отбора в один срез</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-[#d49e3b] mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-white text-xs font-semibold uppercase tracking-wider">Гарантия 120 дней</h4>
                  <p className="text-neutral-400 text-[11px] mt-0.5 font-light">Полная юридическая гарантия на работу мастера и волосы</p>
                </div>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button 
                onClick={onBookClick}
                className="px-8 py-4 rounded bg-gradient-to-r from-[#d49e3b] to-[#bd812a] text-neutral-950 hover:from-[#dfb75f] hover:to-[#d49e3b] transition-all text-xs font-bold tracking-widest uppercase hover:shadow-[#d49e3b]/30 shadow-md cursor-pointer text-center"
              >
                Онлайн-запись на визит
              </button>
              <a 
                href="#calculator"
                className="px-8 py-4 rounded bg-[#1c1917] hover:bg-[#292524] text-white border border-[#292524] text-xs font-bold tracking-widest uppercase transition-colors text-center"
              >
                Рассчитать стоимость
              </a>
            </motion.div>

            {/* Moscow reference tag */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-2 text-xs text-[#ebd18b]/70 font-light italic"
            >
              <MapPin className="w-4 h-4 text-[#d49e3b]" />
              <span>Москва, Малая Бронная • Парковка для гостей • Свежий кофе &amp; шампанское</span>
            </motion.div>
          </div>

          {/* Right Showcase Image Card */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative p-3 bg-[#1c1917] border border-[#292524] rounded-2xl shadow-2xl"
            >
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden group">
                {/* Elegant overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent to-[#0c0a09]/30 opacity-60 z-10"></div>
                
                {/* Main luxury image */}
                <img 
                  src="https://images.unsplash.com/photo-1595959183075-c1d09e77b34b?auto=format&fit=crop&w=600&h=800&q=80" 
                  alt="Premium Hair Extension Result" 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Floater metrics */}
                <div className="absolute top-5 left-5 z-20 px-3 py-1.5 rounded bg-neutral-950/80 border border-white/10 backdrop-blur-sm text-[10px] tracking-wider uppercase text-[#d49e3b] font-medium flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>Топ-1 в Москве &bull; Срезы Lux класса</span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 z-20 p-4 rounded-xl bg-neutral-950/90 border border-[#292524] backdrop-blur-md">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest">Пример работы Елизаветы</span>
                      <h4 className="text-white text-sm font-serif mt-0.5 tracking-wide">60 см • Славянский VIP детские • 180 капсул</h4>
                    </div>
                    <span className="text-[#d49e3b] font-bold text-xs tracking-wider">~ 68 000 ₽</span>
                  </div>
                </div>
              </div>

              {/* Decorative side accent lines */}
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-[#d49e3b] pointer-events-none"></div>
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-[#d49e3b] pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
