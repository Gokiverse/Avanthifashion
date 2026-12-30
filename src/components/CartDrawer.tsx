import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { Product, PRODUCTS } from '../data/catalog';
import { BRAND, buildWhatsAppUrl, formatINR } from '../lib/brand';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  shade: string;
  size: string;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [note, setNote] = useState('');
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, BRAND.freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / BRAND.freeShippingThreshold) * 100);

  const checkoutMessage = () => {
    const lines = items.map(
      (i) =>
        `• ${i.name} (${i.shade}, ${i.size}) × ${i.qty} = ${formatINR(i.price * i.qty)}`
    );
    const noteLine = note.trim() ? `\nNote: ${note.trim()}` : '';
    return `Hi Avanthi Fashions! I would like to place an order:\n\n${lines.join('\n')}\n\nSubtotal: ${formatINR(subtotal)}${remaining === 0 ? ' (Free Pan-India Shipping)' : ''}${noteLine}\n\nPlease share payment & dispatch details.`;
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[75] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#260710]/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FCF9F9] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#45101E]/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#45101E]" strokeWidth={1.6} />
                <h3 className="font-brand text-[12px] uppercase tracking-[0.26em] text-[#45101E]">
                  Your Bag ({items.reduce((s, i) => s + i.qty, 0)})
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="p-1 text-[#45101E] hover:text-[#A4545B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F6EFF0] border-b border-[#45101E]/8">
                <p className="text-[11px] text-[#45101E]">
                  {remaining === 0 ? (
                    <span className="font-medium text-[#742C39]">
                      Complimentary Pan-India Shipping unlocked.
                    </span>
                  ) : (
                    <>
                      Add <strong className="font-medium">{formatINR(remaining)}</strong>{' '}
                      more for complimentary Pan-India shipping.
                    </>
                  )}
                </p>
                <div className="mt-2 h-[2px] w-full bg-[#45101E]/12 overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-[#45101E] to-[#D58184]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag
                    className="h-10 w-10 text-[#D58184]/70 mb-4"
                    strokeWidth={1.2}
                  />
                  <p className="font-editorial text-2xl text-[#45101E]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 text-xs text-[#45101E]/60 max-w-[220px]">
                    Explore our curated soft silk sarees, Aari blouses, and
                    festive edits.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 bg-[#45101E] text-[#FCF9F9] px-6 py-3 text-[10px] uppercase tracking-[0.22em] cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 pb-5 border-b border-[#45101E]/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-20 object-cover object-top bg-[#F6EFF0] shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between gap-2">
                          <h4 className="font-editorial text-lg leading-tight text-[#260710]">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemove(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#45101E]/40 hover:text-[#45101E] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#A4545B] mt-0.5">
                          {item.shade} · {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3">
                        <div className="inline-flex items-center border border-[#45101E]/20">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-1.5 text-[#45101E] hover:bg-[#F6EFF0] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-3 text-xs font-medium text-[#45101E]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-1.5 text-[#45101E] hover:bg-[#F6EFF0] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-[#45101E]">
                          {formatINR(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {items.length > 0 && (
                <div>
                  <label
                    htmlFor="gift-note"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#742C39] mb-2"
                  >
                    Order / Gift Note (Optional)
                  </label>
                  <textarea
                    id="gift-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Blouse measurements, fall & pico request, or gift message..."
                    className="w-full border border-[#45101E]/18 bg-[#F6EFF0]/50 p-3 text-xs text-[#260710] placeholder:text-[#45101E]/40 focus:outline-none focus:border-[#45101E]"
                  />
                </div>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="border-t border-[#45101E]/12 px-6 py-5 bg-[#FCF9F9] space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#742C39]">
                    Subtotal
                  </span>
                  <span className="font-editorial text-2xl font-medium text-[#260710]">
                    {formatINR(subtotal)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppUrl(checkoutMessage())}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#45101E] text-[#FCF9F9] py-4 text-[11px] font-medium uppercase tracking-[0.24em] hover:bg-[#260710] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#E4C5C9]" />
                  Order via WhatsApp
                </a>

                <button
                  type="button"
                  onClick={onClear}
                  className="w-full text-[10px] uppercase tracking-[0.22em] text-[#45101E]/50 hover:text-[#45101E] py-1 cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  wishlistIds,
  onClose,
  onToggleWishlist,
  onQuickView,
}) => {
  const saved = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[75] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#260710]/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FCF9F9] shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#45101E]/10">
              <div className="flex items-center gap-2.5">
                <Heart className="h-4 w-4 text-[#D58184]" fill="#D58184" />
                <h3 className="font-brand text-[12px] uppercase tracking-[0.26em] text-[#45101E]">
                  Saved Pieces ({saved.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="p-1 text-[#45101E] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {saved.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Heart className="h-10 w-10 text-[#D58184]/60 mb-3" strokeWidth={1.2} />
                  <p className="font-editorial text-2xl text-[#45101E]">
                    No saved pieces yet
                  </p>
                  <p className="mt-2 text-xs text-[#45101E]/60 max-w-[210px]">
                    Tap the heart on any saree, blouse, or jewellery piece to
                    curate your personal edit.
                  </p>
                </div>
              ) : (
                saved.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-5 border-b border-[#45101E]/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      onClick={() => {
                        onClose();
                        onQuickView(item);
                      }}
                      className="h-24 w-20 object-cover object-top cursor-pointer"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#A4545B]">
                          {item.category}
                        </p>
                        <h4 className="font-editorial text-lg text-[#260710]">
                          {item.name}
                        </h4>
                        <p className="text-sm text-[#45101E] mt-0.5">
                          {formatINR(item.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onQuickView(item);
                          }}
                          className="text-[10px] uppercase tracking-[0.2em] text-[#45101E] underline underline-offset-4 cursor-pointer"
                        >
                          Select Options
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(item.id)}
                          className="text-[10px] uppercase tracking-[0.2em] text-[#A4545B] hover:text-[#45101E] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
