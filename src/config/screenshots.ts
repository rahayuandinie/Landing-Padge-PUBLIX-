/**
 * PANDUAN GANTI SCREENSHOT ASLI APLIKASI PUBLIX!
 *
 * 1. Simpan 3 file screenshot dari aplikasi HP kamu ke dalam folder `public/screenshots/`, misalnya:
 *    - public/screenshots/idea-pop.png
 *    - public/screenshots/magic-studio.png
 *    - public/screenshots/post-plan.png
 *
 * 2. Isi properti `imageSrc` di bawah ini dengan path file tersebut:
 *    contoh: imageSrc: "/screenshots/idea-pop.png"
 *
 * 3. Selama `imageSrc` masih kosong (""), tampilan mockup di HP akan otomatis menampilkan
 *    preview antarmuka bawaan agar halaman tetap terlihat rapi dan siap pakai.
 */

export interface PhoneScreenshotConfig {
  id: 'idea-pop' | 'magic-studio' | 'post-plan';
  title: string;
  subtitle: string;
  accentColor: string;
  imageSrc: string;
  imageAlt: string;
  placeholderFileHint: string;
}

export const PHONE_SCREENSHOTS: PhoneScreenshotConfig[] = [
  {
    id: 'idea-pop',
    title: 'IDEA POP',
    subtitle: 'Generator ide konten',
    accentColor: '#F5D76E',
    imageSrc: '',
    imageAlt: 'Tampilan layar IDEA POP pada aplikasi PUBLIX!',
    placeholderFileHint: '/screenshots/idea-pop.png',
  },
  {
    id: 'magic-studio',
    title: 'MAGIC STUDIO',
    subtitle: 'Caption & live preview',
    accentColor: '#F2B8C6',
    imageSrc: '',
    imageAlt: 'Tampilan layar MAGIC STUDIO pada aplikasi PUBLIX!',
    placeholderFileHint: '/screenshots/magic-studio.png',
  },
  {
    id: 'post-plan',
    title: 'POST & PLAN',
    subtitle: 'Kalender & status tayang',
    accentColor: '#9BCBF0',
    imageSrc: '',
    imageAlt: 'Tampilan layar POST & PLAN pada aplikasi PUBLIX!',
    placeholderFileHint: '/screenshots/post-plan.png',
  },
];
