/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, MASTERS } from '../data';
import { Service, Master, Booking } from '../types';
import { 
  Sparkles, Check, ChevronRight, ChevronLeft, MapPin, 
  Clock, Calendar as CalendarIcon, User, Phone, Mail, 
  MessageSquare, FileText, Gift, Bookmark 
} from 'lucide-react';

interface BookingFormProps {
  preselectedMaster?: Master | null;
  preselectedPreset?: {
    hairCategory: string;
    length: number;
    strands: number;
    estimatedPrice: number;
  } | null;
  onBookingSuccess: (newBooking: Booking) => void;
  onCancelPreset: () => void;
}

const STEPS = [
  { id: 1, name: "Выбор Услуги" },
  { id: 2, name: "Выбор Стилиста" },
  { id: 3, name: "Дата и Время" },
  { id: 4, name: "Контакты" }
];

export const BookingForm: React.FC<BookingFormProps> = ({
  preselectedMaster,
  preselectedPreset,
  onBookingSuccess,
  onCancelPreset
}) => {
  const [currentStep, setCurrentStep] = useState(1);

  // Form states
  const [selectedService, setSelectedService] = useState<Service>(SERVICES[0]);
  const [selectedMaster, setSelectedMaster] = useState<Master>(MASTERS[0]);
  
  // Date and Time calculation states
  const [datesList, setDatesList] = useState<any[]>([]);
  const [selectedDateObj, setSelectedDateObj] = useState<any>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");

  // Personal contacts
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [additionalComments, setAdditionalComments] = useState("");
  const [validationError, setValidationError] = useState("");

  // Load future rolling 14-days on boot
  useEffect(() => {
    const days = [];
    const now = new Date();
    const ruDays = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
    const ruMonths = [
      "января", "февраля", "марта", "апреля", "мая", "июня", 
      "июля", "августа", "сентября", "октября", "ноября", "декабря"
    ];

    for (let i = 0; i < 14; i++) {
      const d = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
      days.push({
        dateString: d.toISOString().split('T')[0], // YYYY-MM-DD
        dayName: ruDays[d.getDay()],
        dayNumber: d.getDate(),
        monthName: ruMonths[d.getMonth()],
        isWeekend: d.getDay() === 0 || d.getDay() === 6,
        rawDate: d
      });
    }

    setDatesList(days);
    setSelectedDateObj(days[0]);
  }, []);

  // Listen to external pre-selections
  useEffect(() => {
    if (preselectedMaster) {
      setSelectedMaster(preselectedMaster);
      // Skip service selection logic if they already wanted to pick a stylist; or stay on step 1
    }
  }, [preselectedMaster]);

  // Adjust time slots when master is changed
  useEffect(() => {
    if (selectedMaster && selectedMaster.timeSlots.length > 0) {
      setSelectedTimeSlot(selectedMaster.timeSlots[0]);
    }
  }, [selectedMaster]);

  const handleStepBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setValidationError("");
    }
  };

  const handleStepNext = () => {
    // Basic validation before changing steps
    if (currentStep === 1 && !selectedService) {
      setValidationError("Пожалуйста, укажите услугу для продложения.");
      return;
    }
    if (currentStep === 2 && !selectedMaster) {
      setValidationError("Выберите стилиста, к которому желаете записаться.");
      return;
    }
    if (currentStep === 3 && (!selectedDateObj || !selectedTimeSlot)) {
      setValidationError("Укажите удобную дату и время визита.");
      return;
    }
    
    setValidationError("");
    setCurrentStep(currentStep + 1);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setValidationError("Введите ваше имя и фамилию.");
      return;
    }
    if (!clientPhone.trim() || clientPhone.replace(/\D/g, '').length < 10) {
      setValidationError("Укажите корректный контактный номер телефона в формате +7...");
      return;
    }

    // Determine finalized price
    let finalCalculatedPrice = selectedService.priceMin;
    if (preselectedPreset) {
      finalCalculatedPrice = preselectedPreset.estimatedPrice;
    } else if (selectedService.id === "italian-extensions" || selectedService.id === "ultrasonic-extensions") {
      // Default: base price as a per strand multiplier for 150 strands standard volume if not customized
      finalCalculatedPrice = selectedService.priceMin * 150;
    }

    const newBooking: Booking = {
      id: "booking-" + Date.now(),
      clientName,
      clientPhone,
      clientEmail: clientEmail || "не указано",
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      masterId: selectedMaster.id,
      masterName: selectedMaster.name,
      date: selectedDateObj ? selectedDateObj.dateString : "2026-06-11",
      time: selectedTimeSlot,
      hairLengthRequested: preselectedPreset ? preselectedPreset.length : undefined,
      strandsRequested: preselectedPreset ? preselectedPreset.strands : undefined,
      hairCategoryRequested: preselectedPreset ? preselectedPreset.hairCategory : undefined,
      calculatedPrice: finalCalculatedPrice,
      additionalInfo: additionalComments,
      createdAt: new Date().toISOString()
    };

    onBookingSuccess(newBooking);
    
    // Reset wizard
    setCurrentStep(1);
    setClientName("");
    setClientPhone("");
    setClientEmail("");
    setAdditionalComments("");
    setValidationError("");
  };

  // Safe localized price label
  const getDisplayPrice = () => {
    if (preselectedPreset) {
      return `${preselectedPreset.estimatedPrice.toLocaleString('ru-RU')} ₽`;
    }
    if (selectedService.id === "italian-extensions") {
      return `от ${(selectedService.priceMin * 150).toLocaleString('ru-RU')} ₽ (за 150 прядей)`;
    }
    if (selectedService.id === "ultrasonic-extensions") {
      return `от ${(selectedService.priceMin * 150).toLocaleString('ru-RU')} ₽ (за 150 прядей)`;
    }
    if (selectedService.priceMax) {
      return `от ${selectedService.priceMin.toLocaleString('ru-RU')} до ${selectedService.priceMax.toLocaleString('ru-RU')} ₽`;
    }
    return `от ${selectedService.priceMin.toLocaleString('ru-RU')} ₽`;
  };

  return (
    <section id="booking" className="bg-[#0c0a09] py-20 border-b border-[#292524] relative">
      <div className="absolute bottom-5 left-1/4 w-[300px] h-[300px] rounded-full bg-[#bd812a]/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs text-[#d49e3b] tracking-[0.2em] uppercase font-semibold">ОНЛАЙН СЛУЖБА ЗАПИСИ</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-white font-medium tracking-tight mt-2">
            Забронировать Визит
          </h2>
          <div className="w-16 h-[1px] bg-[#d49e3b]/50 mx-auto mt-4"></div>
        </div>

        {/* Outer Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Wizard Form Container */}
          <div className="lg:col-span-8 bg-[#1c1917]/50 border border-[#292524] rounded-2xl p-6 sm:p-8 relative">
            
            {/* Steps Progress Indicator */}
            <div className="flex justify-between items-center mb-10 border-b border-[#292524] pb-6 overflow-x-auto gap-4 custom-scrollbar">
              {STEPS.map((step) => {
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                return (
                  <div key={step.id} className="flex items-center space-x-2 shrink-0">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors ${
                      isCompleted 
                        ? 'bg-[#d49e3b] text-neutral-950' 
                        : isActive 
                          ? 'bg-neutral-100 text-neutral-950 ring-2 ring-[#d49e3b]/40' 
                          : 'bg-neutral-900 border border-[#292524] text-neutral-400'
                    }`}>
                      {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step.id}
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${
                      isActive ? 'text-white' : 'text-neutral-500'
                    }`}>
                      {step.name}
                    </span>
                    {step.id < 4 && <div className="w-4 h-[1px] bg-[#292524] hidden sm:block"></div>}
                  </div>
                );
              })}
            </div>

            {/* Error banner block */}
            {validationError && (
              <div className="p-3.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded mb-6 flex items-center gap-2">
                <span>⚠</span>
                {validationError}
              </div>
            )}

            {/* Step Contents */}
            <div className="min-h-[340px]">
              
              {/* STEP 1: SERVICES LIST */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-white font-serif text-lg mb-4 tracking-wide">Выберите процедуру:</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {SERVICES.map((srv) => {
                      const isSelected = selectedService.id === srv.id;
                      return (
                        <button
                          key={srv.id}
                          onClick={() => {
                            setSelectedService(srv);
                            setValidationError("");
                          }}
                          className={`p-4 rounded-xl border text-left flex justify-between items-start transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#1c1917] border-[#d49e3b] shadow-md shadow-[#d49e3b]/5' 
                              : 'bg-neutral-900/60 border-[#292524] hover:bg-neutral-900'
                          }`}
                        >
                          <div className="space-y-1.5 max-w-[80%]">
                            <div className="flex items-center gap-2">
                              {isSelected && <Bookmark className="w-3.5 h-3.5 text-[#d49e3b] fill-[#d49e3b]" />}
                              <span className="text-white text-xs sm:text-sm font-bold tracking-wide">{srv.name}</span>
                            </div>
                            <p className="text-neutral-400 text-[11px] sm:text-xs font-light leading-relaxed">{srv.description}</p>
                            
                            {/* Short Features List */}
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {srv.premiumFeatures.slice(0, 2).map((pf, idx) => (
                                <span key={idx} className="text-[9px] text-neutral-400 bg-neutral-950 px-2 py-0.5 rounded border border-[#292524]">
                                  &bull; {pf}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div className="text-right flex flex-col items-end shrink-0 pl-4">
                            <span className="text-[#ebd18b] font-mono text-xs sm:text-sm font-bold">
                              {srv.id === "italian-extensions" || srv.id === "ultrasonic-extensions" ? `от ${srv.priceMin} ₽` : `от ${srv.priceMin.toLocaleString('ru-RU')} ₽`}
                            </span>
                            <span className="text-[9px] text-neutral-500 mt-0.5 whitespace-nowrap">{srv.unit}</span>
                            <span className="text-[10px] text-neutral-400 mt-4 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#d49e3b]" />
                              ~{srv.durationMin} мин.
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: SELECT STYLIST */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-white font-serif text-lg mb-4 tracking-wide">Выберите личного стилиста:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {MASTERS.map((m) => {
                      const isSelected = selectedMaster.id === m.id;
                      return (
                        <button
                          key={m.id}
                          onClick={() => {
                            setSelectedMaster(m);
                            setValidationError("");
                          }}
                          className={`p-5 rounded-xl border text-left flex flex-col justify-between h-72 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-[#1c1917] border-[#d49e3b] shadow-md' 
                              : 'bg-neutral-900/60 border-[#292524] hover:bg-neutral-900'
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <img src={m.avatar} alt={m.name} className="w-12 h-12 rounded-full border border-[#d49e3b]/40 object-cover" />
                              <div>
                                <h4 className="text-white text-xs font-bold">{m.name}</h4>
                                <span className="text-[#ebd18b] text-[9px] tracking-widest uppercase font-semibold block mt-0.5">{m.role}</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2 text-[10px] text-neutral-400 font-medium">
                              <span>★ {m.rating}</span>
                              <span>&bull;</span>
                              <span>{m.experienceYears} лет опыта</span>
                            </div>

                            <p className="text-neutral-400 text-[10px] font-light italic leading-normal line-clamp-4">
                              &ldquo;{m.bio}&rdquo;
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#292524] flex justify-between items-center text-[9px]">
                            <span className="text-neutral-500">Почерк: <span className="text-neutral-300 font-medium">{m.popularFor}</span></span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: SELECT DATE & TIME SLOT */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-serif text-lg mb-2 tracking-wide">1. Укажите дату посещения:</h3>
                    <p className="text-neutral-500 text-xs font-light mb-4">Ближайшие свободные окна для {selectedMaster.name}</p>
                    
                    {/* Horizontal Date Picker */}
                    <div className="flex space-x-2 overflow-x-auto pb-3 custom-scrollbar">
                      {datesList.map((dt) => {
                        const isChosen = selectedDateObj?.dateString === dt.dateString;
                        return (
                          <button
                            key={dt.dateString}
                            onClick={() => {
                              setSelectedDateObj(dt);
                              setValidationError("");
                            }}
                            className={`flex flex-col items-center justify-center p-3.5 rounded-xl border min-w-[70px] cursor-pointer transition-all ${
                              isChosen 
                                ? 'bg-[#d49e3b] border-[#d49e3b] text-[#0c0a09]' 
                                : 'bg-neutral-900/80 border-[#292524] text-neutral-300 hover:border-neutral-700'
                            }`}
                          >
                            <span className={`text-[9px] uppercase tracking-wider font-bold ${isChosen ? 'text-neutral-950/70' : 'text-neutral-500'}`}>
                              {dt.dayName}
                            </span>
                            <span className="text-base font-serif font-semibold mt-1">
                              {dt.dayNumber}
                            </span>
                            <span className={`text-[8px] tracking-wide mt-1 font-light ${isChosen ? 'text-neutral-950/80' : 'text-neutral-400'}`}>
                              {dt.monthName.slice(0, 3)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-white font-serif text-lg mb-2 tracking-wide">2. Доступное время визита:</h3>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {selectedMaster.timeSlots.map((slot) => {
                        const isSlotChosen = selectedTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            onClick={() => {
                              setSelectedTimeSlot(slot);
                              setValidationError("");
                            }}
                            className={`py-3 rounded text-center font-mono text-xs font-semibold cursor-pointer transition-colors border ${
                              isSlotChosen 
                                ? 'bg-gradient-to-r from-[#d49e3b] to-[#bd812a] border-[#d49e3b] text-neutral-950' 
                                : 'bg-neutral-950 border-[#292524] text-neutral-300 hover:border-neutral-500'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-[10px] text-neutral-500 font-light block mt-3">
                      *Средняя продолжительность процедуры составляет {selectedService.durationMin} минут ({Math.round(selectedService.durationMin / 60 * 10) / 10} часа).
                    </span>
                  </div>
                </div>
              )}

              {/* STEP 4: CLIENT DATA & FORM SUBMITAL */}
              {currentStep === 4 && (
                <form onSubmit={handleSubmitBooking} className="space-y-6">
                  <h3 className="text-white font-serif text-lg mb-4 tracking-wide">Контактные данные для бронирования:</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full name input */}
                    <div className="space-y-1.5">
                      <label className="text-neutral-400 text-[10px] font-bold uppercase tracking-wider block">
                        Имя и Фамилия <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-neutral-500 absolute left-3 top-3.5" />
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Анна Ковалева"
                          className="w-full bg-neutral-950 border border-[#292524] rounded px-10 py-3 text-white text-xs placeholder-neutral-600 focus:outline-none focus:border-[#d49e3b]"
                        />
                      </div>
                    </div>

                    {/* Phone number with Russia fallback format */}
                    <div className="space-y-1.5">
                      <label className="text-neutral-400 text-[10px] font-bold uppercase tracking-wider block">
                        Номер мобильного <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-neutral-500 absolute left-3 top-3.5" />
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+7 (999) 123-45-67"
                          className="w-full bg-neutral-950 border border-[#292524] rounded px-10 py-3 text-white text-xs placeholder-neutral-600 focus:outline-none focus:border-[#d49e3b]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {/* Email address */}
                    <div className="space-y-1.5">
                      <label className="text-neutral-400 text-[10px] font-bold uppercase tracking-wider block">
                        Электронная почта (для подтверждения)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-neutral-500 absolute left-3 top-3.5" />
                        <input
                          type="email"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="yourname@gmail.com"
                          className="w-full bg-neutral-950 border border-[#292524] rounded px-10 py-3 text-white text-xs placeholder-neutral-600 focus:outline-none focus:border-[#d49e3b]"
                        />
                      </div>
                    </div>

                    {/* Special notes */}
                    <div className="space-y-1.5">
                      <label className="text-neutral-400 text-[10px] font-bold uppercase tracking-wider block">
                        Особые пожелания или комментарии к заказу
                      </label>
                      <div className="relative">
                        <MessageSquare className="w-4 h-4 text-neutral-500 absolute left-3 top-3.5" />
                        <textarea
                          rows={3}
                          value={additionalComments}
                          onChange={(e) => setAdditionalComments(e.target.value)}
                          placeholder="Например: свои донорские волосы уже есть / необходима консультация по густоте на месте..."
                          className="w-full bg-neutral-950 border border-[#292524] rounded pl-10 pr-4 py-3 text-white text-xs placeholder-neutral-600 focus:outline-none focus:border-[#d49e3b] resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Free water tea tag */}
                  <div className="p-3 bg-neutral-900 border border-[#292524] rounded text-[10px] text-neutral-400 flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[#d49e3b] shrink-0" />
                    <span>Для гостей предусмотрен свежий чай, элитный кофе, бокал Prosecco бесплатно, а также охраняемое парковочное место.</span>
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#d49e3b] to-[#bd812a] text-neutral-950 font-bold uppercase tracking-widest text-xs rounded shadow-lg hover:from-[#dfb75f] cursor-pointer text-center"
                  >
                    Подтвердить бронирование услуги
                  </button>
                </form>
              )}

            </div>

            {/* Bottom Actions back and forward */}
            <div className="flex justify-between items-center border-t border-[#292524] pt-6 mt-8">
              <button
                disabled={currentStep === 1}
                onClick={handleStepBack}
                className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                  currentStep === 1 ? 'text-neutral-600 cursor-not-allowed' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Назад</span>
              </button>

              {currentStep < 4 && (
                <button
                  onClick={handleStepNext}
                  className="flex items-center gap-1.5 text-xs text-[#d49e3b] font-bold uppercase tracking-wider hover:text-[#ebd18b] cursor-pointer"
                >
                  <span>Далее</span>
                  <ChevronRight className="w-4 h-4 text-[#d49e3b]" />
                </button>
              )}
            </div>

          </div>

          {/* Right Summary Invoice Receipt Sidebar */}
          <div className="lg:col-span-4 bg-gradient-to-b from-[#1c1917] to-[#12100e] border border-[#292524] p-6 rounded-2xl space-y-6 flex flex-col justify-between self-start shadow-xl">
            
            <div className="space-y-4">
              <h3 className="text-white font-serif font-medium text-base border-b border-[#292524] pb-4 tracking-wide">
                Детали Вашего Визита
              </h3>

              {/* Calculated Spec parameters if preselectedPreset */}
              {preselectedPreset && (
                <div className="p-3 bg-gradient-to-r from-[#d49e3b]/10 to-transparent border border-[#d49e3b]/35 rounded text-[10px] text-neutral-300 relative">
                  <span className="text-[#ebd18b] font-bold font-sans uppercase block text-[9px] mb-1">Рассчитано по калькулятору:</span>
                  <p className="leading-snug">Срез: <span className="text-white font-semibold">{preselectedPreset.hairCategory}</span></p>
                  <p className="leading-snug mt-0.5">Длина: <span className="text-white font-semibold">{preselectedPreset.length} см</span></p>
                  <p className="leading-snug mt-0.5">Количество: <span className="text-white font-semibold">{preselectedPreset.strands} капсул</span></p>
                  
                  <button 
                    onClick={onCancelPreset}
                    className="absolute top-2 right-2 text-neutral-400 hover:text-red-400 text-[9px] underline cursor-pointer"
                  >
                    сбросить
                  </button>
                </div>
              )}

              {/* Service details review */}
              <div className="flex justify-between items-start gap-3">
                <FileText className="w-5 h-5 text-[#d49e3b] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="text-neutral-500 uppercase text-[9px] tracking-wider font-bold block">Услуга:</span>
                  <span className="text-white font-semibold block mt-0.5 leading-tight">{selectedService.name}</span>
                  <span className="text-neutral-400 text-[10px] block mt-0.5">Длительность: ~{selectedService.durationMin} минут</span>
                </div>
              </div>

              {/* Master details review */}
              <div className="flex justify-between items-start gap-3">
                <User className="w-5 h-5 text-[#d49e3b] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="text-neutral-500 uppercase text-[9px] tracking-wider font-bold block">Мастер:</span>
                  <span className="text-white font-semibold block mt-0.5">{selectedMaster.name}</span>
                  <span className="text-[#ebd18b] text-[10px] block mt-0.5">{selectedMaster.role}</span>
                </div>
              </div>

              {/* Date details review */}
              <div className="flex justify-between items-start gap-3">
                <CalendarIcon className="w-5 h-5 text-[#d49e3b] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="text-neutral-500 uppercase text-[9px] tracking-wider font-bold block">Дата &amp; Время:</span>
                  {selectedDateObj && selectedTimeSlot ? (
                    <span className="text-white font-semibold block mt-0.5">
                      {selectedDateObj.dayNumber} {selectedDateObj.monthName} 2026 г., в {selectedTimeSlot} ({selectedDateObj.dayName})
                    </span>
                  ) : (
                    <span className="text-neutral-600 italic block mt-0.5">Не выбрано</span>
                  )}
                </div>
              </div>

              <div className="border-t border-[#292524] pt-4 flex justify-between items-baseline">
                <span className="text-[#a8a29e] text-[10px] uppercase tracking-wider font-bold">ИТОГОВАЯ СМЕТА:</span>
                <span className="text-[#ebd18b] font-mono font-bold text-xl tracking-wide">{getDisplayPrice()}</span>
              </div>
            </div>

            {/* Address box footer receipt */}
            <div className="p-3 bg-[#0c0a09] rounded-xl border border-[#292524] text-[10px] text-neutral-400 space-y-1">
              <span className="text-white font-semibold tracking-wide uppercase text-[8px] block">Адрес Ателье:</span>
              <p className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#d49e3b]" />
                Москва, Малая Бронная, д. 22, стр. 1
              </p>
            </div>

          </div>
          
        </div>

      </div>
    </section>
  );
};
