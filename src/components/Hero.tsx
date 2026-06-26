/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, ArrowRight, Gavel, Users2, History, ChevronRight, Landmark } from 'lucide-react';
import { Language, translations, ActiveModule } from '../types';

interface HeroProps {
  currentLang: Language;
  setActiveModule: (module: ActiveModule) => void;
}

export default function Hero({ currentLang, setActiveModule }: HeroProps) {
  const t = translations[currentLang];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-36 pb-24 overflow-hidden bg-gradient-to-b from-[#F4F9FF] via-white to-[#F4F9FF]">
      
      {/* Structural Tech Grid & Fine-Line Alignments - High Tech Luxury */}
      <div className="absolute inset-0 opacity-[0.4] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern-light" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(2,132,199,0.08)" strokeWidth="0.75" />
            </pattern>
            <radialGradient id="lux-sky-glow" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="rgba(2,132,199,0.12)" />
              <stop offset="50%" stopColor="rgba(240,247,255,0.4)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern-light)" />
          <rect width="100%" height="100%" fill="url(#lux-sky-glow)" />
        </svg>
      </div>

      {/* Floating Ambient Nebulas & Royal Navy Magic Light */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#0284C7]/5 blur-[150px] rounded-full pointer-events-none animate-pulse" style={{ animationDuration: '14s' }}></div>
      <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-[#3B82F6]/5 blur-[140px] rounded-full pointer-events-none animate-pulse" style={{ animationDuration: '20s' }}></div>
      <div className="absolute bottom-10 right-1/3 w-[600px] h-[600px] bg-[#0284C7]/5 blur-[160px] rounded-full pointer-events-none" style={{ animationDuration: '25s' }}></div>

      {/* Modern Sci-Fi Floating Geometrics & Animated Orbs */}
      <div className="absolute inset-x-0 top-1/4 bottom-1/4 pointer-events-none overflow-hidden select-none">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[6%] top-[15%] w-32 h-32 border border-[#0284C7]/15 rounded-full flex items-center justify-center hidden lg:flex"
        >
          <div className="w-24 h-24 border border-[#0284C7]/5 rounded-full border-dashed animate-spin" style={{ animationDuration: '60s' }} />
          <div className="absolute w-2 h-2 bg-[#0284C7]/60 rounded-full top-2 left-1/2" />
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 25, 0], rotate: [0, -12, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[8%] top-[25%] w-40 h-40 border border-[#0284C7]/10 rounded-2xl flex items-center justify-center hidden lg:flex"
        >
          <div className="w-32 h-32 border border-[#3B82F6]/10 rounded-full border-dotted" />
        </motion.div>

        {/* Azure laser lines and nodes */}
        <div className="absolute left-[15%] bottom-[12%] flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-ping" />
          <span className="w-16 h-[1px] bg-gradient-to-r from-[#0284C7] to-transparent" />
          <span className="text-[8px] font-mono text-[#0284C7]/60 tracking-widest hidden md:inline">SYSTEM STATE: ACTIVE</span>
        </div>

        <div className="absolute right-[15%] top-[12%] flex items-center gap-3">
          <span className="text-[8px] font-mono text-[#0284C7]/60 tracking-widest hidden md:inline">GLOBAL LATENCY: 0.12ms</span>
          <span className="w-16 h-[1px] bg-gradient-to-l from-[#0284C7] to-transparent" />
          <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-ping" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* Cybernetic Hairline Borders Frame */}
      <div className="absolute top-24 bottom-12 left-6 right-6 sm:left-12 sm:right-12 border border-[#0284C7]/15 pointer-events-none rounded-2xl">
        <div className="absolute top-0 bottom-0 left-1/4 border-l border-[#0284C7]/[0.05]" />
        <div className="absolute top-0 bottom-0 right-1/4 border-r border-[#0284C7]/[0.05]" />
        <div className="absolute left-0 right-0 top-1/3 border-t border-[#0284C7]/[0.05]" />
        <div className="absolute left-6 right-6 bottom-6 h-[1px] bg-gradient-to-r from-transparent via-[#0284C7]/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-8 sm:px-12 w-full flex flex-col items-center text-center z-10">
        
        {/* Prestige Luxury Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-md px-5 py-3 rounded-full border border-[#0284C7]/25 mb-10 shadow-lg relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0284C7]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <Gavel className="w-3.5 h-3.5 text-[#0284C7] stroke-[1.5] group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-[9px] font-sans font-bold tracking-[0.35em] text-[#0284C7] uppercase">
            LEGAL ARCHITECTURE FOR ELITE ENTERPRISES
          </span>
        </motion.div>

        {/* Display Editorial Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-extrabold text-4xl sm:text-6xl md:text-8xl leading-[1.08] tracking-tight text-slate-900 mb-8"
        >
          {t.heroTitle1}
          <span className="block font-serif font-light italic text-[#0284C7] mt-3 tracking-normal lowercase relative inline-block">
            {t.heroTitle2}
            <span className="absolute left-0 right-0 bottom-1.5 h-[3px] bg-gradient-to-r from-transparent via-[#0284C7]/45 to-transparent" />
          </span>
        </motion.h1>
 
        {/* Delicate, Beautiful Spacer line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 180 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[1.5px] bg-gradient-to-r from-transparent via-[#0284C7]/40 to-transparent mb-10"
        />
 
        {/* Broad Spacious Elite Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl text-slate-600 font-sans font-medium text-sm sm:text-base leading-relaxed tracking-wide mb-14 px-4"
        >
          {t.heroSubtitle}
        </motion.p>
 
        {/* Interactive Smooth CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-lg mb-24"
        >
          {/* Main glowing eRandevu CTA */}
          <button
            onClick={() => setActiveModule('randevu')}
            className="w-full sm:w-auto px-10 py-5 rounded-full bg-gradient-to-r from-[#0284C7] to-[#0369A1] hover:from-[#0369A1] hover:to-[#0284C7] text-white font-sans font-bold text-[9px] tracking-[0.25em] uppercase hover:shadow-[0_0_25px_rgba(2,132,199,0.35)] transition-all duration-500 flex items-center justify-center gap-3 cursor-pointer group shadow-lg border border-white/20"
          >
            {t.heroCTA1}
            <ArrowRight className="w-3.5 h-3.5 text-white stroke-[2.5] transform group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
 
          {/* Secondary CTA */}
          <a
            href="#expertise-section"
            className="w-full sm:w-auto px-10 py-5 rounded-full bg-white/90 hover:bg-[#F4F9FF] text-[#0284C7] border border-[#0284C7]/30 hover:border-[#0284C7] font-sans font-bold text-[9px] tracking-[0.25em] uppercase transition-all duration-500 flex items-center justify-center gap-2.5 cursor-pointer shadow-md hover:shadow-lg backdrop-blur"
          >
            {t.heroCTA2}
            <ChevronRight className="w-3.5 h-3.5 text-[#0284C7] stroke-[2.5]" />
          </a>
        </motion.div>

        {/* Refined Elite Stat Board (Frosted Futuristic Glassmorphic Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-0 w-full max-w-5xl border border-blue-100 bg-white/90 backdrop-blur-xl p-0 rounded-2xl overflow-hidden shadow-xl relative"
        >
          {/* Shiny overlay glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/10 via-transparent to-blue-50/20 pointer-events-none" />

          {/* Stat 1 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left p-10 relative group">
            <div className="absolute right-0 top-10 bottom-10 w-[1px] bg-blue-100/50 hidden md:block" />
            <div className="flex items-center space-x-3.5 mb-2.5 justify-center md:justify-start">
              <History className="w-4 h-4 text-[#0284C7] stroke-[1.5] group-hover:rotate-12 transition-transform" />
              <span className="font-serif font-extrabold text-3xl tracking-tight text-slate-900">{t.heroStatsYears}</span>
            </div>
            <p className="text-slate-500 font-sans text-[10px] tracking-[0.2em] uppercase font-bold">{t.heroStatsExperience}</p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left p-10 relative group">
            <div className="absolute right-0 top-10 bottom-10 w-[1px] bg-blue-100/50 hidden md:block" />
            <div className="flex items-center space-x-3.5 mb-2.5 justify-center md:justify-start">
              <Users2 className="w-4.5 h-4.5 text-[#0284C7] stroke-[1.5] group-hover:scale-110 transition-transform" />
              <span className="font-serif font-extrabold text-3xl tracking-tight text-slate-900">{t.heroStatsClients}</span>
            </div>
            <p className="text-slate-500 font-sans text-[10px] tracking-[0.2em] uppercase font-bold">KÜRESEL MÜŞTERİ</p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left p-10 group">
            <div className="flex items-center space-x-3.5 mb-2.5 justify-center md:justify-start">
              <Landmark className="w-4.5 h-4.5 text-[#0284C7] stroke-[1.5] group-hover:-translate-y-0.5 transition-transform" />
              <span className="font-serif font-extrabold text-3xl tracking-tight text-[#0284C7]">{t.heroStatsSuccess}</span>
            </div>
            <p className="text-slate-500 font-sans text-[10px] tracking-[0.2em] uppercase font-bold">ULUSLARARASI ÇÖZÜM ORANI</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
