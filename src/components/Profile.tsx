import React from 'react';
import { motion } from 'motion/react';
import { Quote, Sparkles, CheckCircle2, Award, HeartHandshake, Eye } from 'lucide-react';
import { 
  headmasterData as defaultHeadmaster, 
  visionAndMissions as defaultVisionAndMissions 
} from '../data';
import { Staff } from '../types';

interface ProfileProps {
  headmaster?: Staff;
  visionAndMissions?: {
    vision: string;
    missions: string[];
  };
}

export default function Profile({ 
  headmaster = defaultHeadmaster,
  visionAndMissions = defaultVisionAndMissions
}: ProfileProps) {
  const pillars = [
    {
      title: 'Pembiasaan Karakter',
      desc: 'Setiap pagi menyambut siswa dengan senyum, salam, dan sapa (3S), diikuti doa dan tadarus/bacaan pagi bersama.',
      icon: HeartHandshake,
      color: 'bg-indigo-50 text-indigo-700',
    },
    {
      title: 'Peduli Lingkungan',
      desc: 'Pengurangan sampah plastik, penanaman apotek hidup, dan budidaya tanaman hias hijau untuk kesehatan lingkungan belajar.',
      icon: Sparkles,
      color: 'bg-emerald-50 text-emerald-700',
    },
    {
      title: 'Kurikulum Merdeka',
      desc: 'Pembelajaran berbasis bakat siswa secara diferensiasi serta penguatan akhlak melalui proyek Profil Pelajar Pancasila (P5).',
      icon: Award,
      color: 'bg-amber-50 text-amber-700',
    },
  ];

  return (
    <section id="profil" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="profile-heading-container">
          <span className="text-xs font-mono font-black tracking-widest text-blue-800 uppercase bg-blue-105 border border-blue-200 px-3.5 py-1.5 rounded-sm">
            PROFIL SEKOLAH
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-5 font-sans leading-tight">
            Mengenal Lebih Dekat SDN 1 Slangit
          </h2>
          <div className="w-16 h-1 bg-blue-700 mx-auto mt-4 rounded-full" />
          <p className="text-slate-655 mt-4 leading-relaxed font-light text-sm md:text-base">
            Berdiri kokoh di tengah masyarakat Slangit Klangenan Cirebon untuk mendidik generasi penerus bangsa yang unggul dalam ilmu dan mulia dalam tata krama.
          </p>
        </div>

        {/* Headmaster Welcoming Speech Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24" id="headmaster-section">
          {/* Picture Part */}
          <div className="lg:col-span-4 flex justify-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative p-3 bg-white border border-slate-205 rounded-2xl shadow-xl max-w-[280px]"
            >
              <div className="absolute -top-4 -right-4 bg-blue-800 text-white p-2.5 rounded-xl shadow-lg border border-blue-400/20">
                <Quote className="h-5 w-5 text-yellow-350 transform rotate-180" />
              </div>
              <img
                src={headmaster.image || headmaster.avatar}
                alt={headmaster.name}
                className="w-full h-auto rounded-xl grayscale-10 object-cover aspect-square"
                referrerPolicy="no-referrer"
              />
              <div className="mt-4 text-center">
                <h4 className="font-bold text-slate-800 text-base leading-tight font-sans">
                  {headmaster.name}
                </h4>
                <p className="text-slate-500 text-xs mt-1 font-semibold tracking-wider font-mono uppercase">
                  {headmaster.role}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Speech Text Part */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 font-sans flex items-center pr-2">
              <span className="text-blue-900 border-l-4 border-blue-700 pl-3">Sambutan Kepala Sekolah</span>
            </h3>
            <p className="text-slate-605 leading-relaxed text-sm md:text-base font-light italic">
              &ldquo;{headmaster.quote}&rdquo;
            </p>
            <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-500">
              {headmaster.nip && <div>NIP. {headmaster.nip}</div>}
              {headmaster.nip && headmaster.masaBakti && <div className="text-slate-300">•</div>}
              {headmaster.masaBakti && <div>Masa Bakti: {headmaster.masaBakti}</div>}
            </div>
          </div>
        </div>

        {/* Visi & Misi Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20" id="vision-mission-cards">
          
          {/* Vision card inside a majestic dark-blue box */}
          <motion.div
            whileHover={{ y: -3 }}
            className="bg-blue-900 text-white p-8 md:p-10 rounded-2xl shadow-xl flex flex-col justify-between border-t-4 border-yellow-400"
          >
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-950 p-2.5 rounded-xl border border-blue-800">
                  <Eye className="h-6 w-6 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-bold font-sans tracking-wide">Visi Utama Sekolah</h3>
              </div>
              <p className="text-blue-50 text-base md:text-lg leading-relaxed italic font-light opacity-95">
                &ldquo;{visionAndMissions.vision}&rdquo;
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-blue-850/60 flex items-center justify-between text-xs font-mono text-blue-200">
              <span>Orientasi Kelulusan</span>
              <span className="text-yellow-400 font-bold">Iman, Ilmu & Akhlak</span>
            </div>
          </motion.div>

          {/* Mission card detailed list */}
          <div className="bg-white p-8 md:p-10 border border-slate-200 rounded-2xl shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-55 p-2.5 rounded-xl border border-blue-200/50">
                <CheckCircle2 className="h-6 w-6 text-blue-700" />
              </div>
              <h3 className="text-2xl font-bold font-sans text-slate-900">Misi Kami</h3>
            </div>

            <ul className="space-y-4" id="mission-list">
              {visionAndMissions.missions.map((mission, idx) => (
                <li key={idx} className="flex items-start space-x-3">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-50 text-blue-800 font-bold text-xs flex items-center justify-center border border-blue-200 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-slate-655 text-sm md:text-base leading-relaxed">
                    {mission}
                  </p>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* 3 Core Pillars Section */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs">
          <h4 className="text-center font-bold text-blue-900 uppercase font-mono tracking-widest text-xs mb-8">
            3 PILAR UTAMA PENDIDIKAN SDN 1 SLANGIT
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p, idx) => {
              const IconComp = p.icon;
              return (
                <div key={idx} className="flex flex-col space-y-2 p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/50 transition-colors duration-250">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-1 ${
                    idx === 1 ? 'bg-indigo-50 text-indigo-700' : idx === 2 ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'
                  }`}>
                    <IconComp className="h-5 w-5" />
                  </div>
                  <h5 className="font-bold text-slate-800 text-base">{p.title}</h5>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
