/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mail, Shield, Award, Linkedin, ArrowUpRight } from 'lucide-react';
import { Language, translations } from '../types';

interface TeamProps {
  currentLang: Language;
}

export default function Team({ currentLang }: TeamProps) {
  const t = translations[currentLang];

  const teamMembers = [
    {
      id: 'member1',
      name: t.randevuLawyer1,
      title: t.randevuLawyer1Title,
      avatar: 'BŞ',
      email: 'b.sahin@bspartners.com',
      bio: {
        TR: 'Uluslararası tahkim ve şirketler hukuku alanında 18 yılı aşkın deneyime sahiptir. Harvard Law School LL.M. ve İstanbul Üniversitesi Ph.D. derecelerine sahiptir. Birçok sınır ötesi birleşme ve devralma projesine liderlik etmiştir.',
        EN: 'Has over 18 years of experience in international arbitration and corporate law. Holds an LL.M. from Harvard Law School and a Ph.D. from Istanbul University. Has led numerous cross-border M&A projects.',
        DE: 'Über 18 Jahre Erfahrung in internationaler Schiedsgerichtsbarkeit und Gesellschaftsrecht. LL.M.-Abschluss der Harvard Law School und Promotion an der Universität Istanbul. Hat zahlreiche grenzüberschreitende M&A-Projekte geleitet.'
      },
      skills: ['Arbitration', 'M&A', 'Corporate Governance']
    },
    {
      id: 'member2',
      name: t.randevuLawyer2,
      title: t.randevuLawyer2Title,
      avatar: 'SÖ',
      email: 's.ozdemir@bspartners.com',
      bio: {
        TR: 'Yapay zeka etiği, küresel KVKK/GDPR uyum süreçleri ve siber hukuk alanında uzmandır. London School of Economics (LSE) mezunudur. Teknoloji girişimleri ve çok uluslu veri şirketlerine stratejik danışmanlık yapmaktadır.',
        EN: 'Specializes in artificial intelligence ethics, global GDPR compliance, and cyber law. Graduate of the London School of Economics (LSE). Provides strategic advice to tech startups and multinational data companies.',
        DE: 'Spezialisiert auf KI-Ethik, globale DSGVO-Compliance und Cyber-Recht. Absolventin der London School of Economics (LSE). Berät Technologie-Startups und multinationale Datenunternehmen strategisch.'
      },
      skills: ['GDPR/KVKK', 'AI Regulation', 'IP Law']
    },
    {
      id: 'member3',
      name: t.randevuLawyer3,
      title: t.randevuLawyer3Title,
      avatar: 'MV',
      email: 'm.vance@bspartners.com',
      bio: {
        TR: 'Londra ve Frankfurt ofislerimizin koordinasyonundan sorumludur. Sınır ötesi yatırım anlaşmaları ve yabancı yatırımların korunması konularında uzman kıdemli İngiliz hukuk danışmanıdır.',
        EN: 'Responsible for the coordination of our London and Frankfurt offices. Senior English legal advisor specializing in cross-border investment treaties and protection of foreign investments.',
        DE: 'Verantwortlich für die Koordination unserer Büros in London und Frankfurt. Erfahrener britischer Rechtsberater mit Spezialisierung auf grenzüberschreitende Investitionsabkommen.'
      },
      skills: ['Cross-Border Investment', 'English Common Law', 'Joint Ventures']
    }
  ];

  return (
    <section id="team-section" className="py-28 px-8 sm:px-12 bg-white relative scroll-mt-24 border-t border-stone-200">
      {/* Structural background lines */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div className="w-[1px] h-full bg-[#0284C7] absolute left-1/4" />
        <div className="w-[1px] h-full bg-[#0284C7] absolute left-2/4" />
        <div className="w-[1px] h-full bg-[#0284C7] absolute left-3/4" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-20 max-w-3xl">
          <span className="text-[10px] font-sans font-bold tracking-[0.45em] text-[#0284C7] uppercase block mb-3.5">
            {currentLang === 'TR' ? 'EKİBİMİZ' : currentLang === 'EN' ? 'OUR TEAM' : 'UNSER TEAM'}
          </span>
          <h2 className="font-serif font-light text-4xl sm:text-5xl text-stone-900 mb-5 tracking-tight leading-tight">
            Seçkin ve Küresel Deneyimli <span className="font-light italic text-[#0284C7]">Avukatlarımız</span>
          </h2>
          <p className="text-stone-600 font-sans font-medium text-sm leading-relaxed max-w-2xl">
            {currentLang === 'TR' 
              ? 'Akademik derinliğe ve küresel vizyona sahip uzman kadromuzla hukuki sorunlarınıza sınır ötesi çözümler üretiyoruz.'
              : currentLang === 'EN'
              ? 'With our expert team combining academic depth and global vision, we deliver cross-border solutions to your legal challenges.'
              : 'Mit unserem Expertenteam, das akademische Tiefe und globale Vision vereint, liefern wir grenzüberschreitende Lösungen für Ihre rechtlichen Herausforderungen.'}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, idx) => {
            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-[#F4F9FF]/40 border border-blue-100/40 hover:border-[#0284C7] rounded-2xl p-8 flex flex-col justify-between overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500"
              >
                {/* Visual Glass & Glow Accent inside card */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-300/[0.01] via-transparent to-[#0284C7]/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-transparent via-[#0284C7] to-blue-200 scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    {/* Monogram avatar with animated golden/navy halo */}
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-[#0284C7]/20 blur-[6px] opacity-0 group-hover:opacity-100 transition-all duration-500 scale-110" />
                      <div className="relative w-16 h-16 rounded-full border border-[#0284C7]/30 flex items-center justify-center font-serif text-[#0284C7] font-bold text-lg bg-white shadow-md group-hover:bg-[#0284C7] group-hover:text-white transition-all duration-500 transform group-hover:scale-105">
                        {member.avatar}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 relative z-10">
                      <a 
                        href={`mailto:${member.email}`}
                        className="w-9 h-9 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-500 hover:text-[#0284C7] hover:border-[#0284C7] hover:shadow-sm transition-all duration-300"
                      >
                        <Mail className="w-4 h-4 stroke-[1.5]" />
                      </a>
                      <a 
                        href="#"
                        className="w-9 h-9 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-500 hover:text-[#0284C7] hover:border-[#0284C7] hover:shadow-sm transition-all duration-300"
                      >
                        <Linkedin className="w-4 h-4 stroke-[1.5]" />
                      </a>
                    </div>
                  </div>

                  <span className="text-[9px] font-sans font-bold text-[#0284C7] uppercase tracking-[0.25em] block mb-1">
                    {member.title.split('|')[0].trim()}
                  </span>
                  <h3 className="font-serif font-bold text-xl text-stone-900 group-hover:text-[#0284C7] transition-colors duration-500 mb-4 tracking-wide">
                    {member.name}
                  </h3>
                  
                  <p className="text-stone-600 text-xs font-sans leading-relaxed mb-6 font-medium">
                    {member.bio[currentLang]}
                  </p>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-1.5 pt-6 border-t border-stone-200/50">
                  {member.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="px-3 py-1 bg-white/80 border border-stone-200 text-stone-500 font-sans font-bold text-[8.5px] rounded-full uppercase tracking-wider hover:border-[#0284C7] hover:text-[#0284C7] transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
