import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X, Send, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/lightingData';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

const QUICK_TOPICS = [
  'Chandelier Price & Sizing Quote',
  'Full House Electrical Wiring',
  'Double-Height Foyer Site Survey',
  'Smart Dimming & DALI Upgrade',
];

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [customNote, setCustomNote] = useState('');

  const composedMessage = customNote.trim()
    ? `Hello King Luxury Light (${selectedTopic}): ${customNote.trim()}`
    : `Hello King Luxury Light, I would like to discuss ${selectedTopic}.`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="mb-3 w-[320px] sm:w-[350px] bg-[#141412] text-[#FAF8F5] border border-[#B68D40]/40 shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 bg-[#1B1B18]">
              <div>
                <p className="font-serif text-lg font-medium text-[#FAF8F5] leading-tight">
                  King Luxury Light Desk
                </p>
                <p className="text-xs text-[#D4AF6A] tabular-nums mt-0.5">
                  WhatsApp Direct · {WHATSAPP_DISPLAY}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp concierge"
                className="w-8 h-8 flex items-center justify-center text-[#FAF8F5]/70 hover:text-[#FAF8F5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs leading-relaxed text-[#FAF8F5]/75">
                Speak directly with our lighting engineers for bespoke chandelier sizing, wiring audits, and same-day quotes.
              </p>

              <div className="space-y-1.5">
                <span className="block text-[11px] text-[#FAF8F5]/55">Select Topic</span>
                <div className="grid grid-cols-1 gap-1.5">
                  {QUICK_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`text-left px-3 py-2 text-xs border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#FAF8F5]'
                            : 'border-white/10 text-[#FAF8F5]/75 hover:border-white/30'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="wa-custom-note" className="block text-[11px] text-[#FAF8F5]/55 mb-1.5">
                  Project Location or Ceiling Height (Optional)
                </label>
                <textarea
                  id="wa-custom-note"
                  rows={2}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g., 6m foyer in Ikoyi, need crystal cascade & DALI wiring"
                  className="w-full px-3 py-2 bg-[#1B1B18] border border-white/15 text-xs text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:border-[#D4AF6A] resize-none"
                />
              </div>

              <a
                href={buildWhatsAppUrl(composedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#1E7E4C] hover:bg-[#196B40] text-white text-xs font-medium tracking-wide transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Start Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp floating launcher — explicitly permitted to animate & shift on click */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileTap={{ scale: 0.94 }}
        animate={{ y: isOpen ? -4 : 0 }}
        transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
        aria-expanded={isOpen}
        aria-label={`Open WhatsApp chat with King Luxury Light on ${WHATSAPP_DISPLAY}`}
        className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#141412] text-[#FAF8F5] border border-[#B68D40]/60 shadow-xl hover:bg-[#1E7E4C] hover:border-[#1E7E4C] transition-colors cursor-pointer whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 text-[#D4AF6A]" />
        <span className="text-xs font-medium tracking-wide tabular-nums">
          {isOpen ? 'Close WhatsApp' : `WhatsApp · ${WHATSAPP_DISPLAY}`}
        </span>
      </motion.button>
    </div>
  );
}
