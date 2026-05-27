import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, signInWithGoogle, syncToFirestore } from '../firebase';
import { 
  Lock, 
  Settings, 
  LogOut, 
  Edit3, 
  Plus, 
  Trash2, 
  Save, 
  CheckCircle,
  FileText,
  Calendar,
  Layers,
  ChevronRight,
  RefreshCw,
  Home,
  UserCheck,
  Smartphone,
  BookOpen,
  Library,
  Code,
  Copy,
  Check
} from 'lucide-react';
import { NewsItem, SchoolEvent, Staff, Facility, PortalUrls } from '../types';

interface AdminPanelProps {
  onClose: () => void;
  news: NewsItem[];
  setNews: React.Dispatch<React.SetStateAction<NewsItem[]>>;
  events: SchoolEvent[];
  setEvents: React.Dispatch<React.SetStateAction<SchoolEvent[]>>;
  heroData: any;
  setHeroData: (data: any) => void;
  headmaster: Staff;
  setHeadmaster: (data: Staff) => void;
  stats: any[];
  setStats: (data: any[]) => void;
  contact: any;
  setContact: (data: any) => void;
  visionAndMissions: { vision: string; missions: string[] };
  setVisionAndMissions: (data: { vision: string; missions: string[] }) => void;
  facilities: Facility[];
  setFacilities: React.Dispatch<React.SetStateAction<Facility[]>>;
  portalUrls: PortalUrls;
  setPortalUrls: (data: PortalUrls) => void;
  schoolLogo: string;
  setSchoolLogo: (logo: string) => void;
}

export default function AdminPanel({
  onClose,
  news,
  setNews,
  events,
  setEvents,
  heroData,
  setHeroData,
  headmaster,
  setHeadmaster,
  stats,
  setStats,
  contact,
  setContact,
  visionAndMissions,
  setVisionAndMissions,
  facilities,
  setFacilities,
  portalUrls,
  setPortalUrls,
  schoolLogo,
  setSchoolLogo
}: AdminPanelProps) {
  // Login State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('sdn1slangit_admin_auth') === 'true';
  });
  const [googleUser, setGoogleUser] = useState<any>(auth.currentUser);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setGoogleUser(user);
      if (user && user.email === "sdnegeri1slangit@gmail.com") {
        setIsAuthenticated(true);
        sessionStorage.setItem('sdn1slangit_admin_auth', 'true');
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      const user = await signInWithGoogle();
      setGoogleUser(user);
      if (user.email === "sdnegeri1slangit@gmail.com") {
        setIsAuthenticated(true);
        sessionStorage.setItem('sdn1slangit_admin_auth', 'true');
        triggerToast('✓ Berhasil masuk & tersinkronisasi sebagai Admin Resmi SDN 1 Slangit!');
      } else {
        triggerToast(`✓ Masuk sukses dengan Google, tetapi email Anda (${user.email}) tidak terdaftar sebagai admin utama untuk menulis di cloud.`);
      }
    } catch (err: any) {
      console.error(err);
      triggerToast(`⚠️ Gagal masuk via Google: ${err.message || err}`);
    }
  };

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Editing tabs
  const [activeTab, setActiveTab] = useState<'profile' | 'vision' | 'facilities' | 'portals' | 'news' | 'events' | 'security'>('profile');

  // Password & Username change states
  const [newUsernameInput, setNewUsernameInput] = useState(() => {
    return localStorage.getItem('sdn1slangit_admin_username') || 'admin';
  });
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  // Success Notification
  const [toastMessage, setToastMessage] = useState('');

  // Portal URLs states
  const [raporUrl, setRaporUrl] = useState(portalUrls.rapor);
  const [ijazahUrl, setIjazahUrl] = useState(portalUrls.ijazah);
  const [dapodikUrl, setDapodikUrl] = useState(portalUrls.dapodik);
  const [bospUrl, setBospUrl] = useState(portalUrls.bosp);
  const [embedCopied, setEmbedCopied] = useState(false);
  const [embedPlatform, setEmbedPlatform] = useState<'sites' | 'blogspot' | 'wordpress' | 'github'>('sites');
  const [embedStyle, setEmbedStyle] = useState<'card' | 'fullscreen'>('card');

  // Vision & Missions states
  const [pVision, setPVision] = useState(visionAndMissions.vision);
  const [pMissions, setPMissions] = useState<string[]>(visionAndMissions.missions);
  const [newMissionText, setNewMissionText] = useState('');

  // Facilities manager states
  const [editingFacilityId, setEditingFacilityId] = useState<string | null>(null);
  const [facilityName, setFacilityName] = useState('');
  const [facilityDescription, setFacilityDescription] = useState('');
  const [facilityImage, setFacilityImage] = useState('');

  // Profile fields state
  const [pTitle, setPTitle] = useState(heroData.title);
  const [pSubtitle, setPSubtitle] = useState(heroData.subtitle);
  const [pTagline, setPTagline] = useState(heroData.tagline);
  const [pBannerImage, setPBannerImage] = useState(heroData.bannerImage || '');
  const [pAccreditation, setPAccreditation] = useState(heroData.accreditation || 'Akreditasi A');
  const [pSistemSekolah, setPSistemSekolah] = useState(heroData.sistemSekolah || 'Full-Day School');
  
  const [pKepsekName, setPKepsekName] = useState(headmaster.name);
  const [pKepsekRole, setPKepsekRole] = useState(headmaster.role);
  const [pKepsekQuote, setPKepsekQuote] = useState(headmaster.quote || '');
  const [pKepsekImage, setPKepsekImage] = useState(headmaster.image || '');
  const [pKepsekNip, setPKepsekNip] = useState(headmaster.nip || '19740512 200212 2 003');
  const [pKepsekMasaBakti, setPKepsekMasaBakti] = useState(headmaster.masaBakti || '2021 - Sekarang');

  const [pSiswa, setPSiswa] = useState(() => {
    const s = stats.find(item => item.label.includes('Siswa'));
    return s ? s.value : '312';
  });
  const [pGuru, setPGuru] = useState(() => {
    const g = stats.find(item => item.label.includes('Guru'));
    return g ? g.value : '18';
  });
  const [pRombel, setPRombel] = useState(() => {
    const r = stats.find(item => item.label.includes('Rombongan') || item.label.includes('Rombel'));
    return r ? r.value : '12';
  });

  const [pNpsn, setPNpsn] = useState(contact.npsn || '20215783');
  const [pPhone, setPPhone] = useState(contact.phone);
  const [pWhatsapp, setPWhatsapp] = useState(contact.whatsapp);
  const [pEmail, setPEmail] = useState(contact.email);
  const [pAddress, setPAddress] = useState(contact.address);
  const [pMapEmbedUrl, setPMapEmbedUrl] = useState(contact.mapEmbedUrl || '');
  const [pFacebook, setPFacebook] = useState(contact.facebook || '');
  const [pInstagram, setPInstagram] = useState(contact.instagram || '');
  const [pYoutube, setPYoutube] = useState(contact.youtube || '');

  // News Manager state
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState<'Pengumuman' | 'Prestasi' | 'Kegiatan'>('Kegiatan');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsImage, setNewsImage] = useState('');

  // Event Manager state
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [eventTag, setEventTag] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Dynamic username & password configuration
    const savedUsername = localStorage.getItem('sdn1slangit_admin_username') || 'admin';
    const savedPassword = localStorage.getItem('sdn1slangit_admin_password') || 'admin';
    if (username.trim() === savedUsername && password === savedPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem('sdn1slangit_admin_auth', 'true');
    } else {
      setLoginError('Pengguna atau kata sandi admin salah. Sila coba kembali.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('sdn1slangit_admin_auth');
  };

  // Submit profile general general updates
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Update Hero/General school name school titles
    const updatedHero = {
      ...heroData,
      title: pTitle,
      subtitle: pSubtitle,
      tagline: pTagline,
      bannerImage: pBannerImage,
      accreditation: pAccreditation,
      schoolId: 'NPSN: ' + pNpsn,
      sistemSekolah: pSistemSekolah
    };
    setHeroData(updatedHero);
    localStorage.setItem('sdn1slangit_hero_data', JSON.stringify(updatedHero));

    // 2. Update headmaster staff info
    const updatedKepsek = {
      ...headmaster,
      name: pKepsekName,
      role: pKepsekRole,
      quote: pKepsekQuote,
      image: pKepsekImage,
      nip: pKepsekNip,
      masaBakti: pKepsekMasaBakti
    };
    setHeadmaster(updatedKepsek);
    localStorage.setItem('sdn1slangit_kepsek_data', JSON.stringify(updatedKepsek));

    // 3. Update schoolStats numbers
    const updatedStats = [
      { label: 'Siswa Aktif', value: pSiswa },
      { label: 'Guru & Staf', value: pGuru },
      { label: 'Rombongan Belajar', value: pRombel },
      { label: 'Akreditasi', value: pAccreditation.replace(/Akreditasi\s+/gi, '') || 'A' }
    ];
    setStats(updatedStats);
    localStorage.setItem('sdn1slangit_school_stats', JSON.stringify(updatedStats));

    // 4. Update school contact data
    const updatedContact = {
      ...contact,
      npsn: pNpsn,
      phone: pPhone,
      whatsapp: pWhatsapp,
      email: pEmail,
      address: pAddress,
      mapEmbedUrl: pMapEmbedUrl,
      facebook: pFacebook,
      instagram: pInstagram,
      youtube: pYoutube
    };
    setContact(updatedContact);
    localStorage.setItem('sdn1slangit_school_contact', JSON.stringify(updatedContact));

    // Sync directly to Cloud (Firestore)
    syncToFirestore('hero', updatedHero);
    syncToFirestore('headmaster', updatedKepsek);
    syncToFirestore('stats', { items: updatedStats });
    syncToFirestore('contact', updatedContact);

    triggerToast('✓ Informasi profil umum sekolah berhasil dimutakhirkan & dialirkan ke cloud!');
  };

  // Save or Create news item
  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newsTitle.trim() || !newsSummary.trim() || !newsContent.trim()) {
      alert('Pesan isian berita wajib diisi.');
      return;
    }

    const todayString = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    if (editingNewsId) {
      // Edit existing news
      const updatedNews = news.map(item => {
        if (item.id === editingNewsId) {
          return {
            ...item,
            title: newsTitle,
            category: newsCategory,
            summary: newsSummary,
            content: newsContent,
            image: newsImage || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600&h=400'
          };
        }
        return item;
      });
      setNews(updatedNews);
      localStorage.setItem('sdn1slangit_news_data', JSON.stringify(updatedNews));
      syncToFirestore('news', { items: updatedNews });
      triggerToast('✓ Berita sekolah berhasil diedit & tersinkronisasi!');
    } else {
      // Create new news
      const newItem: NewsItem = {
        id: 'news_' + Date.now(),
        title: newsTitle,
        category: newsCategory,
        date: todayString,
        summary: newsSummary,
        content: newsContent,
        image: newsImage || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600&h=400'
      };
      const updatedNews = [newItem, ...news];
      setNews(updatedNews);
      localStorage.setItem('sdn1slangit_news_data', JSON.stringify(updatedNews));
      syncToFirestore('news', { items: updatedNews });
      triggerToast('✓ Berita baru berhasil dipublikasikan & tersinkronisasi!');
    }

    // Reset Form fields
    setEditingNewsId(null);
    setNewsTitle('');
    setNewsSummary('');
    setNewsContent('');
    setNewsImage('');
  };

  const handleEditNewsClick = (item: NewsItem) => {
    setEditingNewsId(item.id);
    setNewsTitle(item.title);
    setNewsCategory(item.category);
    setNewsSummary(item.summary);
    setNewsContent(item.content);
    setNewsImage(item.image || '');
    // Scroll editor to view
    document.getElementById('news-editor-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteNews = (id: string) => {
    if (confirm('Apakah Ibu/Bapak yakin ingin menghapus berita ini secara permanen dari portal mading?')) {
      const filtered = news.filter(item => item.id !== id);
      setNews(filtered);
      localStorage.setItem('sdn1slangit_news_data', JSON.stringify(filtered));
      syncToFirestore('news', { items: filtered });
      triggerToast('✓ Berita berhasil dihapus.');
    }
  };

  // Save or Create School Events
  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();

    if (!eventTitle.trim() || !eventDate.trim() || !eventLocation.trim()) {
      alert('Informasi rincian agenda acara wajib dilengkapi.');
      return;
    }

    if (editingEventId) {
      // Edit
      const updatedEvents = events.map(ev => {
        if (ev.id === editingEventId) {
          return {
            ...ev,
            title: eventTitle,
            date: eventDate,
            time: eventTime || '08:00 - Selesai WIB',
            location: eventLocation,
            tag: eventTag || 'Umum'
          };
        }
        return ev;
      });
      setEvents(updatedEvents);
      localStorage.setItem('sdn1slangit_events_data', JSON.stringify(updatedEvents));
      syncToFirestore('events', { items: updatedEvents });
      triggerToast('✓ Agenda sekolah berhasil diubah!');
    } else {
      // Create
      const newEvent: SchoolEvent = {
        id: 'event_' + Date.now(),
        title: eventTitle,
        date: eventDate,
        time: eventTime || '08:00 - Selesai WIB',
        location: eventLocation,
        tag: eventTag || 'Agenda'
      };
      const updatedEvents = [...events, newEvent];
      setEvents(updatedEvents);
      localStorage.setItem('sdn1slangit_events_data', JSON.stringify(updatedEvents));
      syncToFirestore('events', { items: updatedEvents });
      triggerToast('✓ Kegiatan agenda sekolah sukses ditambahkan!');
    }

    // Reset Event fields
    setEditingEventId(null);
    setEventTitle('');
    setEventDate('');
    setEventTime('');
    setEventLocation('');
    setEventTag('');
  };

  const handleEditEventClick = (ev: SchoolEvent) => {
    setEditingEventId(ev.id);
    setEventTitle(ev.title);
    setEventDate(ev.date);
    setEventTime(ev.time);
    setEventLocation(ev.location);
    setEventTag(ev.tag);
    // Scroll
    document.getElementById('events-editor-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteEvent = (id: string) => {
    if (confirm('Hapus kegiatan ini dari daftar agenda sekolah?')) {
      const filtered = events.filter(ev => ev.id !== id);
      setEvents(filtered);
      localStorage.setItem('sdn1slangit_events_data', JSON.stringify(filtered));
      syncToFirestore('events', { items: filtered });
      triggerToast('✓ Kegiatan berhasil dihapus.');
    }
  };

  // Save Visi & Misi Custom Handlers
  const handleSaveVisionAndMissions = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      vision: pVision,
      missions: pMissions
    };
    setVisionAndMissions(updated);
    localStorage.setItem('sdn1slangit_vision_missions_data', JSON.stringify(updated));
    syncToFirestore('vision_and_missions', updated);
    triggerToast('✓ Visi & Misi sekolah berhasil dimutakhirkan & disimpan ke cloud!');
  };

  // Save Portal URLs Handler
  const handleSavePortalUrls = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: PortalUrls = {
      rapor: raporUrl.trim(),
      ijazah: ijazahUrl.trim(),
      dapodik: dapodikUrl.trim(),
      bosp: bospUrl.trim()
    };
    setPortalUrls(updated);
    localStorage.setItem('sdn1slangit_portal_urls', JSON.stringify(updated));
    syncToFirestore('portal_urls', updated);
    triggerToast('✓ Tautan Portal Digital berhasil diperbarui & disimpan ke cloud!');
  };

  // Google Sites Integration Helpers
  const getEmbedCode = () => {
    let origin = typeof window !== 'undefined' ? window.location.origin : 'https://sdn1slangit.sch.id';
    if (origin.includes('ais-dev-')) {
      origin = origin.replace('ais-dev-', 'ais-pre-');
    }
    
    if (embedStyle === 'fullscreen') {
      return `<div style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; min-height: 100vh; margin: 0; padding: 0; overflow: hidden; z-index: 999999;"><iframe src="${origin}" style="width: 100%; height: 100%; min-height: 100vh; border: none; overflow: auto; display: block;" allow="camera; microphone; geolocation; autoplay; clipboard-write;" loading="lazy"></iframe></div>`;
    }
    
    return `<iframe src="${origin}" width="100%" height="850" style="border: none; border-radius: 12px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1); overflow: auto;" allow="camera; microphone; geolocation; autoplay; clipboard-write;" loading="lazy"></iframe>`;
  };

  const handleCopyEmbedCode = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(getEmbedCode());
      setEmbedCopied(true);
      triggerToast('✓ Kode sematan otomatis disalin ke clipboard Anda!');
      setTimeout(() => setEmbedCopied(false), 2500);
    } else {
      triggerToast('Gagal menyalin. Silakan gunakan peramban modern.');
    }
  };

  // File upload reader helper
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 2MB for safe localStorage capacity limit)
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran berkas melebihi batas. Batas maksimal adalah 2MB agar muat dalam media penyimpanan lokal.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        callback(reader.result);
      }
    };
    reader.onerror = () => {
      alert('Gagal membaca berkas gambar.');
    };
    reader.readAsDataURL(file);
  };

  // Submit Credentials (Username & Password) Change Handler
  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    // Save Username details if filled and different
    const currentUsername = newUsernameInput.trim();
    if (!currentUsername) {
      setPasswordError('Gagal: Username admin tidak boleh kosong.');
      return;
    }

    const savedPassword = localStorage.getItem('sdn1slangit_admin_password') || 'admin';
    if (currentPasswordInput !== savedPassword) {
      setPasswordError('Gagal: Konfirmasi kata sandi lama yang Anda masukkan tidak sesuai.');
      return;
    }

    // Only update password fields if user entered something in the new password field
    if (newPasswordInput) {
      if (newPasswordInput.length < 5) {
        setPasswordError('Gagal: Kata sandi baru minimal harus 5 karakter demi keamanan.');
        return;
      }

      if (newPasswordInput !== confirmPasswordInput) {
        setPasswordError('Gagal: Konfirmasi kata sandi baru tidak cocok.');
        return;
      }

      localStorage.setItem('sdn1slangit_admin_password', newPasswordInput);
    }

    localStorage.setItem('sdn1slangit_admin_username', currentUsername);
    setPasswordSuccess('Kredensial admin (username/password) berhasil diperbarui! Silakan gunakan kredensial baru pada masuk sesi berikutnya.');
    setCurrentPasswordInput('');
    setNewPasswordInput('');
    setConfirmPasswordInput('');
    triggerToast('✓ Kredensial admin berhasil diperbarui!');
  };

  const handleAddMission = () => {
    if (newMissionText.trim()) {
      setPMissions([...pMissions, newMissionText.trim()]);
      setNewMissionText('');
    }
  };

  const handleDeleteMission = (index: number) => {
    setPMissions(pMissions.filter((_, i) => i !== index));
  };

  // Facilities Custom CRUD handlers
  const handleSaveFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facilityName.trim() || !facilityDescription.trim()) {
      alert('Nama dan deskripsi fasilitas wajib dilengkapi.');
      return;
    }

    if (editingFacilityId) {
      // Edit Facility
      const updated = facilities.map(f => {
        if (f.id === editingFacilityId) {
          return {
            ...f,
            name: facilityName,
            description: facilityDescription,
            image: facilityImage || 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600&h=400'
          };
        }
        return f;
      });
      setFacilities(updated);
      localStorage.setItem('sdn1slangit_facilities_data', JSON.stringify(updated));
      syncToFirestore('facilities', { items: updated });
      triggerToast('✓ Fasilitas berhasil diubah!');
    } else {
      // Add Facility
      const newF: Facility = {
        id: 'facility_' + Date.now(),
        name: facilityName,
        description: facilityDescription,
        image: facilityImage || 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600&h=400'
      };
      const updated = [...facilities, newF];
      setFacilities(updated);
      localStorage.setItem('sdn1slangit_facilities_data', JSON.stringify(updated));
      syncToFirestore('facilities', { items: updated });
      triggerToast('✓ Fasilitas baru berhasil ditambahkan!');
    }

    // Reset Form
    setEditingFacilityId(null);
    setFacilityName('');
    setFacilityDescription('');
    setFacilityImage('');
  };

  const handleEditFacilityClick = (f: Facility) => {
    setEditingFacilityId(f.id);
    setFacilityName(f.name);
    setFacilityDescription(f.description);
    setFacilityImage(f.image);
    // Scroll facilities custom form to view
    setTimeout(() => {
      document.getElementById('facilities-editor-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleDeleteFacility = (id: string) => {
    if (confirm('Apakah Ibu/Bapak yakin ingin menghapus fasilitas ini?')) {
      const filtered = facilities.filter(f => f.id !== id);
      setFacilities(filtered);
      localStorage.setItem('sdn1slangit_facilities_data', JSON.stringify(filtered));
      syncToFirestore('facilities', { items: filtered });
      triggerToast('✓ Fasilitas berhasil dihapus.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0b1329]/80 backdrop-blur-xs flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] border border-slate-200"
        id="admin-portal-modal"
      >
        {/* Header container */}
        <div className="bg-blue-950 text-white p-5 md:p-6 flex items-center justify-between border-b-4 border-yellow-405 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="bg-white/10 p-2.5 rounded-xl border border-white/10 text-yellow-405">
              <Settings className="h-5.5 w-5.5 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-bold font-sans tracking-wide">Konsol Administrator</h2>
              <p className="text-[10px] text-slate-350 tracking-widest font-mono font-bold uppercase mt-0.5">
                SD Negeri 1 Slangit • Content Management System
              </p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border border-white/5"
          >
            Tutup Panel
          </button>
        </div>

        {/* Security / Login Screen if not authenticated */}
        {!isAuthenticated ? (
          <div className="p-8 md:p-12 flex flex-col items-center justify-center text-center space-y-6 flex-grow overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-800">
              <Lock className="h-8 w-8 text-blue-700" />
            </div>

            <div className="space-y-1.5 max-w-sm">
              <h3 className="text-xl font-extrabold text-slate-900 font-sans">Masuk Portal Administrator</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">
                Akses ini khusus diperuntukkan bagi Operator Sekolah atau Kepala Sekolah SDN 1 Slangit guna mengubah bulletin data secara langsung.
              </p>
            </div>

            <form onSubmit={handleLogin} className="w-full max-w-md bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-bold font-mono tracking-wider text-slate-500 uppercase mb-1">
                  Nama Pengguna (Username)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan admin"
                  className="w-full px-4 py-2.5 bg-white border border-slate-310 rounded-lg text-sm text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-blue-700 font-mono"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold font-mono tracking-wider text-slate-500 uppercase mb-1">
                  Kata Sandi (Password)
                </label>
                <input
                  type="password"
                  required
                  placeholder="Masukkan password admin"
                  className="w-full px-4 py-2.5 bg-white border border-slate-310 rounded-lg text-sm text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-blue-700 font-mono"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-lg text-[10.5px] text-blue-800 leading-snug font-mono">
                💡 <span className="font-bold">Informasi Akses Sandbox:</span> Gunakan nama pengguna <strong className="text-blue-950 font-bold uppercase">admin</strong> dan password <strong className="text-blue-950 font-bold uppercase">admin</strong> untuk simulasi penuh.
              </div>

              {loginError && (
                <p className="text-xs font-bold text-red-550 font-mono text-center">⚠️ {loginError}</p>
              )}

              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-sm py-3 rounded-lg shadow-md transition-colors cursor-pointer"
              >
                Masuk Sekarang (Akses Lokal)
              </button>

              <div className="flex items-center py-1">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="px-3 text-[9px] uppercase font-bold text-slate-400 font-mono tracking-wider">ATAU SINKRON CLOUD</span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full flex items-center justify-center gap-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="h-4.5 w-4.5 shrink-0" />
                <span>Masuk dengan Google Admin ({googleUser?.email ? "Aktif" : "sdnegeri1slangit@gmail.com"})</span>
              </button>
            </form>
          </div>
        ) : (
          /* Logged In Dashboard Dashboard Workspace */
          <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
            
            {/* LHS Control Dashboard Tabs Sidebar */}
            <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-4 shrink-0 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="p-3.5 bg-blue-50 border border-blue-100 rounded-xl flex flex-col gap-2">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-9 w-9 bg-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold font-mono">
                      {googleUser ? "G" : "OP"}
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[9px] uppercase font-mono font-bold text-slate-400">AKTIF AS</span>
                      <p className="text-xs font-extrabold text-[#111] truncate">{googleUser?.displayName || "Operator Utama"}</p>
                    </div>
                  </div>
                  {googleUser ? (
                    <div className="text-[9.5px] border-t border-blue-100 pt-1.5 font-mono text-emerald-700 font-bold leading-snug">
                      🟢 Cloud Sync Aktif: <br />
                      <span className="text-slate-500 font-medium block truncate" title={googleUser.email}>{googleUser.email}</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      className="w-full mt-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-705 font-bold text-[9px] font-mono py-1 rounded transition-colors text-center cursor-pointer"
                    >
                      Hubung Google Cloud
                    </button>
                  )}
                </div>

                {/* Tab Navigation buttons */}
                <div className="space-y-1" id="admin-workspace-tabs">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between ${
                      activeTab === 'profile' 
                        ? 'bg-blue-700 text-white' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <Home className="h-4 w-4 shrink-0" />
                      <span>Data Umum & Profil</span>
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />
                  </button>

                  <button
                    onClick={() => setActiveTab('vision')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between ${
                      activeTab === 'vision' 
                        ? 'bg-blue-700 text-white' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <Layers className="h-4 w-4 shrink-0" />
                      <span>Visi & Misi Sekolah</span>
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />
                  </button>

                  <button
                    onClick={() => setActiveTab('facilities')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between ${
                      activeTab === 'facilities' 
                        ? 'bg-blue-700 text-white' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <Library className="h-4 w-4 shrink-0" />
                      <span>Fasilitas Pendidikan</span>
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />
                  </button>

                  <button
                    onClick={() => setActiveTab('portals')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between ${
                      activeTab === 'portals' 
                        ? 'bg-blue-700 text-white' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <Settings className="h-4 w-4 shrink-0" />
                      <span>Tautan Portal Digital</span>
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />
                  </button>

                  <button
                    onClick={() => setActiveTab('news')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between ${
                      activeTab === 'news' 
                        ? 'bg-blue-700 text-white' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 shrink-0" />
                      <span>Kelola Bulletin Berita</span>
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />
                  </button>

                  <button
                    onClick={() => setActiveTab('events')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between ${
                      activeTab === 'events' 
                        ? 'bg-blue-700 text-white' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 shrink-0" />
                      <span>Kelola Agenda Kegiatan</span>
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />
                  </button>

                  <button
                    onClick={() => setActiveTab('security')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between ${
                      activeTab === 'security' 
                        ? 'bg-blue-700 text-white' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                    id="admin-tab-security"
                  >
                    <span className="flex items-center space-x-2">
                      <Lock className="h-4 w-4 shrink-0" />
                      <span>Ubah Password Admin</span>
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full bg-slate-200 hover:bg-[#ffebee] hover:text-red-750 text-slate-700 p-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-2 mt-6 cursor-pointer border border-transparent hover:border-red-200"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span>Keluar Konsol</span>
              </button>
            </div>

            {/* RHS Main Workspace container */}
            <div className="flex-grow p-6 overflow-y-auto bg-white max-h-[calc(92vh-140px)] relative">
              
              {/* Floating success toast notifier inside screen */}
              <AnimatePresence>
                {toastMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-4 left-4 right-4 bg-emerald-600 text-white p-3.5 rounded-xl shadow-lg border border-emerald-550 flex items-center gap-2.5 text-xs font-semibold z-30"
                  >
                    <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                    <span>{toastMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Workspace Renderers */}

              {/* TAB 1: Profile General General updates */}
              {activeTab === 'profile' && (
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-4">
                      Slogan & Header Banner Sekolah
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2 border border-dashed border-slate-200 bg-slate-50/50 p-4 rounded-xl flex flex-col md:flex-row items-center gap-4 mb-2">
                        <div className="w-16 h-16 shrink-0 bg-white border border-slate-205 rounded-lg overflow-hidden flex items-center justify-center shadow-xs">
                          {schoolLogo ? (
                            <img src={schoolLogo} alt="Logo Preview" className="w-full h-full object-contain p-1" />
                          ) : (
                            <span className="text-[10px] text-slate-400 font-mono text-center">Default (Bawaan)</span>
                          )}
                        </div>
                        <div className="flex-grow text-center md:text-left space-y-1">
                          <label className="block text-[10px] uppercase font-mono font-bold text-slate-550">Logo Resmi Sekolah (Ganti / Unggah Berkas) *</label>
                          <input 
                            type="file" 
                            accept="image/*"
                            className="text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[11px] file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                            onChange={(e) => handleFileChange(e, (base64) => {
                              setSchoolLogo(base64);
                              localStorage.setItem('sdn1slangit_school_logo', base64);
                              syncToFirestore('school_logo', { base64 });
                              triggerToast('✓ Logo sekolah berhasil diunggah secara lokal & cloud.');
                            })}
                          />
                          <p className="text-[9.5px] text-slate-400 block font-light leading-snug">
                            Format berkas: JPG, PNG maksimal 2MB. Logo ini otomatis tampil di bagian Menu Utama atas/Kop digital.
                          </p>
                        </div>
                        {schoolLogo && (
                          <button
                            type="button"
                            onClick={() => {
                              setSchoolLogo('');
                              localStorage.removeItem('sdn1slangit_school_logo');
                              syncToFirestore('school_logo', { base64: '' });
                              triggerToast('✓ Logo sekolah dikembalikan ke bawaan & dihapus dari cloud.');
                            }}
                            className="bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                          >
                            Hapus Logo
                          </button>
                        )}
                      </div>

                      <div className="md:col-span-2 border border-dashed border-slate-200 bg-slate-50/50 p-4 rounded-xl flex flex-col md:flex-row items-center gap-4 mb-2">
                        <div className="w-24 h-14 shrink-0 bg-white border border-slate-205 rounded-lg overflow-hidden flex items-center justify-center shadow-xs">
                          {pBannerImage ? (
                            <img src={pBannerImage} alt="Banner Preview" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-[10px] text-slate-400 font-mono text-center">Bawaan (Default)</span>
                          )}
                        </div>
                        <div className="flex-grow text-center md:text-left space-y-1">
                          <label className="block text-[10px] uppercase font-mono font-bold text-slate-550 row-labels">Foto Banner Utama Sekolah (Unggah Berkas) *</label>
                          <input 
                            type="file" 
                            accept="image/*"
                            className="text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[11px] file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                            onChange={(e) => handleFileChange(e, (base64) => {
                              setPBannerImage(base64);
                              triggerToast('✓ Gambar banner utama sekolah berhasil diunggah secara lokal.');
                            })}
                          />
                          <p className="text-[9.5px] text-slate-400 block font-light leading-snug">
                            Format berkas: JPG, PNG maksimal 2MB. Gambar latar berukuran lebar (landskap) untuk Banner Utama/Hero Beranda sekolah.
                          </p>
                        </div>
                        {pBannerImage && (
                          <button
                            type="button"
                            onClick={() => {
                              setPBannerImage('');
                              triggerToast('✓ Gambar banner dikembalikan ke bawaan.');
                            }}
                            className="bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer animate-none"
                          >
                            Hapus Banner
                          </button>
                        )}
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Nama Lembaga (Title) *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-700"
                          value={pTitle}
                          onChange={(e) => setPTitle(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Wilayah Kerja / Kecamatan (Subtitle) *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          value={pSubtitle}
                          onChange={(e) => setPSubtitle(e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Tagline Slogan Utama *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          value={pTagline}
                          onChange={(e) => setPTagline(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Status Akreditasi Sekolah *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          placeholder="Contoh: Akreditasi A"
                          value={pAccreditation}
                          onChange={(e) => setPAccreditation(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Nomor NPSN Sekolah *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805 font-mono"
                          placeholder="Contoh: 20215783"
                          value={pNpsn}
                          onChange={(e) => setPNpsn(e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Sistem Kegiatan Belajar (Sistem Sekolah) *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          placeholder="Contoh: Full-Day School"
                          value={pSistemSekolah}
                          onChange={(e) => setPSistemSekolah(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-4">
                      Sambutan Sambutan Kepala Sekolah
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2 border border-dashed border-slate-200 bg-slate-50/50 p-4 rounded-xl flex flex-col md:flex-row items-center gap-4 mb-2">
                        <div className="w-16 h-16 shrink-0 bg-slate-100 border border-slate-205 rounded-full overflow-hidden flex items-center justify-center shadow-xs">
                          {pKepsekImage ? (
                            <img src={pKepsekImage} alt="Kepsek Preview" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-[10px] text-slate-400 font-mono text-center">Bawaan</span>
                          )}
                        </div>
                        <div className="flex-grow text-center md:text-left space-y-1">
                          <label className="block text-[10px] uppercase font-mono font-bold text-slate-550">Foto Profil Kepala Sekolah (Unggah Berkas) *</label>
                          <input 
                            type="file" 
                            accept="image/*"
                            className="text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[11px] file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                            onChange={(e) => handleFileChange(e, (base64) => {
                              setPKepsekImage(base64);
                              triggerToast('✓ Berhasil memuat foto kepala sekolah.');
                            })}
                          />
                          <p className="text-[9.5px] text-slate-400 block font-light leading-snug">
                            Format berkas: JPG, PNG maksimal 2MB. Disarankan berukuran persegi (1:1) agar proporsional.
                          </p>
                        </div>
                        {pKepsekImage && (
                          <button
                            type="button"
                            onClick={() => {
                              setPKepsekImage('');
                              triggerToast('✓ Foto kepala sekolah disetel ke kosong.');
                            }}
                            className="bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                          >
                            Hapus Foto
                          </button>
                        )}
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Nama Kepala Sekolah *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-bold text-slate-805"
                          value={pKepsekName}
                          onChange={(e) => setPKepsekName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Gelar / Jabatan *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          value={pKepsekRole}
                          onChange={(e) => setPKepsekRole(e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Kutipan Sapaan Sambutan *</label>
                        <textarea
                          rows={3}
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-light text-slate-805 leading-relaxed"
                          value={pKepsekQuote}
                          onChange={(e) => setPKepsekQuote(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">NIP Kepala Sekolah *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805 font-mono"
                          placeholder="Contoh: 19740512 200212 2 003"
                          value={pKepsekNip}
                          onChange={(e) => setPKepsekNip(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Masa Bakti Jabatan *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          placeholder="Contoh: 2021 - Sekarang"
                          value={pKepsekMasaBakti}
                          onChange={(e) => setPKepsekMasaBakti(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-4">
                      Statistik Data Jumlah Aktif (Sinkron ke Sistem BOSP)
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Jumlah Siswa Aktif *</label>
                        <input
                          type="number"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono font-bold text-slate-805"
                          value={pSiswa}
                          onChange={(e) => setPSiswa(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Jumlah Guru & Staf *</label>
                        <input
                          type="number"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono font-bold text-slate-805"
                          value={pGuru}
                          onChange={(e) => setPGuru(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Rombongan Belajar *</label>
                        <input
                          type="number"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono font-semibold text-slate-805"
                          value={pRombel}
                          onChange={(e) => setPRombel(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-4">
                      Saluran Komunikasi Resmi / Kontak
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Telepon Kantor *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          value={pPhone}
                          onChange={(e) => setPPhone(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Nomor WhatsApp Humas *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          value={pWhatsapp}
                          onChange={(e) => setPWhatsapp(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Email Resmi *</label>
                        <input
                          type="email"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          value={pEmail}
                          onChange={(e) => setPEmail(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Alamat Fisik Sekolah *</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          value={pAddress}
                          onChange={(e) => setPAddress(e.target.value)}
                        />
                      </div>
                    </div>

                    <h4 className="text-[11px] font-black text-slate-700 uppercase tracking-wider font-mono border-b border-slate-100 pb-1 mt-6 mb-3 flex items-center gap-1.5">
                      <span>Peta Google Maps & Media Sosial</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Link Embed Peta Google Maps (src URL)</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805 font-mono"
                          placeholder="https://www.google.com/maps/embed?..."
                          value={pMapEmbedUrl}
                          onChange={(e) => setPMapEmbedUrl(e.target.value)}
                        />
                        <span className="text-[9px] text-slate-400 font-sans block mt-1">
                          Masukkan URL src dari kode embed iframe Google Maps (Cari "SDN 1 Slangit" di Google Maps &rarr; Bagikan &rarr; Sematkan peta &rarr; Salin bagian src="...").
                        </span>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Link Facebook Sekolah</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          placeholder="https://facebook.com/..."
                          value={pFacebook}
                          onChange={(e) => setPFacebook(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Link Instagram Sekolah</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          placeholder="https://instagram.com/..."
                          value={pInstagram}
                          onChange={(e) => setPInstagram(e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Link Saluran YouTube Sekolah</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          placeholder="https://youtube.com/..."
                          value={pYoutube}
                          onChange={(e) => setPYoutube(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-3 px-8 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="h-4.5 w-4.5" />
                    <span>Simpan Seluruh Perubahan Identitas</span>
                  </button>
                </form>
              )}

              {/* TAB: Visi & Misi Sekolah */}
              {activeTab === 'vision' && (
                <form onSubmit={handleSaveVisionAndMissions} className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-4">
                      Visi Utama Sekolah
                    </h3>
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Pernyataan Visi Sekolah *</label>
                      <textarea
                        rows={3}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-light text-slate-850 leading-relaxed"
                        value={pVision}
                        onChange={(e) => setPVision(e.target.value)}
                        placeholder="Mewujudkan lulusan yang cerdas..."
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-4">
                      Misi Sekolah (Daftar Butir Rencana Kerja)
                    </h3>
                    
                    {/* Add Mission Form */}
                    <div className="flex gap-2.5 items-end bg-slate-50 p-4 rounded-xl border border-slate-205 mb-4">
                      <div className="flex-grow">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Tambah Butir Misi Baru</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs font-normal text-slate-805"
                          placeholder="Mendorong minat bakat siswa..."
                          value={newMissionText}
                          onChange={(e) => setNewMissionText(e.target.value)}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleAddMission}
                        className="bg-blue-700 hover:bg-blue-800 text-white p-2.5 rounded-lg text-xs font-bold shrink-0 flex items-center justify-center cursor-pointer border border-transparent shadow-sm"
                        title="Tambah Misi"
                      >
                        <Plus className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    {/* Missions list in CMS */}
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {pMissions.map((mission, index) => (
                        <div key={index} className="flex items-start justify-between bg-slate-50/50 p-3 rounded-lg border border-slate-150 gap-3 text-xs">
                          <div className="flex gap-2.5 items-start">
                            <span className="bg-slate-200 text-slate-700 font-mono font-black text-[9.5px] px-1.5 py-0.5 rounded-sm">
                              {index + 1}
                            </span>
                            <p className="text-slate-700 flex-grow font-normal leading-relaxed">{mission}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteMission(index)}
                            className="text-rose-600 hover:text-rose-800 p-1 rounded-sm cursor-pointer hover:bg-rose-50"
                            title="Hapus Misi"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      {pMissions.length === 0 && (
                        <p className="text-xs text-slate-400 text-center py-4 italic">Belum ada butir misi ditambahkan.</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-3 px-8 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="h-4.5 w-4.5" />
                    <span>Simpan Perubahan Visi & Misi</span>
                  </button>
                </form>
              )}

              {/* TAB: Kelola Fasilitas Pendidikan */}
              {activeTab === 'facilities' && (
                <div className="space-y-8" id="facilities-editor-anchor">
                  
                  {/* Facilities form editor */}
                  <form onSubmit={handleSaveFacility} className="bg-slate-50 border border-slate-205 rounded-2xl p-5 space-y-4">
                    <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-slate-200 pb-2">
                      <Library className="h-4 w-4 text-blue-700" />
                      <span>{editingFacilityId ? 'Ubah (Edit) Fasilitas Sekolah' : 'Tambah Fasilitas Pendidikan Baru'}</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-12">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Nama Fasilitas *</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Laboratorium Komputer Baru"
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs font-bold text-slate-850"
                          value={facilityName}
                          onChange={(e) => setFacilityName(e.target.value)}
                        />
                      </div>

                      <div className="md:col-span-12">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Deskripsi Fasilitas *</label>
                        <textarea
                          rows={3}
                          required
                          placeholder="Jelaskan kegunaan, spesifikasi, atau kualitas sarana di sini..."
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs font-light text-slate-805 leading-relaxed"
                          value={facilityDescription}
                          onChange={(e) => setFacilityDescription(e.target.value)}
                        />
                      </div>

                      <div className="md:col-span-12 space-y-1.5 bg-white p-4 rounded-xl border border-slate-200">
                        <div className="flex flex-col md:flex-row items-center gap-4">
                          <div className="w-16 h-12 shrink-0 bg-slate-100 border border-slate-205 rounded overflow-hidden flex items-center justify-center">
                            {facilityImage ? (
                              <img src={facilityImage} alt="Facility Preview" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-[9px] text-slate-400 font-mono text-center">No Image</span>
                            )}
                          </div>
                          <div className="flex-grow space-y-1 text-left">
                            <label className="block text-[10px] uppercase font-mono font-bold text-slate-500">Unggah Gambar Fasilitas (Foto Sarpras) *</label>
                            <input 
                              type="file" 
                              accept="image/*"
                              className="text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[10px] file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                              onChange={(e) => handleFileChange(e, (base64) => {
                                setFacilityImage(base64);
                                triggerToast('✓ Gambar fasilitas terunggah.');
                              })}
                            />
                            <p className="text-[9px] text-slate-400 font-light leading-snug">
                              Gunakan foto kualitas tinggi representatif dari sarana SDN 1 Slangit. Maksimal ukuran 2MB.
                            </p>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100">
                          <label className="block text-[9px] uppercase font-mono font-bold text-slate-400 mb-1">Atau masukkan alamat tautan gambar eksternal (Image URL)</label>
                          <input
                            type="text"
                            placeholder="https://images.unsplash.com/... (opsional jika memilih gambar di atas)"
                            className="w-full px-3 py-2 bg-slate-55 border border-slate-200 rounded-lg text-xs font-mono font-normal text-slate-650 focus:bg-white focus:outline-none"
                            value={facilityImage}
                            onChange={(e) => setFacilityImage(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end pt-2 border-t border-slate-200">
                      {editingFacilityId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingFacilityId(null);
                            setFacilityName('');
                            setFacilityDescription('');
                            setFacilityImage('');
                          }}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 transition-colors text-slate-650 rounded-lg text-xs font-bold font-sans cursor-pointer"
                        >
                          Batalkan Edit
                        </button>
                      )}
                      <button
                        type="submit"
                        className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2 px-6 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="h-4 w-4" />
                        <span>{editingFacilityId ? 'Simpan Perubahan' : 'Tambah Fasilitas'}</span>
                      </button>
                    </div>
                  </form>

                  {/* Facilities list displaying table */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase font-mono tracking-widest font-bold">
                      Daftar Fasilitas Publikasi ({facilities.length} Fasilitas)
                    </h4>
                    
                    <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-205 text-[9px] font-bold font-mono tracking-wider text-slate-400 uppercase">
                            <th className="py-2.5 px-4 w-28">Preview</th>
                            <th className="py-2.5 px-4">Nama Sarana</th>
                            <th className="py-2.5 px-4 hidden md:table-cell">Deskripsi Penjelasan</th>
                            <th className="py-2.5 px-4 text-right w-24">Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {facilities.map((f) => (
                            <tr key={f.id} className="border-b border-slate-150 text-xs hover:bg-slate-50 transition-colors">
                              <td className="py-2 px-4">
                                <div className="w-16 h-10 rounded overflow-hidden bg-slate-200 border border-slate-300 font-bold">
                                  <img
                                    src={f.image}
                                    alt={f.name}
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                              </td>
                              <td className="py-3 px-4 font-extrabold text-slate-805">{f.name}</td>
                              <td className="py-3 px-4 text-slate-500 font-light truncate max-w-[200px] hidden md:table-cell">{f.description}</td>
                              <td className="py-3 px-4 text-right flex items-center justify-end space-x-1 md:pt-4">
                                <button
                                  type="button"
                                  onClick={() => handleEditFacilityClick(f)}
                                  className="p-1.5 hover:bg-blue-50 text-blue-700 rounded transition-colors cursor-pointer"
                                  title="Edit"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteFacility(f.id)}
                                  className="p-1.5 hover:bg-rose-50 text-rose-700 rounded transition-colors cursor-pointer"
                                  title="Hapus"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB: Tautan Portal Digital */}
              {activeTab === 'portals' && (
                <>
                  <form onSubmit={handleSavePortalUrls} className="space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-4">
                      Konfigurasi Link Portal Layanan Digital
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-6 font-light">
                      Ubah tautan (URL) eksternal untuk masing-masing portal pendukung agar guru, staf, wali murid, dan publik dapat melompat ke server/situs resmi instansi terkait saat menggunakan menu Layanan Digital. Tautan wajib diawali dengan <code className="bg-slate-100 px-1 py-0.5 rounded text-rose-600 font-mono text-[10px]">http://</code> atau <code className="bg-slate-100 px-1 py-0.5 rounded text-rose-600 font-mono text-[10px]">https://</code>.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* E-Rapor */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">
                        Tautan E-Rapor Sekolah *
                      </label>
                      <input
                        type="url"
                        required
                        placeholder="https://erapor.kemdikbud.go.id"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono font-normal text-slate-700 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-700 shadow-2xs"
                        value={raporUrl}
                        onChange={(e) => setRaporUrl(e.target.value)}
                      />
                      <span className="text-[9.5px] text-slate-450 block font-light">
                        Tautan untuk rekapitulasi penilaian rapor peserta didik
                      </span>
                    </div>

                    {/* E-Ijazah */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">
                        Tautan Verifikasi Keabsahan Ijazah (E-Ijazah) *
                      </label>
                      <input
                        type="url"
                        required
                        placeholder="https://ijazah.kemdikbud.go.id"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono font-normal text-slate-700 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-700 shadow-2xs"
                        value={ijazahUrl}
                        onChange={(e) => setIjazahUrl(e.target.value)}
                      />
                      <span className="text-[9.5px] text-slate-450 block font-light">
                        Akses verifikasi nomor seri legalisir lulusan dari dikdasmen
                      </span>
                    </div>

                    {/* Dapodik */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">
                        Tautan Dashboard Dapodik Nasional *
                      </label>
                      <input
                        type="url"
                        required
                        placeholder="https://dapo.kemdikbud.go.id"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono font-normal text-slate-700 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-700 shadow-2xs"
                        value={dapodikUrl}
                        onChange={(e) => setDapodikUrl(e.target.value)}
                      />
                      <span className="text-[9.5px] text-slate-450 block font-light">
                        Sinkronisasi data pokok GTK dan siswa dengan dapo pusat
                      </span>
                    </div>

                    {/* BOSP */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">
                        Tautan Laporan RKAS / Dana BOSP *
                      </label>
                      <input
                        type="url"
                        required
                        placeholder="https://rkas.kemdikbud.go.id"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono font-normal text-slate-700 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-700 shadow-2xs"
                        value={bospUrl}
                        onChange={(e) => setBospUrl(e.target.value)}
                      />
                      <span className="text-[9.5px] text-slate-450 block font-light">
                        Transparansi laporan penggunaan anggaran pertanggungjawaban sekolah
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-150">
                    <button
                      type="button"
                      onClick={() => {
                        setRaporUrl('https://erapor.kemdikbud.go.id');
                        setIjazahUrl('https://ijazah.kemdikbud.go.id');
                        setDapodikUrl('https://dapo.kemdikbud.go.id');
                        setBospUrl('https://rkas.kemdikbud.go.id');
                      }}
                      className="text-xs font-bold text-blue-700 hover:text-blue-800 underline cursor-pointer"
                    >
                      Kembalikan Tautan Standar Kemendikbud
                    </button>

                    <button
                      type="submit"
                      className="bg-blue-750 hover:bg-blue-800 text-white font-bold text-xs py-2.5 px-8 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Save className="h-4.5 w-4.5" />
                      <span>Simpan Perubahan Tautan Portal</span>
                    </button>
                  </div>
                </form>

                {/* INTEGRASI PORTAL KE PLATFORM LAIN (GOOGLE SITES, BLOGSPOT, WORDPRESS, GITHUB) */}
                <div className="mt-8 border-t border-slate-200 pt-6 space-y-5">
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className="bg-blue-100 text-blue-800 p-2 rounded-xl">
                        <Code className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-slate-900 text-xs md:text-sm uppercase tracking-tight">Integrasi & Pemasangan Portal Sekolah</h4>
                        <p className="text-[10.5px] text-slate-500 font-light font-sans mt-0.5">Sematkan seluruh portal web SDN 1 Slangit ini langsung ke platform web pilihan Anda.</p>
                      </div>
                    </div>

                    {/* Platform Selector Tabs */}
                    <div className="flex flex-wrap bg-slate-100 p-1 rounded-lg gap-1 border border-slate-200">
                      <button
                        type="button"
                        onClick={() => setEmbedPlatform('sites')}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                          embedPlatform === 'sites' ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        Google Sites
                      </button>
                      <button
                        type="button"
                        onClick={() => setEmbedPlatform('blogspot')}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                          embedPlatform === 'blogspot' ? 'bg-blue-705 text-white shadow-xs' : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        Blogger / Blogspot
                      </button>
                      <button
                        type="button"
                        onClick={() => setEmbedPlatform('wordpress')}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                          embedPlatform === 'wordpress' ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        WordPress.com
                      </button>
                      <button
                        type="button"
                        onClick={() => setEmbedPlatform('github')}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                          embedPlatform === 'github' ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        GitHub Pages
                      </button>
                    </div>
                  </div>

                  {/* iFrame Layout Style Selection */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10.5px] font-extrabold text-slate-800">Gaya Tampilan Output iFrame:</span>
                      <span className="block text-[9.5px] text-slate-500 font-light">Pilih metode rendering iFrame yang paling cocok agar tidak ada error pemotongan scrollbar.</span>
                    </div>

                    <div className="flex bg-white p-0.5 border border-slate-200 rounded-lg shrink-0 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setEmbedStyle('card')}
                        className={`px-3 py-1 text-[9.5px] font-bold rounded-md transition-all cursor-pointer ${
                          embedStyle === 'card' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        Gaya Box/Card (Tinggi 850px)
                      </button>
                      <button
                        type="button"
                        onClick={() => setEmbedStyle('fullscreen')}
                        className={`px-3 py-1 text-[9.5px] font-bold rounded-md transition-all cursor-pointer ${
                          embedStyle === 'fullscreen' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        Satu Halaman Penuh (Fullscreen)
                      </button>
                    </div>
                  </div>

                  {/* Steps Guide dynamically rendered based on selected platform */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/75 border border-slate-200 rounded-xl p-4 text-[11px] text-slate-650 leading-relaxed font-sans">
                    {embedPlatform === 'sites' && (
                      <>
                        <div className="space-y-2">
                          <span className="font-bold text-slate-700 font-mono text-[9.5px] uppercase block text-blue-800">Sematkan di Google Sites:</span>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-blue-50 text-blue-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">1</span>
                            <span>Pilih jenis tampilan (Card / Fullscreen) lalu salin kode otomatis di bawah.</span>
                          </p>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-blue-50 text-blue-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">2</span>
                            <span>Buka menu pengeditan halaman di <strong>Google Sites</strong> sekolah Anda.</span>
                          </p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-semibold text-slate-600 font-mono text-[9.5px] uppercase block">Selanjutnya:</span>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-blue-50 text-blue-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">3</span>
                            <span>Klik <strong>"Sematkan (Embed)"</strong> → tab <strong>"Sematkan Kode (Embed Code)"</strong>.</span>
                          </p>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-blue-50 text-blue-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">4</span>
                            <span>Paste kode tersebut, tekan <strong>Berikutnya</strong>, lalu klik <strong>Terapkan / Publikasikan</strong>.</span>
                          </p>
                        </div>
                      </>
                    )}

                    {embedPlatform === 'blogspot' && (
                      <>
                        <div className="space-y-2">
                          <span className="font-bold text-slate-700 font-mono text-[9.5px] uppercase block text-amber-850">Sematkan di Blogger / Blogspot:</span>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-amber-50 text-amber-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">1</span>
                            <span>Masuk ke panel **Blogger.com**, klik **Halaman (Pages)** lalu pilih **Halaman Baru** atau edit widget di **Tata Letak (Layout)**.</span>
                          </p>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-amber-50 text-amber-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">2</span>
                            <span>Ubah mode penulisan dari "Tampilan Menulis (Compose View)" ke **"Tampilan HTML (HTML View)"** menggunakan tombol ikon pensil di pojok kiri atas.</span>
                          </p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-semibold text-slate-600 font-mono text-[9.5px] uppercase block">Selanjutnya:</span>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-amber-50 text-amber-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">3</span>
                            <span>Tempelkan (Paste) seluruh kode iFrame yang telah disalin dari tombol otomatis di bawah ke halaman HTML.</span>
                          </p>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-amber-50 text-amber-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">4</span>
                            <span>Simpan atau klik **Publikasikan**. Platform Blogger akan langsung mempersembahkan portal sekolah secara mulus tanpa error.</span>
                          </p>
                        </div>
                      </>
                    )}

                    {embedPlatform === 'wordpress' && (
                      <>
                        <div className="space-y-2">
                          <span className="font-bold text-slate-700 font-mono text-[9.5px] uppercase block text-teal-850">Sematkan di WordPress.com:</span>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-teal-50 text-teal-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">1</span>
                            <span>Masuk ke dashboard **WordPress.com**, pilih **Pages (Halaman)** → **Tulis Halaman Baru**.</span>
                          </p>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-teal-50 text-teal-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">2</span>
                            <span>Di dalam editor blok (Gutenberg), klik tombol **(+) Tambah Blok** atau langsung ketikkan rumus singkat `/html`.</span>
                          </p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-semibold text-slate-600 font-mono text-[9.5px] uppercase block">Selanjutnya:</span>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-teal-50 text-teal-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">3</span>
                            <span>Pilih blok **Custom HTML** (atau HTML Khusus), lalu masukkan kode hasil salinan dari bagian bawah.</span>
                          </p>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-teal-50 text-teal-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">4</span>
                            <span>Klik tombol **Pratinjau (Preview)** untuk memastikan portal telah tampil elegan, lalu tekan **Terbitkan (Publish)**.</span>
                          </p>
                        </div>
                      </>
                    )}

                    {embedPlatform === 'github' && (
                      <>
                        <div className="space-y-2">
                          <span className="font-bold text-slate-700 font-mono text-[9.5px] uppercase block text-purple-800">Sematkan di GitHub Pages:</span>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-purple-50 text-purple-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">1</span>
                            <span>Buka repositori GitHub Pages sekolah Anda, buat file baru bernama `index.html` (atau perbarui isi utama file Anda).</span>
                          </p>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-purple-50 text-purple-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">2</span>
                            <span>Kami menyarankan memilih opsi **"Tampilan Penuh (Fullscreen)"** untuk dipasang ke GitHub Pages agar portal bekerja mandiri.</span>
                          </p>
                        </div>
                        <div className="space-y-2">
                          <span className="font-semibold text-slate-600 font-mono text-[9.5px] uppercase block">Selanjutnya:</span>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-purple-50 text-purple-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">3</span>
                            <span>Paste kode iFrame fullscreen ke dalam file `index.html` GitHub secara keseluruhan.</span>
                          </p>
                          <p className="flex gap-1.5 leading-normal">
                            <span className="font-mono bg-purple-50 text-purple-700 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] shrink-0">4</span>
                            <span>Lakukan **Commit & Push** file tersebut. Tunggu 1 menit, dan main portal sekolah akan terbit bersih di subdomain `github.io` Anda tanpa cacat.</span>
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Notes about Custom Domain mapping */}
                  <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-3 text-[10px] text-blue-900 leading-relaxed font-sans flex items-start gap-2">
                    <span className="text-xs">💡</span>
                    <div>
                      <p className="font-extrabold mb-0.5">Ingin Menggunakan Domain Sekolah Sendiri secara Mandiri (misal: sdn1slangit.sch.id)?</p>
                      <p className="font-normal text-slate-600">
                        Sangat mudah! Cukup hubungi penyedia layanan domain/hosting Anda (Rumahweb, Niagahoster, Domainesia, dll.) lalu tambahkan DNS Record berjenis **CNAME** yang mengarah langsung ke URL portal ini, atau aktifkan metode **Domain Forwarding / URL Masking** agar portal ini tampil penuh di bawah nama domain resmi SDN 1 Slangit.
                      </p>
                    </div>
                  </div>

                  {/* Copy Embed Container */}
                  <div className="bg-slate-900 rounded-xl p-3.5 flex flex-col sm:flex-row items-center gap-3 border border-slate-950">
                    <div className="flex-grow w-full">
                      <span className="block text-[8.5px] uppercase font-mono font-bold text-slate-400 mb-1">
                        Kode iFrame Hasil Konfigurasi ({embedPlatform.toUpperCase()} - {embedStyle === 'fullscreen' ? 'FULLSCREEN' : 'CARD'}):
                      </span>
                      <input
                        type="text"
                        readOnly
                        className="w-full bg-slate-950/80 text-blue-400 font-mono text-[10px] py-1 px-2.5 rounded border border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        value={getEmbedCode()}
                        onClick={(e) => (e.target as HTMLInputElement).select()}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmbedCode}
                      className="w-full sm:w-auto shrink-0 bg-blue-600 hover:bg-blue-750 text-white font-bold text-xs py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer animate-pulse-subtle"
                    >
                      {embedCopied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4 text-white" />}
                      <span>{embedCopied ? 'Tersalin!' : 'Salin Kode Sematan'}</span>
                    </button>
                  </div>
                </div>
              </>)}

              {/* TAB 2: News Management (CRUD) */}
              {activeTab === 'news' && (
                <div className="space-y-8" id="news-editor-anchor">
                  
                  {/* News form editor */}
                  <form onSubmit={handleSaveNews} className="bg-slate-50 border border-slate-205 rounded-2xl p-5 space-y-4">
                    <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-slate-200 pb-2">
                      <Edit3 className="h-4 w-4 text-blue-700" />
                      <span>{editingNewsId ? 'Ubah (Edit) Berita Sekolah' : 'Buat & Publikasikan Berita Baru'}</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-8">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Judul Utama Berita *</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Pembasahan Kebun Apotek Hidup Baru"
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs font-bold text-slate-850"
                          value={newsTitle}
                          onChange={(e) => setNewsTitle(e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-4">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Kategori / Topik *</label>
                        <select
                          className="w-full px-3 py-2 bg-white border border-slate-255 rounded-lg text-xs font-bold text-slate-800 focus:outline-none"
                          value={newsCategory}
                          onChange={(e) => setNewsCategory(e.target.value as any)}
                        >
                          <option value="Kegiatan">Kegiatan Sekolah</option>
                          <option value="Prestasi">Prestasi Murid/Guru</option>
                          <option value="Pengumuman">Pengumuman Penting</option>
                        </select>
                      </div>

                      <div className="md:col-span-12">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Informasi Ringkas (Summary) *</label>
                        <input
                          type="text"
                          required
                          placeholder="Jelaskan dalam 1-2 kalimat ringkas sebagai sub-judul mading..."
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs font-light text-slate-800"
                          value={newsSummary}
                          onChange={(e) => setNewsSummary(e.target.value)}
                        />
                      </div>

                      <div className="md:col-span-12">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Isi Berita Lengkap *</label>
                        <textarea
                          rows={5}
                          required
                          placeholder="Tuliskan isi berita, jurnalisme, komite, atau informasi detail lainnya di sini..."
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs font-light text-slate-800 leading-relaxed"
                          value={newsContent}
                          onChange={(e) => setNewsContent(e.target.value)}
                        />
                      </div>

                      <div className="md:col-span-12 space-y-1.5 bg-white p-4 rounded-xl border border-slate-200">
                        <div className="flex flex-col md:flex-row items-center gap-4">
                          <div className="w-16 h-12 shrink-0 bg-slate-100 border border-slate-205 rounded overflow-hidden flex items-center justify-center">
                            {newsImage ? (
                              <img src={newsImage} alt="News Preview" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-[9px] text-slate-400 font-mono text-center">No Image</span>
                            )}
                          </div>
                          <div className="flex-grow space-y-1 text-left">
                            <label className="block text-[10px] uppercase font-mono font-bold text-slate-500">Unggah Gambar Berita (Foto Kegiatan) *</label>
                            <input 
                              type="file" 
                              accept="image/*"
                              className="text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[10px] file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                              onChange={(e) => handleFileChange(e, (base64) => {
                                setNewsImage(base64);
                                triggerToast('✓ Gambar berita termuat.');
                              })}
                            />
                            <p className="text-[9px] text-slate-400 font-light leading-snug">
                              Unggah foto kegiatan asli kesiswaan atau sarpras sekolah. Maksimal ukuran 2MB.
                            </p>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100">
                          <label className="block text-[9px] uppercase font-mono font-bold text-slate-400 mb-1">Atau masukkan alamat tautan gambar eksternal (Image URL)</label>
                          <input
                            type="text"
                            placeholder="https://images.unsplash.com/... (opsional jika mengunggah gambar di atas)"
                            className="w-full px-3 py-2 bg-slate-55 border border-slate-200 rounded-lg text-xs font-mono font-normal text-slate-650 focus:bg-white focus:outline-none"
                            value={newsImage}
                            onChange={(e) => setNewsImage(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end pt-2 border-t border-slate-200">
                      {editingNewsId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNewsId(null);
                            setNewsTitle('');
                            setNewsSummary('');
                            setNewsContent('');
                            setNewsImage('');
                          }}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 transition-colors text-slate-650 rounded-lg text-xs font-bold font-sans cursor-pointer"
                        >
                          Batalkan Edit
                        </button>
                      )}
                      <button
                        type="submit"
                        className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2 px-6 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="h-4 w-4" />
                        <span>{editingNewsId ? 'Simpan Perubahan' : 'Sebarkan Berita Baru'}</span>
                      </button>
                    </div>
                  </form>

                  {/* News list tables */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase font-mono tracking-widest">
                      Daftar Bulletin Terbit Saat Ini ({news.length} Berita)
                    </h4>
                    
                    <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-205 text-[9px] font-bold font-mono tracking-wider text-slate-400 uppercase">
                            <th className="py-2.5 px-4">Kategori</th>
                            <th className="py-2.5 px-4">Judul Berita</th>
                            <th className="py-2.5 px-4 hidden sm:table-cell">Tanggal</th>
                            <th className="py-2.5 px-4 text-right w-24">Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {news.map((item) => (
                            <tr key={item.id} className="border-b border-slate-150 text-xs hover:bg-slate-50 transition-colors">
                              <td className="py-3 px-4">
                                <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold ${
                                  item.category === 'Pengumuman' ? 'bg-amber-100 text-amber-800' :
                                  item.category === 'Prestasi' ? 'bg-orange-100 text-orange-800' :
                                  'bg-blue-105 text-blue-800'
                                }`}>
                                  {item.category}
                                </span>
                              </td>
                              <td className="py-3 px-4 font-extrabold text-slate-800 max-w-sm truncate">{item.title}</td>
                              <td className="py-3 px-4 text-slate-400 font-mono hidden sm:table-cell">{item.date}</td>
                              <td className="py-3 px-4 text-right flex items-center justify-end space-x-1">
                                <button
                                  onClick={() => handleEditNewsClick(item)}
                                  className="p-1.5 hover:bg-blue-50 text-blue-700 rounded transition-colors cursor-pointer"
                                  title="Edit"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteNews(item.id)}
                                  className="p-1.5 hover:bg-rose-50 text-rose-700 rounded transition-colors cursor-pointer"
                                  title="Hapus"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 3: Event Management (CRUD) */}
              {activeTab === 'events' && (
                <div className="space-y-8" id="events-editor-anchor">
                  
                  {/* Event calendar form */}
                  <form onSubmit={handleSaveEvent} className="bg-slate-50 border border-slate-205 rounded-2xl p-5 space-y-4">
                    <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-slate-200 pb-2">
                      <Calendar className="h-4 w-4 text-blue-700" />
                      <span>{editingEventId ? 'Edit Agenda Kunjungan' : 'Registrasi Agenda Kegiatan Baru'}</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs font-semibold">
                      <div className="md:col-span-8">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Nama Agenda Kegiatan *</label>
                        <input
                          type="text"
                          required
                          placeholder="Maksimal 60 karakter..."
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs font-bold text-slate-850"
                          value={eventTitle}
                          onChange={(e) => setEventTitle(e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-4">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Tag Kategori Agenda</label>
                        <input
                          type="text"
                          placeholder="Contoh: Akademik, Rapat, Ekstrakur"
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-805"
                          value={eventTag}
                          onChange={(e) => setEventTag(e.target.value)}
                        />
                      </div>

                      <div className="md:col-span-4">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Hari & Tanggal Pelaksanaan *</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: 05 Juni 2026 atau Setiap Senin"
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-805 font-mono"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-4">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Waktu / Jam Kerja</label>
                        <input
                          type="text"
                          placeholder="Contoh: 08:30 - 11.00 WIB"
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-805 font-mono"
                          value={eventTime}
                          onChange={(e) => setEventTime(e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-4">
                        <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Lokasi Ruang / Tempat *</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Aula Barat atau Kelas IV"
                          className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-805"
                          value={eventLocation}
                          onChange={(e) => setEventLocation(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end pt-2 border-t border-slate-200">
                      {editingEventId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingEventId(null);
                            setEventTitle('');
                            setEventDate('');
                            setEventTime('');
                            setEventLocation('');
                            setEventTag('');
                          }}
                          className="px-4 py-2 bg-slate-100 text-slate-650 rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-200"
                        >
                          Batalkan Edit
                        </button>
                      )}
                      <button
                        type="submit"
                        className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2 px-6 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="h-4 w-4" />
                        <span>{editingEventId ? 'Simpan Agenda' : 'Tambah Agenda Masuk'}</span>
                      </button>
                    </div>
                  </form>

                  {/* Events lists table */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase font-mono tracking-widest">
                      Daftar Agenda Terjadwal ({events.length} Agenda)
                    </h4>

                    <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-205 text-[9px] font-bold font-mono tracking-wider text-slate-400 uppercase">
                            <th className="py-2.5 px-4">Kategori Tag</th>
                            <th className="py-2.5 px-4">Nama Agenda Kegiatan</th>
                            <th className="py-2.5 px-4 hidden sm:table-cell">Waktu & Tempat</th>
                            <th className="py-2.5 px-4 text-right w-24">Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {events.map((ev) => (
                            <tr key={ev.id} className="border-b border-slate-150 text-xs hover:bg-slate-50 transition-colors">
                              <td className="py-3 px-4">
                                <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded text-[9px] font-bold tracking-wider font-mono">
                                  {ev.tag}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <span className="font-extrabold text-slate-800 block truncate max-w-sm">{ev.title}</span>
                                <span className="text-[10px] text-slate-400 block font-mono">{ev.date}</span>
                              </td>
                              <td className="py-3 px-4 hidden sm:table-cell text-slate-500 font-light leading-snug">
                                <span className="block font-mono text-[10.5px]">{ev.time}</span>
                                <span className="block text-[10px]">{ev.location}</span>
                              </td>
                              <td className="py-3 px-4 text-right flex items-center justify-end space-x-1 md:pt-4">
                                <button
                                  onClick={() => handleEditEventClick(ev)}
                                  className="p-1.5 hover:bg-blue-50 text-blue-700 rounded transition-colors cursor-pointer"
                                  title="Edit"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteEvent(ev.id)}
                                  className="p-1.5 hover:bg-rose-50 text-rose-700 rounded transition-colors cursor-pointer"
                                  title="Hapus"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB: Ubah Kredensial Admin */}
              {activeTab === 'security' && (
                <form onSubmit={handleSavePassword} className="space-y-6 max-w-lg">
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-slate-100 pb-2 mb-4">
                      Keamanan & Ganti Kredensial Admin
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-6 font-light">
                      Ubah username (<code className="bg-slate-100 px-1 py-0.5 rounded text-rose-600 font-mono text-[10px]">admin</code>) dan kata sandi standar menjadi kredensial unik demi menjaga integritas data pengumuman, visi & misi, serta kelola fasilitas SDN 1 Slangit dari penyalahgunaan.
                    </p>
                  </div>

                  {passwordError && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-750 text-xs font-semibold rounded-lg">
                      {passwordError}
                    </div>
                  )}

                  {passwordSuccess && (
                    <div className="p-3 bg-emerald-50 border border-[#e2f3e8] text-emerald-800 text-xs font-semibold rounded-lg leading-relaxed">
                      {passwordSuccess}
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Username Admin Baru */}
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">
                        Username Admin Baru *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Masukkan username baru"
                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono animate-none"
                        value={newUsernameInput}
                        onChange={(e) => setNewUsernameInput(e.target.value)}
                      />
                    </div>

                    {/* Current Password */}
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">
                        Kata Sandi Saat Ini (Lama) *
                      </label>
                      <input
                        type="password"
                        required
                        placeholder="Ketik kata sandi lama Anda untuk konfirmasi"
                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono animate-none"
                        value={currentPasswordInput}
                        onChange={(e) => setCurrentPasswordInput(e.target.value)}
                      />
                    </div>

                    <div className="border-t border-slate-100 pt-3">
                      <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block mb-1">Ganti Kata Sandi (Opsional)</span>
                      <p className="text-[10px] text-slate-450 mb-3 font-light leading-snug">Kosongkan kolom di bawah jika Anda hanya ingin memperbarui username saja.</p>
                    </div>

                    {/* New Password */}
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">
                        Kata Sandi Baru (Opsional)
                      </label>
                      <input
                        type="password"
                        placeholder="Biarkan kosong jika tetap memakai kata sandi lama"
                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono animate-none"
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                      />
                    </div>

                    {/* Confirm New Password */}
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400">
                        Konfirmasi Kata Sandi Baru
                      </label>
                      <input
                        type="password"
                        placeholder="Ulangi kembali kata sandi baru"
                        className="w-full px-3.5 py-2 bg-slate-50 border border-slate-250 rounded-lg text-xs font-mono animate-none"
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-slate-150">
                    <button
                      type="submit"
                      className="bg-blue-750 hover:bg-blue-800 text-white font-bold text-xs py-2.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Save className="h-4.5 w-4.5" />
                      <span>Simpan Perubahan Kredensial</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
