/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Briefcase, Landmark, Key, Network, Globe2, Percent, ArrowUpRight } from 'lucide-react';
import { Language, translations } from '../types';

interface ExpertiseProps {
  currentLang: Language;
}

export default function Expertise({ currentLang }: ExpertiseProps) {
  const t = translations[currentLang];

  const cards = [
    {
      id: 'corp',
      title: t.expertiseCorp,
      desc: t.expertiseCorpDesc,
      icon: Briefcase,
      size: 'col-span-1 md:col-span-2 row-span-2',
      bullets: [
        'Global Kurumsal Yapılanma (Holdingleşme)',
        'Halka Arz & Sermaye Piyasaları',
        'Sınır Ötesi Şirket Kuruluşları',
        'Yönetim Kurulu Sorumluluk Danışmanlığı'
      ],
      color: 'from-white via-white to-[#F4F9FF]',
    },
    {
      id: 'arbitration',
      title: t.expertiseArbitration,
      desc: t.expertiseArbitrationDesc,
      icon: Landmark,
      size: 'col-span-1 md:col-span-1 row-span-2',
      bullets: [
        'ICC, LCIA, ICSID Tahkim Davaları',
        'Yabancı Hakem Kararlarının Tenfizi',
        'Yatırım Anlaşmaları Uyuşmazlıkları'
      ],
      color: 'from-white via-white to-[#F4F9FF]',
    },
    {
      id: 'kvkk',
      title: t.expertiseKvkk,
      desc: t.expertiseKvkkDesc,
      icon: Key,
      size: 'col-span-1 md:col-span-1 row-span-1',
      bullets: [
        'Veri Envanteri & Veri Akış Haritası',
        'Global GDPR & KVKK Uyumluluğu'
      ],
      color: 'from-white via-white to-[#F4F9FF]',
    },
    {
      id: 'mna',
      title: t.expertiseMna,
      desc: t.expertiseMnaDesc,
      icon: Network,
      size: 'col-span-1 md:col-span-2 row-span-1',
      bullets: [
        'Due Diligence (Hukuki İnceleme)',
        'Hissedarlar Sözleşmesi (SHA) Tasarımı',
        'Stratejik Ortaklık Yönetimi'
      ],
      color: 'from-white via-white to-[#F4F9FF]',
    },
    {
      id: 'ip',
      title: t.expertiseIp,
      desc: t.expertiseIpDesc,
      icon: Globe2,
      size: 'col-span-1 md:col-span-1 row-span-1',
      bullets: [
        'Uluslararası Patent Koruma',
        'Teknoloji Transfer Lisansları'
      ],
      color: 'from-white via-white to-[#F4F9FF]',
    },
    {
      id: 'tax',
      title: t.expertiseTax,
      desc: t.expertiseTaxDesc,
      icon: Percent,
      size: 'col-span-1 md:col-span-2 row-span-1',
      bullets: [
        'Uluslararası Vergi Optimizasyonu',
        'Çifte Vergilendirmeyi Önleme Anlaşmaları'
      ],
      color: 'from-white via-white to-[#F4F9FF]',
    },
  ];

  return (
    <section id="expertise-section" className="py-28 px-8 sm:px-12 bg-[#F4F9FF] relative scroll-mt-24 border-t border-blue-100/40">
      {/* Structural background lines */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <div className="w-[1px] h-full bg-[#0284C7] absolute left-1/3" />
        <div className="w-[1px] h-full bg-[#0284C7] absolute left-2/3" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-20 max-w-3xl">
          <span className="text-[10px] font-sans font-bold tracking-[0.45em] text-[#0284C7] uppercase block mb-3.5">
            {t.expertiseTitle}
          </span>
          <h2 className="font-serif font-light text-4xl sm:text-5xl text-stone-900 mb-5 tracking-tight leading-tight">
            Prestijli ve Teknoloji Odaklı <span className="font-light italic text-[#0284C7]">Hukuk Çözümleri</span>
          </h2>
          <p className="text-stone-600 font-sans font-medium text-sm leading-relaxed max-w-2xl">
            {t.expertiseSubtitle}
          </p>
        </div>

        {/* Bento Box Asymmetric Grid - Redesigned to feel ultra elegant & dynamic */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[260px]">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`${card.size} group relative bg-white/90 border border-slate-100 hover:border-[#0284C7] rounded-2xl p-8 flex flex-col justify-between overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500`}
              >
                {/* Visual Glow Ambient Mask & Animated Mesh */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/[0.01] to-[#0284C7]/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                {/* Dynamic gold & royal navy gradient border line on top of card */}
                <div className="absolute top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-transparent via-[#0284C7] to-blue-200 scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-full bg-blue-50 border border-[#0284C7]/20 flex items-center justify-center text-[#0284C7] group-hover:text-white group-hover:bg-[#0284C7] group-hover:rotate-6 transition-all duration-500 shadow-inner">
                      <Icon className="w-4.5 h-4.5 stroke-[1.5]" />
                    </div>
                    
                    <span className="text-stone-400 group-hover:text-[#0284C7] transition-colors duration-500">
                      <ArrowUpRight className="w-4.5 h-4.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 stroke-[2]" />
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-[#0284C7] transition-colors duration-500 mb-3.5 tracking-wide">
                    {card.title}
                  </h3>
                  
                  <p className="text-stone-600 text-xs font-sans font-medium leading-relaxed max-w-md">
                    {card.desc}
                  </p>
                </div>

                {/* Bullets List (Revealed with absolute elegance) */}
                {card.bullets.length > 0 && (
                  <ul className="hidden md:flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-[10px] font-sans text-slate-500 font-bold tracking-wide">
                    {card.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-300 group-hover:bg-[#0284C7] transition-colors duration-500" />
                        <span className="group-hover:text-stone-900 transition-colors duration-500">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
