/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, HelpCircle, ArrowRight, CornerDownRight, Check, HelpCircle as InfoIcon } from 'lucide-react';

interface CalculatorProps {
  onSelectBookingPreset: (preset: {
    hairCategory: string;
    length: number;
    strands: number;
    estimatedPrice: number;
  }) => void;
}

const HAIR_CATEGORIES = [
  {
    id: "south-russian",
    name: "Южно-Русский Люкс",
    description: "Более плотные, послушные и износостойкие волосы. Отлично подходят для густых волос, держат локон и волну. Выдерживают максимальное число коррекций.",
    basePricePerStrand: 140, // per strand for 40cm
    lengthStepFactor: 2.8 // how much per extra cm
  },
  {
    id: "slavic-vip",
    name: "Славянский VIP отборный",
    description: "Мягкие, шелковистые и тонкие волосы. Подбираются под структуру ваших прядей по направлению кутикулы. Идеальное слияние без утяжеления корней.",
    basePricePerStrand: 190,
    lengthStepFactor: 4.2
  },
  {
    id: "slavic-baby",
    name: "Детские срезы категории люкс",
    description: "Самые ценные, неокрашенные тончайшие пушковые волосы. Мягкие как шелк. Рекомендуется для тонких, поврежденных блондом волос и чувствительной кожи.",
    basePricePerStrand: 260,
    lengthStepFactor: 5.8
  }
];

export const Calculator: React.FC<CalculatorProps> = ({ onSelectBookingPreset }) => {
  const [selectedCategory, setSelectedCategory] = useState(HAIR_CATEGORIES[1]); // Slavic VIP default
  const [length, setLength] = useState(50); // cm
  const [strands, setStrands] = useState(150); // strands
  const [showTooltip, setShowTooltip] = useState(false);

  // Price calculations
  const [pricePerStrand, setPricePerStrand] = useState(0);
  const [hairPrice, setHairPrice] = useState(0);
  const [workPrice, setWorkPrice] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    // Math to determine price
    // Base is for 40cm. Each cm above adds to the strand price.
    const addedLength = Math.max(0, length - 40);
    const calculatedPerStrand = Math.round(selectedCategory.basePricePerStrand + (addedLength * selectedCategory.lengthStepFactor));
    
    const materialCost = calculatedPerStrand * strands;
    const workCost = 70 * strands; // 70 rubles flat per strand work fee (premium keratin + service)
    const total = materialCost + workCost;

    setPricePerStrand(calculatedPerStrand);
    setHairPrice(materialCost);
    setWorkPrice(workCost);
    setTotalPrice(total);
  }, [selectedCategory, length, strands]);

  const handleBookPreset = () => {
    onSelectBookingPreset({
      hairCategory: selectedCategory.name,
      length,
      strands,
      estimatedPrice: totalPrice
    });
  };

  return (
    <section id="calculator" className="bg-[#12100e] py-20 border-b border-[#292524] relative">
      <div className="absolute top-0 left-1/3 w-[250px] h-[250px] rounded-full bg-[#d49e3b]/5 blur-[80px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs text-[#d49e3b] tracking-[0.2em] uppercase font-semibold">КАЛЬКУЛЯТОР L&apos;ÉLITE</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-white font-medium tracking-tight mt-2">
            Индивидуальный расчет стоимости
          </h2>
          <div className="w-16 h-[1px] bg-[#d49e3b]/50 mx-auto mt-4"></div>
          <p className="text-neutral-400 text-sm mt-4 font-light leading-relaxed">
            Цена наращивания складывается из объема (количества прядей), длины и типа среза волос. Рассчитайте примерный бюджет и отправьте параметры мастеру для идеального подбора.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Form */}
          <div className="lg:col-span-7 bg-[#1c1917]/60 border border-[#292524] rounded-2xl p-6 sm:p-8 space-y-8 flex flex-col justify-between">
            {/* 1. Category Selector */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                  1. Категория донорского среза
                </label>
                <div className="relative">
                  <button 
                    onClick={() => setShowTooltip(!showTooltip)}
                    className="text-[#a8a29e] hover:text-[#ebd18b] focus:outline-none"
                    title="Подробнее о категориях"
                  >
                    <InfoIcon className="w-4 h-4" />
                  </button>
                  {showTooltip && (
                    <div className="absolute right-0 top-6 z-20 w-64 p-3 bg-neutral-900 border border-[#292524] rounded-lg shadow-xl text-[11px] text-[#a8a29e] leading-relaxed">
                      Мы используем исключительно нетронутые красителями донорские волосы. На этапе консультации мастер лично поможет определить структуру ваших волос.
                    </div>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {HAIR_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between h-36 ${
                      selectedCategory.id === cat.id 
                        ? 'bg-[#1c1917] border-[#d49e3b] shadow-lg shadow-[#d49e3b]/5' 
                        : 'bg-neutral-900/40 border-[#292524] hover:bg-neutral-900/80 hover:border-neutral-700'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-white text-xs font-bold leading-tight line-clamp-2">{cat.name}</span>
                        {selectedCategory.id === cat.id && (
                          <span className="w-4 h-4 rounded-full bg-[#d49e3b] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 text-neutral-950" />
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-neutral-400 mt-2 line-clamp-3 leading-snug font-light">
                        {cat.description}
                      </p>
                    </div>
                    <span className="text-[#ebd18b] font-mono text-[11px] mt-2 block font-semibold">
                      от {cat.basePricePerStrand} ₽ / прядь
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Hair Length Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white font-bold uppercase tracking-wider">2. Желаемая длина волос</span>
                <span className="text-[#ebd18b] font-serif font-medium text-base tracking-wider">{length} см</span>
              </div>
              <div className="relative pt-2">
                <input 
                  type="range" 
                  min="40" 
                  max="85" 
                  step="5"
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full h-1 bg-[#292524] rounded-lg appearance-none cursor-pointer accent-[#d49e3b]"
                  id="hair-length-slider"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 mt-2 font-mono">
                  <span>40 см (до лопаток)</span>
                  <span>60 см (до талии)</span>
                  <span>80+ см (до бедер)</span>
                </div>
              </div>
            </div>

            {/* 3. Number of Strands Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white font-bold uppercase tracking-wider">3. Количество прядей (Объем)</span>
                <span className="text-[#ebd18b] font-serif font-medium text-base tracking-wider">{strands} шт.</span>
              </div>
              <div className="relative pt-2">
                <input 
                  type="range" 
                  min="50" 
                  max="300" 
                  step="10"
                  value={strands}
                  onChange={(e) => setStrands(Number(e.target.value))}
                  className="w-full h-1 bg-[#292524] rounded-lg appearance-none cursor-pointer accent-[#d49e3b]"
                  id="hair-strands-slider"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 mt-2 font-mono">
                  <span>50 прядей (загущение височных зон)</span>
                  <span>150 прядей (стандартный полный объем)</span>
                  <span>250+ прядей (голливудский объём)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Summary Receipt */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#1c1917] to-[#12100e] border border-[#292524] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative">
            <div className="absolute top-5 right-5 opacity-5">
              <Sparkles className="w-32 h-32 text-[#d49e3b]" />
            </div>

            <div className="space-y-6">
              <h3 className="text-white font-serif text-lg tracking-wide border-b border-[#292524] pb-4">
                Ваш Калькулированный Расчет
              </h3>

              {/* Selected Specs */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Тип среза:</span>
                  <span className="text-white font-medium">{selectedCategory.name}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Длина:</span>
                  <span className="text-white font-medium">{length} сантиметров</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Объем прядей:</span>
                  <span className="text-white font-medium">{strands} микро-капсул</span>
                </div>
              </div>

              <div className="border-t border-dashed border-[#292524] my-4"></div>

              {/* Detailed Invoice Breakdown */}
              <div className="space-y-3.5">
                <div className="flex justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#d49e3b]" />
                    Материал ({strands} шт. х {pricePerStrand} ₽):
                  </span>
                  <span className="text-[#a8a29e] font-mono">{hairPrice.toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="flex justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#d49e3b]" />
                    Работа и кератин Lux:
                  </span>
                  <span className="text-[#a8a29e] font-mono">{workPrice.toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="flex justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#d49e3b]" />
                    Консультация трихолога:
                  </span>
                  <span className="text-emerald-500 font-mono">Бесплатно</span>
                </div>
                <div className="flex justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <CornerDownRight className="w-3.5 h-3.5 text-[#d49e3b]" />
                    Адаптивная стрижка Razor Cut:
                  </span>
                  <span className="text-emerald-500 font-mono">0 ₽ вместо 4 500 ₽</span>
                </div>
              </div>

              {/* Total Block */}
              <div className="bg-neutral-950/80 p-4 rounded-xl border border-[#292524] mt-6">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-[#a8a29e] text-[10px] uppercase tracking-wider font-bold">ОРИЕНТИРОВОЧНАЯ СТОИМОСТЬ:</span>
                  <span className="text-[#dfb75f] font-mono font-bold text-2xl tracking-wide">{totalPrice.toLocaleString('ru-RU')} ₽</span>
                </div>
                <p className="text-[10px] text-neutral-500 leading-relaxed mt-1 font-light italic">
                  *Включает волос, итальянский кератин, работу топ-мастера, укладку, консультацию и финишную адаптивную стрижку. Точная смета фиксируется на бесплатной очной консультации в салоне.
                </p>
              </div>
            </div>

            {/* Action booking selection */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleBookPreset}
              className="w-full mt-8 py-4 bg-gradient-to-r from-[#d49e3b] to-[#bd812a] text-neutral-950 font-bold uppercase tracking-widest text-xs rounded shadow-lg shadow-[#d49e3b]/10 hover:shadow-[#d49e3b]/20 hover:from-[#dfb75f] hover:to-[#d49e3b] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Записаться с этим расчетом</span>
              <ArrowRight className="w-4 h-4 text-neutral-950" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
