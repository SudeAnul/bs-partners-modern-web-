/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, CreditCard, CheckCircle, FileText, ArrowLeft } from 'lucide-react';
import { Language, translations } from '../types';

interface ETahsilatProps {
  currentLang: Language;
  presetAmount?: string;
  presetRef?: string;
  onClearPreset?: () => void;
}

export default function ETahsilat({
  currentLang,
  presetAmount = '',
  presetRef = '',
  onClearPreset,
}: ETahsilatProps) {
  const t = translations[currentLang];

  const [refNo, setRefNo] = useState(presetRef);
  const [amount, setAmount] = useState(presetAmount);
  const [currency, setCurrency] = useState('TRY');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.slice(0, 2)}/${v.slice(2, 4)}`;
    }
    return v;
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardExpiry(formatExpiry(e.target.value));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refNo || !amount || !cardName || cardNumber.length < 15 || cardExpiry.length < 4 || cardCvc.length < 3) {
      alert('Lütfen tüm ödeme alanlarını eksiksiz doldurunuz.');
      return;
    }
    setTransactionId(`TXN-${Math.floor(10000000 + Math.random() * 90000000)}`);
    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setCardName('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvc('');
    if (onClearPreset) {
      onClearPreset();
    } else {
      setRefNo('');
      setAmount('');
    }
  };

  return (
    <section className="py-28 px-8 sm:px-12 bg-[#F4F9FF] relative min-h-[96vh] border-t border-blue-100/40">
      {/* Background soft glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#0284C7]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-sans font-bold tracking-[0.45em] text-[#0284C7] uppercase block mb-3.5">
            PRIVATE GATEWAY
          </span>
          <h2 className="font-serif font-light text-3xl sm:text-4xl text-stone-900 mb-4 tracking-tight leading-none">
            {t.tahsilatTitle}
          </h2>
          <p className="text-stone-600 font-sans font-medium max-w-2xl mx-auto text-xs leading-relaxed">
            {t.tahsilatSubtitle}
          </p>
        </div>

        {!isSuccess ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Frosted Card & Gateway Badging */}
            <div className="lg:col-span-5 flex flex-col items-center space-y-10">
              
              {/* 3D FROSTED METALLIC CARD */}
              <div className="w-full max-w-[340px] h-[215px] perspective-1000">
                <div
                  className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Card Front (Sleek Obsidian Design with Gold Lining) */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#0369A1] p-7 border border-blue-300/30 backface-hidden flex flex-col justify-between shadow-xl relative overflow-hidden">
                    {/* Golden luxury overlay pattern */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.1] to-transparent pointer-events-none" />
                    
                    <div className="flex justify-between items-start z-10">
                      <div className="flex flex-col">
                        <span className="font-serif font-medium tracking-[0.2em] text-white text-sm">B<span className="text-white/60">&</span>S</span>
                        <span className="text-[6px] font-mono text-white/70 tracking-[0.4em] uppercase -mt-1 font-bold">PARTNERS</span>
                      </div>
                      {/* Frosted Gold Smart Chip */}
                      <div className="w-11 h-8 bg-gradient-to-br from-white/50 via-white/20 to-transparent rounded-lg border border-white/30 shadow-inner flex items-center justify-center">
                        <div className="grid grid-cols-3 gap-1 w-5 h-4 opacity-30">
                          <div className="border border-stone-900 rounded-sm" />
                          <div className="border border-stone-900 rounded-sm" />
                          <div className="border border-stone-900 rounded-sm" />
                          <div className="border border-stone-900 rounded-sm" />
                          <div className="border border-stone-900 rounded-sm" />
                          <div className="border border-stone-900 rounded-sm" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4.5 z-10">
                      {/* Card Number */}
                      <div className="font-mono text-base tracking-[0.18em] text-[#F3F4F6]">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </div>

                      <div className="flex justify-between items-end">
                        <div className="flex flex-col max-w-[65%]">
                          <span className="text-[7px] text-white/60 font-mono tracking-widest font-bold">CARDHOLDER</span>
                          <span className="text-[11px] font-sans font-bold text-white tracking-wide uppercase truncate">
                            {cardName || 'İSİM SOYİSİM'}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[7px] text-white/60 font-mono tracking-widest font-bold">VALID THRU</span>
                          <span className="text-[11px] font-mono font-bold text-white">
                            {cardExpiry || 'AA/YY'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Back (Magnetic Stripe & Signature Deck) */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl bg-[#0F172A] border border-slate-700 rotate-y-180 backface-hidden flex flex-col justify-between py-6 shadow-xl overflow-hidden">
                    <div className="w-full h-11 bg-stone-950" />
                    <div className="px-6 space-y-5">
                      <div className="flex items-center justify-end space-x-3.5">
                        <span className="text-[8px] text-white/60 font-mono font-bold">SECURE CVC</span>
                        <div className="bg-stone-950 text-white font-mono text-xs font-bold px-3 py-2 rounded text-right tracking-widest w-16 shadow-inner border border-stone-800">
                          {cardCvc || '•••'}
                        </div>
                      </div>
                      <div className="text-[6.5px] text-stone-400 font-sans leading-relaxed text-center tracking-wide uppercase">
                        This interface is secured with 3D Secure 2.0 and 256-Bit SSL encryption. B&S Partners international firm.
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Informative Security Deck */}
              <div className="bg-white border border-slate-100 p-6 rounded-2xl flex items-start space-x-4 w-full shadow-md">
                <ShieldAlert className="w-5 h-5 text-[#0284C7] flex-shrink-0 mt-0.5 stroke-[1.5]" />
                <div className="text-[11px] font-sans text-stone-500 leading-relaxed">
                  <span className="text-stone-850 font-bold block mb-1">GÜVENLİK BİLGİLENDİRMESİ</span>
                  Ödemeleriniz TCMB lisanslı yetkili ödeme kuruluşları altyapısıyla şifreli olarak gerçekleşir. Kart verileriniz asla sistemimize kaydedilmez.
                </div>
              </div>

            </div>

            {/* Right Column: Dynamic Form */}
            <div className="lg:col-span-7">
              <motion.form
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-stone-200 p-8 sm:p-10 rounded-2xl shadow-xl space-y-6 backdrop-blur-md"
                onSubmit={handleSubmit}
              >
                {/* 1. Transaction Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-sans font-bold tracking-[0.2em] text-stone-500 uppercase">
                      {t.tahsilatInvoiceNo} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Örn: AR-2026-9482"
                      value={refNo}
                      onChange={(e) => setRefNo(e.target.value)}
                      className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full px-5 py-3 text-xs text-stone-950 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-sans font-bold tracking-[0.2em] text-stone-500 uppercase">
                      {t.tahsilatAmount} *
                    </label>
                    <div className="flex rounded-full overflow-hidden border border-stone-200 focus-within:border-[#0284C7] transition-all bg-stone-50/50">
                      <input
                        type="number"
                        required
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-transparent px-5 py-3 text-xs text-stone-950 focus:outline-none"
                      />
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className="bg-white text-[#0284C7] font-sans font-bold text-[10px] px-4.5 focus:outline-none border-l border-stone-250 cursor-pointer"
                      >
                        <option value="TRY">₺ (TRY)</option>
                        <option value="USD">$ (USD)</option>
                        <option value="EUR">€ (EUR)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Cardholder Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-sans font-bold tracking-[0.2em] text-stone-500 uppercase">
                    {t.tahsilatCardName} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="KART ÜZERİNDEKİ AD SOYAD"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full px-5 py-3 text-xs text-stone-950 focus:outline-none transition-all uppercase"
                  />
                </div>

                {/* 3. Card Number */}
                <div className="space-y-2">
                  <label className="text-[10px] font-sans font-bold tracking-[0.2em] text-stone-500 uppercase">
                    {t.tahsilatCardNumber} *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      maxLength={19}
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full pl-5 pr-12 py-3 text-xs text-stone-950 focus:outline-none transition-all"
                    />
                    <CreditCard className="absolute right-4.5 top-3.5 w-4.5 h-4.5 text-stone-400 stroke-[1.5]" />
                  </div>
                </div>

                {/* 4. Expiry & CVC */}
                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-sans font-bold tracking-[0.2em] text-stone-500 uppercase">
                      Son Kullanma *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={5}
                      placeholder="AA/YY"
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full px-5 py-3 text-xs text-stone-950 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-sans font-bold tracking-[0.2em] text-stone-500 uppercase">
                      CVC / CVV *
                    </label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      placeholder="•••"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value.replace(/[^0-9]/g, ''))}
                      onFocus={() => setIsFlipped(true)}
                      onBlur={() => setIsFlipped(false)}
                      className="w-full bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full px-5 py-3 text-xs text-stone-950 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-sans font-bold text-[9px] tracking-[0.25em] uppercase transition-all duration-500 cursor-pointer shadow-md"
                >
                  {t.tahsilatPayButton}
                </button>

              </motion.form>
            </div>

          </div>
        ) : (
          /* Redesigned Premium Printable Receipt */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl mx-auto bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xl"
          >
            {/* Success ribbon */}
            <div className="bg-stone-50 p-10 text-center border-b border-stone-100 space-y-4">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-inner">
                <CheckCircle className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-2xl text-stone-900 tracking-wide">{t.tahsilatSuccess}</h3>
                <p className="text-stone-600 font-sans text-xs max-w-sm mx-auto leading-relaxed mt-1">
                  {t.tahsilatSuccessDesc}
                </p>
              </div>
            </div>

            {/* Receipt Details Box */}
            <div className="p-8 sm:p-10 space-y-8 font-sans">
              <div className="flex items-center space-x-2.5 text-[#0284C7] text-[9px] font-bold tracking-[0.3em] uppercase">
                <FileText className="w-4 h-4 stroke-[1.5]" />
                <span>RESMİ ÖDEME MAKBUZU</span>
              </div>

              {/* Parchment Grid */}
              <div className="border border-blue-100 bg-blue-50/40 rounded-2xl p-6.5 space-y-4 shadow-inner">
                <div className="flex justify-between border-b border-blue-50/40 pb-3 text-xs">
                  <span className="text-stone-500 font-medium">Ödeyen:</span>
                  <span className="text-stone-900 font-bold uppercase tracking-wide">{cardName}</span>
                </div>
                <div className="flex justify-between border-b border-blue-50/40 pb-3 text-xs">
                  <span className="text-stone-500 font-medium">Referans No:</span>
                  <span className="text-[#0284C7] font-bold font-mono tracking-wide">{refNo}</span>
                </div>
                <div className="flex justify-between border-b border-blue-50/40 pb-3 text-xs">
                  <span className="text-stone-500 font-medium">İşlem Kimliği (ID):</span>
                  <span className="text-stone-700 font-mono text-[11px] font-bold">{transactionId}</span>
                </div>
                <div className="flex justify-between border-b border-blue-50/40 pb-3 text-xs">
                  <span className="text-stone-500 font-medium">İşlem Tarihi:</span>
                  <span className="text-stone-700 font-bold">{new Date().toLocaleDateString('tr-TR')}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-stone-600 text-sm font-bold">Toplam Tutar:</span>
                  <span className="text-[#0284C7] text-lg font-extrabold font-mono">
                    {Number(amount).toLocaleString('tr-TR')} {currency === 'TRY' ? '₺' : currency === 'USD' ? '$' : '€'}
                  </span>
                </div>
              </div>

              <div className="text-[10px] text-stone-400 leading-relaxed text-center italic max-w-sm mx-auto">
                B&S PARTNERS ULUSLARARASI ORTAKLIK. Bu dijital belge yasal bir makbuz olup, resmi e-arşiv faturanız sistemimiz tarafından tescillenerek mail adresinize gönderilecektir.
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-4 border-t border-stone-100">
                <button
                  onClick={handleReset}
                  className="flex-1 py-4 px-5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 text-[9px] font-sans font-bold uppercase tracking-[0.2em] transition-all duration-500 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
                  Yeni Ödeme
                </button>
                <button
                  onClick={() => window.print()}
                  className="py-4 px-6 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-[9px] font-sans font-bold uppercase tracking-[0.2em] transition-all duration-500 cursor-pointer shadow-md"
                >
                  Makbuzu Yazdır
                </button>
              </div>
            </div>

          </motion.div>
        )}

      </div>
    </section>
  );
}
