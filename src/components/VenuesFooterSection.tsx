import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { CEREMONIES, WEDDING_INFO } from '../data/weddingData';
import { ArchDivider, MonogramAS } from './RoyalOrnament';

export function VenuesFooterSection() {
  const [copiedVenue, setCopiedVenue] = useState<string | null>(null);

  const handleCopy = async (id: string, address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedVenue(id);
      window.setTimeout(() => {
        setCopiedVenue((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      {/* Kolkata Venues Directory */}
      <section id="venues" className="relative px-4 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#8C6A29] uppercase">
              Directions &amp; Locations · Kolkata
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-medium text-[#221E1A]">
              Wedding Venues Guide
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {CEREMONIES.map((event, idx) => (
              <motion.div
                key={`venue-${event.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="stationery-card flex flex-col justify-between border border-[#B89246]/30 bg-[#FDFBF7] p-7 transition-colors duration-300 hover:border-[#B89246]/65"
              >
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#8C6A29] uppercase">
                    {event.dayName}, {event.dateDisplay}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#221E1A]">
                    {event.title}
                  </h3>
                  <div className="mt-4 flex items-start gap-2 text-sm text-[#4F463C]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B89246]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#221E1A]">{event.venueName}</p>
                      <p className="mt-1 leading-relaxed text-[#5C5348]">{event.venueAddress}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#B89246]/20 pt-5">
                  <motion.a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#8C6A29] px-3.5 py-2 text-xs font-medium text-[#FAF8F4] transition-colors hover:bg-[#70531D] whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Google Maps</span>
                  </motion.a>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleCopy(event.id, event.venueAddress)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#B89246]/45 px-3.5 py-2 text-xs font-medium text-[#4F463C] transition-colors hover:border-[#8C6A29] hover:text-[#221E1A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedVenue === event.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Dua & Royal Monogram Footer */}
      <footer className="border-t border-[#B89246]/25 bg-[#F4EFE6]/85 px-4 py-14 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <MonogramAS size="xl" />
          </motion.div>
          <p className="mt-3 font-[family-name:var(--font-serif)] text-xl italic text-[#4F463C]">
            Your presence and heartfelt prayers are the most cherished blessings as Shifa &amp;
            Aftabul begin their journey together.
          </p>
          <ArchDivider className="my-6" />
          <p className="text-xs tracking-[0.18em] text-[#6E6356] uppercase">
            With Warm Regards · {WEDDING_INFO.hosts} · {WEDDING_INFO.celebrationSpan} ·{' '}
            {WEDDING_INFO.city}
          </p>
        </motion.div>
      </footer>
    </>
  );
}
