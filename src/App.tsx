import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Check, MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AtelierStory } from './components/AtelierStory';
import { CollectionSection } from './components/CollectionSection';
import { LookbookRunway } from './components/LookbookRunway';
import { ShopTheEdit } from './components/ShopTheEdit';
import { AariStudioSection } from './components/AariStudioSection';
import { JournalAndFooter } from './components/JournalAndFooter';
import { ProductQuickView } from './components/ProductQuickView';
import {
  CartDrawer,
  CartItem,
  WishlistDrawer,
} from './components/CartDrawer';
import { BespokeModal } from './components/BespokeModal';
import { Product } from './data/catalog';
import { BRAND, buildWhatsAppUrl } from './lib/brand';

const MARQUEE_ITEMS = [
  'SOFT SILK SAREES',
  'HANDCRAFTED AARI BLOUSES',
  'PATTU & MUNGA COTTON',
  'DESIGNER KURTIS & CHUDIDHARS',
  'TEMPLE & MATTE JEWELLERY',
  'BRIDAL CLUTCHES',
  'PAN-INDIA DISPATCH',
];

const CART_KEY = 'avanthi_cart_v1';
const WISH_KEY = 'avanthi_wishlist_v1';

export function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [bespokeOpen, setBespokeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Silky inertial luxury scrolling via Lenis
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as unknown as { __afToast?: number }).__afToast);
    (window as unknown as { __afToast?: number }).__afToast = window.setTimeout(
      () => setToast(null),
      2600
    );
  };

  const handleAddToCart = (product: Product, shade: string, size: string) => {
    const key = `${product.id}__${shade}__${size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          shade,
          size,
          qty: 1,
        },
      ];
    });
    showToast(`Added ${product.name} to your bag`);
    setCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(
      product,
      product.shades[0]?.name ?? 'Signature',
      product.sizes[0] ?? 'Free Size'
    );
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved pieces' : 'Saved to your edit');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FCF9F9] text-[#260710]">
        <Navbar
          cartCount={cartCount}
          wishlistCount={wishlist.length}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenBespoke={() => setBespokeOpen(true)}
        />

        <main>
          <HeroSection onOpenBespoke={() => setBespokeOpen(true)} />

          {/* Deep Burgundy Marquee Ticker */}
          <div className="relative overflow-hidden bg-[#45101E] py-3.5 border-y border-[#D58184]/30">
            <div className="animate-marquee flex items-center gap-10">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-10 whitespace-nowrap"
                >
                  <span className="font-brand text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#F6EFF0]">
                    {item}
                  </span>
                  <span className="text-[#D58184] text-xs">✦</span>
                </div>
              ))}
            </div>
          </div>

          <AtelierStory />

          <CollectionSection
            wishlistIds={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
            onQuickAdd={handleQuickAdd}
          />

          <LookbookRunway onQuickView={(p) => setQuickViewProduct(p)} />

          <ShopTheEdit
            onQuickAdd={handleQuickAdd}
            onQuickView={(p) => setQuickViewProduct(p)}
          />

          <AariStudioSection onOpenBespoke={() => setBespokeOpen(true)} />

          <JournalAndFooter onOpenBespoke={() => setBespokeOpen(true)} />
        </main>

        {/* Subtle Floating WhatsApp Stylist Pill */}
        <a
          href={buildWhatsAppUrl(
            `Hi ${BRAND.name} ${BRAND.subName}! I'm browsing your website and would love styling assistance.`
          )}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#45101E] text-[#FCF9F9] pl-4 pr-4 sm:pr-5 py-3 shadow-[0_12px_35px_rgba(38,7,16,0.35)] border border-[#D58184]/45 transition-all duration-300 hover:bg-[#260710] hover:scale-105"
        >
          <MessageCircle className="h-4 w-4 text-[#E4C5C9]" />
          <span className="hidden sm:inline font-brand text-[10px] uppercase tracking-[0.22em]">
            WhatsApp Stylist
          </span>
        </a>

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] flex items-center gap-2.5 bg-[#260710] text-[#FCF9F9] px-5 py-3 text-[12px] tracking-wide shadow-2xl border border-[#D58184]/40"
            >
              <Check className="h-3.5 w-3.5 text-[#D58184]" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Modals & Drawers */}
        <ProductQuickView
          product={quickViewProduct}
          wished={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
          onClose={() => setQuickViewProduct(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <CartDrawer
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveCart}
          onClear={() => setCart([])}
        />

        <WishlistDrawer
          open={wishlistOpen}
          wishlistIds={wishlist}
          onClose={() => setWishlistOpen(false)}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        <BespokeModal open={bespokeOpen} onClose={() => setBespokeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
