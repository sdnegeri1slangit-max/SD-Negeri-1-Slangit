import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, X, BookOpen, Clock4, ArrowRight, MapPin } from 'lucide-react';
import { newsData as defaultNews, schoolEvents as defaultEvents } from '../data';
import { NewsItem, SchoolEvent } from '../types';

interface NewsAndEventsProps {
  news?: NewsItem[];
  events?: SchoolEvent[];
}

export default function NewsAndEvents({ news = defaultNews, events = defaultEvents }: NewsAndEventsProps) {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <section id="akademik" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="news-headers">
          <span className="text-xs font-mono font-black tracking-widest text-blue-800 uppercase bg-blue-105 border border-blue-200 px-3.5 py-1.5 rounded-sm">
            KABAR & AGENDA SEKOLAH
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111] mt-5 font-sans leading-tight">
            Informasi Terkini Kegiatan Sekolah
          </h2>
          <div className="w-16 h-1 bg-blue-700 mx-auto mt-4 rounded-full" />
        </div>

        {/* Dual Grid Layout: News & Events */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="news-events-grid">
          
          {/* LEFT: News Cards (8 columns) */}
          <div className="lg:col-span-8 space-y-6" id="news-column">
            <h3 className="text-xl font-bold text-slate-900 border-b border-zinc-100 pb-3 flex items-center justify-between">
              <span>Berita & Prestasi Terbaru</span>
              <span className="text-xs font-mono text-slate-400 font-bold uppercase">SDN 1 Slangit</span>
            </h3>

            {news.length === 0 ? (
              <p className="text-sm font-light text-slate-500 italic py-8">Belum ada mading kabar berita sekolah saat ini.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="news-cards-container">
                {news.map((newsItem) => (
                  <motion.article
                    whileHover={{ y: -4 }}
                    key={newsItem.id}
                    id={`news-card-${newsItem.id}`}
                    className="bg-white border border-slate-200/85 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Header Image */}
                      <div className="relative aspect-video bg-slate-50 overflow-hidden">
                        <img
                          src={newsItem.image}
                          alt={newsItem.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <span className={`absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-sm shadow-xs ${
                          newsItem.category === 'Prestasi' 
                            ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                            : newsItem.category === 'Pengumuman' 
                              ? 'bg-rose-100 text-rose-800 border border-rose-200'
                              : 'bg-blue-105 text-blue-800 border border-blue-200'
                        }`}>
                          {newsItem.category}
                        </span>
                      </div>

                      {/* Content text */}
                      <div className="p-5">
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {newsItem.date}
                        </span>
                        <h4 className="font-bold text-slate-900 text-base mt-2 line-clamp-2 leading-snug hover:text-blue-700 transition-colors duration-200">
                          {newsItem.title}
                        </h4>
                        <p className="text-slate-655 text-xs mt-2 line-clamp-3 leading-relaxed font-light">
                          {newsItem.summary}
                        </p>
                      </div>
                    </div>

                    {/* Read trigger button */}
                    <div className="px-5 pb-5 pt-0">
                      <button
                        onClick={() => setSelectedNews(newsItem)}
                        id={`btn-read-news-${newsItem.id}`}
                        className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 group transition-colors cursor-pointer"
                      >
                        <span>Baca Selengkapnya</span>
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Agenda List (4 columns) */}
          <div className="lg:col-span-4" id="events-column">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
              <span>Agenda Sekolah</span>
              <BookOpen className="h-4.5 w-4.5 text-blue-800" />
            </h3>

            {events.length === 0 ? (
              <p className="text-xs font-light text-slate-550 italic py-6">Belum ada agenda sekolah terdaftar.</p>
            ) : (
              <div className="mt-6 space-y-4" id="agenda-list">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="bg-slate-50 border border-slate-200 hover:bg-slate-100/50 rounded-xl p-4 transition-all relative pl-6 border-l-4 border-l-blue-800"
                  >
                    <span className="text-[10px] bg-blue-100 text-blue-800 border border-blue-200/50 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                      {ev.tag}
                    </span>
                    <h4 className="font-bold text-slate-800 text-sm mt-3 font-sans leading-tight">
                      {ev.title}
                    </h4>
                    
                    <div className="mt-3 space-y-1 text-xs text-slate-500 font-semibold">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="h-3.5 w-3.5 text-blue-700 font-mono" />
                        <span>{ev.date}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 font-mono">
                        <Clock4 className="h-3.5 w-3.5 text-blue-700" />
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        <span>{ev.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quick school calendar hint */}
            <div className="mt-6 p-4 bg-slate-900 border border-slate-850 text-yellow-405 rounded-xl text-xs space-y-2">
              <p className="font-bold font-mono uppercase">DILAYANI ONLINE & OFFLINE</p>
              <p className="text-slate-200 leading-relaxed font-light">
                Perubahan agenda mendadak akan dikabarkan langsung kepada wali murid di grup WhatsApp resmi paguyuban kelas masing-masing.
              </p>
            </div>
          </div>

        </div>

        {/* INTERACTIVE NEWS POPUP / DETAIL VIEW MODAL */}
        <AnimatePresence>
          {selectedNews && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Backing shading layer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedNews(null)}
                className="absolute inset-0 bg-[#0b1329]/80 backdrop-blur-xs"
              />

              {/* Modal Card content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="relative bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 z-10 p-6 md:p-8"
                id="news-modal"
              >
                {/* Close Button top corner */}
                <button
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-650 p-2 rounded-full transition-colors cursor-pointer"
                  id="btn-close-modal"
                >
                  <X className="h-4.5 w-4.5" />
                </button>

                {/* News Image Header inside modal */}
                <div className="rounded-xl overflow-hidden bg-slate-100 aspect-video mb-6 border border-slate-200/45">
                  <img
                    src={selectedNews.image}
                    alt={selectedNews.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Title & Metadata */}
                <div>
                  <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-sm ${
                    selectedNews.category === 'Prestasi' 
                      ? 'bg-amber-100 text-amber-800' 
                      : selectedNews.category === 'Pengumuman' 
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-blue-105 text-blue-800'
                  }`}>
                    {selectedNews.category}
                  </span>
                  
                  <h3 className="text-xl md:text-2xl font-bold font-sans text-slate-900 mt-3 leading-snug">
                    {selectedNews.title}
                  </h3>

                  <div className="flex items-center space-x-3 text-xs text-slate-500 font-mono mt-2 mb-6 pb-4 border-b border-slate-150">
                    <span>Oleh: Humas SDN 1 Slangit</span>
                    <span>•</span>
                    <span>{selectedNews.date}</span>
                  </div>
                </div>

                {/* Detailed content */}
                <div className="prose prose-slate max-w-none text-slate-705 leading-relaxed text-sm md:text-base space-y-4 font-light">
                  <p>{selectedNews.content}</p>
                  <p>SD Negeri 1 Slangit terus mengedepankan kualitas pelayanan dan sarana prasarana terbaik demi melahirkan bibit-bibit unggul masa depan di Kabupaten Cirebon.</p>
                </div>

                {/* End seal button */}
                <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => setSelectedNews(null)}
                    className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg font-bold text-sm transition-colors shadow-xs cursor-pointer"
                  >
                    Selesai Membaca
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
