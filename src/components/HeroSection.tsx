import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, CalendarPlus } from 'lucide-react';
import { CEREMONIES, WEDDING_INFO, getDirectCalendarLink } from '../data/weddingData';
import { ArchDivider, BotanicalCorner, MughalArchCrest } from './RoyalOrnament';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getCountdown(): CountdownState {
  const target = new Date(WEDDING_INFO.nikkahTargetIso).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function HeroSection() {
  const [countdown, setCountdown] = useState<CountdownState>(() => getCountdown());
  const nikkahArtwork = CEREMONIES.find((c) => c.id === 'nikkah')?.imageUrl ?? CEREMONIES[0].imageUrl;
  const allEventsCalendarLink = getDirectCalendarLink();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="invitation"
      className="relative overflow-hidden px-4 pt-5 pb-14 sm:px-8 sm:pt-8 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Pearl-Ivory Embossed Royal Cover Frame — Cleanly Visible Front Page */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="stationery-card foil-sheen relative overflow-hidden border border-[#B89246]/35 bg-[#FDFBF7]/96 px-6 py-8 sm:px-12 sm:py-11 lg:px-16 lg:py-12"
        >
          {/* Inner double-line champagne gold foil border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#C6A259]/30"
          />

          {/* Fine-line gold & silver botanical rose corner engravings */}
          <BotanicalCorner
            position="top-right"
            className="absolute top-1 right-1 h-28 w-28 sm:h-40 sm:w-40 opacity-85"
          />
          <BotanicalCorner
            position="bottom-left"
            className="absolute bottom-1 left-1 h-28 w-28 sm:h-40 sm:w-40 opacity-85"
          />

          <div className="relative z-10">
            {/* Top Centered Bismillah Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <p
                lang="ar"
                dir="rtl"
                className="font-[family-name:var(--font-arabic)] text-xl sm:text-2xl leading-relaxed text-[#7D5E24]"
              >
                {WEDDING_INFO.bismillahArabic}
              </p>
              <p className="mt-1 text-xs tracking-[0.14em] text-[#6E6356]">
                {WEDDING_INFO.bismillahEnglish}
              </p>
            </motion.div>

            {/* Clear 2-Column Front Page Hero Split (Crest & Uncropped Names + Animated Bride & Groom Artwork) */}
            <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Crystal-Clear A & S Crest + Uncropped Couple Names */}
              <div className="flex flex-col items-center text-center lg:col-span-7">
                {/* Bold & Clear A & S Mughal Crest */}
                <MughalArchCrest monogram={WEDDING_INFO.monogram} size="md" />

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.2 }}
                  className="mt-5 max-w-lg font-[family-name:var(--font-serif)] text-base sm:text-lg italic leading-relaxed text-[#4F463C]"
                >
                  {WEDDING_INFO.hosts} cordially invite you to the wedding celebrations of
                </motion.p>

                {/* Uncropped Couple Names — generous vertical breathing room so S and A never clip */}
                <div className="mt-3 flex flex-col items-center overflow-visible">
                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.3] tracking-wide gold-foil-text"
                  >
                    {WEDDING_INFO.bride.name}
                  </motion.h1>

                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="my-0.5 font-[family-name:var(--font-serif)] text-xl sm:text-2xl italic text-[#9A7835]"
                  >
                    &amp;
                  </motion.span>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.3] tracking-wide gold-foil-text"
                  >
                    {WEDDING_INFO.groom.name}
                  </motion.p>
                </div>

                {/* Clear Unboxed Dates & Venue City */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.55 }}
                  className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tracking-[0.14em] text-[#5C5348]"
                >
                  <span>{WEDDING_INFO.celebrationSpan}</span>
                  <span aria-hidden="true" className="text-[#C6A259]">
                    ·
                  </span>
                  <span>{WEDDING_INFO.city}</span>
                  <span aria-hidden="true" className="text-[#C6A259]">
                    ·
                  </span>
                  <span>Haldi · Nikkah · Walima</span>
                </motion.div>

                {/* Primary Actions: Direct Zero-Download Save the Date + View Ceremonies */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.65 }}
                  className="mt-6 flex flex-wrap items-center justify-center gap-3"
                >
                  <motion.a
                    href={allEventsCalendarLink.href}
                    target={allEventsCalendarLink.external ? '_blank' : undefined}
                    rel={allEventsCalendarLink.external ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#8C6A29] px-6 py-3 text-sm font-medium tracking-wide text-[#FAF8F4] shadow-sm transition-colors duration-200 hover:bg-[#70531D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6A29]"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Save the Date (All 3 Events)</span>
                  </motion.a>

                  <motion.a
                    href="#ceremonies"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#B89246]/55 bg-[#FAF8F4] px-6 py-3 text-sm font-medium tracking-wide text-[#6B501E] transition-colors duration-200 hover:border-[#8C6A29] hover:bg-[#F4EFE6] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6A29]"
                  >
                    <span>View Ceremonies</span>
                    <motion.span
                      animate={{ y: [0, 3, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex"
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </motion.a>
                </motion.div>
              </div>

              {/* Right Column: Animated Faceless Royal Bride & Groom Artwork in Arched Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
              >
                <div className="relative overflow-hidden rounded-t-[180px] border-2 border-[#C6A259]/50 bg-[#F7F1E6] p-2.5 shadow-[0_18px_40px_-20px_rgba(120,90,34,0.3)]">
                  <div className="relative aspect-[4/4.5] overflow-hidden rounded-t-[170px] border border-[#C6A259]/35">
                    <motion.img
                      src={nikkahArtwork}
                      alt="Animated faceless royal illustration of the bride and groom standing hand in hand under a pastel floral Mughal arch on the Ganges River"
                      referrerPolicy="no-referrer"
                      animate={{ scale: [1, 1.06, 1], y: [0, -5, 0] }}
                      transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-full w-full object-cover"
                    />
                    {/* Soft golden shimmer overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B2014]/65 via-transparent to-[#F8EBD0]/10"
                    />
                    {/* Crisp A & S Crest Caption over Bottom Scrim */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-center text-[#FAF8F4]">
                      <p className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-[0.22em] text-[#F5E3B3]">
                        A &amp; S
                      </p>
                      <p className="mt-0.5 text-[11px] tracking-[0.18em] uppercase text-[#FAF8F4]/90">
                        Shifa Azam &amp; Aftabul Haque
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <ArchDivider className="my-7 w-full" />

            {/* Full-Width 4-Column Live Countdown Strip Below the Hero Split */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.65 }}
              className="mx-auto w-full max-w-3xl text-center"
              aria-label="Countdown to Nikkah on Saturday, 9th January 2027"
            >
              <p className="mb-3.5 text-xs font-medium tracking-[0.2em] text-[#7D5E24] uppercase">
                Countdown to the Nikkah · Saturday, 9th January 2027
              </p>

              {countdown.isPast ? (
                <p className="font-[family-name:var(--font-serif)] text-2xl italic text-[#7D5E24]">
                  The wedding celebrations have begun — Mubarak to Shifa &amp; Aftabul
                </p>
              ) : (
                <div className="grid grid-cols-4 divide-x divide-[#B89246]/25 border-y border-[#B89246]/25 py-4">
                  {[
                    { value: String(countdown.days), label: 'Days' },
                    { value: pad(countdown.hours), label: 'Hours' },
                    { value: pad(countdown.minutes), label: 'Minutes' },
                    { value: pad(countdown.seconds), label: 'Seconds' },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col items-center px-2">
                      <div className="relative h-9 sm:h-11 overflow-hidden flex items-center justify-center">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={`${item.label}-${item.value}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                            className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tabular-nums leading-none text-[#221E1A]"
                          >
                            {item.value}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      <span className="mt-1.5 text-[11px] sm:text-xs tracking-[0.16em] text-[#6E6356] uppercase">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
