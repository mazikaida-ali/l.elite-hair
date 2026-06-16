/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { MasterList } from './components/MasterList';
import { Calculator } from './components/Calculator';
import { Reviews } from './components/Reviews';
import { BookingForm } from './components/BookingForm';
import { MyBookings } from './components/MyBookings';
import { Footer } from './components/Footer';
import { Booking, Master, Service } from './types';
import { SERVICES, MASTERS } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, Sparkles, X, Calendar, Clock, 
  MapPin, Heart, Share2, CalendarCheck, Smile 
} from 'lucide-react';

export default function App() {
  // Bookings list database states
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('lelite_salon_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // UI state managers
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [preselectedMaster, setPreselectedMaster] = useState<Master | null>(null);
  
  // Custom calculator spec passing
  const [preselectedPreset, setPreselectedPreset] = useState<{
    hairCategory: string;
    length: number;
    strands: number;
    estimatedPrice: number;
  } | null>(null);

  // Completed reservation overlay state (luxury screen confirmation)
  const [latestConfirmedBooking, setLatestConfirmedBooking] = useState<Booking | null>(null);

  // Toast feedback notifications
  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    type: 'success' | 'info';
  }>({ show: false, message: '', type: 'success' });

  // Sync to local storage database
  useEffect(() => {
    try {
      localStorage.setItem('lelite_salon_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.error("Local storage permission error:", e);
    }
  }, [bookings]);

  // Toast helper trigger
  const triggerToast = useCallback((msg: string, typ: 'success' | 'info' = 'success') => {
    setToast({ show: true, message: msg, type: typ });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 4000);
  }, []);

  // Event callbacks
  const handleBookingSuccess = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
    setLatestConfirmedBooking(newBooking);
    triggerToast("Ваша запись успешно зарегистрирована!");
    
    // Auto clear preset parameters
    setPreselectedPreset(null);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
    triggerToast("Бронирование отменено.", "info");
  };

  // Pre-fill selection from Calculator output
  const handleSelectBookingPreset = (preset: {
    hairCategory: string;
    length: number;
    strands: number;
    estimatedPrice: number;
  }) => {
    setPreselectedPreset(preset);
    
    // Automatically pre-fill the service category to Microcapsules
    // because custom strand count matches standard microcapsules services
    const microcapsuleService = SERVICES.find(s => s.id === "italian-extensions") || SERVICES[0];
    
    setPreselectedMaster(MASTERS[0]); // fallback master E.Romanova

    triggerToast("Параметры калькулятора успешно загружены на форму записи!");
    
    // Smooth scroll to booking
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Pre-fill selection from portfolio items
  const handleSelectMasterFromPortfolio = (masterId: string) => {
    const matchedMaster = MASTERS.find(m => m.id === masterId);
    if (matchedMaster) {
      setPreselectedMaster(matchedMaster);
      triggerToast(`Стилист ${matchedMaster.name} выбран для вашего визита.`);
      
      // Scroll to booking form naturally
      const bookingSection = document.getElementById('booking');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Global CTA Trigger Button
  const handleGlobalBookClick = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0c0a09] min-h-screen text-neutral-300 antialiased font-sans selection:bg-[#d49e3b]/30 selection:text-white">
      
      {/* 1. Header Area Nav */}
      <Header 
        onBookClick={handleGlobalBookClick}
        onMyAppointmentsClick={() => setIsMyBookingsOpen(true)}
        activeBookingsCount={bookings.length}
      />

      {/* 2. Brand Hero Landing */}
      <Hero onBookClick={handleGlobalBookClick} />

      {/* 3. Before-After Portfolio Work Slider */}
      <Portfolio 
        onSelectMasterFromPortfolio={handleSelectMasterFromPortfolio}
        onBookClick={handleGlobalBookClick}
      />

      {/* 4. Moscow Stylists Showcase list */}
      <MasterList 
        onSelectMasterToBook={(master) => {
          setPreselectedMaster(master);
          triggerToast(`Мастер ${master.name} выбран.`);
        }}
        selectedMasterId={preselectedMaster?.id}
      />

      {/* 5. Cost Custom Calculator */}
      <Calculator onSelectBookingPreset={handleSelectBookingPreset} />

      {/* 6. Dynamic Registration Form */}
      <BookingForm 
        preselectedMaster={preselectedMaster}
        preselectedPreset={preselectedPreset}
        onBookingSuccess={handleBookingSuccess}
        onCancelPreset={() => {
          setPreselectedPreset(null);
          triggerToast("Индивидуальные параметры сброшены", "info");
        }}
      />

      {/* 7. Client Reviews testimonials */}
      <Reviews />

      {/* 8. Luxury Footer */}
      <Footer />

      {/* 9. Interactive Sidebar for Active Bookings list */}
      <MyBookings 
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
      />

      {/* Toast Notification float alert */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-6 z-50 p-4 rounded-xl bg-neutral-900 border border-[#d49e3b]/50 shadow-2xl flex items-center gap-3.5 max-w-sm"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              toast.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-[#d49e3b]/10 text-[#d49e3b]'
            }`}>
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white text-xs font-semibold">{toast.message}</p>
              <p className="text-[10px] text-neutral-400 mt-0.5">L&apos;Élite Hair Москва</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10. Booking Result Luxury Confirmed Ticket Modal */}
      <AnimatePresence>
        {latestConfirmedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-neutral-950"
              onClick={() => setLatestConfirmedBooking(null)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#12100e] border border-[#d49e3b]/50 rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6 z-10"
            >
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setLatestConfirmedBooking(null)}
                  className="w-8 h-8 rounded-full bg-[#1c1917] border border-[#292524] flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Verified Title Header */}
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                  <CalendarCheck className="w-8 h-8" />
                </div>
                <h3 className="text-white font-serif text-2xl tracking-wide font-medium">Визит подтвержден!</h3>
                <p className="text-emerald-500 font-semibold text-[10px] uppercase tracking-widest font-mono">L&apos;ÉLITE HAIR &bull; ПАТРИАРШИЕ ПРУДЫ</p>
              </div>

              {/* Receipt Body */}
              <div className="bg-[#1c1917] border border-[#292524] rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-start border-b border-[#292524] pb-3 text-xs">
                  <div>
                    <span className="text-neutral-500 uppercase text-[8px] font-bold tracking-wider">Гость визита</span>
                    <h4 className="text-white font-semibold text-sm mt-0.5">{latestConfirmedBooking.clientName}</h4>
                    <p className="text-neutral-400 mt-0.5">{latestConfirmedBooking.clientPhone}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-neutral-500 uppercase text-[8px] font-bold tracking-wider">Сессия №</span>
                    <h4 className="text-[#ebd18b] font-mono font-bold mt-0.5">{latestConfirmedBooking.id.slice(-6)}</h4>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#d49e3b]" /> Дата:
                    </span>
                    <span className="text-white font-medium">
                      {new Date(latestConfirmedBooking.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'short' })}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#d49e3b]" /> Время приема:
                    </span>
                    <span className="text-white font-mono font-medium">{latestConfirmedBooking.time}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-400 flex items-center gap-1.5">
                      <Smile className="w-3.5 h-3.5 text-[#d49e3b]" /> Стилист:
                    </span>
                    <span className="text-white font-medium">{latestConfirmedBooking.masterName}</span>
                  </div>

                  <div className="border-t border-[#292524] pt-3 flex justify-between items-baseline">
                    <span className="text-neutral-400 uppercase text-[9px] tracking-wider font-bold">Ориентировочная сумма:</span>
                    <span className="text-[#ebd18b] font-mono font-bold text-lg">{latestConfirmedBooking.calculatedPrice.toLocaleString('ru-RU')} ₽</span>
                  </div>
                </div>
              </div>

              {/* Location notice footer */}
              <div className="text-center space-y-2 text-[11px] text-neutral-400 leading-normal font-light">
                <p className="flex items-center justify-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#d49e3b]" />
                  <span>Адрес: Москва, Малая Бронная, д. 22, стр. 1 (Патриаршие)</span>
                </p>
                <p className="text-[10px] text-neutral-500 italic max-w-sm mx-auto mt-1">
                  *Мы отправили уведомление с деталями записи. Для отмены или переноса вы всегда можете воспользоваться кнопкой &laquo;Мои записи&raquo; в верхнем углу сайта.
                </p>
              </div>

              {/* Confirmation CTA close */}
              <button
                onClick={() => setLatestConfirmedBooking(null)}
                className="w-full py-4 bg-gradient-to-r from-[#d49e3b] to-[#bd812a] text-neutral-950 font-bold uppercase tracking-widest text-xs rounded shadow-lg shadow-[#d49e3b]/20 hover:from-[#dfb75f] cursor-pointer text-center"
              >
                Отлично, я приеду к назначенному времени!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
