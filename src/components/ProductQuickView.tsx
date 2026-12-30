import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, MessageCircle, ShoppingBag, Truck, X } from 'lucide-react';
import { Product } from '../data/catalog';
import { buildWhatsAppUrl, formatINR } from '../lib/brand';

interface ProductQuickViewProps {
  product: Product | null;
  wished: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, shade: string, size: string) => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  wished,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [selectedShade, setSelectedShade] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedShade(product.shades[0]?.name ?? '');
      setSelectedSize(product.sizes[0] ?? '');
      setActiveImg(0);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const images = product ? [product.image, product.secondaryImage] : [];

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#260710]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid w-full max-w-4xl grid-cols-1 md:grid-cols-12 bg-[#FCF9F9] shadow-2xl overflow-hidden max-h-[92vh]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#FCF9F9]/90 text-[#45101E] hover:bg-[#45101E] hover:text-[#FCF9F9] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Images */}
            <div className="md:col-span-6 bg-[#F6EFF0] relative flex flex-col">
              <div className="relative flex-1 min-h-[280px] max-h-[420px] md:max-h-none overflow-hidden">
                <img
                  src={images[activeImg]}
                  alt={product.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex gap-2 p-3 bg-[#F6EFF0] border-t border-[#45101E]/8">
                {images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImg(idx)}
                    className={`h-16 w-14 overflow-hidden border-2 transition-colors cursor-pointer ${
                      activeImg === idx
                        ? 'border-[#45101E]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Details */}
            <div className="md:col-span-6 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between">
              <div>
                <p className="font-brand text-[10px] uppercase tracking-[0.28em] text-[#A4545B]">
                  {product.category}
                </p>
                <h3 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-light text-[#260710]">
                  {product.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-xl font-medium text-[#45101E]">
                    {formatINR(product.price)}
                  </span>
                  {product.compareAt && (
                    <span className="text-sm text-[#45101E]/40 line-through">
                      {formatINR(product.compareAt)}
                    </span>
                  )}
                  <span className="text-[11px] text-[#742C39]">Incl. taxes</span>
                </div>

                <p className="mt-4 text-[13px] leading-relaxed text-[#45101E]/75 font-light">
                  {product.description}
                </p>

                {/* Shade Picker */}
                <div className="mt-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#45101E] mb-2.5">
                    Shade:{' '}
                    <span className="text-[#A4545B]">{selectedShade}</span>
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {product.shades.map((shade) => (
                      <button
                        key={shade.name}
                        type="button"
                        onClick={() => setSelectedShade(shade.name)}
                        title={shade.name}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all cursor-pointer ${
                          selectedShade === shade.name
                            ? 'border-[#45101E] ring-2 ring-[#D58184]/60 ring-offset-2'
                            : 'border-[#45101E]/20'
                        }`}
                        style={{ backgroundColor: shade.hex }}
                      >
                        {selectedShade === shade.name && (
                          <Check className="h-3.5 w-3.5 text-[#FCF9F9] drop-shadow" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size / Finish Picker */}
                <div className="mt-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#45101E] mb-2.5">
                    Size / Finish
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-3.5 py-2 text-[11px] border transition-colors cursor-pointer ${
                          selectedSize === size
                            ? 'border-[#45101E] bg-[#45101E] text-[#FCF9F9]'
                            : 'border-[#45101E]/20 text-[#45101E] hover:border-[#A4545B]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fabric & Dispatch */}
                <div className="mt-6 space-y-2.5 border-t border-[#45101E]/10 pt-4 text-[12px] text-[#45101E]/75">
                  <p>
                    <strong className="text-[#45101E] font-medium">Fabric:</strong>{' '}
                    {product.fabric}
                  </p>
                  <p>
                    <strong className="text-[#45101E] font-medium">Care:</strong>{' '}
                    {product.care}
                  </p>
                  <p className="flex items-center gap-2 text-[#742C39] pt-1">
                    <Truck className="h-4 w-4 text-[#A4545B]" />
                    {product.dispatch}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-2.5">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, selectedShade, selectedSize);
                      onClose();
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#45101E] text-[#FCF9F9] py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] hover:bg-[#260710] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className="flex w-12 items-center justify-center border border-[#45101E]/25 text-[#45101E] hover:border-[#45101E] transition-colors cursor-pointer"
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={wished ? '#D58184' : 'none'}
                      color={wished ? '#D58184' : 'currentColor'}
                    />
                  </button>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hi Avanthi Fashions! I would like to order:\n• ${product.name}\n• Shade: ${selectedShade}\n• Option: ${selectedSize}\n• Price: ${formatINR(product.price)}\nPlease confirm availability.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#45101E]/30 text-[#45101E] py-3 text-[10px] font-medium uppercase tracking-[0.22em] hover:bg-[#F6EFF0] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#A4545B]" />
                  Instant Order on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
