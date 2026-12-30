import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Play,
  Youtube,
} from 'lucide-react';
import { JOURNAL_POSTS } from '../data/catalog';
import { BRAND, buildWhatsAppUrl } from '../lib/brand';

interface JournalAndFooterProps {
  onOpenBespoke: () => void;
}

export const JournalAndFooter: React.FC<JournalAndFooterProps> = ({
  onOpenBespoke,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Instagram Journal Section */}
      <section id="boutique" className="bg-[#F6EFF0] py-24 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#A4545B]">
                Live Journal · {BRAND.instagramHandle}
              </p>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-light text-[#45101E]">
                Follow the <span className="italic">Latest Drops</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#45101E] text-[#FCF9F9] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.22em] hover:bg-[#260710] transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#45101E]/30 text-[#45101E] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.22em] hover:bg-[#45101E] hover:text-[#FCF9F9] transition-colors"
              >
                <Youtube className="h-3.5 w-3.5" />
                YouTube
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {JOURNAL_POSTS.map((post, i) => (
              <motion.a
                key={i}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative aspect-[3/4] overflow-hidden bg-[#EFE4E6]"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#260710]/78 via-[#260710]/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 bg-[#FCF9F9]/90 px-2.5 py-1 text-[9px] font-brand uppercase tracking-[0.22em] text-[#45101E]">
                  {post.type === 'REEL' && <Play className="h-2.5 w-2.5 fill-current" />}
                  {post.type}
                </span>
                <p className="absolute bottom-4 left-4 right-4 text-[12px] sm:text-[13px] leading-snug text-[#FCF9F9] font-light">
                  {post.caption}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Burgundy Luxury Footer */}
      <footer className="bg-[#260710] text-[#F6EFF0] pt-20 pb-10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#E4C5C9]/15">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-6">
              <img
                src="/assets/logo-light.png"
                alt="Avanthi Fashions"
                className="h-24 w-auto"
              />
              <p className="text-[13px] leading-[1.8] text-[#E4C5C9]/75 max-w-xs font-light">
                Online &amp; offline boutique curating soft silk sarees, Pattu &amp;
                Munga weaves, hand-embroidered Aari blouses, kurtis, and bridal
                adornments.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4C5C9]/25 text-[#E4C5C9] hover:border-[#D58184] hover:bg-[#45101E] transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4C5C9]/25 text-[#E4C5C9] hover:border-[#D58184] hover:bg-[#45101E] transition-colors"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl('Hi Avanthi Fashions! I would like to explore your latest collection.')}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4C5C9]/25 text-[#E4C5C9] hover:border-[#D58184] hover:bg-[#45101E] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-brand text-[10px] uppercase tracking-[0.28em] text-[#D58184]">
                Discover
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#E4C5C9]/80 font-light">
                <li>
                  <a href="#atelier" className="hover:text-[#FCF9F9] transition-colors">
                    The Atelier
                  </a>
                </li>
                <li>
                  <a href="#collections" className="hover:text-[#FCF9F9] transition-colors">
                    All Collections
                  </a>
                </li>
                <li>
                  <a href="#lookbook" className="hover:text-[#FCF9F9] transition-colors">
                    Festive Lookbook
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenBespoke}
                    className="hover:text-[#FCF9F9] transition-colors cursor-pointer"
                  >
                    Custom Aari Studio
                  </button>
                </li>
              </ul>
            </div>

            {/* Boutique Info */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-brand text-[10px] uppercase tracking-[0.28em] text-[#D58184]">
                Boutique &amp; Orders
              </h3>
              <ul className="space-y-3 text-[13px] text-[#E4C5C9]/80 font-light">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D58184] mt-0.5" />
                  <span>{BRAND.location}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#D58184] mt-0.5" />
                  <a
                    href={buildWhatsAppUrl('Hi Avanthi Fashions! I have an enquiry about an order.')}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FCF9F9] transition-colors"
                  >
                    WhatsApp: {BRAND.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#D58184] mt-0.5" />
                  <span>{BRAND.hours}</span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-brand text-[10px] uppercase tracking-[0.28em] text-[#D58184]">
                Private Preview List
              </h3>
              <p className="text-[13px] text-[#E4C5C9]/75 font-light leading-relaxed">
                Receive early access to festive silk restocks and bridal Aari slots.
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-[12px] text-[#E4C5C9] bg-[#45101E] px-4 py-3 border border-[#D58184]/35">
                  <Check className="h-4 w-4 text-[#D58184]" />
                  You’re on the preview list.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex border-b border-[#E4C5C9]/35 pb-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 bg-transparent text-[13px] text-[#FCF9F9] placeholder:text-[#E4C5C9]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="text-[10px] font-brand uppercase tracking-[0.24em] text-[#D58184] hover:text-[#FCF9F9] transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E4C5C9]/55">
            <p>© {new Date().getFullYear()} Avanthi Fashions. All rights reserved.</p>
            <p className="tracking-[0.18em] uppercase">
              Burgundy · Rose Gold · Timeless Silk
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
