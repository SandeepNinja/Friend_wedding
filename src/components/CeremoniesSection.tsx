import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarPlus, Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import {
  CEREMONIES,
  type CeremonyEvent,
  getDirectCalendarLink,
} from '../data/weddingData';
import { BotanicalCorner, GangesWaveMotif } from './RoyalOrnament';

type FilterId = 'all' | CeremonyEvent['id'];

function CeremonyImage({ event, isDark }: { event: CeremonyEvent; isDark: boolean }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full min-h-[280px] w-full flex-col items-center justify-center p-8 text-center ${
          isDark
            ? 'bg-gradient-to-br from-[#3A0E1B] to-[#140E0F] text-[#E6CE96]'
            : 'bg-gradient-to-br from-[#F7F1E5] to-[#EFE5D4] text-[#7D5E24]'
        }`}
      >
        <p className="font-[family-name:var(--font-serif)] text-2xl italic">{event.venueName}</p>
        <p className="mt-2 text-xs tracking-[0.16em] uppercase opacity-75">
          {event.dayName} · {event.dateDisplay}
        </p>
      </div>
    );
  }

  return (
    <div className="group relative h-full min-h-[300px] lg:min-h-full w-full overflow-hidden">
      <motion.img
        src={event.imageUrl}
        alt={event.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        animate={{ scale: [1, 1.055, 1], y: [0, -4, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className={`h-full w-full object-cover ${
          event.id === 'nikkah' || event.id === 'walima' ? 'object-top' : 'object-center'
        }`}
      />
      {/* Subtle animated ambient light aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-tr from-[#2B0A13]/30 via-transparent to-[#E2C482]/15'
            : 'bg-gradient-to-tr from-[#FAF8F4]/10 via-transparent to-[#F8E7BE]/20'
        }`}
      />
      {/* Subtle measured bottom scrim for editorial figure caption */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t ${
          isDark ? 'from-[#140C0E]/90 via-[#140C0E]/45' : 'from-[#1F1A15]/75 via-[#1F1A15]/30'
        } to-transparent`}
      />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#FAF8F4]">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#E9D29D]">
          {event.timeOfDay}
        </p>
        <p className="mt-0.5 font-[family-name:var(--font-serif)] text-lg sm:text-xl">
          {event.venueName}
        </p>
      </div>
    </div>
  );
}

export function CeremoniesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const allEventsCalendarLink = getDirectCalendarLink();

  const visibleCeremonies =
    activeFilter === 'all'
      ? CEREMONIES
      : CEREMONIES.filter((item) => item.id === activeFilter);

  const handleCopyAddress = async (event: CeremonyEvent) => {
    try {
      await navigator.clipboard.writeText(event.venueAddress);
      setCopiedId(event.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === event.id ? null : current));
      }, 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="ceremonies" className="relative px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#8C6A29] uppercase">
            Wedding Itinerary · 8 – 10 January 2027
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-medium text-[#221E1A]">
            The Three Ceremonies
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5C5348]">
            From a colourful evening Haldi to a sunlit daytime Nikkah sailing on the Ganges and a
            candlelit velvet-maroon Walima Sufi night in Kolkata.
          </p>
        </motion.div>

        {/* Dedicated Save the Date — Direct Native Calendar Redirect (No File Downloads) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="stationery-card mt-10 border border-[#B89246]/40 bg-[#FDFBF7] px-6 py-7 sm:px-10 sm:py-8"
        >
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:text-left text-center">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#8C6A29] uppercase">
                Save the Date · Direct Calendar App
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-medium text-[#221E1A]">
                Add Haldi, Nikkah &amp; Walima Together
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#5C5348]">
                Fri, 8 Jan (Haldi · 7:00 PM) · Sat, 9 Jan (Nikkah · 12:00 PM) · Sun, 10 Jan
                (Walima · 8:00 PM)
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <motion.a
                href={allEventsCalendarLink.href}
                target={allEventsCalendarLink.external ? '_blank' : undefined}
                rel={allEventsCalendarLink.external ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-sm bg-[#8C6A29] px-5 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#FAF8F4] transition-colors duration-200 hover:bg-[#70531D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A29]"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Add All 3 Events to Calendar</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Interactive Filter Tabs with Sliding Gold Active Indicator */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter wedding ceremonies"
            className="inline-flex flex-wrap items-center justify-center gap-1 border border-[#B89246]/30 bg-[#F4EFE6]/90 p-1"
          >
            {[
              { id: 'all' as const, label: 'All Ceremonies' },
              { id: 'haldi' as const, label: 'Haldi · Jan 8' },
              { id: 'nikkah' as const, label: 'Nikkah · Jan 9' },
              { id: 'walima' as const, label: 'Walima · Jan 10' },
            ].map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246] ${
                    isSelected ? 'text-[#FAF8F4]' : 'text-[#5C5348] hover:text-[#221E1A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="ceremonyTabIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#8C6A29]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ceremony Showcases */}
        <div className="mt-10 space-y-12 sm:space-y-16">
          <AnimatePresence mode="popLayout">
            {visibleCeremonies.map((event) => {
              const isWalima = event.id === 'walima';
              const isNikkah = event.id === 'nikkah';
              const isHaldi = event.id === 'haldi';

              const wrapperClass = isWalima
                ? 'stationery-card-dark border-[#C6A259]/35 bg-gradient-to-br from-[#2B0A13] via-[#1C0B10] to-[#120E0F] text-[#F5EFE6]'
                : isNikkah
                  ? 'stationery-card border-[#C6A259]/40 bg-gradient-to-br from-[#FDFBF8] via-[#FCF6F7] to-[#F5F9F4] text-[#221E1A]'
                  : 'stationery-card border-[#D39B38]/40 bg-gradient-to-br from-[#FFFDF7] via-[#FDF7EA] to-[#FCF2EE] text-[#221E1A]';

              const subtleBorder = isWalima ? 'border-[#DFC285]/20' : 'border-[#B89246]/25';
              const kickerColor = isWalima
                ? 'text-[#E3C685]'
                : isHaldi
                  ? 'text-[#A56212]'
                  : 'text-[#8C6A29]';
              const mutedText = isWalima ? 'text-[#D8CFC4]' : 'text-[#5C5348]';

              return (
                <motion.article
                  key={event.id}
                  layout
                  initial={{ opacity: 0, y: 28, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative overflow-hidden border ${wrapperClass}`}
                >
                  {/* Warm candlelight ambient aura strictly on Walima Sufi section */}
                  {isWalima && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 right-16 h-64 w-64 rounded-full bg-[#C6A259]/12 blur-3xl animate-candle-glow"
                    />
                  )}

                  {/* Decorative corner filigree matching light or dark stationery */}
                  <BotanicalCorner
                    position="top-right"
                    variant={isWalima ? 'dark-gold' : 'gold'}
                    className="pointer-events-none absolute top-0 right-0 h-32 w-32 sm:h-44 sm:w-44 opacity-55"
                  />

                  {/* Balanced 2-Column Split (items-stretch for equal visual height) */}
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    {/* Animated Faceless Bride & Groom Illustration */}
                    <div
                      className={`lg:col-span-5 ${
                        isNikkah ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <CeremonyImage event={event} isDark={isWalima} />
                    </div>

                    {/* Editorial Ceremony Details & Schedule */}
                    <div
                      className={`relative z-10 flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12 ${
                        isNikkah ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        {/* Clean Unboxed Metadata Header (Zero Pills) */}
                        <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.16em] uppercase ${kickerColor}`}>
                          <span>
                            {event.indexLabel}. {event.dayName}, {event.dateDisplay}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{event.timeSummary}</span>
                          {event.audienceNote && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{event.audienceNote}</span>
                            </>
                          )}
                        </div>

                        {/* Title & Subtitle */}
                        <h3
                          className={`mt-3 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-tight ${
                            isWalima ? 'gold-foil-text-light' : 'text-[#221E1A]'
                          }`}
                        >
                          {event.title}
                        </h3>
                        <p
                          className={`mt-1.5 font-[family-name:var(--font-serif)] text-lg sm:text-xl italic ${
                            isWalima ? 'text-[#E3C685]/90' : 'text-[#7D5E24]'
                          }`}
                        >
                          {event.subtitle}
                        </p>

                        <p
                          className={`mt-4 max-w-2xl text-sm sm:text-[15px] leading-relaxed ${mutedText} ${
                            isWalima ? 'tracking-[0.01em]' : ''
                          }`}
                        >
                          {event.themeDescription}
                        </p>

                        {/* Theme & Colour Palette Swatches */}
                        <div className={`mt-6 border-t ${subtleBorder} pt-5`}>
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p className={`text-[11px] font-medium tracking-[0.16em] uppercase ${kickerColor}`}>
                                Theme &amp; Attire
                              </p>
                              <p className={`mt-1 text-sm ${isWalima ? 'text-[#F3ECE2]' : 'text-[#2B241C]'}`}>
                                {event.dressCode}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0" aria-label="Event colour palette">
                              {event.palette.map((swatch, idx) => (
                                <motion.div
                                  key={swatch.name}
                                  title={swatch.name}
                                  initial={{ opacity: 0, scale: 0.5 }}
                                  whileInView={{ opacity: 1, scale: 1 }}
                                  whileHover={{ scale: 1.25 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                                  className="flex flex-col items-center gap-1"
                                >
                                  <span
                                    className={`h-5 w-5 rounded-full border ${
                                      isWalima ? 'border-[#DFC285]/45' : 'border-[#221E1A]/15'
                                    }`}
                                    style={{ backgroundColor: swatch.hex }}
                                  />
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Chronological Order of Events with Staggered Reveal */}
                        <div className={`mt-6 border-t ${subtleBorder} pt-5`}>
                          <p className={`mb-3.5 text-[11px] font-medium tracking-[0.16em] uppercase ${kickerColor}`}>
                            Order of Events
                          </p>
                          <dl className={`divide-y ${isWalima ? 'divide-[#DFC285]/15' : 'divide-[#B89246]/18'}`}>
                            {event.schedule.map((item, idx) => (
                              <motion.div
                                key={`${event.id}-${item.time}-${item.label}`}
                                initial={{ opacity: 0, x: -12 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: idx * 0.08 }}
                                className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:gap-6"
                              >
                                <dt
                                  className={`w-28 shrink-0 text-sm font-semibold tabular-nums ${
                                    isWalima ? 'text-[#E5C98B]' : 'text-[#8C6A29]'
                                  }`}
                                >
                                  {item.time}
                                </dt>
                                <dd className="flex-1 text-sm">
                                  <span className={`font-medium ${isWalima ? 'text-[#FAF6F0]' : 'text-[#221E1A]'}`}>
                                    {item.label}
                                  </span>
                                  {item.note && (
                                    <span className={`ml-2 text-xs ${mutedText}`}>
                                      — {item.note}
                                    </span>
                                  )}
                                </dd>
                              </motion.div>
                            ))}
                          </dl>
                        </div>
                      </div>

                      {/* Venue Block & Direct One-Click Calendar + Map Actions */}
                      <div className={`mt-7 border-t ${subtleBorder} pt-6`}>
                        <div className="flex items-start gap-2.5">
                          <MapPin
                            className={`mt-0.5 h-4 w-4 shrink-0 ${kickerColor}`}
                            aria-hidden="true"
                          />
                          <div>
                            <p className={`font-[family-name:var(--font-serif)] text-xl font-medium ${isWalima ? 'text-[#FAF6F0]' : 'text-[#221E1A]'}`}>
                              {event.venueName}
                            </p>
                            <p className={`mt-0.5 text-sm leading-relaxed ${mutedText}`}>
                              {event.venueAddress}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-2.5">
                          {/* Direct 1-click Calendar App Redirect (iOS Apple Calendar / Android & Web Google Calendar — No File Download) */}
                          {(() => {
                            const calendarLink = getDirectCalendarLink(event);
                            return (
                              <motion.a
                                href={calendarLink.href}
                                target={calendarLink.external ? '_blank' : undefined}
                                rel={calendarLink.external ? 'noopener noreferrer' : undefined}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A259] ${
                                  isWalima
                                    ? 'bg-[#C9A659] text-[#1A0D10] hover:bg-[#DEC07A]'
                                    : 'bg-[#8C6A29] text-[#FAF8F4] hover:bg-[#70531D]'
                                }`}
                              >
                                <CalendarPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Add to Calendar</span>
                              </motion.a>
                            );
                          })()}

                          {/* Direct Google Maps Directions */}
                          <motion.a
                            href={event.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A259] ${
                              isWalima
                                ? 'border-[#DFC285]/45 text-[#EFE6D8] hover:border-[#DFC285] hover:bg-[#DFC285]/12'
                                : 'border-[#B89246]/50 text-[#4F463C] hover:border-[#8C6A29] hover:text-[#221E1A]'
                            }`}
                          >
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Google Maps</span>
                          </motion.a>

                          {/* Copy Address */}
                          <motion.button
                            type="button"
                            onClick={() => handleCopyAddress(event)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A259] ${
                              isWalima
                                ? 'border-[#DFC285]/45 text-[#EFE6D8] hover:border-[#DFC285] hover:bg-[#DFC285]/12'
                                : 'border-[#B89246]/50 text-[#4F463C] hover:border-[#8C6A29] hover:text-[#221E1A]'
                            }`}
                          >
                            {copiedId === event.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Address Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Copy Address</span>
                              </>
                            )}
                          </motion.button>
                        </div>

                        {isNikkah && <GangesWaveMotif className="mt-6 opacity-85" />}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
