import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_SLIDES, Product, PRODUCTS } from '../data/catalog';

interface LookbookRunwayProps {
  onQuickView: (product: Product) => void;
}

export const LookbookRunway: React.FC<LookbookRunwayProps> = ({ onQuickView }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  // Vertical scroll smoothly glides the editorial runway horizontally
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-62%']);
  const progressBar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const handleOpenSlide = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) onQuickView(found);
  };

  return (
    <section
      id="lookbook"
      ref={targetRef}
      className="relative bg-[#F6EFF0] border-y border-[#45101E]/8"
    >
      {/* Desktop Sticky Horizontal Gallery */}
      <div className="hidden lg:block relative h-[310vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-14">
          <div className="mx-auto w-full max-w-[1400px] px-12 mb-9 flex items-end justify-between">
            <div>
              <p className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#A4545B]">
                Scroll Runway · 2026–27
              </p>
              <h2 className="mt-2 font-editorial text-5xl font-light text-[#45101E]">
                The Festive <span className="italic">Lookbook</span>
              </h2>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#742C39]">
                Keep scrolling to glide through looks
              </span>
              <div className="w-44 h-[1.5px] bg-[#45101E]/12 overflow-hidden">
                <motion.div
                  style={{ width: progressBar }}
                  className="h-full bg-[#45101E]"
                />
              </div>
            </div>
          </div>

          <motion.div
            style={{ x }}
            className="flex gap-8 pl-12 xl:pl-[calc((100vw-1304px)/2)] will-change-transform"
          >
            {LOOKBOOK_SLIDES.map((slide) => (
              <div
                key={slide.id}
                onClick={() => handleOpenSlide(slide.productId)}
                className="group relative shrink-0 w-[34vw] max-w-[460px] cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EFE4E6]">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#260710]/65 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                  <div className="absolute top-5 left-5 px-3 py-1.5 bg-[#FCF9F9]/88 backdrop-blur-sm text-[10px] font-brand tracking-[0.28em] text-[#45101E]">
                    {slide.code}
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#FCF9F9]">
                    <div>
                      <h3 className="font-editorial text-2xl font-light">
                        {slide.title}
                      </h3>
                      <p className="text-[12px] text-[#E4C5C9] mt-0.5">
                        {slide.subtitle}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4C5C9]/50 bg-[#260710]/40 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#FCF9F9] group-hover:text-[#45101E]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile Touch Carousel */}
      <div className="lg:hidden py-20 px-5 sm:px-8">
        <div className="mb-8">
          <p className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#A4545B]">
            2026–27 Edit
          </p>
          <h2 className="mt-2 font-editorial text-4xl font-light text-[#45101E]">
            The Festive <span className="italic">Lookbook</span>
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory -mx-5 px-5 sm:-mx-8 sm:px-8">
          {LOOKBOOK_SLIDES.map((slide) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => handleOpenSlide(slide.productId)}
              className="snap-start shrink-0 w-[76vw] max-w-[320px] text-left"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFE4E6]">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#260710]/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-[#FCF9F9]/90 px-2.5 py-1 text-[9px] font-brand tracking-[0.26em] text-[#45101E]">
                  {slide.code}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-[#FCF9F9]">
                  <p className="font-editorial text-xl">{slide.title}</p>
                  <p className="text-[11px] text-[#E4C5C9] mt-0.5">
                    {slide.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
