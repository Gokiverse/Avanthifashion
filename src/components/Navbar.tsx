import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../lib/brand';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenBespoke: () => void;
}

const NAV_LINKS = [
  { label: 'Atelier', href: '#atelier' },
  { label: 'Collections', href: '#collections' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Aari Studio', href: '#aari-studio' },
  { label: 'Boutique', href: '#boutique' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenBespoke,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FCF9F9]/90 backdrop-blur-md border-b border-[#45101E]/10 py-3 shadow-[0_8px_30px_rgba(69,16,30,0.05)]'
            : 'bg-gradient-to-b from-[#260710]/55 via-[#260710]/18 to-transparent py-5'
        }`}
      >
        {/* Ultra-thin metallic rose-gold scroll progress thread */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#45101E] via-[#D58184] to-[#E4C5C9]"
        />

        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Mobile Menu + Brand Mark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden p-1.5 transition-colors ${
                scrolled ? 'text-[#45101E]' : 'text-[#FCF9F9]'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>

            <a
              href="#top"
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <img
                src={scrolled ? '/assets/logo-mark.png' : '/assets/logo-mark-light.png'}
                alt="Avanthi Fashions Monogram"
                className="h-8 w-auto transition-transform duration-500 group-hover:scale-105"
              />
              <div className="flex flex-col leading-none">
                <span
                  className={`font-brand text-[13px] sm:text-[15px] font-medium tracking-[0.34em] transition-colors ${
                    scrolled ? 'text-[#45101E]' : 'text-[#FCF9F9]'
                  }`}
                >
                  {BRAND.name}
                </span>
                <span
                  className={`font-brand text-[8px] sm:text-[9px] tracking-[0.42em] mt-1 transition-colors ${
                    scrolled ? 'text-[#A4545B]' : 'text-[#E4C5C9]'
                  }`}
                >
                  {BRAND.subName}
                </span>
              </div>
            </a>
          </div>

          {/* Center: Editorial Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[11px] font-medium uppercase tracking-[0.22em] transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled
                    ? 'text-[#45101E]/85 hover:text-[#45101E] after:bg-[#D58184]'
                    : 'text-[#FCF9F9]/90 hover:text-[#FCF9F9] after:bg-[#E4C5C9]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onOpenBespoke}
              className={`hidden md:inline-flex items-center text-[10px] font-medium uppercase tracking-[0.22em] px-4 py-2 border transition-all duration-300 cursor-pointer ${
                scrolled
                  ? 'border-[#45101E]/30 text-[#45101E] hover:bg-[#45101E] hover:text-[#FCF9F9]'
                  : 'border-[#E4C5C9]/60 text-[#FCF9F9] hover:bg-[#FCF9F9] hover:text-[#45101E]'
              }`}
            >
              Custom Aari
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className={`relative p-1.5 transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#45101E] hover:text-[#A4545B]'
                  : 'text-[#FCF9F9] hover:text-[#E4C5C9]'
              }`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D58184] px-1 text-[9px] font-semibold text-[#260710]">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping Bag"
              className={`relative flex items-center gap-2 p-1.5 transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#45101E] hover:text-[#A4545B]'
                  : 'text-[#FCF9F9] hover:text-[#E4C5C9]'
              }`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span className="hidden sm:inline text-[11px] tracking-[0.18em] uppercase font-medium">
                Bag ({cartCount})
              </span>
              {cartCount > 0 && (
                <span className="sm:hidden absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#45101E] px-1 text-[9px] font-semibold text-[#FCF9F9] ring-1 ring-[#E4C5C9]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-[#260710]/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-[82%] max-w-xs flex-col justify-between bg-[#FCF9F9] p-8 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#45101E]/10">
                <img
                  src="/assets/logo-dark.png"
                  alt="Avanthi Fashions"
                  className="h-10 w-auto"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1 text-[#45101E]"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-editorial text-2xl text-[#45101E] hover:text-[#A4545B] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBespoke();
                  }}
                  className="mt-4 w-full bg-[#45101E] text-[#FCF9F9] py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium"
                >
                  Book Custom Aari
                </button>
              </nav>
            </div>
            <div className="pt-6 border-t border-[#45101E]/10 text-xs text-[#742C39] space-y-1">
              <p className="font-medium tracking-[0.16em] uppercase text-[#45101E]">
                {BRAND.instagramHandle}
              </p>
              <p>{BRAND.whatsappDisplay}</p>
              <p>{BRAND.location}</p>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};
