import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ATELIER_CHAPTERS } from '../data/catalog';

export const AtelierStory: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) {
      setActiveIndex(0);
    } else if (latest < 0.67) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  const frameScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.0, 1.04, 1.0]);
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="relative bg-[#FCF9F9] atelier-grain"
    >
      {/* Desktop Sticky Scroll Story */}
      <div className="hidden lg:block relative h-[280vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-12 items-center gap-12 px-12">
            {/* Left Progress Rail + Narrative */}
            <div className="col-span-5 flex items-start gap-8">
              {/* Vertical rose-gold scroll line */}
              <div className="relative mt-2 h-64 w-[1.5px] shrink-0 bg-[#45101E]/12 overflow-hidden">
                <motion.div
                  style={{ height: lineHeight }}
                  className="w-full bg-gradient-to-b from-[#45101E] via-[#A4545B] to-[#D58184]"
                />
              </div>

              <div className="min-h-[290px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#A4545B]">
                      The House of Avanthi
                    </span>
                    <span className="text-[#D58184]">✦</span>
                    <span className="font-brand text-[10px] tracking-[0.25em] text-[#45101E]/60">
                      {ATELIER_CHAPTERS[activeIndex].number} / 03
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -18 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="font-brand text-[10px] uppercase tracking-[0.28em] text-[#D58184] mb-3">
                        {ATELIER_CHAPTERS[activeIndex].eyebrow}
                      </p>
                      <h2 className="font-editorial text-5xl xl:text-[3.5rem] font-light leading-[1.06] text-[#45101E]">
                        {ATELIER_CHAPTERS[activeIndex].title}
                      </h2>
                      <p className="mt-5 text-[15px] leading-[1.8] text-[#45101E]/75 font-light max-w-md">
                        {ATELIER_CHAPTERS[activeIndex].description}
                      </p>
                      <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-[#A4545B] border-t border-[#45101E]/10 pt-4 inline-block">
                        {ATELIER_CHAPTERS[activeIndex].detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Chapter indicator pills */}
                <div className="mt-10 flex items-center gap-3">
                  {ATELIER_CHAPTERS.map((chap, idx) => (
                    <span
                      key={chap.number}
                      className={`h-[2px] transition-all duration-500 ${
                        idx === activeIndex
                          ? 'w-12 bg-[#45101E]'
                          : 'w-5 bg-[#D58184]/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Crossfading Portrait Frame */}
            <div className="col-span-7 flex justify-end">
              <div className="relative w-full max-w-[580px] aspect-[3/4] overflow-hidden bg-[#F6EFF0] shadow-[0_32px_80px_rgba(69,16,30,0.12)]">
                {/* Delicate architectural corner frame */}
                <div className="pointer-events-none absolute inset-4 z-20 border border-[#FCF9F9]/35" />

                <AnimatePresence mode="wait">
                  <motion.img
                    key={ATELIER_CHAPTERS[activeIndex].image}
                    src={ATELIER_CHAPTERS[activeIndex].image}
                    alt={ATELIER_CHAPTERS[activeIndex].title}
                    style={{ scale: frameScale }}
                    initial={{ opacity: 0, scale: 1.09 }}
                    animate={{ opacity: 1, scale: 1.02 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>

                <div className="absolute bottom-7 left-7 z-20 bg-[#260710]/72 backdrop-blur-md px-5 py-3 border border-[#E4C5C9]/25">
                  <p className="font-brand text-[10px] uppercase tracking-[0.28em] text-[#E4C5C9]">
                    Chapter {ATELIER_CHAPTERS[activeIndex].number}
                  </p>
                  <p className="font-editorial text-lg text-[#FCF9F9] italic">
                    {ATELIER_CHAPTERS[activeIndex].eyebrow.toLowerCase()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Editorial Stack */}
      <div className="lg:hidden px-5 sm:px-8 py-20 space-y-16">
        <div className="text-center max-w-md mx-auto">
          <p className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#A4545B]">
            The House of Avanthi
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-light text-[#45101E]">
            Crafted in <span className="italic">three signatures</span>
          </h2>
        </div>

        <div className="space-y-14">
          {ATELIER_CHAPTERS.map((chap) => (
            <motion.article
              key={chap.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="overflow-hidden aspect-[3/4] bg-[#F6EFF0]">
                <img
                  src={chap.image}
                  alt={chap.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="font-brand text-[10px] uppercase tracking-[0.28em] text-[#D58184]">
                  {chap.number} — {chap.eyebrow}
                </p>
                <h3 className="mt-2 font-editorial text-3xl font-light text-[#45101E]">
                  {chap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#45101E]/75">
                  {chap.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
