/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, MapPin, Phone, Mail, Scale, 
  Sparkles, Check, Copy
} from 'lucide-react';

import { Language, ActiveModule, translations } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import ERandevu from './components/ERandevu';
import ETahsilat from './components/ETahsilat';
import ClientPortal from './components/ClientPortal';
import Team from './components/Team';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('TR');
  const [activeModule, setActiveModule] = useState<ActiveModule>('home');
  
  // High-fidelity seamless user flow presets
  const [presetAmount, setPresetAmount] = useState('');
  const [presetRef, setPresetRef] = useState('');

  // Design System Toggle State
  const [showDesignSystem, setShowDesignSystem] = useState(false);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const t = translations[currentLang];

  const handleProceedToPayment = (amount: string, ref: string) => {
    setPresetAmount(amount);
    setPresetRef(ref);
    setActiveModule('tahsilat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearPresets = () => {
    setPresetAmount('');
    setPresetRef('');
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(label);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  const designSystemColors = [
    { label: 'Açık Mavi Arka Plan', hex: '#F4F9FF', desc: 'Kristal Buz Mavisi Arka Plan' },
    { label: 'Saf Beyaz Kartlar', hex: '#FFFFFF', desc: 'Lüks Beyaz Yüzeyler' },
    { label: 'Okyanus Mavisi Hukuk', hex: '#0284C7', desc: 'Canlı Açık Mavi Birincil' },
    { label: 'Derin Lacivert Yazı', hex: '#0F172A', desc: 'Sofistike Koyu Tonlar' },
    { label: 'Yumuşak Mavi Detay', hex: '#E0F2FE', desc: 'Gökyüzü Işığı Detayları' },
    { label: 'Mavi-Gri Yardımcı', hex: '#4B5563', desc: 'Yumuşak Yardımcı Metin' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F9FF] text-slate-900 font-sans antialiased selection:bg-[#0284C7]/20 selection:text-[#0284C7] flex flex-col justify-between">
      
      {/* 1. SMART HEADER */}
      <Navbar 
        currentLang={currentLang} 
        setCurrentLang={setCurrentLang}
        activeModule={activeModule}
        setActiveModule={setActiveModule}
      />

      {/* 2. DYNAMIC MAIN BODY */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activeModule === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Hero currentLang={currentLang} setActiveModule={setActiveModule} />
              <Expertise currentLang={currentLang} />
              
              {/* Additional Brand Pitch Block - Redesigned to Editorial Elegance */}
              <section id="about-section" className="py-28 px-8 sm:px-12 border-t border-blue-100 bg-white relative scroll-mt-24">
                {/* Structural line overlay */}
                <div className="absolute top-0 bottom-0 left-1/4 border-l border-blue-200/[0.08] pointer-events-none" />
                <div className="absolute top-0 bottom-0 right-1/4 border-r border-blue-200/[0.08] pointer-events-none" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                  <div className="space-y-8">
                    <span className="text-[10px] font-sans font-bold tracking-[0.45em] text-[#0284C7] uppercase block">
                      GLOBAL STANDARDS
                    </span>
                    <h3 className="font-serif font-light text-3xl sm:text-4xl text-slate-900 leading-tight">
                      Teknoloji ve Hukukun Kesişim Noktasında <span className="font-light italic text-[#0284C7]">Sınırları Aşıyoruz</span>
                    </h3>
                    <p className="text-slate-600 font-sans font-medium leading-relaxed text-sm sm:text-base tracking-wide">
                      B&S Partners, sadece müvekkillerinin bugünkü hukuki ihtiyaçlarını çözmekle kalmaz; yapay zeka entegrasyonları, blockchain tabanlı akıllı kontrat tasarımları ve sınır ötesi veri koruma stratejileri ile onları geleceğe hazırlar. Global ofislerimiz ve çok dilli uzman kadromuzla, dijital çağın gerektirdiği her disiplinde yanınızdayız.
                    </p>
                    
                    <div className="flex flex-wrap gap-4 pt-3">
                      <button 
                        onClick={() => {
                          setActiveModule('portal');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-8 py-4 rounded-full bg-transparent border border-[#0284C7]/30 hover:border-[#0284C7] hover:bg-blue-50/50 text-[9px] font-bold tracking-[0.25em] font-sans uppercase text-[#0284C7] transition-all duration-500 flex items-center gap-3.5 cursor-pointer shadow-sm"
                      >
                        <Sparkles className="w-4 h-4 text-[#0284C7]" />
                        LexAI Hukuk Robotunu Dene
                      </button>
                    </div>
                  </div>

                  <div className="relative border border-blue-100 bg-[#F4F9FF] p-10 sm:p-12 rounded-2xl shadow-xl flex flex-col space-y-8 overflow-hidden backdrop-blur-md">
                    <div className="absolute top-0 right-0 w-44 h-44 bg-[#0284C7]/5 blur-3xl rounded-full pointer-events-none" />
                    <div className="flex items-center space-x-4 text-[#0284C7]">
                      <Scale className="w-5 h-5 stroke-[1.5]" />
                      <span className="font-serif font-bold text-lg tracking-widest">HİZMET ETİĞİMİZ VE PRESTİJ</span>
                    </div>
                    <p className="text-xs text-slate-600 font-sans font-medium leading-relaxed italic tracking-wide">
                      "Hukukun evrensel ilklerine sadık kalarak, küreselleşen dünyada müvekkillerimizin kurumsal çıkarlarını en üst düzeyde korumayı taahhüt ediyoruz."
                    </p>
                    <div className="border-t border-blue-100 pt-6 grid grid-cols-2 gap-6 text-xs font-sans">
                      <div>
                        <span className="text-slate-400 block mb-1 uppercase font-bold text-[8.5px] tracking-wider">Genel Merkez</span>
                        <span className="text-slate-800 font-bold text-[11px]">Levent, İstanbul, TR</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-1 uppercase font-bold text-[8.5px] tracking-wider">İrtibat Ofisi</span>
                        <span className="text-slate-800 font-bold text-[11px]">Frankfurt, DE | London, UK</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <Team currentLang={currentLang} />
            </motion.div>
          )}

          {activeModule === 'randevu' && (
            <motion.div
              key="randevu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ERandevu 
                currentLang={currentLang} 
                onProceedToPayment={handleProceedToPayment}
              />
            </motion.div>
          )}

          {activeModule === 'tahsilat' && (
            <motion.div
              key="tahsilat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ETahsilat 
                currentLang={currentLang} 
                presetAmount={presetAmount}
                presetRef={presetRef}
                onClearPreset={handleClearPresets}
              />
            </motion.div>
          )}

          {activeModule === 'portal' && (
            <motion.div
              key="portal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ClientPortal currentLang={currentLang} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. DESIGN SYSTEM SPECS & PALETTE DRAWER */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setShowDesignSystem(!showDesignSystem)}
          className="bg-white border border-stone-200 hover:border-stone-400 px-5 py-3 rounded-full text-[9px] font-mono tracking-[0.2em] font-medium text-[#0284C7] shadow-xl transition-all duration-500 flex items-center gap-2 cursor-pointer"
          id="toggle-design-system"
        >
          <Compass className="w-3.5 h-3.5 animate-spin text-[#0284C7]" style={{ animationDuration: '8s' }} />
          <span>DESIGN SYSTEM SPECTRA</span>
        </button>

        <AnimatePresence>
          {showDesignSystem && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              className="absolute bottom-16 left-0 w-80 bg-white border border-stone-200 rounded-2xl p-6.5 shadow-2xl backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between pb-3.5 border-b border-stone-100 mb-5">
                <span className="font-serif font-bold text-xs text-stone-900 tracking-wider flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#0284C7] stroke-[1.5]" />
                  B&S PARTNERS SYSTEM
                </span>
                <button 
                  onClick={() => setShowDesignSystem(false)}
                  className="text-stone-400 hover:text-stone-700 text-sm cursor-pointer"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                {/* Font pairing spec */}
                <div className="space-y-2">
                  <span className="text-[8px] font-sans font-bold text-stone-400 tracking-[0.2em] block uppercase">TYPOGRAPHY PAIRING</span>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone-800 font-serif font-bold">Playfair Display</span>
                    <span className="text-stone-400 text-[9px] font-mono">Headings / Serif</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="text-stone-800 font-sans font-medium">Inter UI</span>
                    <span className="text-stone-400 text-[9px] font-mono">UI / Sans-Serif</span>
                  </div>
                </div>

                {/* Color HEX pallet */}
                <div className="space-y-2 border-t border-stone-100 pt-4.5">
                  <span className="text-[8px] font-sans font-bold text-stone-400 tracking-[0.2em] block uppercase">PALETTE SPECIFICATION</span>
                  <div className="grid grid-cols-2 gap-2">
                    {designSystemColors.map((color) => (
                      <div 
                        key={color.label}
                        onClick={() => copyToClipboard(color.hex, color.label)}
                        className="bg-stone-50 p-2.5 rounded-lg border border-stone-150 hover:border-[#0284C7]/40 cursor-pointer flex flex-col items-start transition-all duration-300"
                      >
                        <div className="flex items-center gap-1.5 w-full justify-between">
                          <span className="w-2.5 h-2.5 rounded-full border border-stone-200" style={{ backgroundColor: color.hex }} />
                          <span className="text-[8px] font-mono text-stone-400">
                            {copiedColor === color.label ? <Check className="w-2.5 h-2.5 text-emerald-600" /> : <Copy className="w-2.5 h-2.5" />}
                          </span>
                        </div>
                        <span className="text-[9px] font-bold text-stone-800 truncate mt-1.5 w-full">{color.label}</span>
                        <span className="text-[8px] font-mono text-[#0284C7]">{color.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. PREMIUM FOOTER */}
      <footer id="contact-section" className="bg-white border-t border-stone-200 py-20 px-8 sm:px-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-xs font-sans">
          
          <div className="space-y-5">
            <div className="flex items-center space-x-3">
              <Scale className="w-5 h-5 text-[#0284C7] stroke-[1.5]" />
              <span className="font-serif font-bold text-base tracking-[0.1em] text-stone-900">B&S PARTNERS</span>
            </div>
            <p className="text-stone-600 leading-relaxed text-[11px] font-medium tracking-wide">
              Sınırları ve gelenekleri aşan, küresel ölçekte yapılandırılmış teknoloji odaklı hukuk ve tahkim ortaklığı.
            </p>
          </div>

          <div className="space-y-5">
            <h4 className="font-serif font-bold text-xs text-[#0284C7] tracking-[0.2em] uppercase">OFİSLERİMİZ</h4>
            <ul className="space-y-3.5 text-stone-600 font-medium text-[11px] tracking-wide">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0284C7]/80 flex-shrink-0 mt-0.5" />
                <span>İstanbul: Levent Loft, Plaza C, No: 42</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0284C7]/80 flex-shrink-0 mt-0.5" />
                <span>Frankfurt: Taunusanlage 18, 60325</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0284C7]/80 flex-shrink-0 mt-0.5" />
                <span>London: 30 St Mary Axe, EC3A 8EP</span>
              </li>
            </ul>
          </div>

          <div className="space-y-5">
            <h4 className="font-serif font-bold text-xs text-[#0284C7] tracking-[0.2em] uppercase">İLETİŞİM</h4>
            <ul className="space-y-3.5 text-stone-600 font-medium text-[11px] tracking-wide">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0284C7]/85" />
                <span>+90 212 948 2026</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0284C7]/85" />
                <span>contact@bspartners.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-5">
            <h4 className="font-serif font-bold text-xs text-[#0284C7] tracking-[0.2em] uppercase">DİJİTAL SEKTÖR</h4>
            <div className="flex flex-col space-y-3 text-[11px] tracking-wide">
              <button 
                onClick={() => { setActiveModule('portal'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left text-stone-500 hover:text-[#0284C7] transition-all cursor-pointer font-medium"
              >
                Müvekkil Güvenli Portaları →
              </button>
              <button 
                onClick={() => { setActiveModule('tahsilat'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left text-stone-500 hover:text-[#0284C7] transition-all cursor-pointer font-medium"
              >
                E-Tahsilat Sistemi →
              </button>
              <button 
                onClick={() => { setActiveModule('randevu'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left text-stone-500 hover:text-[#0284C7] transition-all cursor-pointer font-medium"
              >
                Çevrimiçi eRandevu Birimi →
              </button>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-stone-100 flex flex-col sm:flex-row justify-between items-center text-[10px] text-stone-400 font-sans tracking-wide">
          <span>© 2026 B&S Partners Law Firm. Tüm Hakları Saklıdır.</span>
          <div className="flex space-x-4 mt-3.5 sm:mt-0">
            <a href="#" className="hover:text-stone-700 transition-colors">KVKK Aydınlatma Metni</a>
            <span className="text-stone-200">|</span>
            <a href="#" className="hover:text-stone-700 transition-colors">Gizlilik Politikası</a>
            <span className="text-stone-200">|</span>
            <a href="#" className="hover:text-stone-700 transition-colors">Çerez Politikası</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
