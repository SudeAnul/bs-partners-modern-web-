/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'TR' | 'EN' | 'DE';

export type ActiveModule = 'home' | 'randevu' | 'tahsilat' | 'portal';

export interface TranslationSet {
  // Navigation
  navHome: string;
  navExpertise: string;
  navAbout: string;
  navContact: string;
  navClientPortal: string;
  navETahsilat: string;
  navERandevu: string;
  navTeam: string;

  // Hero Section
  heroTitle1: string;
  heroTitle2: string;
  heroSubtitle: string;
  heroStatsYears: string;
  heroStatsExperience: string;
  heroStatsClients: string;
  heroStatsSuccess: string;
  heroCTA1: string;
  heroCTA2: string;

  // Expertise Section
  expertiseTitle: string;
  expertiseSubtitle: string;
  expertiseCorp: string;
  expertiseCorpDesc: string;
  expertiseArbitration: string;
  expertiseArbitrationDesc: string;
  expertiseKvkk: string;
  expertiseKvkkDesc: string;
  expertiseMna: string;
  expertiseMnaDesc: string;
  expertiseIp: string;
  expertiseIpDesc: string;
  expertiseTax: string;
  expertiseTaxDesc: string;

  // eRandevu Section
  randevuTitle: string;
  randevuSubtitle: string;
  randevuSelectLawyer: string;
  randevuLawyer1: string;
  randevuLawyer1Title: string;
  randevuLawyer2: string;
  randevuLawyer2Title: string;
  randevuLawyer3: string;
  randevuLawyer3Title: string;
  randevuSelectDate: string;
  randevuSelectTime: string;
  randevuName: string;
  randevuEmail: string;
  randevuPhone: string;
  randevuNotes: string;
  randevuSubmit: string;
  randevuSuccess: string;
  randevuSuccessDesc: string;

  // E-Tahsilat Section
  tahsilatTitle: string;
  tahsilatSubtitle: string;
  tahsilatInvoiceNo: string;
  tahsilatAmount: string;
  tahsilatCardName: string;
  tahsilatCardNumber: string;
  tahsilatExpiry: string;
  tahsilatCvc: string;
  tahsilatPayButton: string;
  tahsilatSuccess: string;
  tahsilatSuccessDesc: string;

  // Client Portal
  portalTitle: string;
  portalSubtitle: string;
  portalUsername: string;
  portalPassword: string;
  portalLoginBtn: string;
  portalWelcome: string;
  portalLogoutBtn: string;
  portalActiveCases: string;
  portalCaseNo: string;
  portalCaseStatus: string;
  portalCaseHearingDate: string;
  portalDocuments: string;
  portalAIAssistant: string;
  portalAIAssistantDesc: string;
  portalAIPlaceholder: string;
  portalAISend: string;
}

export const translations: Record<Language, TranslationSet> = {
  TR: {
    navHome: 'Anasayfa',
    navExpertise: 'Hizmetlerimiz',
    navAbout: 'Hakkımızda',
    navContact: 'İletişim',
    navClientPortal: 'MÜŞTERİ PORTALI',
    navETahsilat: 'E-TAHSİLAT',
    navERandevu: 'eRandevu Al',
    navTeam: 'Ekibimiz',

    heroTitle1: 'KÜRESEL ERİŞİM.',
    heroTitle2: 'KESİN ÇÖZÜMLER.',
    heroSubtitle: 'B&S PARTNERS, sınır ötesi uyuşmazlıklardan karmaşık şirket birleşmelerine kadar, küresel ölçekte elit ve teknoloji odaklı hukuk hizmetleri sunan uluslararası bir ortaklıktır.',
    heroStatsYears: '15+ Yıl',
    heroStatsExperience: 'Sektörel Deneyim',
    heroStatsClients: '500+ Küresel Şirket',
    heroStatsSuccess: '%98 Başarı Oranı',
    heroCTA1: 'ONLİNE DANIŞMANLIK BİRİMİ (eRandevu)',
    heroCTA2: 'Hizmetlerimizi İnceleyin',

    expertiseTitle: 'UZMANLIK ALANLARI',
    expertiseSubtitle: 'Klasik hukuk kalıplarının ötesinde, yeni nesil bento-box mimarimiz ile yapılandırılmış stratejik hukuk disiplinlerimiz.',
    expertiseCorp: 'Şirketler Hukuku & Yönetişim',
    expertiseCorpDesc: 'Çok uluslu şirketlerin kuruluşu, global kurumsal yönetim süreçleri ve sınır ötesi yapılanma stratejileri.',
    expertiseArbitration: 'Uluslararası Tahkim & Uyuşmazlık Çözümü',
    expertiseArbitrationDesc: 'ICC, LCIA ve ICSID kuralları çerçevesinde ticari uyuşmazlıkların ve devlet-yatırımcı davalarının yönetimi.',
    expertiseKvkk: 'KVKK & Veri Koruma Teknolojileri',
    expertiseKvkkDesc: 'Global GDPR ve KVKK regülasyonlarına tam uyum, veri haritalandırma ve blockchain tabanlı veri güvenlik danışmanlığı.',
    expertiseMna: 'Şirket Birleşmeleri & Satınalmalar (M&A)',
    expertiseMnaDesc: 'Uluslararası birleşme, devralma, due diligence süreçleri ve stratejik ortaklık sözleşmeleri tasarımı.',
    expertiseIp: 'Fikri Mülkiyet & Teknoloji Transferi',
    expertiseIpDesc: 'Patent, marka portföy yönetimi, yapay zeka lisanslama süreçleri ve siber hakların küresel korunması.',
    expertiseTax: 'Uluslararası Vergi Planlaması',
    expertiseTaxDesc: 'Sınır ötesi transfer fiyatlandırması, çifte vergilendirmeyi önleme anlaşmaları ve vergi optimizasyon sistemleri.',

    randevuTitle: 'eRandevu Danışmanlık Sistemi',
    randevuSubtitle: 'İstediğiniz uzman avukat ile çevrimiçi (Zoom / Teams) ya da ofisimizde fiziksel toplantınızı saniyeler içinde planlayın.',
    randevuSelectLawyer: 'Uzman Avukat Seçiniz',
    randevuLawyer1: 'Av. Dr. Burak Şahin',
    randevuLawyer1Title: 'Yönetici Ortak | Şirketler Hukuku & Uluslararası Tahkim',
    randevuLawyer2: 'Av. Serra Özdemir, LL.M.',
    randevuLawyer2Title: 'Ortak | KVKK, Yapay Zeka & Teknoloji Hukuku',
    randevuLawyer3: 'Av. Marcus Vance',
    randevuLawyer3Title: 'Kıdemli Danışman | Uluslararası Birleşmeler & Satınalmalar',
    randevuSelectDate: 'Toplantı Tarihi Seçiniz',
    randevuSelectTime: 'Uygun Saat Dilimi',
    randevuName: 'Adınız Soyadınız',
    randevuEmail: 'E-Posta Adresiniz',
    randevuPhone: 'Telefon Numaranız',
    randevuNotes: 'Uyuşmazlık veya Danışmanlık Konusu (Kısa Özet)',
    randevuSubmit: 'Randevuyu Onayla ve Güvenli Ödeme Adımına Geç',
    randevuSuccess: 'Randevunuz Başarıyla Kaydedildi!',
    randevuSuccessDesc: 'Toplantı davet linki ve detayları e-posta adresinize gönderilmiştir. Dijital asistanımız sizinle iletişime geçecektir.',

    tahsilatTitle: 'E-TAHSİLAT Ödeme Geçidi',
    tahsilatSubtitle: 'B&S Partners müvekkillerine özel, 3D Secure güvenceli ve SSL şifrelemeli online tahsilat ve baro kart entegrasyon sistemi.',
    tahsilatInvoiceNo: 'Dosya / Fatura Referans No',
    tahsilatAmount: 'Ödeme Tutarı (₺ / $ / €)',
    tahsilatCardName: 'Kart Üzerindeki İsim',
    tahsilatCardNumber: 'Kredi Kartı Numarası',
    tahsilatExpiry: 'Son Kullanma Tarihi (AA/YY)',
    tahsilatCvc: 'CVC / CVV2',
    tahsilatPayButton: 'Güvenli Ödeme Yap',
    tahsilatSuccess: 'Ödeme İşlemi Başarılı!',
    tahsilatSuccessDesc: 'Tahsilatınız başarıyla gerçekleştirilmiş olup, dijital makbuzunuz sisteme işlenmiştir. Teşekkür ederiz.',

    portalTitle: 'MÜŞTERİ PORTALI',
    portalSubtitle: 'Devam eden dava dosyalarınızı takip edin, dokümanlarınızı inceleyin ve AI Hukuk Asistanı ile anında görüşün.',
    portalUsername: 'Müvekkil E-Posta / ID',
    portalPassword: 'Şifre',
    portalLoginBtn: 'Güvenli Giriş Yap',
    portalWelcome: 'Hoş geldiniz,',
    portalLogoutBtn: 'Güvenli Çıkış',
    portalActiveCases: 'Aktif Dosya & Dava Durumları',
    portalCaseNo: 'Dosya No',
    portalCaseStatus: 'Mevcut Aşama / Durum',
    portalCaseHearingDate: 'Sonraki Duruşma Tarihi',
    portalDocuments: 'Güvenli Dosya Deposu & Paylaşılan Evraklar',
    portalAIAssistant: 'LexAI - Yapay Zeka Hukuk Danışmanı',
    portalAIAssistantDesc: 'Müvekkil portalına entegre Gemini destekli dijital avukat asistanı. Davanızla veya yasal konularla ilgili sorularınızı Türkçe olarak yöneltin.',
    portalAIPlaceholder: 'Yasal sorunuzu veya dosya referansınızı buraya yazın...',
    portalAISend: 'Sorgula',
  },
  EN: {
    navHome: 'Home',
    navExpertise: 'Services',
    navAbout: 'About Us',
    navContact: 'Contact',
    navClientPortal: 'CLIENT PORTAL',
    navETahsilat: 'E-BILLING',
    navERandevu: 'Book eAppointment',
    navTeam: 'Our Team',

    heroTitle1: 'GLOBAL REACH.',
    heroTitle2: 'ABSOLUTE SOLUTIONS.',
    heroSubtitle: 'B&S PARTNERS is an international partnership providing elite and technology-driven legal services globally, from cross-border disputes to complex corporate mergers.',
    heroStatsYears: '15+ Years',
    heroStatsExperience: 'Sectoral Experience',
    heroStatsClients: '500+ Global Clients',
    heroStatsSuccess: '98% Success Rate',
    heroCTA1: 'ONLINE CONSULTATION UNIT (eAppointment)',
    heroCTA2: 'Explore Our Services',

    expertiseTitle: 'EXPERTISE AREAS',
    expertiseSubtitle: 'Beyond traditional legal paradigms, our strategic legal disciplines structured with our next-generation bento-box architecture.',
    expertiseCorp: 'Corporate Law & Governance',
    expertiseCorpDesc: 'Incorporation of multinational companies, global corporate governance processes, and cross-border restructuring strategies.',
    expertiseArbitration: 'International Arbitration & Dispute Resolution',
    expertiseArbitrationDesc: 'Management of commercial disputes and investor-state arbitrations under ICC, LCIA, and ICSID rules.',
    expertiseKvkk: 'GDPR & Data Protection Technologies',
    expertiseKvkkDesc: 'Full compliance with global GDPR and Turkish KVKK regulations, data mapping, and blockchain-based data security consulting.',
    expertiseMna: 'Mergers & Acquisitions (M&A)',
    expertiseMnaDesc: 'International mergers, acquisitions, due diligence processes, and strategic partnership agreement drafting.',
    expertiseIp: 'Intellectual Property & Tech Transfer',
    expertiseIpDesc: 'Patent and trademark portfolio management, artificial intelligence licensing processes, and global protection of cyber rights.',
    expertiseTax: 'International Tax Planning',
    expertiseTaxDesc: 'Cross-border transfer pricing, double taxation avoidance agreements, and tax optimization systems.',

    randevuTitle: 'eAppointment Consultation System',
    randevuSubtitle: 'Schedule your online (Zoom / Teams) or physical meeting at our office with your preferred specialized lawyer in seconds.',
    randevuSelectLawyer: 'Select Specialized Attorney',
    randevuLawyer1: 'Att. Dr. Burak Sahin',
    randevuLawyer1Title: 'Managing Partner | Corporate Law & International Arbitration',
    randevuLawyer2: 'Att. Serra Ozdemir, LL.M.',
    randevuLawyer2Title: 'Partner | KVKK, AI & Technology Law',
    randevuLawyer3: 'Att. Marcus Vance',
    randevuLawyer3Title: 'Senior Advisor | Mergers & Acquisitions',
    randevuSelectDate: 'Select Meeting Date',
    randevuSelectTime: 'Available Time Slot',
    randevuName: 'Full Name',
    randevuEmail: 'Email Address',
    randevuPhone: 'Phone Number',
    randevuNotes: 'Brief Summary of Dispute or Consultation',
    randevuSubmit: 'Confirm Booking & Proceed to Secure Payment',
    randevuSuccess: 'Your Appointment Has Been Successfully Booked!',
    randevuSuccessDesc: 'Meeting invite link and details have been sent to your email. Our digital assistant will contact you shortly.',

    tahsilatTitle: 'E-BILLING Payment Gateway',
    tahsilatSubtitle: 'Exclusive online collection and bar card integration system for B&S Partners clients, secured with 3D Secure and SSL encryption.',
    tahsilatInvoiceNo: 'Case / Invoice Reference No',
    tahsilatAmount: 'Payment Amount ($ / € / ₺)',
    tahsilatCardName: 'Name on Card',
    tahsilatCardNumber: 'Credit Card Number',
    tahsilatExpiry: 'Expiry Date (MM/YY)',
    tahsilatCvc: 'CVC / CVV2',
    tahsilatPayButton: 'Pay Securely',
    tahsilatSuccess: 'Payment Transaction Successful!',
    tahsilatSuccessDesc: 'Your collection has been successfully completed, and your digital receipt has been logged. Thank you.',

    portalTitle: 'CLIENT PORTAL',
    portalSubtitle: 'Track your ongoing cases, review documents, and instantly consult with our AI Legal Assistant.',
    portalUsername: 'Client Email / ID',
    portalPassword: 'Password',
    portalLoginBtn: 'Secure Login',
    portalWelcome: 'Welcome,',
    portalLogoutBtn: 'Secure Logout',
    portalActiveCases: 'Active Case Statuses',
    portalCaseNo: 'Case No',
    portalCaseStatus: 'Current Stage / Status',
    portalCaseHearingDate: 'Next Hearing Date',
    portalDocuments: 'Secure Document Vault & Shared Files',
    portalAIAssistant: 'LexAI - Artificial Intelligence Legal Advisor',
    portalAIAssistantDesc: 'Gemini-powered digital attorney assistant integrated into the client portal. Ask your legal or case-related questions in Turkish/English.',
    portalAIPlaceholder: 'Type your legal question or case reference here...',
    portalAISend: 'Consult',
  },
  DE: {
    navHome: 'Startseite',
    navExpertise: 'Dienstleistungen',
    navAbout: 'Über uns',
    navContact: 'Kontakt',
    navClientPortal: 'MANDANTENPORTAL',
    navETahsilat: 'ONLINE-ZAHLUNG',
    navERandevu: 'Termin buchen',
    navTeam: 'Unser Team',

    heroTitle1: 'GLOBALE REICHWEITE.',
    heroTitle2: 'PREZISE LÖSUNGEN.',
    heroSubtitle: 'B&S PARTNERS ist eine internationale Kanzleipartnerschaft, die weltweit herausragende und technologiegestützte Rechtsdienstleistungen anbietet.',
    heroStatsYears: '15+ Jahre',
    heroStatsExperience: 'Branchenerfahrung',
    heroStatsClients: '500+ Globale Mandanten',
    heroStatsSuccess: '98% Erfolgsquote',
    heroCTA1: 'ONLINE-BERATUNGSEINHEIT (eTermin)',
    heroCTA2: 'Unsere Dienstleistungen',

    expertiseTitle: 'FACHBEREICHE',
    expertiseSubtitle: 'Jenseits traditioneller Rechtsmuster, unsere strategischen Rechtsdisziplinen strukturiert mit modernster Bento-Box-Architektur.',
    expertiseCorp: 'Gesellschaftsrecht & Governance',
    expertiseCorpDesc: 'Gründung multinationaler Unternehmen, globale Corporate-Governance-Prozesse und grenzüberschreitende Umstrukturierungen.',
    expertiseArbitration: 'Schiedsgerichtsbarkeit & Streitbeilegung',
    expertiseArbitrationDesc: 'Betreuung von Handelsstreitigkeiten und Investor-Staat-Schiedsverfahren nach den Regeln von ICC, LCIA und ICSID.',
    expertiseKvkk: 'DSGVO & Datenschutztechnologien',
    expertiseKvkkDesc: 'Volle Compliance mit DSGVO und KVKK-Vorschriften, Datenkartierung und Blockchain-basierte Datensicherheitsberatung.',
    expertiseMna: 'Fusionen & Übernahmen (M&A)',
    expertiseMnaDesc: 'Grenzüberschreitende Fusionen, Due Diligence-Prozesse und strategische Ausgestaltung von Partnerschaftsverträgen.',
    expertiseIp: 'Geistiges Eigentum & Tech-Transfer',
    expertiseIpDesc: 'Patent- und Markenportfoliomanagement, Lizenzierungsprozesse für KI-Modelle und globaler Schutz digitaler Rechte.',
    expertiseTax: 'Internationales Steuerrecht',
    expertiseTaxDesc: 'Grenzüberschreitende Verrechnungspreise, Doppelbesteuerungsabkommen und Steueroptimierungskonzepte.',

    randevuTitle: 'eTermin Beratungssystem',
    randevuSubtitle: 'Buchen Sie in Sekundenschnelle Ihr Online- (Zoom / Teams) oder physisches Kanzleitermin mit Ihrem bevorzugten Fachanwalt.',
    randevuSelectLawyer: 'Fachanwalt Auswählen',
    randevuLawyer1: 'Ra. Dr. Burak Sahin',
    randevuLawyer1Title: 'Managing Partner | Gesellschaftsrecht & Schiedsverfahren',
    randevuLawyer2: 'Ra. Serra Ozdemir, LL.M.',
    randevuLawyer2Title: 'Partner | Datenschutz, KI & Technologie-Recht',
    randevuLawyer3: 'Ra. Marcus Vance',
    randevuLawyer3Title: 'Senior Advisor | Fusionen & Übernahmen',
    randevuSelectDate: 'Datum Auswählen',
    randevuSelectTime: 'Freies Zeitfenster',
    randevuName: 'Vollständiger Name',
    randevuEmail: 'E-Mail-Adresse',
    randevuPhone: 'Telefonnummer',
    randevuNotes: 'Kurze Beschreibung des rechtlichen Anliegens',
    randevuSubmit: 'Buchung bestätigen & Zur sicheren Zahlung',
    randevuSuccess: 'Ihr Termin wurde erfolgreich gebucht!',
    randevuSuccessDesc: 'Die Einladung mit dem Besprechungslink wurde an Ihre E-Mail gesendet. Unser digitaler Assistent meldet sich in Kürze.',

    tahsilatTitle: 'ONLINE-ZAHLUNGSGEHEGE',
    tahsilatSubtitle: 'Exklusives Online-Abrechnungs- und Bar-Card-Integrationssystem für Mandanten von B&S Partners, gesichert mit 3D Secure.',
    tahsilatInvoiceNo: 'Akten- / Rechnungsnummer',
    tahsilatAmount: 'Zahlungsbetrag (€ / $ / ₺)',
    tahsilatCardName: 'Name auf der Karte',
    tahsilatCardNumber: 'Kreditkartennummer',
    tahsilatExpiry: 'Gültig bis (MM/JJ)',
    tahsilatCvc: 'CVC / CVV2',
    tahsilatPayButton: 'Sicher Bezahlen',
    tahsilatSuccess: 'Zahlung Erfolgreich!',
    tahsilatSuccessDesc: 'Ihre Zahlung wurde erfolgreich verbucht und eine digitale Quittung in das System eingepflegt. Vielen Dank.',

    portalTitle: 'MANDANTENPORTAL',
    portalSubtitle: 'Verfolgen Sie Ihre laufenden Verfahren, prüfen Sie Dokumente und sprechen Sie direkt mit unserem KI-Rechtsassistenten.',
    portalUsername: 'Mandanten E-Mail / ID',
    portalPassword: 'Passwort',
    portalLoginBtn: 'Sicher Einloggen',
    portalWelcome: 'Willkommen,',
    portalLogoutBtn: 'Sicher Ausloggen',
    portalActiveCases: 'Aktiver Verfahrensstatus',
    portalCaseNo: 'Verfahren-Nr.',
    portalCaseStatus: 'Aktuelle Phase / Status',
    portalCaseHearingDate: 'Nächster Verhandlungstermin',
    portalDocuments: 'Sicherer Dokumententresor & Dateien',
    portalAIAssistant: 'LexAI - Künstliche Intelligenz Rechtsberater',
    portalAIAssistantDesc: 'In das Mandantenportal integrierter, von Gemini unterstützter digitaler Anwaltsassistent. Stellen Sie Ihre rechtlichen Fragen auf Deutsch, Englisch oder Türkisch.',
    portalAIPlaceholder: 'Geben Sie hier Ihre Rechtsfrage oder Aktenzeichen ein...',
    portalAISend: 'Beraten',
  },
};
