/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Profile from './components/Profile';
import DigitalPortals from './components/DigitalPortals';
import NewsAndEvents from './components/NewsAndEvents';
import PPDBCheck from './components/PPDBCheck';
import Facilities from './components/Facilities';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import { Award, ChevronUp, BookOpen, Key, Facebook, Instagram, Youtube } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from './firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { Staff } from './types';

// Default static fallbacks
import {
  schoolHeroData as initialHeroData,
  headmasterData as initialHeadmaster,
  schoolStats as initialStats,
  newsData as initialNews,
  schoolEvents as initialEvents,
  schoolContact as initialContact,
  visionAndMissions as initialVisionAndMissions,
  schoolFacilities as initialFacilities,
  defaultPortalUrls as initialPortalUrls
} from './data';

export default function App() {
  const [currentSection, setCurrentSection] = useState('beranda');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // --- Dynamic Admin State Initialization ---
  const [heroData, setHeroData] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_hero_data');
    return saved ? JSON.parse(saved) : initialHeroData;
  });

  const [headmaster, setHeadmaster] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_kepsek_data');
    return saved ? JSON.parse(saved) : initialHeadmaster;
  });

  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_school_stats');
    return saved ? JSON.parse(saved) : initialStats;
  });

  const [news, setNews] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_news_data');
    return saved ? JSON.parse(saved) : initialNews;
  });

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_events_data');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [contact, setContact] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_school_contact');
    return saved ? JSON.parse(saved) : initialContact;
  });

  const [visionAndMissions, setVisionAndMissions] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_vision_missions_data');
    return saved ? JSON.parse(saved) : initialVisionAndMissions;
  });

  const [facilities, setFacilities] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_facilities_data');
    return saved ? JSON.parse(saved) : initialFacilities;
  });

  const [portalUrls, setPortalUrls] = useState(() => {
    const saved = localStorage.getItem('sdn1slangit_portal_urls');
    return saved ? JSON.parse(saved) : initialPortalUrls;
  });

  const [schoolLogo, setSchoolLogo] = useState(() => {
    return localStorage.getItem('sdn1slangit_school_logo') || '';
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Monitor scroll height to show vertical back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
      
      // Update active nav link on manual scrolling past markers
      const sections = ['beranda', 'profil', 'portal-digital', 'akademik', 'ppdb', 'fasilitas', 'kontak'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If section top boundary is close to current viewport top
          if (rect.top <= 120 && rect.bottom >= 120) {
            setCurrentSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Real-Time Firestore Sync Listener across all devices ---
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'school_data'), (snapshot) => {
      snapshot.forEach((doc) => {
        const data = doc.data();
        if (!data) return;
        
        switch (doc.id) {
          case 'hero':
            setHeroData(prev => ({ ...prev, ...data }));
            break;
          case 'headmaster':
            setHeadmaster(prev => ({ ...prev, ...data } as Staff));
            break;
          case 'stats':
            if (Array.isArray(data.items)) {
              setStats(data.items);
            }
            break;
          case 'contact':
            setContact(prev => ({ ...prev, ...data }));
            break;
          case 'vision_and_missions':
            setVisionAndMissions(prev => ({ ...prev, ...data }));
            break;
          case 'portal_urls':
            setPortalUrls(prev => ({ ...prev, ...data }));
            break;
          case 'school_logo':
            if (data.base64 !== undefined) {
              setSchoolLogo(data.base64);
            }
            break;
          case 'news':
            if (Array.isArray(data.items)) {
              setNews(data.items);
            }
            break;
          case 'events':
            if (Array.isArray(data.items)) {
              setEvents(data.items);
            }
            break;
          case 'facilities':
            if (Array.isArray(data.items)) {
              setFacilities(data.items);
            }
            break;
        }
      });
    }, (error) => {
      console.warn("Firestore status listener guest restriction or offline fallback:", error);
    });

    return () => unsubscribe();
  }, []);

  const handleNavigate = (sectionId: string) => {
    setCurrentSection(sectionId);
    
    // special handling for beranda (scroll to absolutely top level)
    if (sectionId === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for sticky navbar (approx 80px)
      const navbarOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleOpenPortal = (portalId: 'rapor' | 'ijazah' | 'dapodik' | 'bosp') => {
    handleNavigate('portal-digital');
    
    // Simulate DOM click triggers to activate sub-portal cards in DigitalPortals.tsx
    setTimeout(() => {
      const btn = document.getElementById(`portal-btn-${portalId}`);
      if (btn) {
        btn.click();
      }
    }, 450);
  };

  // Student count extracted for BOSP budget transparency calculating
  const parsedStudentCount = parseInt(stats.find((item: any) => item.label.includes('Siswa'))?.value || '312', 10);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-700 selection:text-white flex flex-col font-sans">
      
      {/* Sticky Header Navbar */}
      <Navbar 
        currentSection={currentSection} 
        onNavigate={handleNavigate} 
        onOpenPortal={handleOpenPortal}
        onOpenAdmin={() => setIsAdminOpen(true)}
        schoolLogo={schoolLogo}
        heroData={heroData}
      />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Home / Hero Section */}
        <div id="beranda">
          <Hero onLearnMore={handleNavigate} heroData={heroData} stats={stats} />
        </div>

        {/* School Profile, Headmaster message & Visi Misi */}
        <div id="profil">
          <Profile headmaster={headmaster} visionAndMissions={visionAndMissions} />
        </div>

        {/* Portal Digital (E-Rapor, E-Ijazah, Dapodik, BOSP) */}
        <div id="portal-digital">
          <DigitalPortals studentCount={parsedStudentCount} portalUrls={portalUrls} />
        </div>

        {/* Latest School News and Calendar Events */}
        <div id="akademik">
          <NewsAndEvents news={news} events={events} />
        </div>

        {/* Interactive primary age & zoning PPDB eligibility assistant */}
        <div id="ppdb">
          <PPDBCheck />
        </div>

        {/* School facilities & responsive gallery gallery carousel zooming */}
        <div id="fasilitas">
          <Facilities facilities={facilities} />
        </div>

        {/* Standard school addresses, hours and contact suggestions */}
        <div id="kontak">
          <Contact contact={contact} />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-950 text-slate-205 border-t-4 border-yellow-405">
        {/* Top footer row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Identity Column */}
            <div className="md:col-span-5 space-y-4 text-left">
              <div className="flex items-center space-x-3">
                <div className="bg-white p-1.5 rounded-full text-blue-950 shadow-sm">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h4 className="font-extrabold font-sans text-white text-lg tracking-wide">
                  {heroData.title.toUpperCase()}
                </h4>
              </div>
              <p className="text-slate-300 text-xs font-light leading-relaxed max-w-sm">
                Wadah pendidikan dasar unggulan yang memadukan asah literasi, asuh karakter luhur, budi pekerti religius, serta pembiasaan ramah lingkungan hidup di Kabupaten Cirebon.
              </p>
              <div className="flex items-center space-x-2 text-xs font-sans text-yellow-455 font-bold">
                <Award className="h-4.5 w-4.5" />
                <span>{heroData.accreditation || 'Akreditasi A'} Unggul (Disdik Kab. Cirebon)</span>
              </div>
              
              {/* Footer Social Icons */}
              {(contact.facebook || contact.instagram || contact.youtube) && (
                <div className="flex items-center space-x-2.5 pt-2">
                  {contact.facebook && (
                    <a
                      href={contact.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white bg-blue-900/30 hover:bg-blue-900/80 border border-blue-800/30 p-2 rounded-lg transition-all"
                      title="Facebook Resmi"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  )}
                  {contact.instagram && (
                    <a
                      href={contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white bg-blue-900/30 hover:bg-blue-900/80 border border-blue-800/30 p-2 rounded-lg transition-all"
                      title="Instagram Resmi"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {contact.youtube && (
                    <a
                      href={contact.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white bg-blue-900/30 hover:bg-blue-900/80 border border-blue-800/30 p-2 rounded-lg transition-all"
                      title="YouTube Resmi"
                    >
                      <Youtube className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Quick Navigation column */}
            <div className="md:col-span-3 space-y-3 text-left">
              <h5 className="font-bold text-white text-sm font-mono tracking-wider uppercase border-b border-blue-850 pb-1 w-20">Navigasi</h5>
              <ul className="space-y-1.5 text-xs text-slate-300 font-light" id="footer-navigation">
                <li>
                  <button onClick={() => handleNavigate('beranda')} className="hover:text-yellow-455 transition-colors cursor-pointer text-left">Beranda Utama</button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('profil')} className="hover:text-yellow-455 transition-colors cursor-pointer text-left">Profil & Sambutan</button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('portal-digital')} className="hover:text-yellow-455 transition-colors cursor-pointer text-left">Layanan Digital ({parsedStudentCount} Siswa)</button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('akademik')} className="hover:text-yellow-455 transition-colors cursor-pointer text-left">Berita & Akademik</button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('ppdb')} className="hover:text-yellow-455 transition-colors cursor-pointer text-left">PPDB Baru 2026</button>
                </li>
              </ul>
            </div>

            {/* Support column */}
            <div className="md:col-span-4 space-y-3 text-left">
              <h5 className="font-bold text-white text-sm font-mono tracking-wider uppercase border-b border-blue-800 pb-1 w-24">Link Terkait</h5>
              <ul className="space-y-1.5 text-xs text-slate-300 font-light">
                <li>
                  <a href="https://kemdikbud.go.id" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-455 transition-colors block">
                    Kemendikbudristek RI
                  </a>
                </li>
                <li>
                  <a href="https://referensi.data.kemdikbud.go.id" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-455 transition-colors block">
                    Dapodikdasmen Online
                  </a>
                </li>
                <li>
                  <button 
                    onClick={() => setIsAdminOpen(true)}
                    className="hover:text-yellow-455 transition-colors text-left flex items-center gap-1 cursor-pointer font-bold mt-1 text-slate-200"
                  >
                    <Key className="h-3.5 w-3.5 text-yellow-500" />
                    <span>Akses Operator / Admin</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="bg-[#0b172a] text-slate-400 py-6 border-t border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-light">
            <p>
              &copy; {new Date().getFullYear()} {heroData.title}. Hak Cipta Dilindungi Undang-Undang.
            </p>
            <p className="flex items-center gap-1.5 mt-2 sm:mt-0 text-slate-500 font-sans">
              <span>Edisi Digital Modern</span>
              <span>•</span>
              <span>Satu Data Pendidikan</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Scroll Top Trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => handleNavigate('beranda')}
            id="btn-scroll-top"
            className="fixed bottom-6 right-6 z-40 bg-blue-700 text-white border border-blue-600 p-3 rounded-full shadow-xl hover:bg-blue-800 transition-colors cursor-pointer"
            title="Kembali ke atas"
          >
            <ChevronUp className="h-5 w-5 animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Admin Panel Modal Overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel
            onClose={() => setIsAdminOpen(false)}
            news={news}
            setNews={setNews}
            events={events}
            setEvents={setEvents}
            heroData={heroData}
            setHeroData={setHeroData}
            headmaster={headmaster}
            setHeadmaster={setHeadmaster}
            stats={stats}
            setStats={setStats}
            contact={contact}
            setContact={setContact}
            visionAndMissions={visionAndMissions}
            setVisionAndMissions={setVisionAndMissions}
            facilities={facilities}
            setFacilities={setFacilities}
            portalUrls={portalUrls}
            setPortalUrls={setPortalUrls}
            schoolLogo={schoolLogo}
            setSchoolLogo={setSchoolLogo}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
