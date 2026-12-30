import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface AariStudioSectionProps {
  onOpenBespoke: () => void;
}

const STEPS = [
  {
    step: '01',
    title: 'Share Your Saree',
    desc: 'Send us a photo of your saree on WhatsApp or visit our Chennai boutique.',
  },
  {
    step: '02',
    title: 'Motif & Palette Proof',
    desc: 'We sketch sleeve & neckline embroidery matched to your zari and jewellery.',
  },
  {
    step: '03',
    title: 'Hand-Worked & Fitted',
    desc: 'Tailored to your exact measurements with trial-ready finishing & pan-India delivery.',
  },
];

export const AariStudioSection: React.FC<AariStudioSectionProps> = ({
  onOpenBespoke,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const yCard = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section
      id="aari-studio"
      ref={ref}
      className="relative overflow-hidden bg-[#260710] text-[#FCF9F9] py-28 sm:py-36"
    >
      {/* Subtle radial rose-gold glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-[#A4545B]/18 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[480px] w-[480px] rounded-full bg-[#742C39]/25 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <Sparkles className="h-3.5 w-3.5 text-[#D58184]" strokeWidth={1.6} />
              <span className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#E4C5C9]">
                Bespoke Aari Atelier
              </span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.04]">
              Hand-embroidered for{' '}
              <span className="italic text-rosegold-light">your exact story</span>
            </h2>

            <p className="mt-6 text-[15px] leading-[1.8] text-[#F6EFF0]/75 max-w-lg font-light">
              From bridal zardosi maggam masterpieces to minimalist pearl
              necklines for soft silks, our Aari studio designs every blouse
              exclusively around your drape, jewellery, and celebration.
            </p>

            {/* 3-Step Craft Process */}
            <div className="mt-10 divide-y divide-[#E4C5C9]/15 border-y border-[#E4C5C9]/15">
              {STEPS.map((item) => (
                <div key={item.step} className="flex gap-6 py-5 items-start">
                  <span className="font-editorial text-2xl italic text-[#D58184] shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-brand text-[11px] uppercase tracking-[0.24em] text-[#FCF9F9]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#E4C5C9]/75 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBespoke}
                className="group inline-flex items-center gap-3 bg-[#FCF9F9] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#45101E] hover:bg-[#E4C5C9] transition-colors cursor-pointer"
              >
                <span>Request Custom Design</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#E4C5C9]/70">
                Typical turnaround · 7–14 days
              </span>
            </div>
          </motion.div>

          {/* Right Layered Parallax Visuals */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[500px]">
              <motion.div
                style={{ y: yImage }}
                className="aspect-[3/4] overflow-hidden border border-[#E4C5C9]/20 shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
              >
                <img
                  src="/assets/aari-detail.jpg"
                  alt="Close-up hand-embroidered Aari bridal blouse"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <motion.div
                style={{ y: yCard }}
                className="hidden sm:block absolute -bottom-10 -left-12 w-52 aspect-[3/4] overflow-hidden border-4 border-[#260710] shadow-2xl"
              >
                <img
                  src="/assets/burgundy-zari-detail.jpg"
                  alt="Rose-gold zari border and tassels"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <div className="absolute -top-5 -right-5 bg-[#45101E] border border-[#D58184]/45 px-5 py-3 shadow-xl">
                <p className="font-editorial text-2xl italic text-[#E4C5C9]">
                  100%
                </p>
                <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-[#FCF9F9]/85">
                  Hand-Worked Aari
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
