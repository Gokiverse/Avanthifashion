import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/brand';

interface BespokeModalProps {
  open: boolean;
  onClose: () => void;
}

export const BespokeModal: React.FC<BespokeModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [garment, setGarment] = useState('Bridal Aari Blouse');
  const [occasionDate, setOccasionDate] = useState('');
  const [budget, setBudget] = useState('₹2,500 – ₹5,000');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Avanthi Fashions! I would like to book a Custom Aari / Boutique consultation.\n\nName: ${name || 'Guest'}\nPiece: ${garment}\nOccasion Date: ${occasionDate || 'Flexible'}\nBudget Range: ${budget}\nDesign Notes: ${notes || 'Open to designer suggestions'}`;
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#260710]/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg bg-[#FCF9F9] p-7 sm:p-9 shadow-2xl border border-[#D58184]/30"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-[#45101E] hover:text-[#A4545B] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-[#A4545B] mb-2">
              <Sparkles className="h-3.5 w-3.5 text-[#D58184]" />
              <span className="font-brand text-[10px] uppercase tracking-[0.3em]">
                Avanthi Aari Studio
              </span>
            </div>
            <h3 className="font-editorial text-3xl sm:text-4xl font-light text-[#45101E]">
              Custom Design <span className="italic">Enquiry</span>
            </h3>
            <p className="mt-2 text-[13px] text-[#45101E]/70 font-light">
              Share your occasion details and we’ll open WhatsApp with your
              bespoke brief ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#742C39] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Priya Narayanan"
                  className="w-full border border-[#45101E]/20 bg-white px-3.5 py-2.5 text-sm text-[#260710] focus:outline-none focus:border-[#45101E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#742C39] mb-1.5">
                    Garment Type
                  </label>
                  <select
                    value={garment}
                    onChange={(e) => setGarment(e.target.value)}
                    className="w-full border border-[#45101E]/20 bg-white px-3 py-2.5 text-sm text-[#260710] focus:outline-none focus:border-[#45101E]"
                  >
                    <option>Bridal Aari Blouse</option>
                    <option>Festive Soft Silk Blouse</option>
                    <option>Custom Chudidhar / Kurti</option>
                    <option>Saree + Jewellery Styling</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#742C39] mb-1.5">
                    Occasion Date
                  </label>
                  <input
                    type="date"
                    value={occasionDate}
                    onChange={(e) => setOccasionDate(e.target.value)}
                    className="w-full border border-[#45101E]/20 bg-white px-3 py-2.5 text-sm text-[#260710] focus:outline-none focus:border-[#45101E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#742C39] mb-1.5">
                  Budget Range
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    '₹1,500 – ₹2,500',
                    '₹2,500 – ₹5,000',
                    '₹5,000 – ₹10,000',
                    'Bridal Heirloom',
                  ].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(b)}
                      className={`px-3 py-1.5 text-[11px] border transition-colors cursor-pointer ${
                        budget === b
                          ? 'border-[#45101E] bg-[#45101E] text-[#FCF9F9]'
                          : 'border-[#45101E]/20 text-[#45101E] hover:border-[#A4545B]'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#742C39] mb-1.5">
                  Saree Color / Motif Ideas
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your saree shade, sleeve preference, or embroidery inspiration..."
                  className="w-full border border-[#45101E]/20 bg-white px-3.5 py-2.5 text-sm text-[#260710] focus:outline-none focus:border-[#45101E]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#45101E] text-[#FCF9F9] py-4 text-[11px] font-medium uppercase tracking-[0.24em] hover:bg-[#260710] transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 text-[#E4C5C9]" />
                Send Brief on WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
