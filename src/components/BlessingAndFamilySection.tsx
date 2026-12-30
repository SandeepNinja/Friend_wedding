import { motion } from 'motion/react';
import { WEDDING_INFO } from '../data/weddingData';
import { ArchDivider } from './RoyalOrnament';

export function BlessingAndFamilySection() {
  return (
    <section id="family" className="relative px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Sacred Verse — Surah Ar-Rum (30:21) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-3xl py-10 sm:py-12 text-center"
        >
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#B89246]/45 to-transparent"
          />

          <p className="mt-8 text-xs font-medium tracking-[0.22em] text-[#8C6A29] uppercase">
            Sacred Blessing
          </p>
          <motion.p
            lang="ar"
            dir="rtl"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-5 font-[family-name:var(--font-arabic)] text-2xl sm:text-3xl leading-[2] text-[#2B241C]"
          >
            {WEDDING_INFO.quranVerseArabic}
          </motion.p>
          <motion.blockquote
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="mt-5 font-[family-name:var(--font-serif)] text-xl sm:text-2xl italic leading-relaxed text-[#4F463C]"
          >
            &ldquo;{WEDDING_INFO.quranVerseEnglish}&rdquo;
          </motion.blockquote>
          <p className="mt-4 mb-8 text-xs font-medium tracking-[0.18em] text-[#7A6F62] uppercase">
            {WEDDING_INFO.quranCitation}
          </p>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#B89246]/45 to-transparent"
          />
        </motion.div>

        {/* Couple & Family Introduction */}
        <div className="mt-16 sm:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#8C6A29] uppercase">
              Two Families United in Grace
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-medium text-[#221E1A]">
              The Bride &amp; The Groom
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {/* Bride Card */}
            <motion.article
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="stationery-card foil-sheen flex flex-col justify-between border border-[#B89246]/35 bg-[#FDFBF7] p-8 sm:p-10 text-center transition-colors duration-300 hover:border-[#B89246]/65"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C6A29] uppercase">
                  The Bride · {WEDDING_INFO.bride.role}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-serif)] text-4xl sm:text-[2.85rem] font-semibold leading-[1.3] gold-foil-text">
                  {WEDDING_INFO.bride.name}
                </h3>
                <ArchDivider className="my-6" />
                <p className="font-[family-name:var(--font-serif)] text-base italic text-[#6E6356]">
                  {WEDDING_INFO.bride.parentsLabel}
                </p>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#221E1A]">
                  {WEDDING_INFO.bride.parents}
                </p>
              </div>
              <p className="mt-6 border-t border-[#B89246]/20 pt-5 text-sm leading-relaxed text-[#5C5348]">
                {WEDDING_INFO.bride.address}
              </p>
            </motion.article>

            {/* Groom Card */}
            <motion.article
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="stationery-card foil-sheen flex flex-col justify-between border border-[#B89246]/35 bg-[#FDFBF7] p-8 sm:p-10 text-center transition-colors duration-300 hover:border-[#B89246]/65"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C6A29] uppercase">
                  The Groom · {WEDDING_INFO.groom.role}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-serif)] text-4xl sm:text-[2.85rem] font-semibold leading-[1.3] gold-foil-text">
                  {WEDDING_INFO.groom.name}
                </h3>
                <ArchDivider className="my-6" />
                <p className="font-[family-name:var(--font-serif)] text-base italic text-[#6E6356]">
                  {WEDDING_INFO.groom.parentsLabel}
                </p>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#221E1A]">
                  {WEDDING_INFO.groom.parents}
                </p>
              </div>
              <p className="mt-6 border-t border-[#B89246]/20 pt-5 text-sm leading-relaxed text-[#5C5348]">
                {WEDDING_INFO.groom.address}
              </p>
            </motion.article>
          </div>

          {/* Hosts & In Loving Remembrance Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="mt-8 grid grid-cols-1 divide-y divide-[#B89246]/25 border border-[#B89246]/30 bg-[#F6F1E8]/85 md:grid-cols-2 md:divide-x md:divide-y-0"
          >
            <div className="px-8 py-7 text-center">
              <p className="text-xs font-medium tracking-[0.2em] text-[#8C6A29] uppercase">
                Hosted With Warmth By
              </p>
              <p className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#221E1A]">
                {WEDDING_INFO.hosts}
              </p>
            </div>
            <div className="px-8 py-7 text-center">
              <p className="text-xs font-medium tracking-[0.2em] text-[#8C6A29] uppercase">
                In Loving Remembrance Of
              </p>
              <p className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#221E1A]">
                {WEDDING_INFO.inRemembrance}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
