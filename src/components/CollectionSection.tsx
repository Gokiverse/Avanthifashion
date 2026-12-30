import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Heart, Plus } from 'lucide-react';
import {
  CATEGORIES,
  Product,
  ProductCategory,
  PRODUCTS,
} from '../data/catalog';
import { formatINR } from '../lib/brand';

interface CollectionSectionProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc';

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}) => {
  const [category, setCategory] = useState<ProductCategory>('All');
  const [sort, setSort] = useState<SortKey>('featured');

  const filteredProducts = useMemo(() => {
    const list =
      category === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === category);

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [category, sort]);

  return (
    <section id="collections" className="relative bg-[#FCF9F9] py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#45101E]/12"
        >
          <div>
            <p className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#A4545B]">
              Curated Storefront
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-6xl font-light text-[#45101E]">
              Signature <span className="italic">Collections</span>
            </h2>
          </div>

          <p className="max-w-sm text-[14px] leading-relaxed text-[#45101E]/70 font-light">
            Handpicked sarees, made-to-measure Aari blouses, festive kurtis, and
            bridal adornments ready to ship across India.
          </p>
        </motion.div>

        {/* Filter Tabs + Sort */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-6 overflow-x-auto pb-2 sm:pb-0">
            {CATEGORIES.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`relative shrink-0 pb-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    active
                      ? 'text-[#45101E]'
                      : 'text-[#45101E]/48 hover:text-[#742C39]'
                  }`}
                >
                  {tab}
                  {active && (
                    <motion.span
                      layoutId="categoryUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#45101E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label
              htmlFor="sort-select"
              className="text-[10px] uppercase tracking-[0.22em] text-[#742C39]"
            >
              Sort
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-transparent border-b border-[#45101E]/25 py-1 pr-2 text-[12px] text-[#45101E] focus:outline-none focus:border-[#45101E] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => {
              const wished = wishlistIds.includes(product.id);
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(index * 0.045, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col"
                >
                  {/* Editorial Tall Image Frame */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#F6EFF0]">
                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={() => onQuickView(product)}
                      className="h-full w-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-105 cursor-pointer"
                    />
                    <img
                      src={product.secondaryImage}
                      alt={`${product.name} detail`}
                      onClick={() => onQuickView(product)}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
                    />

                    {/* Subtle editorial badge */}
                    {product.badge && (
                      <span className="absolute top-3.5 left-3.5 bg-[#FCF9F9]/92 backdrop-blur-sm px-2.5 py-1 text-[9px] font-brand uppercase tracking-[0.24em] text-[#45101E]">
                        {product.badge}
                      </span>
                    )}

                    {/* Wishlist button */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                      className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FCF9F9]/88 backdrop-blur-sm text-[#45101E] transition-all duration-300 hover:bg-[#45101E] hover:text-[#FCF9F9] cursor-pointer"
                    >
                      <Heart
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        fill={wished ? '#D58184' : 'none'}
                        color={wished ? '#D58184' : 'currentColor'}
                      />
                    </button>

                    {/* Hover action tray */}
                    <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 lg:opacity-0 lg:translate-y-2 transition-all duration-300 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-[#45101E]/94 backdrop-blur-sm text-[#FCF9F9] py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] hover:bg-[#260710] transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`Quick view ${product.name}`}
                        className="flex h-[35px] w-10 items-center justify-center bg-[#FCF9F9]/95 text-[#45101E] hover:bg-[#E4C5C9] transition-colors cursor-pointer"
                      >
                        <Eye className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                  {/* Product Meta */}
                  <div className="pt-4 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#A4545B]">
                        {product.category}
                      </p>
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="mt-1 text-left font-editorial text-[22px] leading-snug text-[#260710] hover:text-[#742C39] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className="text-[12px] text-[#45101E]/60 mt-0.5 line-clamp-1">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-[#45101E]/8">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[14px] font-medium text-[#45101E]">
                          {formatINR(product.price)}
                        </span>
                        {product.compareAt && (
                          <span className="text-[12px] text-[#45101E]/40 line-through">
                            {formatINR(product.compareAt)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {product.shades.map((shade) => (
                          <span
                            key={shade.name}
                            title={shade.name}
                            style={{ backgroundColor: shade.hex }}
                            className="h-3 w-3 rounded-full ring-1 ring-[#45101E]/18"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
