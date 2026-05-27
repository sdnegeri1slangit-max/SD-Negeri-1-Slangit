import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Focus, Eye, X, TreePine, Library, Laptop } from 'lucide-react';
import { schoolFacilities as defaultFacilities } from '../data';
import { Facility } from '../types';

interface FacilitiesProps {
  facilities?: Facility[];
}

export default function Facilities({ facilities = defaultFacilities }: FacilitiesProps) {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  // Match icon helper dynamically
  const getFacilityIcon = (id: string) => {
    switch(id) {
      case 'f2': return Library;
      case 'f3': return Laptop;
      case 'f4': return TreePine;
      default: return Focus;
    }
  };

  return (
    <section id="fasilitas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="facilities-header-box">
          <span className="text-xs font-mono font-black tracking-widest text-blue-800 uppercase bg-blue-105 border border-blue-200 px-3.5 py-1.5 rounded-sm">
            FASILITAS BELAJAR
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111] mt-5 font-sans leading-tight">
            Lingkungan Aman, Bersih & Ramah Anak
          </h2>
          <div className="w-16 h-1 bg-blue-700 mx-auto mt-4 rounded-full" />
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="facilities-grid">
          {facilities.map((f) => {
            const IconComp = getFacilityIcon(f.id);
            return (
              <motion.div
                key={f.id}
                whileHover={{ y: -5 }}
                className="group relative bg-slate-50/50 rounded-xl overflow-hidden border border-slate-205 shadow-xs flex flex-col justify-between"
                id={`facility-card-${f.id}`}
              >
                <div>
                  {/* Photo container */}
                  <div className="relative aspect-video bg-slate-200 overflow-hidden">
                    <img
                      src={f.image}
                      alt={f.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Hover zoom icon badge */}
                    <div className="absolute inset-0 bg-[#0b1329]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => setSelectedFacility(f)}
                        id={`btn-zoom-${f.id}`}
                        className="bg-white/95 text-slate-900 rounded-full p-2.5 shadow-md hover:bg-white transition-transform duration-150 transform hover:scale-110 flex items-center cursor-pointer"
                      >
                        <Eye className="h-5 w-5 text-blue-900" />
                      </button>
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="p-5">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="bg-blue-50 text-blue-700 p-1.5 rounded-lg border border-blue-200/50">
                        <IconComp className="h-4 w-4" />
                      </div>
                      <h4 className="font-extrabold text-slate-800 text-sm leading-tight">
                        {f.name}
                      </h4>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed font-light mt-2 line-clamp-3">
                      {f.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-0">
                  <button
                    onClick={() => setSelectedFacility(f)}
                    id={`btn-detail-fasilitas-${f.id}`}
                    className="w-full text-center py-2 bg-white hover:bg-slate-100/50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    Pratinjau Foto
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* MODAL ZOOMS FOR GALLERY PICTURES */}
        <AnimatePresence>
          {selectedFacility && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Overlay shadow back */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedFacility(null)}
                className="absolute inset-0 bg-[#0b1329]/80 backdrop-blur-xs"
              />

              {/* Facility card panel zooming */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl z-10 p-4 border border-slate-200"
                id="facility-modal-panel"
              >
                {/* Close Button top corner */}
                <button
                  onClick={() => setSelectedFacility(null)}
                  className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-full transition-colors z-20 cursor-pointer"
                  id="btn-close-facilities-modal"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Big Image */}
                <div className="rounded-xl overflow-hidden aspect-4/3 bg-slate-100">
                  <img
                    src={selectedFacility.image}
                    alt={selectedFacility.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Typography metadata */}
                <div className="p-4 mt-1">
                  <h3 className="text-lg font-bold font-sans text-slate-900 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-650" />
                    {selectedFacility.name}
                  </h3>
                  <p className="text-slate-605 text-sm mt-2 leading-relaxed font-light">
                    {selectedFacility.description}
                  </p>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
