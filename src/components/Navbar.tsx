import React, { useState, useRef, useEffect } from 'react';
import { School, Menu, X, Award, ChevronDown, Lock, ShieldAlert, Laptop, FileSpreadsheet, FileCheck, Database, Coins } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenPortal: (portalId: 'rapor' | 'ijazah' | 'dapodik' | 'bosp') => void;
  onOpenAdmin: () => void;
  schoolLogo?: string;
  heroData?: any;
}

export default function Navbar({ currentSection, onNavigate, onOpenPortal, onOpenAdmin, schoolLogo, heroData }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLayananOpen, setIsLayananOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'profil', label: 'Profil & Visi' },
    { id: 'akademik', label: 'Berita & Acara' },
    { id: 'ppdb', label: 'PPDB 2026' },
    { id: 'fasilitas', label: 'Fasilitas' },
    { id: 'kontak', label: 'Hubungi Kami' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    setIsLayananOpen(false);
  };

  const handlePortalClick = (portalId: 'rapor' | 'ijazah' | 'dapodik' | 'bosp') => {
    onOpenPortal(portalId);
    setIsOpen(false);
    setIsLayananOpen(false);
  };

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLayananOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white text-slate-800 shadow-xs border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & School Name */}
          <div 
            onClick={() => handleItemClick('beranda')}
            className="flex items-center space-x-3 cursor-pointer group"
            id="nav-brand"
          >
            <div className="w-12 h-12 rounded-lg shadow-md overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-105 bg-white border border-slate-200">
              {schoolLogo ? (
                <img 
                  src={schoolLogo} 
                  alt="Logo SDN 1 Slangit" 
                  className="w-full h-full object-contain p-0.5" 
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="bg-blue-900 w-full h-full flex items-center justify-center text-white">
                  <School className="h-6.5 w-6.5" />
                </div>
              )}
            </div>
            <div>
              <h1 className="font-sans font-bold text-lg leading-tight tracking-tight text-blue-900 group-hover:text-blue-750 transition-colors uppercase">
                SDN 1 Slangit
              </h1>
              <span className="font-mono text-[10px] text-slate-500 tracking-wider block font-bold">
                KABUPATEN CIREBON
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1" id="nav-links-desktop">
            {menuItems.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleItemClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-all duration-300 relative ${
                    isActive 
                      ? 'text-blue-700 bg-blue-50/80' 
                      : 'text-slate-650 hover:text-blue-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div 
                      layoutId="activeUnderline"
                      className="absolute bottom-1 left-3 right-3 h-[2px] bg-blue-700 rounded-full"
                    />
                  )}
                </button>
              );
            })}

            {/* NEW Dropdown: Layanan Digital */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLayananOpen(!isLayananOpen)}
                className={`px-4.5 py-2.5 rounded-full text-xs lg:text-sm font-extrabold transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm hover:scale-103 active:scale-95 hover:brightness-110 ${
                  isLayananOpen 
                    ? 'bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 text-white ring-2 ring-orange-400' 
                    : 'bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white shadow-orange-100'
                }`}
                id="nav-dropdown-layanan"
              >
                <Database className="h-4 w-4 text-white shrink-0 animate-pulse" />
                <span>Portal Layanan</span>
                <ChevronDown className={`h-3 w-3 text-white transition-transform duration-250 ${isLayananOpen ? 'transform rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isLayananOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2.5 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden py-1.5 z-50 text-left"
                    id="dropdown-layanan-items"
                  >
                    <button
                      onClick={() => handlePortalClick('rapor')}
                      className="w-full px-4 py-2.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-bold transition flex items-center gap-2.5 cursor-pointer text-left"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-orange-600 shrink-0" />
                      <span>E-Rapor Terpadu</span>
                    </button>
                    <button
                      onClick={() => handlePortalClick('ijazah')}
                      className="w-full px-4 py-2.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-bold transition flex items-center gap-2.5 cursor-pointer text-left"
                    >
                      <FileCheck className="h-4 w-4 text-violet-600 shrink-0" />
                      <span>E-Ijazah Alumni</span>
                    </button>
                    <button
                      onClick={() => handlePortalClick('dapodik')}
                      className="w-full px-4 py-2.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-bold transition flex items-center gap-2.5 cursor-pointer text-left"
                    >
                      <Database className="h-4 w-4 text-teal-600 shrink-0" />
                      <span>Dapodik Gateway</span>
                    </button>
                    <button
                      onClick={() => handlePortalClick('bosp')}
                      className="w-full px-4 py-2.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-bold transition flex items-center gap-2.5 cursor-pointer text-left"
                    >
                      <Coins className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Transparansi BOSP</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* School accreditation badge */}
            <div className="hidden lg:flex items-center space-x-1 bg-blue-50/50 px-3 py-1 rounded-full border border-blue-105 text-[11px] font-mono text-blue-800 font-bold ml-1">
              <Award className="h-3.5 w-3.5 text-blue-700" />
              <span>{heroData?.accreditation || 'Akreditasi A'}</span>
            </div>

            {/* NEW Admin Action Button */}
            <button
              onClick={onOpenAdmin}
              className="ml-3 px-4 py-1.5 bg-blue-950 hover:bg-blue-900 text-white font-extrabold text-xs rounded-lg transition-colors border border-blue-850 cursor-pointer shadow-sm flex items-center gap-1.5"
              title="Akses Konsol Admin"
              id="nav-btn-admin"
            >
              <Lock className="h-3 w-3 text-yellow-400" />
              <span>Admin</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2" id="nav-mobile-btn-container">
            <button
              onClick={onOpenAdmin}
              className="p-2 text-slate-600 hover:text-blue-700 transition"
              title="Admin"
            >
              <Lock className="h-4.5 w-4.5" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-slate-55 focus:outline-none transition-colors duration-200"
              aria-expanded="false"
              id="btn-mobile-menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Slide */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-slate-200 bg-white"
            id="nav-links-mobile"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {menuItems.map((item) => {
                const isActive = currentSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold border-l-4 transition-all duration-200 ${
                      isActive 
                        ? 'text-blue-700 bg-blue-50/60 border-blue-700 font-extrabold' 
                        : 'text-slate-650 hover:text-blue-700 hover:bg-slate-50 border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* Mobile links to portals */}
              <div className="border-t border-slate-100 my-2 pt-2 px-2">
                <span className="block text-[9px] font-bold font-mono tracking-wider text-slate-400 uppercase mb-1.5 ml-2">Portal Sistem Sekolah</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handlePortalClick('rapor')}
                    className="flex items-center gap-1.5 p-2 bg-slate-50 rounded-lg text-xs font-bold text-slate-700 text-left border border-slate-150"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5 text-orange-600" />
                    <span>E-Rapor</span>
                  </button>
                  <button
                    onClick={() => handlePortalClick('ijazah')}
                    className="flex items-center gap-1.5 p-2 bg-slate-50 rounded-lg text-xs font-bold text-slate-700 text-left border border-slate-150"
                  >
                    <FileCheck className="h-3.5 w-3.5 text-violet-600" />
                    <span>E-Ijazah</span>
                  </button>
                  <button
                    onClick={() => handlePortalClick('dapodik')}
                    className="flex items-center gap-1.5 p-2 bg-slate-50 rounded-lg text-xs font-bold text-slate-700 text-left border border-slate-150"
                  >
                    <Database className="h-3.5 w-3.5 text-teal-600" />
                    <span>Dapodik</span>
                  </button>
                  <button
                    onClick={() => handlePortalClick('bosp')}
                    className="flex items-center gap-1.5 p-2 bg-slate-50 rounded-lg text-xs font-bold text-slate-700 text-left border border-slate-150"
                  >
                    <Coins className="h-3.5 w-3.5 text-emerald-600" />
                    <span>BOSP</span>
                  </button>
                </div>
              </div>

              <div className="mx-4 my-2 border-t border-slate-100 pt-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1">
                  <Award className="h-4 w-4 text-blue-700" />
                  <span className="font-mono text-slate-500 font-semibold text-[10px]">
                    {heroData?.accreditation || 'Akreditasi A'} • {heroData?.schoolId || 'NPSN: 20215783'}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onOpenAdmin();
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-1 font-bold text-blue-800 text-[11px]"
                >
                  <Lock className="h-3 w-3 text-yellow-500" />
                  <span>Akses Admin</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
