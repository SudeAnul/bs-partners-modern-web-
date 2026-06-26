/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Video, MapPin, Clock, ArrowRight, CreditCard, Download, QrCode, Sparkles, ChevronRight } from 'lucide-react';
import { Language, translations } from '../types';

interface ERandevuProps {
  currentLang: Language;
  onProceedToPayment: (amount: string, ref: string) => void;
}

export default function ERandevu({ currentLang, onProceedToPayment }: ERandevuProps) {
  const t = translations[currentLang];

  const [selectedLawyer, setSelectedLawyer] = useState('');
  const [meetingType, setMeetingType] = useState<'video' | 'office'>('video');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const lawyers = [
    {
      id: 'lawyer1',
      name: t.randevuLawyer1,
      title: t.randevuLawyer1Title,
      avatar: 'BŞ',
      color: 'from-amber-500/10 to-transparent',
    },
    {
      id: 'lawyer2',
      name: t.randevuLawyer2,
      title: t.randevuLawyer2Title,
      avatar: 'SÖ',
      color: 'from-amber-600/10 to-transparent',
    },
    {
      id: 'lawyer3',
      name: t.randevuLawyer3,
      title: t.randevuLawyer3Title,
      avatar: 'MV',
      color: 'from-yellow-600/10 to-transparent',
    },
  ];

  const dates = [
    { label: 'Pazartesi, 29 Haziran', value: '2026-06-29' },
    { label: 'Salı, 30 Haziran', value: '2026-06-30' },
    { label: 'Çarşamba, 01 Temmuz', value: '2026-07-01' },
    { label: 'Perşembe, 02 Temmuz', value: '2026-07-02' },
    { label: 'Cuma, 03 Temmuz', value: '2026-07-03' },
  ];

  const times = ['09:30', '11:00', '14:00', '15:30', '17:00'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLawyer || !selectedDate || !selectedTime || !name || !email) {
      alert('Lütfen tüm gerekli alanları doldurunuz.');
      return;
    }
    const ref = `AP-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
    setIsSuccess(true);
  };

  const selectedLawyerDetails = lawyers.find(l => l.id === selectedLawyer);

  return (
    <section className="py-28 px-8 sm:px-12 bg-[#F4F9FF] relative min-h-[96vh] border-t border-blue-100/40">
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[#0284C7]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-sans font-bold tracking-[0.45em] text-[#0284C7] uppercase block mb-3.5">
            CONCIERGE DESK
          </span>
          <h2 className="font-serif font-light text-3xl sm:text-4xl text-stone-900 mb-4 tracking-tight leading-none">
            {t.randevuTitle}
          </h2>
          <p className="text-stone-600 font-sans font-medium max-w-2xl mx-auto text-xs leading-relaxed">
            {t.randevuSubtitle}
          </p>
        </div>

        {!isSuccess ? (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-stone-200/80 p-8 sm:p-12 rounded-2xl shadow-xl space-y-12 backdrop-blur-md"
            onSubmit={handleSubmit}
          >
            {/* 1. Attorney Selection */}
            <div className="space-y-5">
              <label className="text-[10px] font-sans font-bold tracking-[0.3em] text-[#0284C7] uppercase block">
                01. {t.randevuSelectLawyer} <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {lawyers.map((lawyer) => (
                  <div
                    key={lawyer.id}
                    onClick={() => setSelectedLawyer(lawyer.id)}
                    className={`cursor-pointer border p-5 rounded-xl flex flex-col justify-between h-40 transition-all duration-500 relative overflow-hidden ${
                      selectedLawyer === lawyer.id
                        ? 'border-[#0284C7] bg-[#F4F9FF] shadow-sm'
                        : 'border-stone-200 bg-white hover:border-stone-400 hover:bg-stone-50/50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-full border border-[#0284C7]/30 flex items-center justify-center font-serif text-[#0284C7] font-bold text-xs bg-blue-50">
                        {lawyer.avatar}
                      </div>
                      {selectedLawyer === lawyer.id && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7] ring-4 ring-[#0284C7]/10 animate-pulse" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-stone-900 tracking-wide mb-1">{lawyer.name}</h4>
                      <p className="text-[10px] text-stone-500 font-sans leading-relaxed line-clamp-2">{lawyer.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Meeting Medium */}
            <div className="space-y-5">
              <label className="text-[10px] font-sans font-bold tracking-[0.3em] text-[#0284C7] uppercase block">
                02. DANIŞMANLIK FORMATI
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <button
                  type="button"
                  onClick={() => setMeetingType('video')}
                  className={`py-4 px-6 rounded-full border flex items-center justify-center space-x-3 text-[9px] font-sans font-bold tracking-[0.2em] transition-all duration-500 cursor-pointer ${
                    meetingType === 'video'
                      ? 'border-[#0284C7] bg-blue-50 text-[#0284C7]'
                      : 'border-stone-200 bg-white text-stone-500 hover:border-stone-300'
                  }`}
                >
                  <Video className="w-4 h-4 stroke-[1.5]" />
                  <span>ÇEVRİMİÇİ (ZOOM / TEAMS)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMeetingType('office')}
                  className={`py-4 px-6 rounded-full border flex items-center justify-center space-x-3 text-[9px] font-sans font-bold tracking-[0.2em] transition-all duration-500 cursor-pointer ${
                    meetingType === 'office'
                      ? 'border-[#0284C7] bg-blue-50 text-[#0284C7]'
                      : 'border-stone-200 bg-white text-stone-500 hover:border-stone-300'
                  }`}
                >
                  <MapPin className="w-4 h-4 stroke-[1.5]" />
                  <span>KANZLEI / OFİS TOPLANTISI</span>
                </button>
              </div>
            </div>

            {/* 3. Date & Time Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-[10px] font-sans font-bold tracking-[0.3em] text-[#0284C7] uppercase block">
                  03. {t.randevuSelectDate} <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2.5">
                  {dates.map((date) => (
                    <div
                      key={date.value}
                      onClick={() => setSelectedDate(date.value)}
                      className={`cursor-pointer p-3.5 border rounded-full text-xs font-sans font-bold flex items-center justify-between px-6 transition-all duration-500 ${
                        selectedDate === date.value
                          ? 'border-[#0284C7] bg-blue-50 text-[#0284C7]'
                          : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                      }`}
                    >
                      <span>{date.label}</span>
                      <Calendar className="w-3.5 h-3.5 text-stone-400 stroke-[1.5]" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-sans font-bold tracking-[0.3em] text-[#0284C7] uppercase block">
                  04. {t.randevuSelectTime} <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {times.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-3.5 rounded-full border text-[11px] font-sans font-bold transition-all duration-500 cursor-pointer ${
                        selectedTime === time
                          ? 'border-[#0284C7] bg-blue-50 text-[#0284C7]'
                          : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                      }`}
                    >
                      <Clock className="w-3 h-3 inline-block mr-2 -mt-0.5 text-[#0284C7]/70" />
                      {time}
                    </button>
                  ))}
                </div>
                <div className="bg-stone-50 border border-stone-200 p-4.5 rounded-xl text-[10px] font-sans text-stone-500 mt-6 leading-relaxed">
                  ⏰ Tüm zaman dilimleri <span className="text-stone-850 font-bold">İstanbul (GMT+3)</span> saat dilimine göre yapılandırılmıştır.
                </div>
              </div>
            </div>

            {/* 4. Client Info Form */}
            <div className="space-y-6 pt-8 border-t border-stone-200">
              <label className="text-[10px] font-sans font-bold tracking-[0.3em] text-[#0284C7] uppercase block">
                05. KİŞİSEL & İLETİŞİM BİLGİLERİ
              </label>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-stone-500 tracking-wider uppercase">{t.randevuName} *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full px-5 py-3 text-xs text-stone-950 focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-stone-500 tracking-wider uppercase">{t.randevuEmail} *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full px-5 py-3 text-xs text-stone-950 focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-stone-500 tracking-wider uppercase">{t.randevuPhone}</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+90 5xx"
                    className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full px-5 py-3 text-xs text-stone-950 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-sans font-bold text-stone-500 tracking-wider uppercase">{t.randevuNotes}</span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-2xl p-4.5 text-xs text-stone-950 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-sans font-bold text-[9px] tracking-[0.25em] uppercase transition-all duration-500 cursor-pointer shadow-md"
            >
              {t.randevuSubmit}
            </button>

          </motion.form>
        ) : (
          /* Redesigned Premium Consultation Pass Ticket */
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xl relative animate-beam"
          >
            {/* Ticket Header */}
            <div className="bg-stone-50 border-b border-stone-100 px-8 py-5 flex items-center justify-between text-[#0284C7]">
              <div className="flex items-center space-x-3">
                <Sparkles className="w-4.5 h-4.5 stroke-[1.5]" />
                <span className="font-sans font-bold text-[10px] tracking-[0.25em] uppercase">CONSULTATION PASS</span>
              </div>
              <span className="font-mono text-xs font-bold tracking-wider">{bookingRef}</span>
            </div>

            {/* Ticket Body */}
            <div className="p-8 sm:p-10 space-y-8 relative">
              <div className="text-center space-y-2">
                <h3 className="font-serif font-bold text-2xl text-stone-900 tracking-wide">{t.randevuSuccess}</h3>
                <p className="text-stone-600 font-sans text-xs max-w-sm mx-auto leading-relaxed">
                  {t.randevuSuccessDesc}
                </p>
              </div>

              {/* Boarding-Pass Proportional Data Block */}
              <div className="border border-[#0284C7]/30 bg-[#F4F9FF] rounded-2xl p-6 relative overflow-hidden">
                {/* Visual horizontal ticket notch cutouts */}
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F4F9FF] border-r border-[#0284C7]/30" />
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F4F9FF] border-l border-[#0284C7]/30" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 px-4">
                  <div>
                    <span className="text-[9px] font-sans font-bold text-stone-500 tracking-wider uppercase block mb-1">DANIŞMAN AVUKAT</span>
                    <span className="text-stone-900 font-serif text-base font-bold">{selectedLawyerDetails?.name}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-sans font-bold text-stone-500 tracking-wider uppercase block mb-1">DANIŞAN KİŞİ</span>
                    <span className="text-stone-900 font-sans text-sm font-bold">{name}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-sans font-bold text-stone-500 tracking-wider uppercase block mb-1">DANIŞMANLIK FORMATI</span>
                    <span className="text-stone-700 font-sans text-xs uppercase flex items-center gap-1.5 font-bold">
                      {meetingType === 'video' ? <Video className="w-4 h-4 text-[#0284C7]" /> : <MapPin className="w-4 h-4 text-[#0284C7]" />}
                      {meetingType === 'video' ? 'ÇEVRİMİÇİ GÖRÜNTÜLÜ' : 'OFİS TOPLANTISI'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-sans font-bold text-stone-500 tracking-wider uppercase block mb-1">TARİH & SAAT</span>
                    <span className="text-[#0284C7] font-mono text-sm font-bold tracking-wide">{selectedDate} / {selectedTime}</span>
                  </div>
                </div>
              </div>

              {/* QR and Security */}
              <div className="flex flex-col items-center justify-center p-5 bg-stone-50 border border-stone-100 rounded-xl w-40 mx-auto space-y-2.5 shadow-inner">
                <QrCode className="w-24 h-24 text-[#0284C7]/80 stroke-[1]" />
                <span className="text-[7.5px] font-mono tracking-[0.25em] text-stone-500 font-bold uppercase">SECURE PORTAL PASS</span>
              </div>

              {/* Action Buttons with absolute design premium */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-stone-100">
                <button
                  onClick={() => onProceedToPayment('7500', bookingRef)}
                  className="flex-1 py-4 px-6 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-sans font-bold text-[9px] tracking-[0.2em] uppercase transition-all duration-500 flex items-center justify-center gap-2.5 cursor-pointer shadow-md"
                >
                  <CreditCard className="w-4 h-4 stroke-[1.5]" />
                  Şimdi Öde (7,500 ₺)
                </button>
                <button
                  onClick={() => window.print()}
                  className="py-4 px-6 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 text-[9px] font-sans font-bold uppercase tracking-[0.2em] transition-all duration-500 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 stroke-[1.5]" />
                  Yazdır
                </button>
              </div>
            </div>

          </motion.div>
        )}

      </div>
    </section>
  );
}
