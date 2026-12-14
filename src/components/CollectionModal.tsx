import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { ChandelierPiece, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/lightingData';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import { LuminaireBlueprintSvg } from './LuminaireBlueprintSvg';

interface CollectionModalProps {
  piece: ChandelierPiece | null;
  onClose: () => void;
}

export function CollectionModal({ piece, onClose }: CollectionModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [piece]);

  useEffect(() => {
    if (!piece) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [piece, onClose]);

  return (
    <AnimatePresence>
      {piece && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-piece-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121210]/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#FAF8F5] text-[#141412] border border-[#141412]/15 grid grid-cols-1 lg:grid-cols-12 overflow-hidden max-h-[90vh]"
          >
            <div className="lg:col-span-5 bg-[#171714] min-h-[260px] lg:min-h-[480px] relative">
              {piece.image && !imgFailed ? (
                <img
                  src={piece.image}
                  alt={piece.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <LuminaireBlueprintSvg
                  variant={piece.blueprintVariant || 'cascade'}
                  label={piece.name}
                />
              )}
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 overflow-y-auto flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#141412]/10">
                  <div>
                    <p className="text-xs text-[#6B675F] tracking-wide">
                      {piece.collectionCode} · {piece.category} · {piece.availability}
                    </p>
                    <h3
                      id="modal-piece-title"
                      className="font-serif text-2xl sm:text-3xl font-medium text-[#141412] mt-1"
                    >
                      {piece.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close specifications"
                    className="btn-stationary w-10 h-10 flex items-center justify-center border border-[#141412]/15 text-[#141412] hover:bg-[#141412] hover:text-[#FAF8F5] cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A4843] mt-4">
                  {piece.summary}
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-6 pt-6 border-t border-[#141412]/10 text-sm">
                  <div>
                    <dt className="text-xs text-[#6B675F]">Dimensions</dt>
                    <dd className="font-medium text-[#141412] tabular-nums mt-0.5">
                      {piece.dimensions}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B675F]">Suspension Drop</dt>
                    <dd className="font-medium text-[#141412] tabular-nums mt-0.5">
                      {piece.dropRange}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B675F]">Optical Output</dt>
                    <dd className="font-medium text-[#141412] tabular-nums mt-0.5">
                      {piece.lumens} · {piece.kelvin} · {piece.cri}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B675F]">Dead Weight &amp; Rigging</dt>
                    <dd className="font-medium text-[#141412] tabular-nums mt-0.5">
                      {piece.weightKg} kg (Structural Anchor Included)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B675F]">Dimming Protocol</dt>
                    <dd className="font-medium text-[#141412] mt-0.5">{piece.dimming}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B675F]">Electrical Feed Spec</dt>
                    <dd className="font-medium text-[#141412] mt-0.5">{piece.cableSpec}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#6B675F]">Material Finish</dt>
                    <dd className="font-medium text-[#141412] mt-0.5">{piece.finish}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-5 border-t border-[#141412]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-xs text-[#6B675F]">Starting Commission</span>
                  <span className="text-xl font-medium text-[#141412] tabular-nums">
                    {piece.priceNgn}
                  </span>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hello King Luxury Light, I would like specifications and installation pricing for the ${piece.name} (${piece.collectionCode}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-stationary inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#141412] text-[#FAF8F5] text-xs font-medium tracking-wide hover:bg-[#8F6B28] whitespace-nowrap shrink-0"
                >
                  <span>Inquire on WhatsApp ({WHATSAPP_DISPLAY})</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
