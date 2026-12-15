import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  Archive,
  ArrowDown,
  CalendarCheck2,
  Home,
  Info,
  LayoutGrid,
  Lightbulb,
  Mail,
  Smartphone,
  Users,
  Wand2,
} from 'lucide-react';
import { PrimaryCtaButton } from './components/CtaButton';
import {
  CursorSpotlight,
  EASE_OUT_EXPO,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
  TiltCard,
} from './components/MotionPrimitives';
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
  PUBLIX_EMAIL,
  TEAM_MEMBERS,
  WORKFLOW_STEPS,
} from './data/landingContent';

const FeatureIcon: React.FC<{ name: FeatureItem['iconName'] }> = ({ name }) => {
  switch (name) {
    case 'lightbulb':
      return <Lightbulb className="h-5 w-5 text-[#141414]" />;
    case 'wand':
      return <Wand2 className="h-5 w-5 text-[#141414]" />;
    case 'calendar':
      return <CalendarCheck2 className="h-5 w-5 text-[#141414]" />;
  }
};

type NavSectionId = 'top' | 'kenapa' | 'fitur' | 'tampilan' | 'tim';

const BOTTOM_TABS: {
  id: NavSectionId;
  label: string;
  href: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'top', label: 'Beranda', href: '#top', icon: Home },
  { id: 'kenapa', label: 'Kenapa', href: '#kenapa', icon: Info },
  { id: 'fitur', label: 'Fitur', href: '#fitur', icon: LayoutGrid },
  { id: 'tampilan', label: 'Layar', href: '#tampilan', icon: Smartphone },
  { id: 'tim', label: 'Tim', href: '#tim', icon: Users },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavSectionId>('top');
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  // Parallax scrolling transforms for decorative background elements
  const { scrollY } = useScroll();
  const heroMeshY = useTransform(scrollY, [0, 500], [0, shouldReduceMotion ? 0 : 48]);
  const stickerY = useTransform(scrollY, [0, 420], [0, shouldReduceMotion ? 0 : -18]);
  const ambientGlowY = useTransform(scrollY, [0, 1600], [0, shouldReduceMotion ? 0 : -70]);
  const ctaGlowY = useTransform(scrollY, [800, 2000], [-20, shouldReduceMotion ? -20 : 20]);

  useEffect(() => {
    const sectionIds: NavSectionId[] = ['top', 'kenapa', 'fitur', 'tampilan', 'tim'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveTab(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSmoothNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId
  ) => {
    e.preventDefault();
    setActiveTab(sectionId);
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#F3F1EB] text-[#141414]">
        {/* Ambient Mesh Gradient & Soft Glow Studio Backdrop (Desktop / Tablet) */}
        <motion.div
          aria-hidden="true"
          style={{ y: ambientGlowY }}
          className="pointer-events-none fixed inset-0 z-0 opacity-70 will-change-transform"
        >
          <div
            className="absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(242,184,198,0.36) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute top-[22%] right-[10%] h-[440px] w-[440px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(155,203,240,0.38) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute bottom-[10%] left-[20%] h-[380px] w-[380px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(245,215,110,0.32) 0%, transparent 72%)',
            }}
          />
        </motion.div>

        {/* Cursor Spotlight Effect (Fine-pointer / Desktop only) */}
        <CursorSpotlight />

        {/* Mobile Phone App Shell with Smooth Initial Page Transition */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="relative z-10 mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-[#FCFCFA]/95 backdrop-blur-sm sm:border-x sm:border-white/70 sm:shadow-[0_24px_80px_rgba(20,20,20,0.1)]"
        >
          {/* Compact Glassmorphic Mobile Top App Bar */}
          <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-[#FCFCFA]/78 backdrop-blur-xl">
            <div className="flex h-[54px] items-center justify-between gap-3 px-4">
              <a
                href="#top"
                onClick={(e) => handleSmoothNav(e, 'top')}
                className="inline-flex min-h-[44px] items-center gap-2 text-base font-extrabold tracking-tight text-[#141414] whitespace-nowrap shrink-0"
              >
                <PublixLogoMark className="h-7 w-7" />
                <span>
                  PUBLIX<span className="text-[#E62452]">!</span>
                </span>
              </a>

              <div className="shrink-0">
                <PrimaryCtaButton label="Coba PUBLIX!" size="sm" />
              </div>
            </div>
          </header>

          <main className="flex-1">
            {/* 1. HERO SECTION */}
            <section
              ref={heroRef}
              id="top"
              className="scroll-mt-14 relative overflow-hidden border-b border-zinc-200/60 bg-gradient-to-b from-white via-[#FCFCFA] to-[#FCFCFA] px-4 pt-8 pb-11"
            >
              {/* Parallax Mesh Gradient & Soft Glow */}
              <motion.div
                style={{ y: heroMeshY }}
                className="pointer-events-none absolute -top-20 left-1/2 h-[350px] w-[440px] -translate-x-1/2 rounded-full opacity-75 blur-3xl will-change-transform"
                aria-hidden="true"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 22% 35%, rgba(242,184,198,0.52), transparent 55%), radial-gradient(circle at 78% 28%, rgba(155,203,240,0.55), transparent 55%), radial-gradient(circle at 50% 78%, rgba(245,215,110,0.42), transparent 60%)',
                  }}
                />
              </motion.div>

              <div className="relative text-center">
                {/* Brand lockup & requested Hero badges with subtle glassmorphism */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="inline-flex flex-wrap items-center justify-center gap-2"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-2xl border border-white/80 bg-white/80 px-3 py-1 shadow-xs backdrop-blur-md">
                    <PublixLogoMark className="h-5 w-5" />
                    <span className="text-xs font-extrabold tracking-tight text-[#141414]">
                      PUBLIX<span className="text-[#E62452]">!</span>
                    </span>
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#9BCBF0]/80 bg-[#9BCBF0]/30 px-2.5 py-1 text-[11px] font-bold text-[#141414] backdrop-blur-sm whitespace-nowrap">
                    Smart Planner
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#141414]/15 bg-[#F5D76E] px-2.5 py-1 text-[11px] font-extrabold text-[#141414] whitespace-nowrap">
                    New!
                  </span>
                </motion.div>

                {/* Hero Headline */}
                <motion.h1
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
                  className="mt-5 text-[2.15rem] leading-[1.1] font-extrabold tracking-tight text-[#141414] [text-wrap:balance]"
                >
                  Your Ideas Deserve the{' '}
                  <span className="marker-highlight marker-yellow">Spotlight!</span>
                </motion.h1>

                {/* Hero Subheadline */}
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
                  className="mt-4 text-[15px] leading-relaxed text-zinc-600"
                >
                  Plan, create, collaborate, and bring your content to life — all in one creative
                  space.
                </motion.p>

                {/* Mobile Thumb-Friendly Hero Actions (Magnetic Primary + Smooth Scroll Secondary) */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
                  className="mt-6 flex flex-col gap-2.5"
                >
                  <PrimaryCtaButton
                    label="Coba PUBLIX!"
                    size="lg"
                    className="min-h-[48px] w-full"
                  />

                  <motion.a
                    href="#fitur"
                    onClick={(e) => handleSmoothNav(e, 'fitur')}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-zinc-200/90 bg-white/85 px-5 py-3 text-sm font-semibold text-[#141414] shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap"
                  >
                    <span>Lihat Fitur</span>
                    <ArrowDown className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  </motion.a>
                </motion.div>

                {/* Decorative Floating Stickers Row with Subtle Parallax */}
                <motion.div
                  style={{ y: stickerY }}
                  className="mt-7 flex items-center justify-center gap-4 will-change-transform"
                  aria-hidden="true"
                >
                  <StarSticker className="animate-float-slow h-9 w-9 -rotate-12" color="#F5D76E" />
                  <MascotSticker className="animate-float-reverse h-18 w-18" />
                  <SparkleSticker className="animate-float-slow h-8 w-8 rotate-12" color="#F2B8C6" />
                  <StarSticker className="animate-float-reverse h-7 w-7 rotate-12" color="#9BCBF0" />
                </motion.div>
              </div>
            </section>

            {/* 2. MASALAH & SOLUSI */}
            <section id="kenapa" className="scroll-mt-14 px-4 py-10">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              >
                <TiltCard
                  maxTilt={4}
                  className="rounded-[26px] border border-zinc-200/80 bg-white/90 p-6 shadow-[0_12px_32px_rgba(20,20,20,0.04)] backdrop-blur-sm"
                >
                  <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#A7B77B] uppercase">
                    KENAPA PUBLIX ADA
                  </p>

                  <p className="mt-3.5 text-xl leading-[1.48] font-bold tracking-tight text-[#141414]">
                    PUBLIX adalah tempat semua{' '}
                    <span className="marker-highlight marker-yellow">ide</span> konten jadi nyata.
                    Dari brainstorming, bikin{' '}
                    <span className="marker-highlight marker-pink">caption</span>, atur{' '}
                    <span className="marker-highlight marker-blue">jadwal</span>, sampai tayang di
                    semua <span className="marker-highlight marker-olive">platform</span>. Nggak ada
                    lagi catatan berantakan dan chat yang tenggelam.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-zinc-200/70 pt-4 text-xs font-medium text-zinc-500">
                    <span>Dirancang untuk</span>
                    <span className="font-semibold text-[#141414]">Staf Humas Kampus</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#141414]">Pengurus Organisasi</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#141414]">Panitia Event</span>
                  </div>
                </TiltCard>
              </motion.div>
            </section>

            {/* 3. TIGA FITUR UNGGULAN */}
            <section id="fitur" className="scroll-mt-14 px-4 py-10">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                className="text-center"
              >
                <p className="text-[11px] font-bold tracking-[0.18em] text-zinc-500 uppercase">
                  Fitur Unggulan
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#141414] [text-wrap:balance]">
                  Tiga tools inti biar alur konten tim kamu rapi
                </h2>
              </motion.div>

              <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="mt-6 space-y-3.5"
              >
                {CORE_FEATURES.map((feature) => (
                  <TiltCard
                    key={feature.id}
                    variants={STAGGER_ITEM_VARIANTS}
                    maxTilt={5.5}
                    className="rounded-[24px] border border-zinc-200/80 bg-white/90 p-5 shadow-[0_10px_28px_rgba(20,20,20,0.04)] transition-shadow duration-200 hover:shadow-[0_16px_36px_rgba(20,20,20,0.08)]"
                  >
                    <article className="flex items-start gap-4">
                      <div
                        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-xs"
                        style={{ backgroundColor: feature.accentColor }}
                      >
                        <FeatureIcon name={feature.iconName} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-extrabold tracking-tight text-[#141414]">
                          {feature.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                          {feature.description}
                        </p>
                      </div>
                    </article>
                  </TiltCard>
                ))}
              </motion.div>

              {/* Required single bonus line with subtle glassmorphism */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT_EXPO }}
                className="mt-4"
              >
                <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#CFAE8D]/55 bg-[#CFAE8D]/18 px-4 py-3 text-center text-xs font-semibold text-[#141414] backdrop-blur-sm">
                  <Archive className="h-4 w-4 shrink-0 text-[#141414]" aria-hidden="true" />
                  <span>
                    Plus <span className="font-extrabold">MY CREATIVE BOX</span> untuk menyimpan
                    semua konten.
                  </span>
                </div>
              </motion.div>
            </section>

            {/* 4. CARA KERJA 3 LANGKAH */}
            <section id="cara-kerja" className="scroll-mt-14 px-4 py-10">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                className="text-center"
              >
                <p className="text-[11px] font-bold tracking-[0.18em] text-zinc-500 uppercase">
                  Cara Kerja
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#141414] [text-wrap:balance]">
                  Tiga langkah praktis dari ide sampai tayang
                </h2>
              </motion.div>

              <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="mt-6 space-y-3"
              >
                {WORKFLOW_STEPS.map((step) => (
                  <TiltCard
                    key={step.number}
                    variants={STAGGER_ITEM_VARIANTS}
                    maxTilt={5}
                    className="flex items-start gap-3.5 rounded-[24px] border border-zinc-200/80 bg-white/90 p-5 shadow-[0_8px_24px_rgba(20,20,20,0.03)] transition-shadow duration-200 hover:shadow-[0_14px_32px_rgba(20,20,20,0.07)]"
                  >
                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold text-[#141414] tabular-nums shadow-xs"
                      style={{ backgroundColor: step.accentColor }}
                    >
                      {step.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold tracking-tight text-[#141414]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600">{step.detail}</p>
                    </div>
                  </TiltCard>
                ))}
              </motion.div>
            </section>

            {/* 5. MOCKUP LAYAR HP */}
            <PhoneMockupsSection />

            {/* 6. CTA PENUTUP */}
            <section className="px-4 py-10">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              >
                <TiltCard
                  maxTilt={3.5}
                  className="relative overflow-hidden rounded-[30px] border border-zinc-200/80 bg-white px-5 py-10 text-center shadow-[0_16px_44px_rgba(20,20,20,0.07)]"
                >
                  {/* Parallax Soft Glow & Mesh Gradient backdrop */}
                  <motion.div
                    style={{ y: ctaGlowY }}
                    className="pointer-events-none absolute -inset-6 opacity-75 will-change-transform"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full w-full"
                      style={{
                        background:
                          'radial-gradient(circle at 15% 20%, rgba(245,215,110,0.38), transparent 45%), radial-gradient(circle at 85% 25%, rgba(242,184,198,0.38), transparent 45%), radial-gradient(circle at 50% 90%, rgba(155,203,240,0.35), transparent 50%)',
                      }}
                    />
                  </motion.div>

                  <div className="relative">
                    <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
                      <StarSticker className="animate-float-slow h-8 w-8 -rotate-12" color="#F5D76E" />
                      <MascotSticker className="animate-float-reverse h-14 w-14 rotate-6" />
                    </div>

                    <h2 className="text-2xl font-extrabold tracking-tight text-[#141414] [text-wrap:balance]">
                      Coba <span className="marker-highlight marker-pink">PUBLIX!</span> sekarang
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      Biar ide konten organisasi, publikasi kampus, dan promosi event kamu nggak cuma
                      numpuk di grup chat.
                    </p>

                    <div className="mt-6">
                      <PrimaryCtaButton
                        label="Coba PUBLIX!"
                        size="lg"
                        className="min-h-[48px] w-full"
                      />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </section>

            {/* 7. TIM — KELOMPOK 6 */}
            <section id="tim" className="scroll-mt-14 border-t border-zinc-200/70 px-4 py-10">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                className="text-center"
              >
                <p className="text-[11px] font-bold tracking-[0.18em] text-zinc-500 uppercase">
                  Di Balik PUBLIX!
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#141414]">
                  Kelompok 6
                </h2>
              </motion.div>

              <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="mt-6 grid grid-cols-2 gap-3"
              >
                {TEAM_MEMBERS.map((member) => (
                  <TiltCard
                    key={member.name}
                    variants={STAGGER_ITEM_VARIANTS}
                    maxTilt={6}
                    className="group flex h-full flex-col justify-between rounded-[22px] border border-zinc-200/80 bg-white/95 p-4 shadow-[0_8px_24px_rgba(20,20,20,0.04)] transition-shadow duration-200 hover:shadow-[0_14px_32px_rgba(20,20,20,0.08)]"
                  >
                    <article className="flex h-full flex-col justify-between">
                      <div>
                        <div
                          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-extrabold tracking-tight text-[#141414] shadow-xs transition-transform duration-200 group-hover:scale-105"
                          style={{ backgroundColor: member.badgeColor }}
                          aria-hidden="true"
                        >
                          {member.initials}
                        </div>

                        <h3 className="mt-3.5 text-sm leading-snug font-extrabold tracking-tight text-[#141414]">
                          {member.name}
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-zinc-600">{member.role}</p>
                      </div>

                      <div
                        className="mt-4 h-1 w-8 rounded-full transition-all duration-200 group-hover:w-12"
                        style={{ backgroundColor: member.badgeColor }}
                        aria-hidden="true"
                      />
                    </article>
                  </TiltCard>
                ))}
              </motion.div>
            </section>
          </main>

          {/* Quiet Mobile Footer */}
          <footer className="border-t border-zinc-200/70 bg-white/90 px-4 py-6 text-center text-xs text-zinc-500 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-2">
              <PublixLogoMark className="h-5 w-5" />
              <span className="font-bold text-[#141414]">
                PUBLIX<span className="text-[#E62452]">!</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Smart Planner untuk Konten Media Sosial</span>
            </div>

            <div className="mt-3 flex justify-center">
              <a
                href={`mailto:${PUBLIX_EMAIL}`}
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-2xl border border-zinc-200/90 bg-[#FCFCFA] px-4 py-2 text-xs font-semibold text-[#141414] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
              >
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#9BCBF0]/45 text-[#141414] transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <span>{PUBLIX_EMAIL}</span>
              </a>
            </div>

            <div className="mt-3 flex items-center justify-center gap-3">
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
          </footer>

          {/* Glassmorphic Mobile App Sticky Bottom Tab Navigation with Smooth Transition Indicator */}
          <nav
            aria-label="Navigasi aplikasi mobile"
            className="sticky bottom-0 z-40 grid h-[58px] grid-cols-5 items-center border-t border-white/70 bg-white/82 px-1 shadow-[0_-8px_24px_rgba(20,20,20,0.04)] backdrop-blur-xl"
          >
            {BOTTOM_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.href}
                  onClick={(e) => handleSmoothNav(e, tab.id)}
                  className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
                    isActive ? 'text-[#141414]' : 'text-zinc-500 hover:text-[#141414]'
                  }`}
                >
                  <span className="relative inline-flex items-center justify-center px-3 py-0.5">
                    {isActive && (
                      <motion.span
                        layoutId="activeBottomTabPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#F5D76E]/80"
                        aria-hidden="true"
                      />
                    )}
                    <Icon className="relative z-10 h-[18px] w-[18px]" />
                  </span>
                  <span
                    className={`text-[10px] tracking-tight ${
                      isActive ? 'font-bold text-[#141414]' : 'font-medium'
                    }`}
                  >
                    {tab.label}
                  </span>
                </a>
              );
            })}
          </nav>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
