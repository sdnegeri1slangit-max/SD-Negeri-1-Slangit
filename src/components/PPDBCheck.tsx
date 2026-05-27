import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, CheckCircle2, AlertTriangle, XCircle, FileText, CalendarRange, MapPin, ClipboardList } from 'lucide-react';
import { PPDBCheckResult } from '../types';

export default function PPDBCheck() {
  const [studentName, setStudentName] = useState('');
  const [nameError, setNameError] = useState(false);
  const [birthYear, setBirthYear] = useState('2019');
  const [birthMonth, setBirthMonth] = useState('06'); // June
  const [birthDay, setBirthDay] = useState('15');
  const [distance, setDistance] = useState('1.2'); // default distance in km
  const [village, setVillage] = useState('Slangit');
  
  const [simulationResult, setSimulationResult] = useState<PPDBCheckResult | null>(null);

  const villageOptions = [
    { value: 'Slangit', label: 'Desa Slangit (Zona Prioritas 1)' },
    { value: 'Klangenan', label: 'Desa Klangenan (Zona Pendukung 2)' },
    { value: 'Cempa', label: 'Desa Cempa (Zona Pendukung 2)' },
    { value: 'Pekantingan', label: 'Desa Pekantingan (Zona Pendukung 2)' },
    { value: 'Lainnya', label: 'Luar Kecamatan / Kabupaten' },
  ];

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentName.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);

    // PPDB July 1st, 2026 criteria
    const ppdbCutoff = new Date('2026-07-01');
    const birthDate = new Date(`${birthYear}-${birthMonth}-${birthDay}`);
    
    // Calculate difference in milliseconds, then years
    const diffMs = ppdbCutoff.getTime() - birthDate.getTime();
    const ageDate = new Date(diffMs);
    const ageYears = Math.abs(ageDate.getUTCFullYear() - 1970);
    const ageMonths = ageDate.getUTCMonth();
    
    const preciseAge = ageYears + (ageMonths / 12);
    const numDistance = parseFloat(distance);

    let eligible = false;
    let message = '';
    let color: 'success' | 'warning' | 'danger' = 'danger';
    let requiredDocs: string[] = [
      'Akte Kelahiran Calon Siswa (Asli & Fotokopi 2 lembar)',
      'Kartu Keluarga (KK) Cirebon diterbitkan minimal 1 tahun (Asli & Fotokopi)',
      'Kartu Identitas Anak (KIA) jika sudah memiliki',
      'Surat Pernyataan Pertanggungjawaban Mutlak (SPTJM) Wali Murid bermaterai Rp10.000 (formulir disediakan di sekolah)'
    ];

    if (preciseAge >= 7.0) {
      eligible = true;
      color = 'success';
      message = `Selamat, ${studentName} diprioritaskan penuh karena telah memenuhi usia optimal wajib belajar SD (Usia: ${ageYears} tahun ${ageMonths} bulan).`;
    } else if (preciseAge >= 6.0) {
      eligible = true;
      color = 'warning';
      message = `Eligible conditional. ${studentName} berusia ${ageYears} tahun ${ageMonths} bulan. Berhak mendaftar dan dapat diterima apabila kuota usia 7 tahun masih tersedia.`;
      requiredDocs.push('Ijazah/Sertifikat PAUD / TK (Jika ada)');
    } else if (preciseAge >= 5.5) {
      eligible = true;
      color = 'warning';
      message = `${studentName} berusia muda (${ageYears} tahun ${ageMonths} bulan). Berdasarkan regulasi, anak usia 5.5 - 6.0 tahun wajib melampirkan Surat Rekomendasi psikolog profesional atau dewan guru sekolah asal untuk membuktikan kesiapan belajar.`;
      requiredDocs.push('Surat Rekomendasi Tertulis dari Psikolog Profesional / Guru PAUD asal');
    } else {
      eligible = false;
      color = 'danger';
      message = `Maaf, usia ${studentName} belum mencukupi batas minimum PPDB tingkat SD (${ageYears} tahun ${ageMonths} bulan). Usia minimal mutlak dilarang di bawah 5.5 tahun per 1 Juli 2026.`;
    }

    // Zone system weighting
    if (eligible) {
      if (village === 'Slangit') {
        message += ` Berdomisili asli di Desa Slangit & jarak sekolah hanya ${numDistance} Km memberikan prioritas skor zonasi tertinggi (Prioritas Pertama).`;
      } else if (village !== 'Lainnya' && numDistance <= 3.0) {
        message += ` Domisili di ${village} dengan jarak ${numDistance} Km memenuhi syarat zonasi pendukung gelombang lanjutan.`;
      } else {
        message += ` Jarak rumah sekitar ${numDistance} Km tergolong jauh dari kuota zonasi utama. Penerimaan tergantung sisa kuota non-zonasi / jalur mutasi wali murid.`;
      }
    }

    setSimulationResult({ eligible, message, color, requiredDocs });
  };

  const handleReset = () => {
    setStudentName('');
    setNameError(false);
    setBirthYear('2019');
    setBirthMonth('06');
    setBirthDay('15');
    setDistance('1.2');
    setVillage('Slangit');
    setSimulationResult(null);
  };

  return (
    <section id="ppdb" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="ppdb-header">
          <span className="text-xs font-mono font-black tracking-widest text-[#ffd700] uppercase bg-blue-950 border border-yellow-405/20 px-4 py-1.5 rounded-sm">
            PPDB ONLINE TA 2026/2027
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111] mt-5 font-sans leading-tight">
            Simulator Usia & Zonasi Calon Siswa
          </h2>
          <div className="w-16 h-1 bg-blue-700 mx-auto mt-4 rounded-full" />
          <p className="text-slate-650 mt-4 leading-relaxed font-light text-sm md:text-base">
            Bantuan praktis untuk mempermudah putra-putri Ibu/Bapak masuk sekolah negeri. Cek kelayakan usia dan kelengkapan dokumen administratif secara presisi sesuai dengan Juknis Dinas Pendidikan Kabupaten Cirebon.
          </p>
        </div>

        {/* Input Form vs Live Evaluation Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="ppdb-sim-grid">
          
          {/* LHS: Parameter inputs Form */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-xl" id="ppdb-form-card">
            <h3 className="text-lg font-extrabold text-slate-900 mb-6 flex items-center gap-2">
              <Calculator className="h-5 w-5 text-blue-700" />
              <span>Isi Data Calon Siswa</span>
            </h3>

            <form onSubmit={handleSimulate} className="space-y-5" id="form-ppdb">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-slate-500 font-mono tracking-wider uppercase mb-1.5">
                  Nama Lengkap Anak
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Muhammad Rafka"
                  className={`w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:bg-white transition-all font-semibold ${
                    nameError ? 'border-red-500 focus:ring-red-400' : 'border-slate-300 focus:ring-blue-700'
                  }`}
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    if (e.target.value.trim()) setNameError(false);
                  }}
                />
                {nameError && (
                  <p className="text-xs text-red-550 font-bold mt-1.5 font-mono">⚠️ Sila masukkan nama calon siswa.</p>
                )}
              </div>

              {/* Birthdate dropdown row */}
              <div>
                <label className="block text-xs font-bold text-slate-500 font-mono tracking-wider uppercase mb-1.5 flex items-center gap-1">
                  <CalendarRange className="h-4 w-4 text-blue-700" />
                  <span>Tanggal Lahir (Target Cut-off 1 Juli 2026)</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {/* Day picker */}
                  <select
                    className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-blue-700"
                    value={birthDay}
                    onChange={(e) => setBirthDay(e.target.value)}
                  >
                    {Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0')).map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>

                  {/* Month selection */}
                  <select
                    className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-blue-700"
                    value={birthMonth}
                    onChange={(e) => setBirthMonth(e.target.value)}
                  >
                    {[
                      { v: '01', l: 'Januari' },
                      { v: '02', l: 'Februari' },
                      { v: '03', l: 'Maret' },
                      { v: '04', l: 'April' },
                      { v: '05', l: 'Mei' },
                      { v: '06', l: 'Juni' },
                      { v: '07', l: 'Juli' },
                      { v: '08', l: 'Agustus' },
                      { v: '09', l: 'September' },
                      { v: '10', l: 'Oktober' },
                      { v: '11', l: 'November' },
                      { v: '12', l: 'Desember' }
                    ].map(m => (
                      <option key={m.v} value={m.v}>{m.l}</option>
                    ))}
                  </select>

                  {/* Year picker */}
                  <select
                    className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-blue-700"
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value)}
                  >
                    {['2016', '2017', '2018', '2019', '2020', '2021', '2022'].map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Village dropdown for Zonasi */}
              <div>
                <label className="block text-xs font-bold text-slate-500 font-mono tracking-wider uppercase mb-1.5 flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-blue-700" />
                  <span>Domisili Desa / Kelurahan asal</span>
                </label>
                <select
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                >
                  {villageOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Distance input (slider) */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-bold text-slate-500 font-mono tracking-wider uppercase">
                    Estimasi Jarak Rumah ke SDN 1 Slangit
                  </label>
                  <span className="text-xs font-mono font-black text-blue-800">{distance} km</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  className="w-full accent-blue-800 cursor-pointer"
                  value={distance}
                  onChange={(e) => setDistance(e.target.value)}
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>Dekat (0.1 Km)</span>
                  <span>Jauh (10 Km)</span>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex gap-3 pt-3">
                <button
                  type="submit"
                  id="btn-simulate-calculate"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-black text-sm tracking-wide transition-all shadow-md transform hover:scale-[1.01] cursor-pointer"
                >
                  Hitung Simulasi
                </button>
                <button
                  type="button"
                  id="btn-simulate-reset"
                  onClick={handleReset}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-sm font-semibold transition-colors cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* RHS: LIVE DECISION AREA */}
          <div className="lg:col-span-7 space-y-6" id="ppdb-results-container">
            <AnimatePresence mode="wait">
              {simulationResult ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-xl space-y-6"
                  id="result-box"
                >
                  {/* Status Indicator Bar */}
                  <div className="flex items-start space-x-4">
                    {simulationResult.color === 'success' && (
                      <div className="p-3 bg-blue-50/80 rounded-full text-blue-800 border border-blue-200 shadow-xs">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                    )}
                    {simulationResult.color === 'warning' && (
                      <div className="p-3 bg-amber-50 rounded-full text-amber-800 border border-amber-205 shadow-xs">
                        <AlertTriangle className="h-8 w-8" />
                      </div>
                    )}
                    {simulationResult.color === 'danger' && (
                      <div className="p-3 bg-rose-50 rounded-full text-rose-800 border border-rose-205 shadow-xs">
                        <XCircle className="h-8 w-8" />
                      </div>
                    )}

                    <div>
                      <span className="text-[10px] font-bold tracking-widest font-mono uppercase bg-slate-100 p-1.5 rounded text-slate-500 border border-slate-200">
                        STATUS EVALUASI PPDB
                      </span>
                      <h4 className="font-extrabold text-slate-900 text-lg mt-1.5 font-sans">
                        {simulationResult.eligible ? 'Memiliki Kelayakan Berkas' : 'Belum Memenuhi Kriteria'}
                      </h4>
                    </div>
                  </div>

                  {/* Eligibility description paragraph */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-700 leading-relaxed font-light">
                    {simulationResult.message}
                  </div>

                  {/* Document Submission Guide (only if eligible) */}
                  {simulationResult.eligible && (
                    <div className="space-y-3">
                      <h5 className="font-bold text-slate-800 text-xs font-mono uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
                        <ClipboardList className="h-4 w-4 text-blue-700" />
                        <span>Dokumen Wajib Dibawa Saat Pendaftaran:</span>
                      </h5>
                      <ul className="space-y-2.5" id="required-docs-checklist">
                        {simulationResult.requiredDocs.map((doc, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-xs text-slate-650 font-semibold">
                            <span className="bg-blue-50 text-blue-700 p-0.5 rounded-full mt-0.5 border border-blue-200">
                              <CheckCircle2 className="h-3 w-3" />
                            </span>
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl text-xs text-amber-900 leading-relaxed font-light space-y-1">
                    <p className="font-bold">💡 Catatan Penting Wali Murid:</p>
                    <p>Pembukaan fisik pendaftaran luring SDN 1 Slangit dimulai Juni 2026. Bawa semua berkas asli beserta map berwarna merah untuk anak laki-laki dan map berwarna kuning untuk anak perempuan.</p>
                  </div>
                </motion.div>
              ) : (
                <div 
                  className="bg-blue-950 text-yellow-400 p-8 md:p-10 rounded-2xl border-4 border-dashed border-blue-800/60 flex flex-col items-center justify-center text-center space-y-4 h-full"
                  id="results-placeholder"
                >
                  <FileText className="h-16 w-16 text-yellow-405/60" />
                  <h4 className="text-xl font-bold font-sans">Belum Ada Simulasi</h4>
                  <p className="text-slate-200 text-sm leading-relaxed max-w-md font-light">
                    Masukkan data umur, wilayah, dan perkiraan jarak anak Anda di form sebelah kiri, lalu klik tombol <strong className="text-yellow-450">"Hitung Simulasi"</strong> untuk mengecek hasil zonasi seketika.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
