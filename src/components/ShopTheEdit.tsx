import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Product, PRODUCTS } from '../data/catalog';
import { formatINR } from '../lib/brand';

interface ShopTheEditProps {
  onQuickAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

const HOTSPOTS = [
  {
    id: 'pin-saree',
    label: '01',
    top: '62%',
    left: '58%',
    productId: 'madhurai-wine-soft-silk',
    note: 'Signature Soft Silk Drape',
  },
  {
    id: 'pin-blouse',
    label: '02',
    top: '39%',
    left: '44%',
    productId: 'noor-aari-bridal-blouse',
    note: 'Hand-Done Aari Blouse',
  },
  {
    id: 'pin-jhumka',
    label: '03',
    top: '21%',
    left: '51%',
    productId: 'devika-bridal-jhumka-set',
    note: 'Matte Rose-Gold Jhumkas',
  },
];

export const ShopTheEdit: React.FC<ShopTheEditProps> = ({
  onQuickAdd,
  onQuickView,
}) => {
  const [activeId, setActiveId] = useState(HOTSPOTS[0].id);
  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];
  const product = PRODUCTS.find((p) => p.id === activeSpot.productId)!;

  return (
    <section className="relative bg-[#FCF9F9] py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive Hotspot Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#F6EFF0] shadow-[0_28px_70px_rgba(69,16,30,0.12)]">
              <img
                src="/assets/hero-portrait.jpg"
                alt="Shop the complete Avanthi bridal look"
                className="h-full w-full object-cover object-top"
              />

              {HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    style={{ top: spot.top, left: spot.left }}
                    aria-label={`Inspect ${spot.note}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-brand tracking-wider transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#45101E] text-[#FCF9F9] scale-115 ring-4 ring-[#E4C5C9]/80'
                        : 'bg-[#FCF9F9]/92 text-[#45101E] hover:scale-110 ring-2 ring-[#D58184]/70'
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Companion Detail Card */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#A4545B]">
              Interactive Styling
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-light text-[#45101E]">
              Shop the <span className="italic">Complete Look</span>
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-[#45101E]/70 max-w-md font-light">
              Select a rose-gold pin on the portrait to inspect each piece in
              our signature Muhurtham pairing — curated to harmonize shade,
              embroidery, and drape.
            </p>

            {/* Quick switcher pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveId(spot.id)}
                  className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                    activeId === spot.id
                      ? 'border-[#45101E] bg-[#45101E] text-[#FCF9F9]'
                      : 'border-[#45101E]/20 text-[#45101E]/75 hover:border-[#A4545B]'
                  }`}
                >
                  {spot.label} · {spot.note}
                </button>
              ))}
            </div>

            {/* Highlighted Piece Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-col sm:flex-row gap-6 bg-[#F6EFF0] p-5 border border-[#45101E]/10"
              >
                <div
                  onClick={() => onQuickView(product)}
                  className="w-full sm:w-36 aspect-[3/4] shrink-0 overflow-hidden bg-[#EFE4E6] cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-between flex-1 py-1">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#A4545B]">
                      {activeSpot.note}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#260710]">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#45101E]/70">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#45101E]/10">
                    <span className="text-lg font-medium text-[#45101E]">
                      {formatINR(product.price)}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border border-[#45101E]/30 text-[#45101E] hover:border-[#45101E] transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] bg-[#45101E] text-[#FCF9F9] hover:bg-[#260710] transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
