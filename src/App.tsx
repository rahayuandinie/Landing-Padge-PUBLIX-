import React from 'react';
import { motion } from 'motion/react';
import { Archive, ArrowDown, ArrowRight, CalendarCheck2, Lightbulb, Wand2 } from 'lucide-react';
import { PrimaryCtaButton } from './components/CtaButton';
import { PhoneMockupsSection } from './components/PhoneMockups';
import {
  MascotSticker,
  PublixLogoMark,
  SparkleSticker,
  StarSticker,
} from './components/Stickers';
import {
  CORE_FEATURES,
  FeatureItem,
  PUBLIX_APP_URL,
  TEAM_MEMBERS,
  WORKFLOW_STEPS,
} from './data/landingContent';

const FeatureIcon: React.FC<{ name: FeatureItem['iconName'] }> = ({ name }) => {
  switch (name) {
    case 'lightbulb':
      return <Lightbulb className="h-6 w-6 text-[#141414]" />;
    case 'wand':
      return <Wand2 className="h-6 w-6 text-[#141414]" />;
    case 'calendar':
      return <CalendarCheck2 className="h-6 w-6 text-[#141414]" />;
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#FCFCFA] text-[#141414]">
      {/* Top Navigation Bar — clean 3-zone layout */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-[#FCFCFA]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#141414] whitespace-nowrap shrink-0"
          >
            <PublixLogoMark className="h-8 w-8" />
            <span>PUBLIX!</span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex"
          >
            <a
              href="#kenapa"
              className="transition-colors hover:text-[#141414] whitespace-nowrap shrink-0"
            >
              Kenapa PUBLIX
            </a>
            <a
              href="#fitur"
              className="transition-colors hover:text-[#141414] whitespace-nowrap shrink-0"
            >
              Fitur
            </a>
            <a
              href="#cara-kerja"
              className="transition-colors hover:text-[#141414] whitespace-nowrap shrink-0"
            >
              Cara Kerja
            </a>
            <a
              href="#tampilan"
              className="transition-colors hover:text-[#141414] whitespace-nowrap shrink-0"
            >
              Tampilan
            </a>
            <a
              href="#tim"
              className="transition-colors hover:text-[#141414] whitespace-nowrap shrink-0"
            >
              Tim
            </a>
          </nav>

          <div className="shrink-0">
            <PrimaryCtaButton label="Coba PUBLIX!" size="sm" />
          </div>
        </div>
      </header>

      <main id="top">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden border-b border-zinc-200/60 bg-gradient-to-b from-white via-[#FCFCFA] to-[#FCFCFA] pt-14 pb-20 sm:pt-20 sm:pb-28">
          {/* Soft pastel radial gradient mesh */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-[460px] w-[780px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 25% 35%, rgba(242,184,198,0.45), transparent 55%), radial-gradient(circle at 75% 30%, rgba(155,203,240,0.48), transparent 55%), radial-gradient(circle at 50% 75%, rgba(245,215,110,0.35), transparent 60%)',
            }}
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
            {/* Floating Decorative Stickers (Desktop & Tablet) */}
            <div
              className="animate-float-slow pointer-events-none absolute -top-4 left-2 hidden sm:block lg:left-0"
              aria-hidden="true"
            >
              <StarSticker className="h-12 w-12 -rotate-12 drop-shadow-sm" color="#F5D76E" />
            </div>

            <div
              className="animate-float-reverse pointer-events-none absolute top-14 right-2 hidden sm:block lg:right-0"
              aria-hidden="true"
            >
              <MascotSticker className="h-24 w-24 rotate-6 drop-shadow-md lg:h-28 lg:w-28" />
            </div>

            <div
              className="animate-float-slow pointer-events-none absolute bottom-4 left-8 hidden md:block"
              aria-hidden="true"
            >
              <SparkleSticker className="h-10 w-10 rotate-12 drop-shadow-sm" color="#F2B8C6" />
            </div>

            <div
              className="animate-float-reverse pointer-events-none absolute right-14 -bottom-2 hidden md:block"
              aria-hidden="true"
            >
              <StarSticker className="h-9 w-9 rotate-12 drop-shadow-sm" color="#9BCBF0" />
            </div>

            <div className="mx-auto max-w-3xl text-center">
              {/* Brand lockup & requested Hero badges */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center justify-center gap-2.5"
              >
                <span className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200/80 bg-white px-3.5 py-1.5 shadow-xs">
                  <PublixLogoMark className="h-6 w-6" />
                  <span className="text-sm font-extrabold tracking-tight text-[#141414]">
                    PUBLIX!
                  </span>
                </span>
                <span className="inline-flex items-center rounded-full border border-[#9BCBF0] bg-[#9BCBF0]/30 px-3 py-1 text-xs font-bold text-[#141414] whitespace-nowrap">
                  Smart Planner
                </span>
                <span className="inline-flex items-center rounded-full border border-[#141414]/15 bg-[#F5D76E] px-2.5 py-1 text-xs font-extrabold text-[#141414] whitespace-nowrap">
                  New!
                </span>
              </motion.div>

              {/* Hero Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 text-[clamp(2.45rem,5.4vw,4.35rem)] leading-[1.08] font-extrabold tracking-tight text-[#141414] [text-wrap:balance]"
              >
                Your Ideas Deserve the{' '}
                <span className="marker-highlight marker-yellow">Spotlight!</span>
              </motion.h1>

              {/* Hero Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl"
              >
                Plan, create, collaborate, and bring your content to life — all in one creative space.
              </motion.p>

              {/* Hero Actions */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
              >
                <PrimaryCtaButton label="Coba PUBLIX!" size="lg" />

                <a
                  href="#fitur"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3.5 text-base font-semibold text-[#141414] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap shrink-0"
                >
                  <span>Lihat Fitur</span>
                  <ArrowDown className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                </a>
              </motion.div>

              {/* Mobile Sticker Row */}
              <div className="mt-10 flex items-center justify-center gap-4 sm:hidden" aria-hidden="true">
                <StarSticker className="animate-float-slow h-10 w-10 -rotate-12" color="#F5D76E" />
                <MascotSticker className="animate-float-reverse h-20 w-20" />
                <SparkleSticker className="animate-float-slow h-9 w-9 rotate-12" color="#F2B8C6" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. MASALAH & SOLUSI */}
        <section id="kenapa" className="py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[32px] border border-zinc-200/80 bg-white p-8 shadow-[0_14px_40px_rgba(20,20,20,0.04)] sm:p-12"
            >
              <p className="text-xs font-extrabold tracking-[0.18em] text-[#A7B77B] uppercase">
                KENAPA PUBLIX ADA
              </p>

              <p className="mt-5 text-2xl leading-[1.45] font-bold tracking-tight text-[#141414] sm:text-3xl sm:leading-[1.4]">
                PUBLIX adalah tempat semua{' '}
                <span className="marker-highlight marker-yellow">ide</span> konten jadi nyata. Dari
                brainstorming, bikin{' '}
                <span className="marker-highlight marker-pink">caption</span>, atur{' '}
                <span className="marker-highlight marker-blue">jadwal</span>, sampai tayang di semua{' '}
                <span className="marker-highlight marker-olive">platform</span>. Nggak ada lagi
                catatan berantakan dan chat yang tenggelam.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-zinc-200/70 pt-6 text-sm font-medium text-zinc-500">
                <span>Dirancang untuk</span>
                <span className="font-semibold text-[#141414]">Staf Humas Kampus</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#141414]">Pengurus Organisasi</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#141414]">Panitia Event</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. TIGA FITUR UNGGULAN */}
        <section id="fitur" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-bold tracking-[0.18em] text-zinc-500 uppercase">
                Fitur Unggulan
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl [text-wrap:balance]">
                Tiga tools inti biar alur konten tim kamu rapi
              </h2>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CORE_FEATURES.map((feature, index) => (
                <motion.article
                  key={feature.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col justify-between rounded-[28px] border border-zinc-200/80 bg-white p-7 shadow-[0_10px_30px_rgba(20,20,20,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(20,20,20,0.07)]"
                >
                  <div>
                    <div
                      className="inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105"
                      style={{ backgroundColor: feature.accentColor }}
                    >
                      <FeatureIcon name={feature.iconName} />
                    </div>

                    <h3 className="mt-6 text-xl font-extrabold tracking-tight text-[#141414]">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-zinc-600">
                      {feature.description}
                    </p>
                  </div>

                  <div
                    className="mt-6 h-1.5 w-12 rounded-full"
                    style={{ backgroundColor: feature.accentColor }}
                    aria-hidden="true"
                  />
                </motion.article>
              ))}
            </div>

            {/* Required single bonus line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex items-center justify-center"
            >
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#CFAE8D]/50 bg-[#CFAE8D]/15 px-5 py-3 text-center text-sm font-semibold text-[#141414] sm:text-base">
                <Archive className="h-4 w-4 shrink-0 text-[#141414]" aria-hidden="true" />
                <span>
                  Plus <span className="font-extrabold">MY CREATIVE BOX</span> untuk menyimpan semua
                  konten.
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. CARA KERJA 3 LANGKAH */}
        <section id="cara-kerja" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-bold tracking-[0.18em] text-zinc-500 uppercase">
                Cara Kerja
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl [text-wrap:balance]">
                Tiga langkah praktis dari ide sampai tayang
              </h2>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {WORKFLOW_STEPS.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative rounded-[28px] border border-zinc-200/80 bg-white p-7 shadow-[0_10px_28px_rgba(20,20,20,0.03)]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-extrabold text-[#141414] tabular-nums"
                      style={{ backgroundColor: step.accentColor }}
                    >
                      {step.number}
                    </span>

                    {index < WORKFLOW_STEPS.length - 1 && (
                      <ArrowRight
                        className="hidden h-5 w-5 text-zinc-400 md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[#141414]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. MOCKUP LAYAR HP */}
        <PhoneMockupsSection />

        {/* 6. CTA PENUTUP */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[36px] border border-zinc-200/80 bg-white px-6 py-14 text-center shadow-[0_18px_50px_rgba(20,20,20,0.06)] sm:px-14 sm:py-20"
            >
              {/* Soft pastel gradient backdrop */}
              <div
                className="pointer-events-none absolute inset-0 opacity-65"
                style={{
                  background:
                    'radial-gradient(circle at 15% 20%, rgba(245,215,110,0.34), transparent 45%), radial-gradient(circle at 85% 25%, rgba(242,184,198,0.34), transparent 45%), radial-gradient(circle at 50% 90%, rgba(155,203,240,0.32), transparent 50%)',
                }}
                aria-hidden="true"
              />

              {/* Floating sticker accents */}
              <div
                className="animate-float-slow pointer-events-none absolute top-6 left-6 hidden sm:block"
                aria-hidden="true"
              >
                <StarSticker className="h-11 w-11 -rotate-12" color="#F5D76E" />
              </div>
              <div
                className="animate-float-reverse pointer-events-none absolute right-7 bottom-6 hidden sm:block"
                aria-hidden="true"
              >
                <MascotSticker className="h-20 w-20 rotate-6" />
              </div>

              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-3xl font-extrabold tracking-tight text-[#141414] sm:text-5xl [text-wrap:balance]">
                  Coba <span className="marker-highlight marker-pink">PUBLIX!</span> sekarang
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                  Biar ide konten organisasi, publikasi kampus, dan promosi event kamu nggak cuma
                  numpuk di grup chat.
                </p>

                <div className="mt-8 flex justify-center">
                  <PrimaryCtaButton label="Coba PUBLIX!" size="lg" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 7. TIM — KELOMPOK 6 */}
        <section id="tim" className="border-t border-zinc-200/70 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-bold tracking-[0.18em] text-zinc-500 uppercase">
                Di Balik PUBLIX!
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                Kelompok 6
              </h2>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {TEAM_MEMBERS.map((member, index) => (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex h-full flex-col justify-between rounded-[28px] border border-zinc-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(20,20,20,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(20,20,20,0.07)]"
                >
                  <div>
                    <div
                      className="inline-flex h-14 w-14 items-center justify-center rounded-2xl text-base font-extrabold tracking-tight text-[#141414] shadow-xs transition-transform duration-200 group-hover:scale-105"
                      style={{ backgroundColor: member.badgeColor }}
                      aria-hidden="true"
                    >
                      {member.initials}
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold tracking-tight text-[#141414]">
                      {member.name}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {member.role}
                    </p>
                  </div>

                  <div
                    className="mt-6 h-1.5 w-10 rounded-full transition-all duration-200 group-hover:w-14"
                    style={{ backgroundColor: member.badgeColor }}
                    aria-hidden="true"
                  />
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200/70 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-zinc-500 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2.5">
            <PublixLogoMark className="h-6 w-6" />
            <span className="font-bold text-[#141414]">PUBLIX!</span>
            <span aria-hidden="true">·</span>
            <span>Smart Planner untuk Konten Media Sosial</span>
          </div>

          <div className="flex items-center gap-5">
            <span>Kelompok 6</span>
            <span aria-hidden="true">·</span>
            <a
              href={PUBLIX_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#141414] underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-[#141414]"
            >
              Buka Aplikasi
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
