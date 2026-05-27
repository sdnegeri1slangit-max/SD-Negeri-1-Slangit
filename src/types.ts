export interface NewsItem {
  id: string;
  title: string;
  category: 'Pengumuman' | 'Prestasi' | 'Kegiatan';
  date: string;
  summary: string;
  content: string;
  image?: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  tag: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote?: string;
  image?: string;
  nip?: string;
  masaBakti?: string;
}

export interface PPDBCheckResult {
  eligible: boolean;
  message: string;
  color: 'success' | 'warning' | 'danger';
  requiredDocs: string[];
}

export interface PortalUrls {
  rapor: string;
  ijazah: string;
  dapodik: string;
  bosp: string;
}

