import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileSpreadsheet, 
  Award, 
  Database, 
  Coins, 
  Search, 
  CheckCircle, 
  X, 
  AlertCircle, 
  Printer, 
  TrendingUp, 
  PieChart, 
  Calendar,
  FileCheck,
  User,
  School,
  Activity,
  BookOpen,
  Code,
  Copy,
  Check
} from 'lucide-react';

import { PortalUrls } from '../types';

interface PortalProps {
  studentCount: number;
  portalUrls?: PortalUrls;
}

export default function DigitalPortals({ studentCount, portalUrls }: PortalProps) {
  // Google Sites Integration States
  const [showEmbedDialog, setShowEmbedDialog] = useState(false);
  const [copied, setCopied] = useState(false);

  const getEmbedCode = () => {
    // Dynamically retrieve the current origin URL so Google Sites always links safely to the active running workspace url!
    let origin = typeof window !== 'undefined' ? window.location.origin : 'https://sdn1slangit.sch.id';
    if (origin.includes('ais-dev-')) {
      origin = origin.replace('ais-dev-', 'ais-pre-');
    }
    return `<iframe src="${origin}" width="100%" height="800" style="border: none; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.06);" allow="camera; microphone; geolocation"></iframe>`;
  };

  const handleCopyEmbedCode = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(getEmbedCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const bospAllocationTotal = studentCount * 900000; // IDR per student per year

  return (
    <section className="py-20 bg-slate-100" id="portal-digital">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-black tracking-widest text-blue-800 uppercase bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-sm">
            LAYANAN DIGITAL SEKOLAH
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111] mt-5 font-sans leading-tight">
            Portal Administrasi & Transparansi
          </h2>
          <div className="w-16 h-1 bg-blue-700 mx-auto mt-4 rounded-full" />
          <p className="text-slate-650 mt-4 leading-relaxed font-light text-sm md:text-base">
            Integrasi sistem pengajaran, kelulusan, koordinasi data kemendikbud, serta laporan transparansi keuangan dana bantuan operasional sekolah dalam genggaman.
          </p>

        </div>

        {/* Guru Portal Guide (Fast-Track Guru) */}
        <div className="mb-12 bg-blue-50 border-l-4 border-blue-700 p-6 rounded-r-2xl shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 text-left flex-grow">
              <span className="bg-blue-700 text-white font-mono font-bold text-[9.5px] px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
                Petunjuk Khusus Pendidik & Staf (GTK)
              </span>
              <h3 className="text-base md:text-lg font-extrabold text-blue-950 font-sans flex items-center gap-2 mt-1">
                <BookOpen className="h-5 w-5 text-blue-700 shrink-0" />
                <span>Panduan Cepat Penggunaan Portal untuk Guru SDN 1 Slangit</span>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Gunakan panel digital di bawah untuk memproses rekapitulasi akademis siswa. Klik masing-masing portal layanan untuk mengakses fitur: pencetakan lembar rapor wali murid, verifikasi orisinalitas ijazah kelulusan, sinkronisasi jam mengajar GTK ke Dapodik Kemendikbud, serta pengawasan transparansi belanja operasional sekolah.
              </p>
            </div>
            {/* Quick guide items */}
            <div className="grid grid-cols-2 gap-2.5 shrink-0 w-full md:w-auto mt-2 md:mt-0 md:max-w-xs text-left">
              <div className="bg-white p-2.5 rounded-lg border border-slate-205 shadow-2xs">
                <span className="text-[10px] font-extrabold text-orange-600 block">📙 E-RAPOR</span>
                <span className="text-[9.5px] text-slate-500 font-light block leading-tight mt-0.5">Cetak & Cek Nilai Murid</span>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-205 shadow-2xs">
                <span className="text-[10px] font-extrabold text-violet-600 block">🎓 E-IJAZAH</span>
                <span className="text-[9.5px] text-slate-500 font-light block leading-tight mt-0.5">Legalisir Lulusan</span>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-205 shadow-2xs">
                <span className="text-[10px] font-extrabold text-teal-600 block">💻 DAPODIK</span>
                <span className="text-[9.5px] text-slate-500 font-light block leading-tight mt-0.5">Status Jam Mengajar</span>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-205 shadow-2xs">
                <span className="text-[10px] font-extrabold text-emerald-600 block">🪙 DANA BOSP</span>
                <span className="text-[9.5px] text-slate-500 font-light block leading-tight mt-0.5">Rencana Belanja RKAS</span>
              </div>
            </div>
          </div>
        </div>
            {/* Portals grid of 4 buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* Card 1: E-Rapor */}
          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={() => window.open(portalUrls?.rapor || 'https://erapor.kemdikbud.go.id', '_blank', 'noopener,noreferrer')}
            className="bg-white border border-slate-200 hover:border-blue-400 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer text-left flex flex-col justify-between group"
            id="portal-btn-rapor"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100 mb-5 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-slate-950 font-sans text-lg">E-Rapor</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed font-light">
                Cek nilai mata pelajaran, catatan wali kelas, dan rekapitulasi nilai rapor peserta didik secara luring dan daring.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-600">
              <span>Buka Portal E-Rapor</span>
              <span className="text-base group-hover:translate-x-1.5 transition-transform duration-200">→</span>
            </div>
          </motion.div>

          {/* Card 2: E-Ijazah */}
          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={() => window.open(portalUrls?.ijazah || 'https://ijazah.kemdikbud.go.id', '_blank', 'noopener,noreferrer')}
            className="bg-white border border-slate-200 hover:border-blue-400 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer text-left flex flex-col justify-between group"
            id="portal-btn-ijazah"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 mb-5 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-slate-950 font-sans text-lg">E-Ijazah</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed font-light">
                Verifikasi validitas nomor seri ijazah alumni sekolah dasar, status kelulusan resmi, beserta kelengkapan transkrip.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-violet-600">
              <span>Buka Portal Verifikasi</span>
              <span className="text-base group-hover:translate-x-1.5 transition-transform duration-200">→</span>
            </div>
          </motion.div>

          {/* Card 3: Dapodik */}
          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={() => window.open(portalUrls?.dapodik || 'https://dapo.kemdikbud.go.id', '_blank', 'noopener,noreferrer')}
            className="bg-white border border-slate-200 hover:border-blue-400 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer text-left flex flex-col justify-between group"
            id="portal-btn-dapodik"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100 mb-5 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                <Database className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-slate-950 font-sans text-lg">Dapodik</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed font-light">
                Konektivitas data pokok pendidikan dengan kementerian. Cek jumlah rombel, biodata guru bersertifikasi, dan infrastruktur.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-600">
              <span>Buka Portal Dapodik</span>
              <span className="text-base group-hover:translate-x-1.5 transition-transform duration-200">→</span>
            </div>
          </motion.div>

          {/* Card 4: BOSP */}
          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={() => window.open(portalUrls?.bosp || 'https://rkas.kemdikbud.go.id', '_blank', 'noopener,noreferrer')}
            className="bg-white border border-slate-200 hover:border-blue-400 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer text-left flex flex-col justify-between group"
            id="portal-btn-bosp"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 mb-5 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                <Coins className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-slate-950 font-sans text-lg">BOSP</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed font-light">
                Komitmen akuntabilitas penggunaan dana hibah sekolah. Pantau alokasi, penggunaan buku, honorium, dan perawatan fasilitas.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
              <span>Transparansi Dana BOSP</span>
              <span className="text-base group-hover:translate-x-1.5 transition-transform duration-200">→</span>
            </div>
          </motion.div>

        </div>

        <AnimatePresence>
          {showEmbedDialog && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[2px]" id="embed-overlay-container">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto"
                id="embed-modal-body"
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setShowEmbedDialog(false)}
                  className="absolute top-4 right-4 bg-slate-50 hover:bg-slate-105 text-slate-400 hover:text-slate-700 p-2 rounded-full transition-all cursor-pointer border border-slate-200"
                  id="btn-close-embed-modal"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="space-y-6 text-left">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-105 text-blue-800 p-3 rounded-2xl">
                      <Code className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-sans font-black text-blue-950 text-base md:text-lg uppercase tracking-tight">Pasang di Google Sites</h4>
                      <p className="text-xs text-slate-500 font-light mt-0.5">Sematkan portal administrasi SDN 1 Slangit ini langsung ke halaman web Google Sites Anda.</p>
                    </div>
                  </div>

                  {/* Guide Steps */}
                  <div className="space-y-3 bg-slate-50 border border-slate-200 p-4 rounded-2xl text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-800 tracking-wider font-mono text-[10px] uppercase block mb-1">Panduan Memasang (4 Langkah):</span>
                    <div className="flex gap-2.5">
                      <span className="font-mono bg-blue-100 text-blue-800 font-bold w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
                      <div>
                        <strong>Salin Kode HTML:</strong> Klik tombol ikon salin biru di sebelah kanan kotak kode di bawah untuk menyalin tag iFrame otomatis.
                      </div>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="font-mono bg-blue-100 text-blue-800 font-bold w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
                      <div>
                        <strong>Buka Google Sites:</strong> Buka editor halaman web sekolah Anda di panel Google Sites.
                      </div>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="font-mono bg-blue-100 text-blue-800 font-bold w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">3</span>
                      <div>
                        <strong>Pilih Menu Sematkan:</strong> Pada panel kanan, klik <strong>Sematkan (Embed)</strong>, lalu pilih tab <strong>"Sematkan Kode" (Embed Code)</strong>.
                      </div>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="font-mono bg-blue-100 text-blue-800 font-bold w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">4</span>
                      <div>
                        <strong>Tempel & Publikasikan:</strong> Tempelkan (Paste) kode yang disalin, klik <strong>Berikutnya &rarr; Sisipkan</strong>. Atur lebar kotak tampilan secara proporsional, lalu tekan **Publikasikan**.
                      </div>
                    </div>
                  </div>

                  {/* Code box */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">Kode iframe Sematan (Copy-Paste):</label>
                    <div className="relative">
                      <textarea
                        readOnly
                        rows={3}
                        className="w-full bg-slate-900 text-slate-200 border border-slate-950 p-3.5 pr-12 rounded-xl text-xs font-mono select-all focus:outline-none focus:ring-1 focus:ring-blue-500 leading-normal"
                        value={getEmbedCode()}
                      />
                      <button
                        type="button"
                        onClick={handleCopyEmbedCode}
                        className="absolute right-3 top-3 bg-blue-800 hover:bg-blue-900 text-white p-2.5 rounded-lg transition-all cursor-pointer"
                        id="btn-copy-embed-code"
                        title="Salin Kode Semat"
                      >
                        {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4 text-white" />}
                      </button>
                    </div>
                    {copied && (
                      <span className="text-[10.5px] font-bold text-emerald-600 block mt-1 transition-all">✓ Kode embed berhasil disalin ke memori clipboard!</span>
                    )}
                  </div>

                  <div className="text-[10.5px] text-slate-450 leading-relaxed text-center font-light mt-2">
                    Sistem iFrame SDN 1 Slangit di atas diuji kompatibel dan adaptif menyesuaikan ponsel pintar ataupun komputer desktop pada layanan Google Sites Kemendikbudristek/Google Workspace.
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
