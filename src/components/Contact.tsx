import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Mail, Phone, MessageSquare, Clock, Send, CheckCircle2, RefreshCw, Facebook, Instagram, Youtube } from 'lucide-react';
import { schoolContact as defaultContact } from '../data';

interface ContactProps {
  contact?: typeof defaultContact;
}

export default function Contact({ contact = defaultContact }: ContactProps) {
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [subject, setSubject] = useState('Pertanyaan PPDB');
  const [message, setMessage] = useState('');
  
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!parentName.trim() || !parentPhone.trim() || !message.trim()) {
      return;
    }

    setIsSending(true);

    // Simulate standard real-world latencies (1.2 sec)
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
    }, 1200);
  };

  const handleResetForm = () => {
    setParentName('');
    setParentPhone('');
    setSubject('Pertanyaan PPDB');
    setMessage('');
    setSentSuccess(false);
  };

  return (
    <section id="kontak" className="py-20 bg-slate-50 border-t border-slate-205">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="contact-header-box">
          <span className="text-xs font-mono font-black tracking-widest text-blue-800 uppercase bg-blue-105 border border-blue-200 px-3.5 py-1.5 rounded-sm">
            KOTAK SARAN & HUBUNGI KAMI
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111] mt-5 font-sans leading-tight">
            Hubungi SDN 1 Slangit
          </h2>
          <div className="w-16 h-1 bg-blue-700 mx-auto mt-4 rounded-full" />
        </div>

        {/* Form & List Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-content-grid">
          
          {/* LHS: Official Contact Info Box */}
          <div className="lg:col-span-5 bg-blue-950 text-[#fbfbf9] p-8 md:p-10 rounded-2xl shadow-xl space-y-8 border-b-8 border-yellow-400">
            <div>
              <h3 className="text-xl md:text-2xl font-bold font-sans text-white">Saluran Komunikasi Resmi</h3>
              <p className="text-slate-300 text-xs md:text-sm font-light mt-2 leading-relaxed">
                Kami siap menyambut dan mendengarkan saran, keluhan, serta menjawab pertanyaan dari Wali Siswa maupun Dinas Pendidikan secara transparan dan cepat.
              </p>
            </div>

            <div className="space-y-6" id="contact-methods-list">
               {/* Address */}
              <div className="flex items-start space-x-3.5">
                <div className="bg-blue-900 p-2.5 rounded-xl border border-blue-500/20 text-yellow-405 shrink-0 mt-0.5">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest font-bold text-slate-400 block uppercase">Alamat Sekolah</span>
                  <p className="text-slate-200 text-xs md:text-sm font-normal leading-relaxed mt-0.5">
                    {contact.address}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-3.5">
                <div className="bg-blue-900 p-2.5 rounded-xl border border-blue-500/20 text-yellow-405 shrink-0 mt-0.5">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest font-bold text-slate-400 block uppercase">Email Resmi</span>
                  <a href={`mailto:${contact.email}`} className="text-white hover:text-yellow-405 text-xs md:text-sm font-semibold transition-colors mt-0.5 block">
                    {contact.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-3.5">
                <div className="bg-blue-900 p-2.5 rounded-xl border border-blue-500/20 text-yellow-405 shrink-0 mt-0.5">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest font-bold text-slate-400 block uppercase">Telepon Kantor</span>
                  <p className="text-white text-xs md:text-sm font-semibold mt-0.5">
                    {contact.phone}
                  </p>
                </div>
              </div>

              {/* Work Hours */}
              <div className="flex items-start space-x-3.5">
                <div className="bg-blue-900 p-2.5 rounded-xl border border-blue-500/20 text-yellow-405 shrink-0 mt-0.5">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest font-bold text-slate-400 block uppercase">Jam Operasional Pelayanan</span>
                  <p className="text-slate-205 text-xs md:text-sm font-normal mt-0.5">
                    {contact.workHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            {(contact.facebook || contact.instagram || contact.youtube) && (
              <div className="pt-5 border-t border-blue-900/40">
                <span className="text-[10px] font-mono tracking-widest font-bold text-slate-400 block uppercase mb-3">Media Sosial Resmi</span>
                <div className="flex items-center space-x-3">
                  {contact.facebook && (
                    <a
                      href={contact.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-900 hover:bg-blue-800 border border-blue-800 hover:border-blue-700 p-2.5 rounded-xl text-yellow-405 hover:scale-105 transition-all text-white inline-flex items-center justify-center shadow-md cursor-pointer"
                      title="Facebook SDN 1 Slangit"
                    >
                      <Facebook className="h-4.5 w-4.5" />
                    </a>
                  )}
                  {contact.instagram && (
                    <a
                      href={contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-900 hover:bg-blue-800 border border-blue-800 hover:border-blue-700 p-2.5 rounded-xl text-yellow-405 hover:scale-105 transition-all text-white inline-flex items-center justify-center shadow-md cursor-pointer"
                      title="Instagram SDN 1 Slangit"
                    >
                      <Instagram className="h-4.5 w-4.5" />
                    </a>
                  )}
                  {contact.youtube && (
                    <a
                      href={contact.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-900 hover:bg-blue-800 border border-blue-800 hover:border-blue-700 p-2.5 rounded-xl text-yellow-405 hover:scale-105 transition-all text-white inline-flex items-center justify-center shadow-md cursor-pointer"
                      title="YouTube SDN 1 Slangit"
                    >
                      <Youtube className="h-4.5 w-4.5" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-blue-900/40 text-[10px] text-slate-400 font-mono flex justify-between">
              <span>NPSN: {contact.npsn || '20215783'}</span>
              <span>Wali Wilayah: Kec. Klangenan</span>
            </div>
          </div>

          {/* RHS: Interactive Message Suggestions Form */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-xl" id="contact-form-panel">
            <AnimatePresence mode="wait">
              {!sentSuccess ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key="form"
                >
                  <h3 className="text-lg font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-blue-700" />
                    <span>Kirim Saran atau Pertanyaan</span>
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-4" id="form-contact-msg">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name parent */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 font-mono tracking-wider uppercase mb-1">
                          Nama Lengkap Anda *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Masukkan nama"
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-700 focus:bg-white transition-all font-semibold"
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                        />
                      </div>
                      
                      {/* Phone/WhatsApp parent */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 font-mono tracking-wider uppercase mb-1">
                          No. HP / WhatsApp Aktif *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="Contoh: 0812XXXXXXXX"
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-700 focus:bg-white transition-all font-semibold"
                          value={parentPhone}
                          onChange={(e) => setParentPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Subject category dropdown */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 font-mono tracking-wider uppercase mb-1">
                        Kategori Pesan
                      </label>
                      <select
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-700"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      >
                        <option value="Pertanyaan PPDB">Pertanyaan Pendaftaran Siswa Baru (PPDB)</option>
                        <option value="Saran Sarana">Saran / Masukan Sarana Fasilitas</option>
                        <option value="Keluhan Layanan">Keluhan / Pengaduan Layanan Sekolah</option>
                        <option value="Kerjasama Donasi">Kerjasama / Kunjungan Komunitas</option>
                      </select>
                    </div>

                    {/* Message body */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 font-mono tracking-wider uppercase mb-1">
                        Isi Pesan Anda *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tuliskan pesan, saran, atau pertanyaan secara detail di sini..."
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-700 focus:bg-white transition-all font-light"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    {/* Form submit footer button */}
                    <button
                      type="submit"
                      disabled={isSending}
                      id="btn-submit-contact-form"
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-black text-sm tracking-wide transition-all shadow-md flex items-center justify-center space-x-2 disabled:bg-blue-105 disabled:text-slate-400 cursor-pointer"
                    >
                      {isSending ? (
                        <>
                          <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                          <span>Mengirim Pesan...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4.5 w-4.5" />
                          <span>Kirim Sekarang</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  key="success-box"
                  className="bg-blue-50/55 border border-blue-200 p-8 rounded-xl flex flex-col items-center text-center space-y-4 shadow-sm"
                  id="submit-success-card"
                >
                  <div className="p-3 bg-blue-100 rounded-full text-blue-800 border-2 border-blue-250">
                    <CheckCircle2 className="h-10 w-10 animate-pulse" />
                  </div>
                  
                  <div className="space-y-1.5" id="parent-success-confirmation">
                    <h4 className="text-lg font-extrabold text-blue-950 font-sans">Terima Kasih, Ibu/Bapak {parentName}!</h4>
                    <p className="text-slate-655 text-sm font-light leading-relaxed max-w-sm">
                      Pesan bersubjek <strong className="text-blue-900">“{subject}”</strong> berhasil direkam di sistem Humas SDN 1 Slangit. Tim sekretariat kami akan menindaklanjuti via telepon/WhatsApp ke nomor <span className="font-mono font-medium">{parentPhone}</span> secepatnya.
                    </p>
                  </div>

                  <button
                    onClick={handleResetForm}
                    id="btn-reset-sent-form"
                    className="mt-4 px-5 py-2.5 bg-white border border-blue-200 hover:bg-blue-50 text-blue-900 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer shadow-xs"
                  >
                    Kirim Pesan Lainnya
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Google Maps Section */}
        {contact.mapEmbedUrl && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 bg-white p-4 md:p-6 rounded-3xl border border-slate-200 shadow-xl overflow-hidden text-left"
            id="google-maps-container"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-4 mb-4 gap-4">
              <div>
                <h4 className="font-sans font-extrabold text-[#111] text-base md:text-lg flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-red-600 rounded-full inline-block animate-pulse"></span>
                  Peta Lokasi Resmi
                </h4>
                <p className="text-xs text-slate-500 font-light mt-0.5">
                  Gunakan petunjuk arah interaktif di bawah ini untuk mencapai gerbang sekolah SDN 1 Slangit.
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=SDN+1+Slangit+Klangenan+Cirebon"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold text-xs px-4 py-2.5 rounded-xl transition-all inline-flex items-center gap-1 cursor-pointer shadow-xs whitespace-nowrap"
              >
                <span>Buka Google Maps</span>
                <span>&rarr;</span>
              </a>
            </div>

            <div className="relative w-full h-[350px] md:h-[400px] rounded-2xl overflow-hidden bg-slate-150 border border-slate-200 shadow-inner">
              <iframe
                src={contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
                title="Peta Lokasi SDN 1 Slangit"
              />
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
