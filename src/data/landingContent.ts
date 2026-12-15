export const PUBLIX_APP_URL = 'https://publix-sandy-five.vercel.app/';
export const PUBLIX_EMAIL = 'publix.projectx@gmail.com';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  accentColor: string;
  surfaceTint: string;
  iconName: 'lightbulb' | 'wand' | 'calendar';
}

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: 'idea-pop',
    title: 'IDEA POP',
    description: 'Generator ide konten dari tema, tujuan, audiens, dan platform.',
    accentColor: '#F5D76E',
    surfaceTint: '#F5D76E24',
    iconName: 'lightbulb',
  },
  {
    id: 'magic-studio',
    title: 'MAGIC STUDIO',
    description: 'Bikin caption dan lihat live preview untuk Feed, Story, Reels, dan TikTok.',
    accentColor: '#F2B8C6',
    surfaceTint: '#F2B8C626',
    iconName: 'wand',
  },
  {
    id: 'post-plan',
    title: 'POST & PLAN',
    description: 'Kalender konten dengan status Draft, In Review, Approved, Scheduled, Published.',
    accentColor: '#9BCBF0',
    surfaceTint: '#9BCBF026',
    iconName: 'calendar',
  },
];

export interface WorkflowStep {
  number: string;
  title: string;
  detail: string;
  accentColor: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Isi tema dan audiens',
    detail: 'Tentukan topik acara, pesan utama, target audiens, dan platform yang ingin dituju.',
    accentColor: '#F5D76E',
  },
  {
    number: '02',
    title: 'Poles caption dan lihat preview',
    detail: 'Susun caption yang pas dengan gaya komunikasi tim, lalu cek tampilannya secara langsung.',
    accentColor: '#F2B8C6',
  },
  {
    number: '03',
    title: 'Jadwalkan di kalender',
    detail: 'Atur tanggal tayang dan pantau status persetujuan sampai konten siap dipublikasikan.',
    accentColor: '#A7B77B',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  badgeColor: string;
}

/**
 * Daftar anggota Kelompok 6.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Andini Rahayu',
    role: 'Desainer Poster dan Pengembang Aplikasi.',
    initials: 'AR',
    badgeColor: '#F5D76E',
  },
  {
    name: 'Anezkha Grace',
    role: 'Pengembang dan Desainer Landing Page.',
    initials: 'AG',
    badgeColor: '#F2B8C6',
  },
  {
    name: 'Aulia Ramadhani',
    role: 'Desainer Poster dan Visual Branding.',
    initials: 'AR',
    badgeColor: '#9BCBF0',
  },
  {
    name: 'Nadine Aulia Azzahra',
    role: 'Pengelola Konten dan Quality Check Landing Page.',
    initials: 'NA',
    badgeColor: '#A7B77B',
  },
  {
    name: 'Salwa Putri Iatiqomah',
    role: 'Integrasi QR Code dan Pengelolaan Konten.',
    initials: 'SPI',
    badgeColor: '#CFAE8D',
  },
  {
    name: 'Rama Raditya',
    role: 'Pengembangan Fitur Aplikasi dan Quality Check.',
    initials: 'RR',
    badgeColor: '#F5D76E',
  },
];
