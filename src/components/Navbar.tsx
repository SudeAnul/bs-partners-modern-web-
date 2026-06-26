/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Globe, Award, DollarSign, CalendarRange, Menu, X } from 'lucide-react';
import { Language, ActiveModule, translations } from '../types';

interface NavbarProps {
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
  activeModule: ActiveModule;
  setActiveModule: (module: ActiveModule) => void;
}

export default function Navbar({
  currentLang,
  setCurrentLang,
  activeModule,
  setActiveModule,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[currentLang];

  const handleNavClick = (module: ActiveModule) => {
    setActiveModule(module);
    setIsOpen(false);
    if (module === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAnchorClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (activeModule !== 'home') {
      setActiveModule('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const languages: Language[] = ['TR', 'EN', 'DE'];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F4F9FF]/85 backdrop-blur-md border-b border-[#0284C7]/20 text-slate-800 transition-all duration-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-24 flex items-center justify-between">
        
         {/* Brand Luxury Logo */}
         <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-4 cursor-pointer group"
          id="nav-logo"
        >
          <div className="relative w-10 h-10 rounded-full border border-[#0284C7]/30 flex items-center justify-center transition-all duration-700 group-hover:border-[#0284C7] bg-white">
            {/* Ambient golden glow inside logo */}
            <div className="absolute inset-0 rounded-full bg-[#0284C7]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[4px]" />
            <Shield className="w-4 h-4 text-[#0284C7] stroke-[1.5] transition-transform duration-700 group-hover:rotate-[360deg]" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-light tracking-[0.2em] text-slate-900 group-hover:text-[#0284C7] transition-colors duration-500">
              B<span className="text-[#0284C7]">&</span>S
            </span>
            <span className="text-[7px] font-mono tracking-[0.5em] text-[#0284C7]/70 font-semibold uppercase -mt-1 transition-colors duration-500 group-hover:text-slate-900">
              PARTNERS
            </span>
          </div>
        </div>

        {/* Desktop Main Navigation */}
        <nav className="hidden lg:flex items-center space-x-7">
          {/* Home Nav */}
          <button
            onClick={() => handleNavClick('home')}
            className="relative py-2 font-sans text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-300 cursor-pointer group"
          >
            <span className={`transition-colors duration-300 ${activeModule === 'home' ? 'text-[#0284C7]' : 'text-slate-600 group-hover:text-slate-900'}`}>
              {t.navHome}
            </span>
            {activeModule === 'home' && (
              <motion.span 
                layoutId="activeIndicator" 
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0284C7]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
          
          {/* Hakkımızda Anchor Nav */}
          <a
            href="#about-section"
            onClick={(e) => handleAnchorClick(e, 'about-section')}
            className="py-2 font-sans text-[11px] tracking-[0.2em] font-bold text-slate-600 hover:text-[#0284C7] uppercase transition-colors duration-300 cursor-pointer"
          >
            {t.navAbout}
          </a>

          {/* Hizmetlerimiz (Expertise) Anchor Nav */}
          <a
            href="#expertise-section"
            onClick={(e) => handleAnchorClick(e, 'expertise-section')}
            className="py-2 font-sans text-[11px] tracking-[0.2em] font-bold text-slate-600 hover:text-[#0284C7] uppercase transition-colors duration-300 cursor-pointer"
          >
            {t.navExpertise}
          </a>

          {/* Ekibimiz (Team) Anchor Nav */}
          <a
            href="#team-section"
            onClick={(e) => handleAnchorClick(e, 'team-section')}
            className="py-2 font-sans text-[11px] tracking-[0.2em] font-bold text-slate-600 hover:text-[#0284C7] uppercase transition-colors duration-300 cursor-pointer"
          >
            {t.navTeam}
          </a>

          {/* e-Randevu Nav */}
          <button
            onClick={() => handleNavClick('randevu')}
            className="relative py-2 font-sans text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-300 cursor-pointer group flex items-center gap-1.5"
          >
            <CalendarRange className={`w-3.5 h-3.5 stroke-[1.5] transition-colors duration-300 ${activeModule === 'randevu' ? 'text-[#0284C7]' : 'text-slate-400 group-hover:text-[#0284C7]'}`} />
            <span className={`transition-colors duration-300 ${activeModule === 'randevu' ? 'text-[#0284C7]' : 'text-slate-600 group-hover:text-slate-900'}`}>
              {t.navERandevu}
            </span>
            {activeModule === 'randevu' && (
              <motion.span 
                layoutId="activeIndicator" 
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0284C7]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>

          {/* E-Tahsilat Nav */}
          <button
            onClick={() => handleNavClick('tahsilat')}
            className="relative py-2 font-sans text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-300 cursor-pointer group flex items-center gap-1.5"
          >
            <DollarSign className={`w-3.5 h-3.5 stroke-[1.5] transition-colors duration-300 ${activeModule === 'tahsilat' ? 'text-[#0284C7]' : 'text-slate-400 group-hover:text-[#0284C7]'}`} />
            <span className={`transition-colors duration-300 ${activeModule === 'tahsilat' ? 'text-[#0284C7]' : 'text-slate-600 group-hover:text-slate-900'}`}>
              {t.navETahsilat}
            </span>
            {activeModule === 'tahsilat' && (
              <motion.span 
                layoutId="activeIndicator" 
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0284C7]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>

          {/* İletişim Anchor Nav */}
          <a
            href="#contact-section"
            onClick={(e) => handleAnchorClick(e, 'contact-section')}
            className="py-2 font-sans text-[11px] tracking-[0.2em] font-bold text-slate-600 hover:text-[#0284C7] uppercase transition-colors duration-300 cursor-pointer"
          >
            {t.navContact}
          </a>
        </nav>

        {/* Desktop Lang Switcher & Portal Button */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Highly Visible English/Turkish Translation Button - Styled with Elite Imperial Navy Accent */}
          <button
            onClick={() => setCurrentLang(currentLang === 'TR' ? 'EN' : 'TR')}
            className="px-4 py-2.5 bg-white hover:bg-blue-50/50 text-[#0284C7] rounded-full text-[9px] font-sans font-bold tracking-[0.15em] transition-all duration-300 flex items-center gap-1.5 shadow-sm border border-[#0284C7]/20 cursor-pointer"
            id="english-translation-toggle"
          >
            <Globe className="w-3.5 h-3.5 text-[#0284C7] stroke-[1.5]" />
            <span>{currentLang === 'TR' ? 'ENGLISH 🇬🇧' : 'TÜRKÇE 🇹🇷'}</span>
          </button>

          {/* Full Language Selector (Mini) */}
          <div className="flex items-center space-x-1 border border-blue-100 bg-white/80 p-1 rounded-full">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setCurrentLang(lang)}
                className={`text-[8.5px] px-2.5 py-1 rounded-full font-sans tracking-tight font-bold transition-all duration-500 cursor-pointer ${
                  currentLang === lang
                    ? 'bg-[#0284C7] text-white shadow-sm'
                    : 'text-slate-400 hover:text-[#0284C7]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Luxury Floating Client Portal CTA */}
          <button
            onClick={() => handleNavClick('portal')}
            className={`relative px-5 py-2.5 rounded-full font-sans text-[9px] tracking-[0.2em] font-bold uppercase transition-all duration-500 cursor-pointer border overflow-hidden ${
              activeModule === 'portal'
                ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-md'
                : 'bg-transparent text-[#0284C7] border-[#0284C7]/30 hover:border-[#0284C7] hover:bg-blue-50/20'
            }`}
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 stroke-[1.25]" />
              {t.navClientPortal}
            </span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2.5 rounded-full border border-[#0284C7]/20 bg-white/80 text-[#0284C7] hover:bg-blue-50 transition-colors cursor-pointer"
          id="mobile-menu-toggle"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#0284C7]/20 bg-[#F4F9FF]/95 backdrop-blur-3xl"
          >
            <div className="px-8 py-8 space-y-4 flex flex-col">
              <button
                onClick={() => handleNavClick('home')}
                className={`text-left font-sans text-xs tracking-[0.15em] font-bold py-3 border-b border-[#0284C7]/10 uppercase cursor-pointer ${
                  activeModule === 'home' ? 'text-[#0284C7]' : 'text-slate-600'
                }`}
              >
                {t.navHome}
              </button>
              
              <a
                href="#about-section"
                onClick={(e) => handleAnchorClick(e, 'about-section')}
                className="text-left font-sans text-xs tracking-[0.15em] font-bold py-3 border-b border-[#0284C7]/10 text-slate-600 hover:text-[#0284C7] uppercase cursor-pointer"
              >
                {t.navAbout}
              </a>

              <a
                href="#expertise-section"
                onClick={(e) => handleAnchorClick(e, 'expertise-section')}
                className="text-left font-sans text-xs tracking-[0.15em] font-bold py-3 border-b border-[#0284C7]/10 text-slate-600 hover:text-[#0284C7] uppercase cursor-pointer"
              >
                {t.navExpertise}
              </a>

              <a
                href="#team-section"
                onClick={(e) => handleAnchorClick(e, 'team-section')}
                className="text-left font-sans text-xs tracking-[0.15em] font-bold py-3 border-b border-[#0284C7]/10 text-slate-600 hover:text-[#0284C7] uppercase cursor-pointer"
              >
                {t.navTeam}
              </a>

              <button
                onClick={() => handleNavClick('randevu')}
                className={`text-left font-sans text-xs tracking-[0.15em] font-bold py-3 border-b border-[#0284C7]/10 uppercase cursor-pointer ${
                  activeModule === 'randevu' ? 'text-[#0284C7]' : 'text-slate-600'
                }`}
              >
                {t.navERandevu}
              </button>

              <button
                onClick={() => handleNavClick('tahsilat')}
                className={`text-left font-sans text-xs tracking-[0.15em] font-bold py-3 border-b border-[#0284C7]/10 uppercase cursor-pointer ${
                  activeModule === 'tahsilat' ? 'text-[#0284C7]' : 'text-slate-600'
                }`}
              >
                {t.navETahsilat}
              </button>

              <a
                href="#contact-section"
                onClick={(e) => handleAnchorClick(e, 'contact-section')}
                className="text-left font-sans text-xs tracking-[0.15em] font-bold py-3 border-b border-[#0284C7]/10 text-slate-600 hover:text-[#0284C7] uppercase cursor-pointer"
              >
                {t.navContact}
              </a>

              <button
                onClick={() => handleNavClick('portal')}
                className={`text-left font-sans text-xs tracking-[0.15em] font-bold py-3 uppercase cursor-pointer ${
                  activeModule === 'portal' ? 'text-[#0284C7]' : 'text-slate-600'
                }`}
              >
                {t.navClientPortal}
              </button>

              {/* Mobile Translation Quick Toggle */}
              <button
                onClick={() => {
                  setCurrentLang(currentLang === 'TR' ? 'EN' : 'TR');
                  setIsOpen(false);
                }}
                className="w-full py-3.5 bg-white hover:bg-blue-50/50 text-[#0284C7] rounded-xl text-center font-sans text-xs tracking-[0.2em] font-bold uppercase transition-all flex items-center justify-center gap-2 cursor-pointer mt-4 border border-[#0284C7]/30"
              >
                <Globe className="w-4 h-4 text-[#0284C7]" />
                <span>{currentLang === 'TR' ? 'ENGLISH TRANSLATION 🇬🇧' : 'TÜRKÇE GÖRÜNÜM 🇹🇷'}</span>
              </button>

              {/* Mobile Full Language Selector */}
              <div className="flex items-center justify-center space-x-3 pt-4 border-t border-[#0284C7]/10">
                <span className="text-[10px] font-sans text-slate-400 uppercase font-bold tracking-widest">Select Lang:</span>
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setCurrentLang(lang);
                      setIsOpen(false);
                    }}
                    className={`text-[10px] px-4 py-2 rounded-full font-sans tracking-widest font-bold transition-all cursor-pointer ${
                      currentLang === lang
                        ? 'bg-[#0284C7] text-white font-bold'
                        : 'bg-white text-slate-600 border border-blue-100 hover:bg-blue-50'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
