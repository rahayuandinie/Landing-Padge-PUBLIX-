import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Calendar, Check, Image as ImageIcon, Lightbulb, Sparkles, Wand2 } from 'lucide-react';
import { PHONE_SCREENSHOTS, PhoneScreenshotConfig } from '../config/screenshots';
import {
  EASE_OUT_EXPO,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
  TiltCard,
} from './MotionPrimitives';

const BuiltInScreenPlaceholder: React.FC<{ item: PhoneScreenshotConfig }> = ({ item }) => {
  if (item.id === 'idea-pop') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#FCFCFA] p-4 text-left">
        <div>
          <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3">
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">PUBLIX!</p>
              <h4 className="text-sm font-bold text-[#141414]">IDEA POP</h4>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5D76E] text-[#141414]">
              <Lightbulb className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-3">
              <p className="text-[10px] font-medium text-zinc-500">Tema Kampanye</p>
              <p className="mt-0.5 text-xs font-semibold text-[#141414]">Open Recruitment Panitia BEM</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#F2B8C6]/35 p-2.5">
                <p className="text-[9px] font-medium text-zinc-600">Audiens</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#141414]">Maba &amp; Mahasiswa</p>
              </div>
              <div className="rounded-xl bg-[#9BCBF0]/35 p-2.5">
                <p className="text-[9px] font-medium text-zinc-600">Platform</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#141414]">IG Reels &amp; Feed</p>
              </div>
            </div>
            <div className="rounded-2xl border border-dashed border-[#CFAE8D] bg-[#F5D76E]/20 p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#141414]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>3 Rekomendasi Konsep</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-zinc-700">
                1. POV Hari Pertama Jadi Panitia — Reels 15 detik
              </p>
              <p className="mt-1 text-[11px] leading-snug text-zinc-700">
                2. Carousel 5 Alasan Wajib Ikut Kepanitiaan
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-3 py-2 text-center">
          <p className="text-[10px] font-medium text-zinc-500">
            Slot Screenshot · {item.placeholderFileHint}
          </p>
        </div>
      </div>
    );
  }

  if (item.id === 'magic-studio') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#FCFCFA] p-4 text-left">
        <div>
          <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3">
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">PUBLIX!</p>
              <h4 className="text-sm font-bold text-[#141414]">MAGIC STUDIO</h4>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F2B8C6] text-[#141414]">
              <Wand2 className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-3 flex items-center gap-1 rounded-xl bg-zinc-100 p-1 text-[10px] font-semibold">
            <span className="flex-1 rounded-lg bg-white py-1 text-center text-[#141414] shadow-xs">Feed</span>
            <span className="flex-1 py-1 text-center text-zinc-500">Story</span>
            <span className="flex-1 py-1 text-center text-zinc-500">Reels</span>
            <span className="flex-1 py-1 text-center text-zinc-500">TikTok</span>
          </div>

          <div className="mt-3 rounded-2xl border border-zinc-200/80 bg-white p-2.5 shadow-xs">
            <div className="flex items-center gap-2 pb-2">
              <div className="h-5 w-5 rounded-full bg-[#F2B8C6]" />
              <span className="text-[11px] font-bold text-[#141414]">humas.kampus</span>
            </div>
            <div className="flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-[#F2B8C6]/45 via-[#F5D76E]/35 to-[#9BCBF0]/45">
              <div className="text-center">
                <ImageIcon className="mx-auto h-5 w-5 text-[#141414]/70" />
                <p className="mt-1 text-[10px] font-semibold text-[#141414]">Live Preview Visual</p>
              </div>
            </div>
            <p className="mt-2.5 text-[10.5px] leading-relaxed text-zinc-700">
              <span className="font-bold text-[#141414]">humas.kampus</span> Siap jadi bagian dari festival tahunan paling seru? Cek linimasa pendaftaran di slide berikut!
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-3 py-2 text-center">
          <p className="text-[10px] font-medium text-zinc-500">
            Slot Screenshot · {item.placeholderFileHint}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-[#FCFCFA] p-4 text-left">
      <div>
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3">
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">PUBLIX!</p>
            <h4 className="text-sm font-bold text-[#141414]">POST &amp; PLAN</h4>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#9BCBF0] text-[#141414]">
            <Calendar className="h-4 w-4" />
          </span>
        </div>

        <div className="mt-3 rounded-2xl border border-zinc-200/80 bg-white p-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#141414]">
            <span>Oktober 2026</span>
            <span className="text-[10px] font-medium text-zinc-500">5 Konten</span>
          </div>
          <div className="mt-2.5 grid grid-cols-7 gap-1 text-center text-[10px] tabular-nums">
            {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((day, idx) => (
              <span key={idx} className="font-semibold text-zinc-400">
                {day}
              </span>
            ))}
            {[12, 13, 14, 15, 16, 17, 18].map((date) => {
              const highlight =
                date === 14
                  ? 'bg-[#F5D76E] text-[#141414] font-bold'
                  : date === 16
                    ? 'bg-[#9BCBF0] text-[#141414] font-bold'
                    : date === 18
                      ? 'bg-[#A7B77B] text-[#141414] font-bold'
                      : 'text-zinc-600';
              return (
                <span key={date} className={`rounded-lg py-1 ${highlight}`}>
                  {date}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-2.5 space-y-2">
          {[
            { title: 'Teaser Guest Star', status: 'Scheduled', bg: 'bg-[#9BCBF0]/35' },
            { title: 'Countdown H-3 Event', status: 'Approved', bg: 'bg-[#A7B77B]/35' },
            { title: 'Recap Pra-Event', status: 'In Review', bg: 'bg-[#F5D76E]/40' },
          ].map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between rounded-xl border border-zinc-200/70 bg-white px-2.5 py-2"
            >
              <span className="truncate pr-2 text-[11px] font-semibold text-[#141414]">{row.title}</span>
              <span className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[9.5px] font-bold text-[#141414] ${row.bg}`}>
                <Check className="h-2.5 w-2.5" />
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-3 py-2 text-center">
        <p className="text-[10px] font-medium text-zinc-500">
          Slot Screenshot · {item.placeholderFileHint}
        </p>
      </div>
    </div>
  );
};

const PhoneFrame: React.FC<{ item: PhoneScreenshotConfig; isActive: boolean }> = ({
  item,
  isActive,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showCustomImage = Boolean(item.imageSrc) && !imageFailed;

  return (
    <TiltCard
      variants={STAGGER_ITEM_VARIANTS}
      maxTilt={4.5}
      className="flex w-[262px] shrink-0 snap-center flex-col items-center"
    >
      {/* Phone Outer Shell */}
      <div
        className={`relative w-full rounded-[40px] border-[7px] border-[#141414] bg-[#141414] transition-all duration-300 active:scale-[0.99] ${
          isActive
            ? 'shadow-[0_22px_50px_rgba(20,20,20,0.16)]'
            : 'opacity-90 shadow-[0_14px_34px_rgba(20,20,20,0.09)]'
        }`}
      >
        {/* Top Notch / Dynamic Island */}
        <div
          className="absolute top-2.5 left-1/2 z-20 h-4 w-18 -translate-x-1/2 rounded-full bg-[#141414]"
          aria-hidden="true"
        />

        {/* Phone Screen Viewport */}
        <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[32px] bg-[#FCFCFA]">
          {/* Minimal Status Bar */}
          <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold text-[#141414]">
            <span className="tabular-nums">09:41</span>
            <span className="h-1.5 w-6 rounded-full bg-zinc-300" aria-hidden="true" />
          </div>

          <div className="h-[calc(100%-24px)] w-full">
            {showCustomImage ? (
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <BuiltInScreenPlaceholder item={item} />
            )}
          </div>
        </div>
      </div>

      {/* Screen Label Underneath */}
      <div className="mt-4 text-center">
        <div className="inline-flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: item.accentColor }}
            aria-hidden="true"
          />
          <h3 className="text-sm font-bold tracking-tight text-[#141414]">{item.title}</h3>
        </div>
        <p className="mt-0.5 text-xs text-zinc-600">{item.subtitle}</p>
      </div>
    </TiltCard>
  );
};

export const PhoneMockupsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const scrollToSlide = (index: number) => {
    setActiveIndex(index);
    const container = carouselRef.current;
    if (!container) return;
    const target = container.children[index] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const handleScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closest = 0;
    let minDistance = Infinity;
    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const childCenter = el.offsetLeft + el.offsetWidth / 2;
      const distance = Math.abs(center - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closest = idx;
      }
    });
    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  return (
    <section id="tampilan" className="scroll-mt-14 py-10">
      <div className="px-4">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <p className="text-[11px] font-bold tracking-[0.18em] text-zinc-500 uppercase">
            Intip Tampilan Aplikasi
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#141414] [text-wrap:balance]">
            Semua ruang kerja kreatif di genggaman
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Dari cari ide mendadak sebelum rapat sampai ngecek status konten yang siap tayang.
          </p>
        </motion.div>

        {/* Glassmorphism Segmented App Screen Selector with Smooth Layout Pill */}
        <div
          className="mt-5 grid grid-cols-3 gap-1 rounded-2xl border border-white/70 bg-zinc-200/60 p-1 backdrop-blur-md"
          role="tablist"
          aria-label="Pilih layar aplikasi"
        >
          {PHONE_SCREENSHOTS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => scrollToSlide(idx)}
                className={`relative min-h-[40px] rounded-xl px-2 py-2 text-[11px] font-bold tracking-tight transition-colors whitespace-nowrap ${
                  isActive ? 'text-[#141414]' : 'text-zinc-600 hover:text-[#141414]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeScreenTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-white/95 shadow-xs"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Swipeable Mobile Carousel with Stagger Entrance */}
      <motion.div
        ref={carouselRef}
        onScroll={handleScroll}
        variants={STAGGER_CONTAINER_VARIANTS}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-10 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PHONE_SCREENSHOTS.map((item, idx) => (
          <PhoneFrame key={item.id} item={item} isActive={idx === activeIndex} />
        ))}
      </motion.div>
    </section>
  );
};
