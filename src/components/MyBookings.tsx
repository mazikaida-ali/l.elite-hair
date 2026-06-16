/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking } from '../types';
import { 
  X, Calendar, Clock, Scissors, User, MapPin, 
  Trash2, Mail, Phone, Heart, DollarSign 
} from 'lucide-react';

interface MyBookingsProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
}

export const MyBookings: React.FC<MyBookingsProps> = ({
  isOpen,
  onClose,
  bookings,
  onCancelBooking
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-neutral-950"
        />

        {/* Slide-out Panel content */}
        <motion.div 
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md h-full bg-[#12100e] border-l border-[#292524] shadow-2xl z-10 flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#292524] flex justify-between items-center bg-[#0c0a09]">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#d49e3b]" />
              <h2 className="text-white font-serif text-lg font-medium tracking-wide">Мои Визиты в Салон</h2>
            </div>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-neutral-950 border border-[#292524] flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Bookings List scroll container */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 custom-scrollbar">
            {bookings.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 rounded-full bg-neutral-900 border border-[#292524] flex items-center justify-center mx-auto">
                  <Heart className="w-6 h-6 text-neutral-600" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-white text-sm font-medium">У вас пока нет активных записей</h4>
                  <p className="text-neutral-500 text-xs font-light max-w-[240px] mx-auto leading-relaxed">
                    Все ваши будущие посещения на Патриарших прудах будут отображаться здесь.
                  </p>
                </div>
              </div>
            ) : (
              bookings.map((booking) => (
                <div 
                  key={booking.id} 
                  className="bg-[#1c1917]/80 rounded-xl border border-[#292524] p-5 space-y-4 relative overflow-hidden group hover:border-[#ebd18b]/30 transition-colors"
                >
                  {/* Luxury Ticket outline styling */}
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#d49e3b]"></div>
                  
                  {/* Client Info, Date, Time */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-neutral-500 text-[9px] uppercase tracking-wider font-bold block">Дата визита:</span>
                      <h4 className="text-white text-sm font-serif font-semibold mt-1 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#d49e3b]" />
                        {new Date(booking.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
                      </h4>
                      <p className="text-neutral-400 text-xs font-mono mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#d49e3b]" />
                        Время: {booking.time}
                      </p>
                    </div>

                    {/* Delete booking action */}
                    <button
                      onClick={() => {
                        if (confirm("Вы действительно хотите отменить запись?")) {
                          onCancelBooking(booking.id);
                        }
                      }}
                      className="text-neutral-500 hover:text-red-400 p-1.5 rounded bg-neutral-950 border border-[#292524] transition-colors cursor-pointer"
                      title="Отменить бронирование"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Service, Master labels */}
                  <div className="space-y-2 pt-2 border-t border-[#292524] text-xs">
                    <div>
                      <span className="text-neutral-500 text-[8px] uppercase tracking-wider block">Услуга:</span>
                      <span className="text-white font-medium block mt-0.5 leading-tight">{booking.serviceName}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div>
                        <span className="text-neutral-500 text-[8px] uppercase tracking-wider block">Стилист:</span>
                        <span className="text-white font-medium block mt-0.5">{booking.masterName}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 text-[8px] uppercase tracking-wider block">Стоимость визита:</span>
                        <span className="text-[#ebd18b] font-mono font-bold block mt-0.5">
                          {booking.calculatedPrice.toLocaleString('ru-RU')} ₽
                        </span>
                      </div>
                    </div>

                    {/* Preset parameters note if custom */}
                    {booking.hairCategoryRequested && (
                      <div className="bg-neutral-950 p-2.5 rounded border border-[#292524] text-[10px] text-neutral-400 mt-2">
                        <p className="leading-tight"><span className="text-neutral-500 font-bold uppercase text-[8px] block mb-1">Параметры наращивания:</span></p>
                        <p className="font-medium text-neutral-300">
                          {booking.hairCategoryRequested} • {booking.hairLengthRequested} см • {booking.strandsRequested} капсул
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Fixed footer summary contacts */}
          <div className="p-6 border-t border-[#292524] bg-[#0c0a09] space-y-4">
            <div className="text-center text-[10px] text-neutral-500 space-y-1">
              <p>Ждем вас по адресу: Малая Бронная, д. 22, стр. 1</p>
              <p>Телефон салона: +7 (495) 120-40-50</p>
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white border border-[#292524] text-xs font-bold uppercase tracking-wider rounded cursor-pointer text-center"
            >
              Вернуться на Главную
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
