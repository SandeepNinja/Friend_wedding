import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Printer, Share2 } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import {
  ArchDivider,
  BotanicalCorner,
  GangesWaveMotif,
  MonogramAS,
  MughalArchCrest,
} from './RoyalOrnament';

type CardKey = 'cover' | 'haldi' | 'nikkah' | 'walima';

const CARD_TABS: { id: CardKey; label: string; caption: string }[] = [
  {
    id: 'cover',
    label: 'Cover Monogram',
    caption: 'Pearl-ivory cotton stationery with embossed Mughal arch & A & S foil crest',
  },
  {
    id: 'haldi',
    label: 'Haldi Card',
    caption: 'Friday, 8th January 2027 · Heera Banquet, Ripon Street (Bride’s Side)',
  },
  {
    id: 'nikkah',
    label: 'Nikkah Card',
    caption: 'Saturday, 9th January 2027 · The Ganges Cruise, Outram Ghat, Kolkata',
  },
  {
    id: 'walima',
    label: 'Walima Card',
    caption: 'Sunday, 10th January 2027 · Ojas Banquets, Topsia · Maroon & Black Sufi Night',
  },
];

const SHARE_INVITE_TEXT = `Bismillahir Rahmanir Rahim

Mr. & Mrs. Md. Aman Azam cordially invite you to the wedding celebrations of their beloved daughter
Shifa Azam (D/o Md. Aman & Shabana Azam)
with
Aftabul Haque (S/o Sk. Mukhtarul & Rabia Haque)
In loving remembrance of Late Mr. & Mrs. Farooque Azam.

• Haldi (Bride's Side Only): Friday, 8th January 2027 · 7:00 PM Onwards · Heera Banquet, Ripon Street, Kolkata - 700016 (Theme: Playful & Colourful)
• Nikkah (Daytime Cruise): Saturday, 9th January 2027 · Baraat 12:00 PM | Departure 1:00 PM | Nikkah 2:00 PM | Lunch 3:00 PM | Rukhsati 5:00 PM · The Ganges Cruise, Outram Ghat, Ferry Terminal, Strand Road, Kolkata - 700021 (Theme: Ivory, Baby Pink & Light Green Pastels)
• Walima Reception & Sufi Night: Sunday, 10th January 2027 · Reception 8:00 PM | Dinner 9:00 PM | Sufi Night 10:30 PM · Ojas Banquets, 3rd Floor, Haute Street Building, 86A JBS Haldane Avenue, Topsia, Kolkata - 700046 (Theme: Maroon & Black Sufi Evening)`;

export function KeepsakeCardsSection() {
  const [selectedCard, setSelectedCard] = useState<CardKey>('cover');
  const [sharedCopied, setSharedCopied] = useState(false);

  const activeMeta = CARD_TABS.find((t) => t.id === selectedCard) ?? CARD_TABS[0];

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_INVITE_TEXT);
      setSharedCopied(true);
      window.setTimeout(() => setSharedCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="keepsake-cards"
      className="relative border-y border-[#B89246]/20 bg-[#F4EFE6]/70 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Controls & Card Suite Selector */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#8C6A29] uppercase">
              Digital Stationery Suite
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-medium text-[#221E1A]">
              Keepsake Invitation Cards
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5C5348]">
              Inspect each embossed card in the wedding stationery suite — from the pearl-ivory
              Mughal cover crest to the Ganges Nikkah card and candlelit Sufi Walima invitation.
            </p>

            {/* Suite Selector List */}
            <div className="mt-8 divide-y divide-[#B89246]/25 border-y border-[#B89246]/25">
              {CARD_TABS.map((tab, idx) => {
                const isActive = selectedCard === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => setSelectedCard(tab.id)}
                    className={`flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246] ${
                      isActive ? 'text-[#221E1A]' : 'text-[#6E6356] hover:text-[#221E1A]'
                    }`}
                  >
                    <div>
                      <span className="mr-3 font-[family-name:var(--font-serif)] text-sm tabular-nums text-[#8C6A29]">
                        0{idx + 1}.
                      </span>
                      <span className="font-[family-name:var(--font-serif)] text-xl font-medium">
                        {tab.label}
                      </span>
                      <p className="mt-1 pl-7 text-xs leading-relaxed text-[#6E6356]">
                        {tab.caption}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium tracking-wider uppercase shrink-0 ${
                        isActive ? 'text-[#8C6A29]' : 'text-transparent'
                      }`}
                    >
                      Viewing
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Utility Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCopyInvite}
                className="inline-flex items-center gap-2 rounded-sm bg-[#8C6A29] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F4] transition-colors duration-200 hover:bg-[#70531D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A29]"
              >
                {sharedCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Invitation Text Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Copy Invite for WhatsApp</span>
                  </>
                )}
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-sm border border-[#B89246]/50 bg-[#FAF8F4] px-5 py-2.5 text-xs font-medium tracking-wide text-[#4F463C] transition-colors duration-200 hover:border-[#8C6A29] hover:text-[#221E1A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A29]"
              >
                <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Print Invitation</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right 3:4 Tactile Embossed Stationery Preview with 3D Card Turn */}
          <div className="flex flex-col items-center lg:col-span-7 [perspective:1200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCard}
                initial={{ opacity: 0, rotateY: -14, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
                exit={{ opacity: 0, rotateY: 14, scale: 0.94, y: -12 }}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[460px]"
              >
                {selectedCard === 'cover' && (
                  <div className="stationery-card foil-sheen relative aspect-[3/4] overflow-hidden border border-[#C6A259]/45 bg-[#FDFBF7] p-8 sm:p-10 flex flex-col items-center justify-between text-center">
                    <div className="pointer-events-none absolute inset-3 border border-[#C6A259]/35" />
                    <BotanicalCorner
                      position="top-right"
                      className="absolute top-1 right-1 h-36 w-36 opacity-90"
                    />
                    <BotanicalCorner
                      position="bottom-left"
                      className="absolute bottom-1 left-1 h-36 w-36 opacity-90"
                    />

                    <p
                      lang="ar"
                      dir="rtl"
                      className="relative z-10 mt-2 font-[family-name:var(--font-arabic)] text-xl text-[#8C6A29]"
                    >
                      {WEDDING_INFO.bismillahArabic}
                    </p>

                    <div className="relative z-10 my-auto">
                      <MughalArchCrest monogram="A & S" size="md" animate={false} />
                      <h3 className="mt-4 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold leading-[1.3] gold-foil-text">
                        Shifa &amp; Aftabul
                      </h3>
                      <p className="mt-1.5 text-xs tracking-[0.22em] text-[#6E6356] uppercase">
                        Wedding Celebrations
                      </p>
                    </div>

                    <div className="relative z-10 pb-2 text-xs tracking-[0.18em] text-[#7D5E24] uppercase">
                      8 – 10 January 2027 · Kolkata
                    </div>
                  </div>
                )}

                {selectedCard === 'haldi' && (
                  <div className="stationery-card foil-sheen relative aspect-[3/4] overflow-hidden border border-[#D49A3A]/50 bg-gradient-to-b from-[#FFFDF7] via-[#FDF5E4] to-[#FBEFE8] p-8 sm:p-10 flex flex-col items-center justify-between text-center">
                    <div className="pointer-events-none absolute inset-3 border border-[#D49A3A]/35" />
                    <BotanicalCorner
                      position="top-right"
                      className="absolute top-1 right-1 h-32 w-32 opacity-80"
                    />
                    <BotanicalCorner
                      position="bottom-left"
                      className="absolute bottom-1 left-1 h-32 w-32 opacity-80"
                    />

                    <div className="relative z-10 pt-2">
                      <p className="text-[11px] font-medium tracking-[0.24em] text-[#A56212] uppercase">
                        Haldi Celebration · Bride&rsquo;s Side
                      </p>
                      <div className="mt-2">
                        <MonogramAS size="sm" />
                      </div>
                    </div>

                    <div className="relative z-10 my-auto px-2">
                      <p className="font-[family-name:var(--font-serif)] text-base italic text-[#5C5348]">
                        Mr. &amp; Mrs. Md. Aman Azam warmly invite you to the joyful Haldi of
                      </p>
                      <h3 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold leading-[1.3] gold-foil-text">
                        Shifa Azam
                      </h3>
                      <ArchDivider className="my-5" />
                      <p className="font-[family-name:var(--font-serif)] text-xl font-semibold text-[#221E1A]">
                        Friday, 8th January 2027
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#A56212]">7:00 PM Onwards</p>
                      <p className="mt-4 text-xs leading-relaxed text-[#5C5348]">
                        Venue: Heera Banquet, Ripon Street
                        <br />
                        Kolkata - 700016
                      </p>
                    </div>

                    <p className="relative z-10 pb-2 text-[11px] tracking-[0.16em] text-[#8C6A29] uppercase">
                      Theme · Playful &amp; Colourful
                    </p>
                  </div>
                )}

                {selectedCard === 'nikkah' && (
                  <div className="stationery-card foil-sheen relative aspect-[3/4] overflow-hidden border border-[#C6A259]/50 bg-gradient-to-b from-[#FDFBF8] via-[#FCF6F7] to-[#F4F8F3] p-7 sm:p-9 flex flex-col items-center justify-between text-center">
                    <div className="pointer-events-none absolute inset-3 border border-[#C6A259]/35" />
                    <BotanicalCorner
                      position="top-right"
                      className="absolute top-1 right-1 h-28 w-28 opacity-80"
                    />
                    <BotanicalCorner
                      position="bottom-left"
                      className="absolute bottom-1 left-1 h-28 w-28 opacity-80"
                    />

                    <div className="relative z-10 pt-1">
                      <MughalArchCrest monogram="A & S" size="sm" animate={false} />
                      <p className="mt-2 text-xs font-semibold tracking-[0.28em] text-[#8C6A29] uppercase">
                        Nikkah
                      </p>
                    </div>

                    <div className="relative z-10 my-auto px-2">
                      <p className="font-[family-name:var(--font-serif)] text-sm sm:text-base italic leading-relaxed text-[#4F463C]">
                        Mr. &amp; Mrs. Md. Aman Azam request your gracious presence for the Nikkah
                        Celebration of their beloved daughter
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold leading-[1.28] gold-foil-text">
                        Shifa Azam
                      </h3>
                      <p className="font-[family-name:var(--font-serif)] text-sm italic text-[#8C6A29]">
                        with
                      </p>
                      <p className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold leading-[1.28] gold-foil-text">
                        Aftabul Haque
                      </p>

                      <p className="mt-3 font-[family-name:var(--font-serif)] text-lg font-semibold text-[#221E1A]">
                        Saturday, 9th January 2027
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#5C5348] tabular-nums">
                        Baraat 12:00 PM · Departure 1:00 PM · Nikkah 2:00 PM · Lunch 3:00 PM ·
                        Rukhsati 5:00 PM
                      </p>
                      <p className="mt-2.5 text-xs font-medium text-[#3C352E]">
                        The Ganges Cruise, Outram Ghat, Kolkata - 700021
                      </p>
                    </div>

                    <GangesWaveMotif className="relative z-10 max-w-[260px]" />
                  </div>
                )}

                {selectedCard === 'walima' && (
                  <div className="stationery-card-dark foil-sheen relative aspect-[3/4] overflow-hidden border border-[#DFC285]/45 bg-gradient-to-b from-[#2E0B15] via-[#1B090E] to-[#110D0E] p-8 sm:p-10 flex flex-col items-center justify-between text-center text-[#F5EFE6]">
                    <div className="pointer-events-none absolute inset-3 border border-[#DFC285]/35" />
                    <div className="pointer-events-none absolute inset-4 border border-[#DFC285]/18" />
                    <BotanicalCorner
                      position="top-right"
                      variant="dark-gold"
                      className="absolute top-1 right-1 h-32 w-32 opacity-80"
                    />
                    <BotanicalCorner
                      position="bottom-left"
                      variant="dark-gold"
                      className="absolute bottom-1 left-1 h-32 w-32 opacity-80"
                    />

                    <div className="relative z-10 pt-1">
                      <MughalArchCrest monogram="A & S" size="sm" dark animate={false} />
                      <p className="mt-2 text-xs font-semibold tracking-[0.26em] text-[#E5C98B] uppercase">
                        Walima Reception
                      </p>
                    </div>

                    <div className="relative z-10 my-auto px-2">
                      <h3 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold leading-[1.28] gold-foil-text-light">
                        Aftabul Haque
                      </h3>
                      <p className="font-[family-name:var(--font-serif)] text-sm italic text-[#DFC285]">
                        &amp;
                      </p>
                      <p className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold leading-[1.28] gold-foil-text-light">
                        Shifa Azam
                      </p>
                      <ArchDivider dark className="my-4" />
                      <p className="font-[family-name:var(--font-serif)] text-lg font-medium text-[#FAF6F0]">
                        Sunday, 10th January 2027
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#E5C98B] tabular-nums">
                        Reception: 8:00 PM · Dinner: 9:00 PM · Sufi Night: 10:30 PM
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#D8CFC4]">
                        Ojas Banquets, 3rd Floor, Haute Street Building
                        <br />
                        86A, JBS Haldane Avenue, Topsia, Kolkata - 700046
                      </p>
                    </div>

                    <p className="relative z-10 pb-2 text-[11px] tracking-[0.18em] text-[#DFC285]/85 uppercase">
                      Maroon &amp; Black · Candlelit Sufi Night
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <p className="mt-4 text-center font-[family-name:var(--font-serif)] text-sm italic text-[#6E6356]">
              {activeMeta.label} — {activeMeta.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
