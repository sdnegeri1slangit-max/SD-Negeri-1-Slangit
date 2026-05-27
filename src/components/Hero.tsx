import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Award, ChevronRight, MapPin } from 'lucide-react';
import { schoolHeroData as defaultHeroData, schoolStats as defaultStats } from '../data';

interface HeroProps {
  onLearnMore: (section: string) => void;
  heroData?: typeof defaultHeroData;
  stats?: typeof defaultStats;
}

export default function Hero({ onLearnMore, heroData = defaultHeroData, stats = defaultStats }: HeroProps) {
  const [currentDateString, setCurrentDateString] = useState('');

  useEffect(() => {
    // Format to Indonesian standard date string
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    setCurrentDateString(new Date().toLocaleDateString('id-ID', options));
  }, []);

  return (
    <section className="relative overflow-hidden bg-slate-50 min-h-[550px] md:min-h-[620px] flex items-center justify-center">
      {/* Background Image Banner */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroData.bannerImage}
          alt={`${heroData.title} Banner`}
          className="w-full h-full object-cover object-center scale-[1.01]"
          referrerPolicy="no-referrer"
        />
        {/* Dark overlay with premium blue-slate tint for high contrast text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-955/95 via-blue-900/85 to-slate-950/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main School Heading */}
          <div className="lg:col-span-8 flex flex-col items-start text-white space-y-6" id="hero-main-details">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-2 bg-blue-950/60 backdrop-blur-md px-3 py-1.5 rounded-sm border border-blue-500/20 text-xs sm:text-sm font-black uppercase tracking-wider text-yellow-400"
            >
              <Award className="h-4 w-4" />
              <span>{heroData.accreditation}</span>
              <span className="text-blue-500">•</span>
              <span>{heroData.schoolId}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-2"
            >
              <h2 className="text-xl sm:text-2xl font-mono text-yellow-400 tracking-widest font-semibold uppercase">
                {heroData.subtitle}
              </h2>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans">
                {heroData.title}
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg lg:text-xl text-slate-100 leading-relaxed max-w-2xl font-light italic opacity-90"
            >
              &ldquo;{heroData.tagline}&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              id="hero-actions"
            >
              <button
                onClick={() => onLearnMore('ppdb')}
                id="btn-hero-ppdb"
                className="bg-blue-700 text-white font-black px-6 py-3.5 rounded-lg shadow-lg hover:bg-blue-800 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2 border-b-4 border-blue-900 cursor-pointer"
              >
                <span>Daftar Siswa Baru (PPDB)</span>
                <ChevronRight className="h-5 w-5" />
              </button>
              
              <button
                onClick={() => onLearnMore('profil')}
                id="btn-hero-profile"
                className="bg-white/10 hover:bg-white/15 text-white backdrop-blur-md px-6 py-3.5 rounded-lg border border-white/20 font-semibold transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Profil & Visi Misi</span>
              </button>
            </motion.div>
          </div>

          {/* Quick Info Board / Floating Card */}
          <div className="lg:col-span-4" id="hero-floating-board">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 80 }}
              className="bg-white text-slate-900 rounded-xl p-6 shadow-2xl border border-slate-200/55 flex flex-col justify-between h-full"
            >
              <div className="border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-xs font-mono tracking-widest font-bold uppercase">INFORMASI HARIAN</span>
                  <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                </div>
                {/* Real-time date formatted to Indonesian */}
                <div className="flex items-center space-x-2 mt-2 text-blue-900">
                  <Calendar className="h-4.5 w-4.5 text-blue-700 flex-shrink-0" />
                  <span className="text-sm font-bold font-sans">{currentDateString || 'Mengambil tanggal...'}</span>
                </div>
              </div>

              {/* School Statistics Summary */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex flex-col justify-center">
                    <span className="text-2xl font-black text-blue-800 leading-none">{stat.value}</span>
                    <span className="text-slate-500 text-[11px] mt-1 font-semibold">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Quick links & location detail */}
              <div className="space-y-3 bg-blue-50/60 border border-blue-100/60 p-3.5 rounded-lg text-xs">
                <p className="flex items-start space-x-2 text-slate-655">
                  <MapPin className="h-4 w-4 text-blue-700 flex-shrink-0 mt-0.5" />
                  <span>Kec. Klangenan, Kabupaten Cirebon, Jawa Barat</span>
                </p>
                <div className="pt-2 border-t border-blue-100/40 flex justify-between text-blue-900 font-bold">
                  <span>Sistem Sekolah</span>
                  <span className="text-blue-850 font-mono">{heroData.sistemSekolah || 'Full-Day School'}</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
