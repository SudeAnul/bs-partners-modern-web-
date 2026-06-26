/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, Mail, Eye, EyeOff, LogOut, FileText, 
  Send, FolderLock, UploadCloud, File, Trash2, Clock, CheckCircle2, Sparkles 
} from 'lucide-react';
import { Language, translations } from '../types';

interface ClientPortalProps {
  currentLang: Language;
}

interface Message {
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

interface ActiveFile {
  id: string;
  name: string;
  size: string;
  date: string;
}

export default function ClientPortal({ currentLang }: ClientPortalProps) {
  const t = translations[currentLang];

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('isikmehmetali6@gmail.com');
  const [password, setPassword] = useState('partner2026');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'cases' | 'vault' | 'ai'>('cases');

  // Interactive AI Assistant State
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: 'Merhaba, ben LexAI. B&S Partners Dijital Hukuk Asistanıyım. Davanızın durumu, duruşma tarihleri veya yasal mevzuatlar hakkında size nasıl yardımcı olabilirim?',
      time: '16:40',
    },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // File Upload State
  const [uploadedFiles, setUploadedFiles] = useState<ActiveFile[]>([
    { id: '1', name: 'Ortaklik_Sozlesmesi_Signed.pdf', size: '2.4 MB', date: '24.06.2026' },
    { id: '2', name: 'Uluslararasi_Tahkim_Dilekcesi_v3.pdf', size: '1.8 MB', date: '22.06.2026' },
    { id: '3', name: 'KVKK_Uyum_Envanteri_Final.xlsx', size: '4.1 MB', date: '18.06.2026' },
  ]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    const currentTime = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    
    // Add User Message
    setMessages(prev => [...prev, { sender: 'user', text: userText, time: currentTime }]);
    setInputMsg('');
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/legal-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText, lang: currentLang }),
      });
      const data = await response.json();
      
      const aiTime = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, { 
        sender: 'ai', 
        text: data.reply || 'Şu anda sistemde geçici bir gecikme yaşanıyor. Lütfen sorunuzu tekrar yöneltiniz.', 
        time: aiTime 
      }]);
    } catch (error) {
      const aiTime = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, { 
        sender: 'ai', 
        text: 'Bağlantı hatası oluştu. Lütfen daha sonra tekrar deneyiniz.', 
        time: aiTime 
      }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
    }
  };

  const addFiles = (files: FileList) => {
    const newFiles: ActiveFile[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      newFiles.push({
        id: Math.random().toString(),
        name: file.name,
        size: `${sizeMb} MB`,
        date: new Date().toLocaleDateString('tr-TR'),
      });
    }
    setUploadedFiles(prev => [...newFiles, ...prev]);
  };

  const deleteFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  return (
    <section className="py-28 px-8 bg-[#F4F9FF] relative min-h-[96vh] flex items-center justify-center border-t border-blue-100/40">
      {/* Background Soft Glows */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#0284C7]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl w-full relative z-10">
        
        {!isLoggedIn ? (
          /* Redesigned Premium Portal Login Form with Imperial Navy & Glowing Gold Accent */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md mx-auto bg-[#0B1E36] border border-[#0284C7]/40 p-10 rounded-2xl shadow-2xl relative text-white overflow-hidden group"
          >
            {/* Elegant luxury background gradients inside login */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#0284C7]/5 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-36 h-36 bg-[#1E3E62]/20 blur-2xl rounded-full pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-[#0284C7] to-transparent rounded-t-2xl" />

            <div className="text-center mb-10">
              <div className="w-14 h-14 rounded-full border border-[#0284C7]/50 flex items-center justify-center mx-auto mb-5 bg-[#050E1A]/80 shadow-inner group-hover:scale-115 transition-transform duration-500">
                <Lock className="w-5 h-5 text-[#0284C7] stroke-[1.5]" />
              </div>
              <h3 className="font-serif font-bold text-xl text-white uppercase tracking-[0.2em]">{t.portalTitle}</h3>
              <p className="text-[#0284C7] font-sans text-[10px] tracking-[0.25em] mt-2">SECURE CLIENT DATA DESK</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <span className="text-[9px] font-sans font-bold tracking-widest text-stone-300 uppercase">{t.portalUsername}</span>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#050E1A]/75 border border-[#0284C7]/30 focus:border-[#0284C7] focus:bg-[#050E1A] rounded-full pl-12 pr-5 py-3 text-xs text-white focus:outline-none transition-all placeholder-stone-500"
                  />
                  <Mail className="absolute left-4.5 top-3.5 w-4.5 h-4.5 text-[#0284C7]/70 stroke-[1.5]" />
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[9px] font-sans font-bold tracking-widest text-stone-300 uppercase">{t.portalPassword}</span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#050E1A]/75 border border-[#0284C7]/30 focus:border-[#0284C7] focus:bg-[#050E1A] rounded-full pl-12 pr-12 py-3 text-xs text-white focus:outline-none transition-all placeholder-stone-500"
                  />
                  <Lock className="absolute left-4.5 top-3.5 w-4.5 h-4.5 text-[#0284C7]/70 stroke-[1.5]" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4.5 top-3.5 text-stone-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4 stroke-[1.5]" /> : <Eye className="w-4 h-4 stroke-[1.5]" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4.5 rounded-full bg-gradient-to-r from-[#0284C7] to-[#0369A1] hover:from-white hover:to-white hover:text-stone-950 text-white font-sans font-bold text-[9px] tracking-[0.25em] uppercase transition-all duration-500 cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(2,132,199,0.4)]"
              >
                {t.portalLoginBtn}
              </button>
            </form>

            <div className="mt-8 bg-[#050E1A]/60 border border-[#0284C7]/20 p-5 rounded-xl text-[10px] font-sans text-stone-300 leading-normal">
              🔑 <span className="font-bold text-[#0284C7]">Erişim Demosu:</span> isikmehmetali6@gmail.com kullanıcısı için şifre ön tanımlıdır. Doğrudan Giriş Yap butonuna basabilirsiniz.
            </div>

          </motion.div>
        ) : (
          /* Logged In Portal Panel (VIP Aesthetic Dashboard) */
          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-2xl min-h-[620px] flex flex-col lg:flex-row"
          >
            {/* Sidebar / Tabs Navigation */}
            <div className="w-full lg:w-72 bg-stone-50/80 border-b lg:border-b-0 lg:border-r border-stone-100 p-8 flex flex-col justify-between">
              <div className="space-y-10">
                {/* Client Profile info */}
                <div className="flex items-center space-x-4 pb-6 border-b border-stone-100">
                  <div className="w-11 h-11 rounded-full border border-[#0284C7]/40 text-[#0284C7] font-serif font-bold flex items-center justify-center text-xs bg-blue-50">
                    MA
                  </div>
                  <div>
                    <span className="text-[7px] text-[#0284C7] tracking-[0.25em] font-bold block uppercase">ELITE PARTNER MÜVEKKİL</span>
                    <h4 className="font-serif font-bold text-xs text-stone-900 mt-0.5">Mehmet Ali Işık</h4>
                  </div>
                </div>

                {/* Dashboard Tabs */}
                <nav className="flex flex-col space-y-2">
                  <button
                    onClick={() => setActiveTab('cases')}
                    className={`px-5 py-4 rounded-full flex items-center space-x-3.5 text-[10px] font-sans font-bold tracking-[0.15em] transition-all duration-500 cursor-pointer ${
                      activeTab === 'cases'
                        ? 'bg-[#0284C7]/15 text-[#0284C7] border-l-2 border-[#0284C7]'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    <FileText className="w-4 h-4 stroke-[1.5]" />
                    <span>DOSYA TAKİBİ</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('vault')}
                    className={`px-5 py-4 rounded-full flex items-center space-x-3.5 text-[10px] font-sans font-bold tracking-[0.15em] transition-all duration-500 cursor-pointer ${
                      activeTab === 'vault'
                        ? 'bg-[#0284C7]/15 text-[#0284C7] border-l-2 border-[#0284C7]'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    <FolderLock className="w-4 h-4 stroke-[1.5]" />
                    <span>EVRAK DEPOSU</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('ai')}
                    className={`px-5 py-4 rounded-full flex items-center space-x-3.5 text-[10px] font-sans font-bold tracking-[0.15em] transition-all duration-500 cursor-pointer ${
                      activeTab === 'ai'
                        ? 'bg-[#0284C7]/15 text-[#0284C7] border-l-2 border-[#0284C7]'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-[#0284C7] stroke-[1.5]" />
                    <span>LEXAI DANIŞMANI</span>
                  </button>
                </nav>
              </div>

              {/* Log out button */}
              <button
                onClick={() => setIsLoggedIn(false)}
                className="mt-10 flex items-center justify-center gap-2.5 py-3.5 rounded-full border border-red-100 hover:border-red-200 text-red-600 hover:bg-red-50/50 text-[9px] font-bold font-sans tracking-[0.15em] transition-all duration-500 uppercase cursor-pointer"
              >
                <LogOut className="w-4 h-4 stroke-[1.5]" />
                {t.portalLogoutBtn}
              </button>
            </div>

            {/* Dashboard Content Panel */}
            <div className="flex-1 p-8 sm:p-10 flex flex-col justify-between overflow-y-auto bg-white">
              
              <AnimatePresence mode="wait">
                {/* 1. Case Status Tracking */}
                {activeTab === 'cases' && (
                  <motion.div
                    key="cases"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="pb-5 border-b border-stone-100">
                      <h3 className="font-serif font-bold text-xl text-stone-900">{t.portalActiveCases}</h3>
                      <p className="text-stone-500 text-[11px] font-sans mt-1">B&S Partners nezdinde takip edilen güncel uyuşmazlık dosyalarınız.</p>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-sans text-xs">
                        <thead>
                          <tr className="border-b border-stone-200 text-stone-400 font-bold uppercase tracking-wider text-[9px] pb-3">
                            <th className="py-4 px-2">Referans No</th>
                            <th className="py-4">Dava Konusu & Mahkeme</th>
                            <th className="py-4">Mevcut Durum</th>
                            <th className="py-4">Sonraki Aşama / Tarih</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                          <tr>
                            <td className="py-5 px-2 font-mono font-bold text-[#0284C7]">BS-2026-AR91</td>
                            <td>
                              <span className="font-bold block text-stone-900">Uluslararası Ticari Tahkim</span>
                              <span className="text-stone-500 text-[10px] block mt-0.5">ICC Uluslararası Tahkim Mahkemesi (Zürih)</span>
                            </td>
                            <td>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0284C7]/15 text-[#0284C7] font-bold text-[9px] border border-[#0284C7]/10">
                                <Clock className="w-3 h-3 stroke-[1.5]" /> Cevap Dilekçesi Aşamasında
                              </span>
                            </td>
                            <td className="text-stone-600 font-medium">Duruşma: 15.09.2026</td>
                          </tr>

                          <tr>
                            <td className="py-5 px-2 font-mono font-bold text-[#0284C7]">BS-2026-CP14</td>
                            <td>
                              <span className="font-bold block text-stone-900">Sınır Ötesi Şirket Birleşmesi</span>
                              <span className="text-stone-500 text-[10px] block mt-0.5">Rekabet Kurumu Başvurusu</span>
                            </td>
                            <td>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 font-bold text-[9px] border border-emerald-100">
                                <CheckCircle2 className="w-3 h-3 stroke-[1.5]" /> Ön İnceleme Onaylandı
                              </span>
                            </td>
                            <td className="text-stone-600 font-medium">İmza Safhası: 20.07.2026</td>
                          </tr>

                          <tr>
                            <td className="py-5 px-2 font-mono font-bold text-[#0284C7]">BS-2026-KV48</td>
                            <td>
                              <span className="font-bold block text-stone-900">GDPR / KVKK Uyum Denetimi</span>
                              <span className="text-stone-500 text-[10px] block mt-0.5">Veri Koruma Kurumu Denetimi</span>
                            </td>
                            <td>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-bold text-[9px] border border-blue-100">
                                <Sparkles className="w-3 h-3 text-[#0284C7]" /> Veri Haritalandırma Yapılıyor
                              </span>
                            </td>
                            <td className="text-stone-600 font-medium">Uyum Raporu: 05.08.2026</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* 2. File Vault (Secure Document Manager) */}
                {activeTab === 'vault' && (
                  <motion.div
                    key="vault"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="pb-5 border-b border-stone-100">
                      <h3 className="font-serif font-bold text-xl text-stone-900">{t.portalDocuments}</h3>
                      <p className="text-stone-500 text-[11px] font-sans mt-1">Müvekkiliniz ile paylaşılan resmi hukuki sözleşmeler, kararlar ve evraklar.</p>
                    </div>

                    {/* Drag and Drop Zone */}
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`border border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-500 ${
                        isDragging
                          ? 'border-[#0284C7] bg-[#0284C7]/10'
                          : 'border-stone-200 hover:border-stone-300 bg-blue-50/20'
                      }`}
                    >
                      <input
                        type="file"
                        multiple
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <UploadCloud className="w-12 h-12 text-[#0284C7]/70 mx-auto mb-4 stroke-[1.25]" />
                      <span className="text-xs font-sans text-stone-900 font-bold block mb-1">Evrak Yüklemek İçin Sürükleyin veya Tıklayın</span>
                      <span className="text-[10px] text-stone-500 font-sans block">Desteklenenler: PDF, DOCX, XLSX. Maksimum 50MB</span>
                    </div>

                    {/* Uploaded File List */}
                    <div className="space-y-3">
                      <span className="text-[9px] font-sans font-bold text-stone-400 uppercase tracking-widest block mb-1">Mevcut Belgeler ({uploadedFiles.length})</span>
                      {uploadedFiles.map((file) => (
                        <div
                          key={file.id}
                          className="bg-stone-50 border border-stone-200 p-4 rounded-xl flex items-center justify-between transition-colors hover:border-stone-300"
                        >
                          <div className="flex items-center space-x-4.5 min-w-0">
                            <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 flex items-center justify-center shadow-sm">
                              <File className="w-4 h-4 text-[#0284C7] stroke-[1.5]" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-xs text-stone-900 font-bold block truncate">{file.name}</span>
                              <span className="text-[10px] text-stone-500 font-sans mt-0.5 block">{file.size} | Yüklendi: {file.date}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => deleteFile(file.id)}
                            className="p-2 text-stone-400 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 3. LexAI Assistant */}
                {activeTab === 'ai' && (
                  <motion.div
                    key="ai"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col h-full space-y-6"
                  >
                    <div className="pb-5 border-b border-stone-100">
                      <div className="flex items-center space-x-2.5">
                        <Sparkles className="w-5 h-5 text-[#0284C7] stroke-[1.5]" />
                        <h3 className="font-serif font-bold text-xl text-stone-900">{t.portalAIAssistant}</h3>
                      </div>
                      <p className="text-stone-500 text-[11px] font-sans mt-1">{t.portalAIAssistantDesc}</p>
                    </div>

                    {/* Messages Panel */}
                    <div className="flex-1 bg-blue-50/20 border border-stone-200 rounded-2xl p-5 overflow-y-auto space-y-5 max-h-[300px]">
                      {messages.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl p-4 text-xs font-sans leading-relaxed shadow-sm ${
                              m.sender === 'user'
                                ? 'bg-blue-50/70 text-stone-900 border border-blue-100/40'
                                : 'bg-white text-stone-700 border border-stone-200/50'
                            }`}
                          >
                            <span className="block text-[8px] font-sans font-bold text-[#0284C7] mb-1">
                              {m.sender === 'user' ? 'SİZ' : 'LEXAI DANIŞMANI'}
                            </span>
                            <p>{m.text}</p>
                            <span className="block text-[8px] text-stone-400 mt-2 text-right">{m.time}</span>
                          </div>
                        </div>
                      ))}

                      {/* AI Typing Indicator */}
                      {isAiLoading && (
                        <div className="flex justify-start">
                          <div className="bg-stone-100 rounded-xl p-4.5 text-xs font-sans text-stone-500 flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 bg-[#0284C7] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-1.5 h-1.5 bg-[#0284C7] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-1.5 h-1.5 bg-[#0284C7] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Pre-suggested quick chips */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setInputMsg('Davamın bir sonraki duruşma tarihi ne zaman?')}
                        className="text-[9px] font-sans font-bold tracking-wide border border-stone-200 bg-white hover:border-[#0284C7] hover:bg-blue-50 text-stone-600 px-4 py-2 rounded-full transition-all duration-300 cursor-pointer"
                      >
                        Duruşma Tarihi Sor
                      </button>
                      <button
                        type="button"
                        onClick={() => setInputMsg('Yeni bir sözleşme incelemesi yüklemek istiyorum.')}
                        className="text-[9px] font-sans font-bold tracking-wide border border-stone-200 bg-white hover:border-[#0284C7] hover:bg-blue-50 text-stone-600 px-4 py-2 rounded-full transition-all duration-300 cursor-pointer"
                      >
                        Sözleşme İnceleme
                      </button>
                    </div>

                    {/* Send Input Panel */}
                    <form onSubmit={handleSendMessage} className="flex gap-3">
                      <input
                        type="text"
                        value={inputMsg}
                        onChange={(e) => setInputMsg(e.target.value)}
                        placeholder={t.portalAIPlaceholder}
                        className="flex-1 bg-stone-50/50 border border-stone-200 focus:border-[#0284C7] focus:bg-white rounded-full px-6 py-3.5 text-xs text-stone-950 focus:outline-none transition-all"
                      />
                      <button
                        type="submit"
                        className="p-3.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-sans font-bold transition-all duration-500 cursor-pointer shadow-md flex items-center justify-center"
                      >
                        <Send className="w-4.5 h-4.5 stroke-[1.5]" />
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
