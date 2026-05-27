import { NewsItem, SchoolEvent, Facility, Staff } from './types';

export const schoolHeroData = {
  title: 'SD Negeri 1 Slangit',
  subtitle: 'Kecamatan Klangenan, Kabupaten Cirebon',
  tagline: 'Membentuk Generasi Cerdas, Berkarakter Mulia, Religius, dan Peduli Lingkungan.',
  accreditation: 'Akreditasi A', // Stored cleanly for customization
  schoolId: 'NPSN: 20215783',
  sistemSekolah: 'Full-Day School',
  bannerImage: '/src/assets/images/school_hero_1779698043407.png',
};

export const headmasterData: Staff = {
  id: 'kepsek',
  name: 'Hj. Mulyaningsih, S.Pd., M.M.',
  role: 'Kepala Sekolah SD Negeri 1 Slangit',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300',
  quote: 'Pendidikan adalah tiket ke masa depan, hari esok dimiliki oleh orang-orang yang mempersiapkan dirinya sejak hari ini. Di SDN 1 Slangit, kami berkomitmen untuk menuntun tumbuh kembang anak secara menyeluruh sesuai kodratnya agar menjadi insan merdeka yang berakhlak mulia dan cerdas berkarya.',
  nip: '19740512 200212 2 003',
  masaBakti: '2021 - Sekarang',
};

export const schoolStats = [
  { label: 'Siswa Aktif', value: '312' },
  { label: 'Guru & Staf', value: '18' },
  { label: 'Rombongan Belajar', value: '12' },
  { label: 'Akreditasi', value: 'A' },
];

export const visionAndMissions = {
  vision: 'Mewujudkan lulusan yang cerdas dalam akademik dan non-akademik, berakhlak mulia, kokoh dalam iman dan takwa, serta memiliki kepedulian tinggi terhadap kelestarian lingkungan hidup.',
  missions: [
    'Menyelenggarakan proses pembelajaran yang aktif, kreatif, inovatif, dan menyenangkan.',
    'Menanamkan nilai pembiasaan keagamaan yang taat, pembentukan akhlak karimah, luhur pekerti, dan budi santun.',
    'Mendorong bakat dan minat siswa melalui bimbingan intensif dan ragam kegiatan ekstrakurikuler.',
    'Membudayakan gerakan peduli lingkungan (Sekolah Adiwiyata) dengan menjaga kebersihan, kelestarian, dan penghijauan.',
    'Membangun kerja sama yang harmonis antara sekolah, komite, orang tua, dan masyarakat sekitar.',
  ],
};

export const newsData: NewsItem[] = [
  {
    id: 'n1',
    title: 'SDN 1 Slangit Raih Penghargaan Sekolah Adiwiyata Tingkat Kabupaten',
    category: 'Prestasi',
    date: '20 Mei 2026',
    summary: 'Berkat komitmen bersama dalam pengelolaan lingkungan sekolah yang bersih, hijau, dan ramah anak, SDN 1 Slangit dianugerahi penghargaan Adiwiyata.',
    content: 'Kerja keras seluruh warga sekolah membuahkan hasil luar biasa. Dinas Lingkungan Hidup meresmikan SDN 1 Slangit sebagai Sekolah Adiwiyata. Program pilah sampah organik, kebun gizi sekolah, serta pembuatan komposter organik mandiri menjadi salah satu inovasi utama sekolah.',
    image: '/src/assets/images/classroom_activity_1779698066741.png'
  },
  {
    id: 'n2',
    title: 'Simulasi Assesmen Nasional Berbasis Komputer (ANBK) Berjalan Lancar',
    category: 'Kegiatan',
    date: '12 Mei 2026',
    summary: 'Siswa kelas 5 melaksanakan simulasi literasi dan numerasi ANBK 2026 di laboratorium Chromebook baru dengan tertib dan siap menyambut ujian resmi.',
    content: 'Sebanyak 30 siswa utama dan 5 cadangan mengikuti simulasi ANBK 2026 secara mandiri. Berkat fasilitas Chromebook bantuan Kemendikbudristek terbaru dan kestabilan jaringan internet sekolah, seluruh sesi simulasi terselesaikan tanpa kendala teknis.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'n3',
    title: 'Pengumuman PPDB Tahun Ajaran 2026/2027: Kuota Maksimal 56 Siswa Baru',
    category: 'Pengumuman',
    date: '01 Mei 2026',
    summary: 'Pendaftaran Peserta Didik Baru (PPDB) SDN 1 Slangit resmi dibuka mulai 1 Juni. Cek syarat usia, zonasi wilayah Slangit, dan dokumen di simulator PPDB.',
    content: 'Diberitahukan kepada seluruh calon wali murid di desa Slangit dan sekitarnya, pendaftaran siswa baru untuk tahun ajaran 2026/2027 akan segera dibuka secara luring di sekretariat pendaftaran SDN 1 Slangit. Pendaftaran tidak dipungut biaya sepeser pun.',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600&h=400'
  },
];

export const schoolEvents: SchoolEvent[] = [
  {
    id: 'e1',
    title: 'Sosialisasi Kelulusan Siswa Kelas VI',
    date: '30 Mei 2026',
    time: '08:00 - 11:30 WIB',
    location: 'Aula Serbaguna SDN 1 Slangit',
    tag: 'Rapat Orang Tua',
  },
  {
    id: 'e2',
    title: 'Penilaian Akhir Semester (PAS) Genap',
    date: '02 - 08 Juni 2026',
    time: '07:30 - 12:00 WIB',
    location: 'Ruang Kelas I - VI',
    tag: 'Akademik',
  },
  {
    id: 'e3',
    title: 'Pekan Olahraga dan Seni Antar Kelas (Classmeeting)',
    date: '10 - 14 Juni 2026',
    time: '08:00 - selesai',
    location: 'Lapangan SDN 1 Slangit',
    tag: 'Lomba & Seni',
  },
];

export const schoolFacilities: Facility[] = [
  {
    id: 'f1',
    name: 'Ruang Kelas yang Sehat & Kondusif',
    description: 'Kelas yang dilengkapi dengan sirkulasi udara optimal, papan tulis ganda, serta media pembelajaran interaktif yang menunjang suasana belajar menyenangkan.',
    image: '/src/assets/images/classroom_activity_1779698066741.png'
  },
  {
    id: 'f2',
    name: 'Perpustakaan "Pustaka Ilmu Slangit"',
    description: 'Menyediakan ribuan buku pelajaran, ensiklopedia anak, buku cerita dongeng nasional, serta pojok baca nyaman beralaskan karpet karbela bagi kenyamanan anak.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'f3',
    name: 'Fasilitas Teknologi & Chromebook Lab',
    description: 'Membiasakan literasi digital anak sejak dini melalui Chromebook laboratorium khusus untuk program asesmen serta pembelajaran interaktif berbasis aplikasi pendidikan.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: 'f4',
    name: 'Taman Hijau & Apotek Hidup Sekolah',
    description: 'Pusat praktek siswa dalam menanam tanaman obat keluarga (Toga), hidroponik sayuran sehat, dan pengembangan kepedulian lingkungan sejak usia dini.',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600&h=400'
  }
];

export const schoolContact = {
  npsn: '20215783',
  address: 'Jl. Pemuda No. 42 Slangit, Kecamatan Klangenan, Kabupaten Cirebon, Jawa Barat 45156',
  email: 'sdnegeri1slangit@gmail.com',
  phone: '(0231) 8832103 (Sekretariat)',
  whatsapp: '0812-3456-7890 (Ibu Mulyaningsih)',
  workHours: 'Senin - Sabtu: 07.00 - 13.00 WIB',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.3332561917544!2d108.4357283!3d-6.729111899999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2b6ee2430263fca5%3A0xc3f345c6fe28f95c!2sSDN%201%20Slangit!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid',
  facebook: 'https://facebook.com/sdn1slangit',
  instagram: 'https://instagram.com/sdn1slangit',
  youtube: 'https://youtube.com/@sdn1slangit'
};

export const defaultPortalUrls = {
  rapor: 'https://erapor.kemdikbud.go.id',
  ijazah: 'https://ijazah.kemdikbud.go.id',
  dapodik: 'https://dapo.kemdikbud.go.id',
  bosp: 'https://rkas.kemdikbud.go.id',
};

