import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onOpenBespoke: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBespoke }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Cinematic scroll-linked depth & parallax zoom
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#260710] flex items-end lg:items-center"
    >
      {/* Full-bleed campaign photograph with scroll parallax */}
      <motion.div
        style={{ scale: imgScale, y: imgY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/assets/hero-couture.jpg"
          alt="Avanthi Fashions Burgundy Soft Silk Saree Campaign"
          className="h-full w-full object-cover object-[76%_20%] sm:object-[72%_18%] lg:object-center"
        />
        {/* Sculpted wine-to-translucent editorial scrim keeping left typography razor crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#260710]/85 via-[#260710]/45 to-[#260710]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#260710]/78 via-transparent to-[#260710]/30" />
      </motion.div>

      {/* Architectural vertical rose-gold hairline accent */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        className="hidden lg:block absolute left-[52px] top-[18%] bottom-[18%] w-[1px] origin-top bg-gradient-to-b from-transparent via-[#E4C5C9]/45 to-transparent"
      />

      {/* Editorial Hero Typography */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-20 pb-20 pt-32 lg:py-0"
      >
        <div className="max-w-xl xl:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-[1px] w-10 bg-[#D58184]" />
            <span className="inline-flex items-center gap-2 font-brand text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#E4C5C9]">
              <Sparkles className="h-3 w-3 text-[#D58184]" strokeWidth={1.6} />
              Signature Boutique · Chennai
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            className="font-editorial text-[3.4rem] sm:text-[4.8rem] lg:text-[6rem] xl:text-[6.6rem] font-light leading-[0.94] tracking-[-0.015em] text-[#FCF9F9]"
          >
            Woven in{' '}
            <span className="italic font-normal text-rosegold-light">
              Silk,
            </span>
            <br />
            Tailored for{' '}
            <span className="italic font-normal text-[#E4C5C9]">Grace.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
            className="mt-6 max-w-md text-[14px] sm:text-[15px] leading-[1.75] text-[#F6EFF0]/85 font-light"
          >
            Curated soft silk &amp; pattu sarees, bespoke hand-embroidered Aari
            blouses, festive kurtis, and bridal adornments crafted by{' '}
            <span className="text-[#FCF9F9] font-normal">Avanthi Fashions</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#collections"
              className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#FCF9F9] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#45101E] transition-all duration-300 hover:bg-[#E4C5C9]"
            >
              <span>Explore Collections</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenBespoke}
              className="inline-flex items-center gap-2 border border-[#E4C5C9]/55 bg-[#260710]/30 backdrop-blur-sm px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#FCF9F9] transition-all duration-300 hover:border-[#D58184] hover:bg-[#45101E]/75 cursor-pointer"
            >
              <span>Custom Aari Order</span>
            </button>
          </motion.div>

          {/* Subtle craft credentials strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.62 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[#E4C5C9]/20 pt-5 text-[10px] uppercase tracking-[0.26em] text-[#E4C5C9]/80"
          >
            <span>Soft Silk &amp; Pattu</span>
            <span className="h-1 w-1 rounded-full bg-[#D58184]" />
            <span>Hand-Embroidered Aari</span>
            <span className="h-1 w-1 rounded-full bg-[#D58184]" />
            <span>Pan-India Dispatch</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator thread */}
      <motion.a
        href="#atelier"
        style={{ opacity: scrollHintOpacity }}
        className="hidden sm:flex absolute bottom-7 right-10 z-20 flex-col items-center gap-2 text-[#E4C5C9]/80 hover:text-[#FCF9F9] transition-colors"
      >
        <span className="text-[9px] uppercase tracking-[0.34em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.3} />
        </motion.div>
      </motion.a>
    </section>
  );
};
