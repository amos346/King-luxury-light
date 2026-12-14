import { FormEvent, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  CHANDELIERS,
  ChandelierCategory,
  ChandelierPiece,
  ENGINEERING_IMAGE,
  ENGINEERING_PILLARS,
  HERO_IMAGE,
  MATERIAL_SPECS,
  PROCESS_STAGES,
  PROJECT_CASE_STUDIES,
  SPACE_PRESETS,
  SpacePresetKey,
  TESTIMONIALS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from './data/lightingData';
import { Navbar } from './components/Navbar';
import {
  ARCHITECTURAL_EASE,
  AnimatedHairlineRule,
  ArchitecturalReveal,
  ScrollLuminanceRule,
} from './components/MotionPrimitives';
import { LuminaireBlueprintSvg } from './components/LuminaireBlueprintSvg';
import { CollectionModal } from './components/CollectionModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';

const CATEGORIES: ChandelierCategory[] = [
  'All',
  'Crystal & Glass',
  'Sculptural Brass',
  'Linear & Dining',
];

const CEILING_HEIGHTS = [
  { label: '3.2 m Standard', value: 3.2, drop: '75 – 95 cm Drop', lumenMultiplier: 1.0 },
  { label: '4.8 m Double', value: 4.8, drop: '165 – 210 cm Drop', lumenMultiplier: 1.28 },
  { label: '6.5 m+ Atrium', value: 6.5, drop: '310 – 420 cm Drop', lumenMultiplier: 1.55 },
];

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScrollProgress, [0, 1], ['0%', '16%']);
  const heroImageScale = useTransform(heroScrollProgress, [0, 1], [1.02, 1.1]);
  const heroTextOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.25]);

  const [activeCategory, setActiveCategory] = useState<ChandelierCategory>('All');
  const [selectedPiece, setSelectedPiece] = useState<ChandelierPiece | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Section 3: Interactive Load & Rigging Estimator state
  const [selectedSpace, setSelectedSpace] = useState<SpacePresetKey>('foyer');
  const [selectedCeilingIdx, setSelectedCeilingIdx] = useState<number>(2);

  // Section 4: Material Finish Inspector state
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(MATERIAL_SPECS[0].id);

  // Section 5: Completed Commissions selector state
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECT_CASE_STUDIES[0].id);

  // Section 7: Consultation Form state
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    projectType: 'Private Residence',
    serviceScope: 'Bespoke Chandelier + Full Electrical Wiring',
    ceilingHeight: '4.5m – 7.0m Double Height',
    notes: '',
  });
  const [formError, setFormError] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredChandeliers =
    activeCategory === 'All'
      ? CHANDELIERS
      : CHANDELIERS.filter((item) => item.category === activeCategory);

  const activePreset =
    SPACE_PRESETS.find((preset) => preset.key === selectedSpace) || SPACE_PRESETS[0];
  const activeCeiling = CEILING_HEIGHTS[selectedCeilingIdx] || CEILING_HEIGHTS[0];
  const computedLumens = Math.round(activePreset.lumensBase * activeCeiling.lumenMultiplier);

  const activeMaterial =
    MATERIAL_SPECS.find((m) => m.id === selectedMaterialId) || MATERIAL_SPECS[0];
  const activeProject =
    PROJECT_CASE_STUDIES.find((p) => p.id === selectedProjectId) || PROJECT_CASE_STUDIES[0];

  const handleImageError = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const handleConsultationSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = formState.phone.replace(/\s+/g, '');
    if (formState.fullName.trim().length < 2) {
      setFormError('Please enter your full name or studio name.');
      return;
    }
    if (cleanedPhone.length < 7) {
      setFormError('Please provide a valid telephone or WhatsApp number.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141412] flex flex-col">
      <ScrollLuminanceRule />
      <Navbar onNavigate={navigateToSection} />

      <main className="flex-1">
        {/* ================================================================
            SECTION 1: HERO SHOWCASE (Text cleanly overlaid on Hero Image)
           ================================================================ */}
        <section
          id="hero"
          ref={heroRef}
          className="relative min-h-[88vh] lg:min-h-[92vh] w-full overflow-hidden bg-[#121210] flex flex-col justify-end"
        >
          {/* Parallax Hero Photography */}
          <motion.div
            style={{ y: heroImageY, scale: heroImageScale }}
            className="absolute inset-0 will-change-transform"
          >
            {!failedImages['hero'] ? (
              <img
                src={HERO_IMAGE}
                alt="Cascading brushed brass and crystal chandelier suspended in a double-height travertine foyer by King Luxury Light"
                referrerPolicy="no-referrer"
                onError={() => handleImageError('hero')}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full bg-[#171714]" />
            )}
          </motion.div>

          {/* Measured Contrast Scrim for >= 4.5:1 Text Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#121210]/92 via-[#121210]/50 to-[#121210]/35 pointer-events-none"
          />

          {/* Subtle Radial Ambient Brass Glow */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.22, 0.36, 0.22] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 52% 32%, rgba(212, 175, 106, 0.16), transparent 55%)',
            }}
          />

          {/* Hero Foreground Copy ON TOP of Hero Image */}
          <motion.div
            style={{ opacity: heroTextOpacity }}
            className="relative z-10 max-w-[1320px] w-full mx-auto px-6 lg:px-10 pt-24 pb-10 lg:pb-12"
          >
            <div className="max-w-3xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
                className="text-xs sm:text-sm text-[#D4AF6A] tracking-wide mb-4"
              >
                Lagos &amp; Abuja · Bespoke Luminaires &amp; Certified Electrical Engineering
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: ARCHITECTURAL_EASE }}
                className="font-serif text-[#FAF8F5] font-normal leading-[1.06] tracking-[-0.015em] text-[clamp(2.5rem,4.9vw,4.5rem)] [text-wrap:balance]"
              >
                Sculpted light and precision wiring built for timeless architecture.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease: ARCHITECTURAL_EASE }}
                className="text-[#FAF8F5]/82 text-base sm:text-lg leading-relaxed max-w-2xl mt-5"
              >
                King Luxury Light designs and installs architectural chandeliers, K9 optical crystal cascades,
                and full IEC-certified smart electrical distribution for private estates, penthouses, and boutique hotels.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: ARCHITECTURAL_EASE }}
                className="flex flex-wrap items-center gap-4 mt-8"
              >
                <button
                  type="button"
                  onClick={() => navigateToSection('collections')}
                  className="btn-stationary inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#B68D40] hover:bg-[#D4AF6A] text-[#121210] text-xs font-semibold tracking-wide cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
                >
                  <span>Explore Chandeliers</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('engineering')}
                  className="btn-stationary inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FAF8F5]/10 hover:bg-[#FAF8F5]/20 border border-[#FAF8F5]/30 text-[#FAF8F5] text-xs font-medium tracking-wide backdrop-blur-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
                >
                  <span>Electrical Systems</span>
                </button>
              </motion.div>
            </div>

            {/* Full-Width 4-Column Architectural Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: ARCHITECTURAL_EASE }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12 pt-8 border-t border-white/15"
            >
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] tabular-nums">2,400+</p>
                <p className="text-xs text-[#FAF8F5]/68 mt-1">Chandeliers Rigged &amp; Wired</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] tabular-nums">96+ CRI</p>
                <p className="text-xs text-[#FAF8F5]/68 mt-1">Flicker-Free DALI-2 Optics</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] tabular-nums">350 kg</p>
                <p className="text-xs text-[#FAF8F5]/68 mt-1">Rated Concrete Slab Anchoring</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] tabular-nums">10 Years</p>
                <p className="text-xs text-[#FAF8F5]/68 mt-1">Electrical &amp; Brass Warranty</p>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ================================================================
            SECTION 2: SIGNATURE CHANDELIER COLLECTIONS
           ================================================================ */}
        <section id="collections" className="py-20 lg:py-28 bg-[#FAF8F5]">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#141412]/10">
              <ArchitecturalReveal className="max-w-2xl">
                <p className="text-xs text-[#8F6B28] tracking-wide mb-2">
                  01. Signature Luminaires
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141412] leading-tight [text-wrap:balance]">
                  Chandeliers engineered as architectural permanence.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4A4843] leading-relaxed mt-3 max-w-xl">
                  Each piece is proportioned to ceiling volume, pre-wired with fire-retardant copper conductors,
                  and paired with high-CRI warm architectural LED drivers.
                </p>
              </ArchitecturalReveal>

              {/* Fixed-position Category Filter Bar (buttons remain strictly stationary) */}
              <div
                role="tablist"
                aria-label="Filter chandeliers by collection"
                className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#141412]/10 shrink-0 self-start lg:self-end"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`btn-stationary px-3.5 py-2 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#141412] text-[#FAF8F5]'
                          : 'text-[#4A4843] hover:text-[#141412]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Column Uniform Architectural Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              <AnimatePresence mode="popLayout">
                {filteredChandeliers.map((piece, idx) => (
                  <motion.article
                    key={piece.id}
                    layout="position"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.04,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className="group bg-[#F2EFE9]/55 border border-[#141412]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] w-full bg-[#171714] overflow-hidden relative">
                        {piece.image && !failedImages[piece.id] ? (
                          <img
                            src={piece.image}
                            alt={piece.name}
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(piece.id)}
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                          />
                        ) : (
                          <LuminaireBlueprintSvg
                            variant={piece.blueprintVariant || 'cascade'}
                            label={piece.name}
                          />
                        )}
                      </div>

                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs text-[#6B675F]">
                          <span className="tabular-nums">{piece.collectionCode}</span>
                          <span aria-hidden="true">·</span>
                          <span>{piece.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{piece.lumens}</span>
                        </div>

                        <h3 className="font-serif text-2xl font-medium text-[#141412] mt-2 leading-snug">
                          {piece.name}
                        </h3>

                        <p className="text-sm text-[#4A4843] leading-relaxed mt-2.5">
                          {piece.summary}
                        </p>

                        <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-[#141412]/10 text-xs">
                          <div>
                            <span className="block text-[#6B675F]">Dimensions</span>
                            <span className="font-medium text-[#141412] tabular-nums mt-0.5 block">
                              {piece.dimensions}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[#6B675F]">Dimming &amp; Spectrum</span>
                            <span className="font-medium text-[#141412] tabular-nums mt-0.5 block">
                              {piece.kelvin}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-[#141412]/10 flex items-center justify-between gap-4 bg-[#FAF8F5]/70">
                      <div>
                        <span className="block text-[11px] text-[#6B675F]">Commission From</span>
                        <span className="text-[15px] font-semibold text-[#141412] tabular-nums">
                          {piece.priceNgn}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedPiece(piece)}
                        className="btn-stationary px-4 py-2 text-xs font-medium border border-[#141412]/25 text-[#141412] hover:bg-[#141412] hover:text-[#FAF8F5] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Inspect Specs
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: ELECTRICAL ENGINEERING & INTERACTIVE LOAD CALCULATOR
           ================================================================ */}
        <section id="engineering" className="py-20 lg:py-28 bg-[#121210] text-[#FAF8F5]">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <ArchitecturalReveal className="max-w-3xl">
              <p className="text-xs text-[#D4AF6A] tracking-wide mb-2">
                02. Electrical Engineering &amp; Smart Controls
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF8F5] leading-tight [text-wrap:balance]">
                Behind every quiet glow is disciplined electrical architecture.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#FAF8F5]/75 leading-relaxed mt-4 max-w-2xl">
                A chandelier is only as reliable as the slab anchor above it and the copper circuit feeding it.
                Our licensed electrical engineers design complete distribution boards, surge isolation, and scene-dimming infrastructure.
              </p>
            </ArchitecturalReveal>

            <AnimatedHairlineRule dark className="my-12" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Engineering Photograph + 4 Disciplines */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-10">
                <div className="aspect-[16/9] w-full bg-[#1B1B18] overflow-hidden border border-white/10">
                  {!failedImages['engineering'] ? (
                    <img
                      src={ENGINEERING_IMAGE}
                      alt="Brushed brass architectural scene dimming keypad beside recessed linear cove lighting"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError('engineering')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <LuminaireBlueprintSvg variant="cascade" label="Electrical Scene Keypad" />
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                  {ENGINEERING_PILLARS.map((pillar, index) => (
                    <ArchitecturalReveal
                      key={pillar.index}
                      delay={index * 0.06}
                      className="pt-5 border-t border-white/12"
                    >
                      <span className="text-xs text-[#D4AF6A] tabular-nums">{pillar.index}.</span>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#FAF8F5] mt-1.5 leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#FAF8F5]/72 leading-relaxed mt-2.5">
                        {pillar.summary}
                      </p>
                      <p className="text-xs text-[#D4AF6A]/90 mt-3 tabular-nums">
                        {pillar.specDetail}
                      </p>
                    </ArchitecturalReveal>
                  ))}
                </div>
              </div>

              {/* Right Column: Interactive Lighting Load & Rigging Estimator */}
              <div className="lg:col-span-5 bg-[#1B1B18] border border-white/12 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#D4AF6A] tracking-wide">
                    Interactive Engineering Tool
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF8F5] mt-1.5">
                    Circuit &amp; Rigging Estimator
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FAF8F5]/70 mt-2 leading-relaxed">
                    Select your room profile and ceiling elevation to preview recommended luminaire sizing,
                    cable gauge, and structural anchor rating.
                  </p>

                  {/* Fixed-Position Space Selector Buttons */}
                  <div className="mt-6">
                    <span className="block text-xs text-[#FAF8F5]/60 mb-2">1. Select Space Profile</span>
                    <div className="grid grid-cols-2 gap-2">
                      {SPACE_PRESETS.map((preset) => {
                        const active = preset.key === selectedSpace;
                        return (
                          <button
                            key={preset.key}
                            type="button"
                            onClick={() => setSelectedSpace(preset.key)}
                            className={`btn-stationary px-3 py-2.5 text-left text-xs border cursor-pointer ${
                              active
                                ? 'bg-[#B68D40] border-[#B68D40] text-[#121210] font-semibold'
                                : 'bg-transparent border-white/15 text-[#FAF8F5]/80 hover:border-white/35'
                            }`}
                          >
                            <span className="block truncate">{preset.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Fixed-Position Ceiling Height Selector Buttons */}
                  <div className="mt-5">
                    <span className="block text-xs text-[#FAF8F5]/60 mb-2">
                      2. Select Ceiling Elevation
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {CEILING_HEIGHTS.map((height, idx) => {
                        const active = idx === selectedCeilingIdx;
                        return (
                          <button
                            key={height.label}
                            type="button"
                            onClick={() => setSelectedCeilingIdx(idx)}
                            className={`btn-stationary px-2.5 py-2 text-center text-xs border cursor-pointer tabular-nums ${
                              active
                                ? 'bg-[#FAF8F5] border-[#FAF8F5] text-[#121210] font-semibold'
                                : 'bg-transparent border-white/15 text-[#FAF8F5]/80 hover:border-white/35'
                            }`}
                          >
                            {height.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Animated Specification Readout */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedSpace}-${selectedCeilingIdx}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                      className="mt-7 pt-6 border-t border-white/12 space-y-4"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3.5 bg-[#121210] border border-white/8">
                          <span className="block text-[11px] text-[#FAF8F5]/55">Target Output</span>
                          <span className="font-serif text-2xl text-[#D4AF6A] tabular-nums mt-0.5 block">
                            {computedLumens.toLocaleString()} lm
                          </span>
                        </div>
                        <div className="p-3.5 bg-[#121210] border border-white/8">
                          <span className="block text-[11px] text-[#FAF8F5]/55">Fixture Span</span>
                          <span className="font-serif text-2xl text-[#FAF8F5] tabular-nums mt-0.5 block">
                            {activePreset.spanCm}
                          </span>
                        </div>
                      </div>

                      <dl className="space-y-3 text-xs pt-2">
                        <div className="flex items-center justify-between gap-4 py-2 border-b border-white/8">
                          <dt className="text-[#FAF8F5]/60">Recommended Suspension Drop</dt>
                          <dd className="text-[#FAF8F5] font-medium tabular-nums">{activeCeiling.drop}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-2 border-b border-white/8">
                          <dt className="text-[#FAF8F5]/60">Dedicated RCBO Breaker</dt>
                          <dd className="text-[#FAF8F5] font-medium tabular-nums">
                            {activePreset.breakerAmps}A Type-A RCBO + SPD
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-2 border-b border-white/8">
                          <dt className="text-[#FAF8F5]/60">Conductor Specification</dt>
                          <dd className="text-[#FAF8F5] font-medium tabular-nums">
                            {activePreset.cableGauge}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-2 border-b border-white/8">
                          <dt className="text-[#FAF8F5]/60">Slab Anchor Rating</dt>
                          <dd className="text-[#FAF8F5] font-medium tabular-nums">
                            {activePreset.riggingKg} kg Certified Steel Plate
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-2">
                          <dt className="text-[#FAF8F5]/60">Suggested Collection</dt>
                          <dd className="text-[#D4AF6A] font-medium text-right">
                            {activePreset.recommendedPiece}
                          </dd>
                        </div>
                      </dl>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 pt-5 border-t border-white/12">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello King Luxury Light, I ran the Circuit Estimator for a ${activePreset.label} (${activeCeiling.label}, ${computedLumens.toLocaleString()} lm target) and would like a full electrical & chandelier quote.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-stationary w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FAF8F5] text-[#121210] hover:bg-[#D4AF6A] text-xs font-semibold tracking-wide whitespace-nowrap"
                  >
                    <span>Send Load Spec via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: MATERIALITY & ATELIER CRAFTSMANSHIP
           ================================================================ */}
        <section id="craft" className="py-20 lg:py-28 bg-[#FAF8F5]">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <ArchitecturalReveal className="lg:col-span-5">
                <p className="text-xs text-[#8F6B28] tracking-wide mb-2">
                  03. Atelier Materials &amp; Metallurgy
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141412] leading-tight [text-wrap:balance]">
                  Solid brass, optical crystal, and coastal-grade resilience.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4A4843] leading-relaxed mt-4">
                  Hollow electroplated lighting tarnishes within months in humid coastal interiors. Every King Luxury Light
                  armature is machined from solid C36000 brass, sand-cast phosphor bronze, quarried Aragon alabaster,
                  and lead-free K9 glass—paired with internal earth-continuity bonding at every mechanical joint.
                </p>

                <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-[#141412]/10">
                  <div>
                    <p className="font-serif text-2xl sm:text-3xl text-[#141412] tabular-nums">50,000 hrs</p>
                    <p className="text-xs text-[#6B675F] mt-1">L80 Bridgelux LED Rated Lifespan</p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl sm:text-3xl text-[#141412] tabular-nums">IP44 – IP65</p>
                    <p className="text-xs text-[#6B675F] mt-1">Sealed Junction &amp; Coastal Options</p>
                  </div>
                </div>
              </ArchitecturalReveal>

              {/* Right Column: Fixed Material Selector Strip + Tactile Specimen Card */}
              <div className="lg:col-span-7">
                <div
                  role="tablist"
                  aria-label="Inspect luminaire materials"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6"
                >
                  {MATERIAL_SPECS.map((mat) => {
                    const active = mat.id === selectedMaterialId;
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedMaterialId(mat.id)}
                        className={`btn-stationary px-3.5 py-3 text-left text-xs border cursor-pointer ${
                          active
                            ? 'bg-[#141412] border-[#141412] text-[#FAF8F5] font-medium'
                            : 'bg-[#F2EFE9]/70 border-[#141412]/12 text-[#4A4843] hover:text-[#141412] hover:border-[#141412]/30'
                        }`}
                      >
                        <span className="block truncate">{mat.name}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMaterial.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                    className="bg-[#F2EFE9] border border-[#141412]/12 grid grid-cols-1 md:grid-cols-12 overflow-hidden"
                  >
                    <div
                      className="md:col-span-5 min-h-[240px] md:min-h-[340px] p-6 flex flex-col justify-between relative"
                      style={{ background: activeMaterial.swatchGradient }}
                    >
                      <span className="text-xs font-medium px-2.5 py-1 bg-[#141412]/80 text-[#FAF8F5] self-start tabular-nums">
                        {activeMaterial.code}
                      </span>
                      <div className="bg-[#FAF8F5]/92 backdrop-blur-sm p-4 border border-[#141412]/10">
                        <p className="text-[11px] text-[#6B675F]">Primary Alloy / Mineral</p>
                        <p className="text-xs font-semibold text-[#141412] mt-0.5">
                          {activeMaterial.alloy}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141412]">
                          {activeMaterial.name}
                        </h3>
                        <p className="text-sm text-[#4A4843] leading-relaxed mt-3">
                          {activeMaterial.description}
                        </p>
                      </div>

                      <dl className="space-y-3 pt-5 border-t border-[#141412]/12 text-xs">
                        <div>
                          <dt className="text-[#6B675F]">Surface Treatment</dt>
                          <dd className="font-medium text-[#141412] mt-0.5">
                            {activeMaterial.surfaceTreatment}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#6B675F]">Electrical &amp; Thermal Engineering</dt>
                          <dd className="font-medium text-[#141412] mt-0.5">
                            {activeMaterial.electricalNote}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: COMPLETED ARCHITECTURAL COMMISSIONS
           ================================================================ */}
        <section id="projects" className="py-20 lg:py-28 bg-[#F2EFE9] border-y border-[#141412]/10">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#141412]/12">
              <ArchitecturalReveal className="max-w-2xl">
                <p className="text-xs text-[#8F6B28] tracking-wide mb-2">
                  04. Completed Commissions
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141412] leading-tight [text-wrap:balance]">
                  Verified installations across landmark estates and penthouses.
                </h2>
              </ArchitecturalReveal>

              {/* Fixed-position Project Selector Buttons */}
              <div
                role="tablist"
                aria-label="Select completed project case study"
                className="flex flex-wrap gap-2 shrink-0"
              >
                {PROJECT_CASE_STUDIES.map((project, index) => {
                  const active = project.id === selectedProjectId;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`btn-stationary px-4 py-2.5 text-xs font-medium border cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                        active
                          ? 'bg-[#141412] border-[#141412] text-[#FAF8F5]'
                          : 'bg-[#FAF8F5] border-[#141412]/15 text-[#4A4843] hover:text-[#141412]'
                      }`}
                    >
                      0{index + 1}. {project.location.split(',')[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: ARCHITECTURAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-stretch"
              >
                <div className="lg:col-span-7 bg-[#171714] aspect-[16/10] lg:aspect-auto lg:min-h-[460px] overflow-hidden border border-[#141412]/10">
                  {!failedImages[activeProject.id] ? (
                    <img
                      src={activeProject.image}
                      alt={`${activeProject.title} lighting and electrical installation`}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(activeProject.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <LuminaireBlueprintSvg variant="atrium" label={activeProject.title} />
                  )}
                </div>

                <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#141412]/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-xs text-[#8F6B28]">
                      {activeProject.location} · {activeProject.timeline}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141412] mt-1.5 leading-snug">
                      {activeProject.title}
                    </h3>
                    <p className="text-xs text-[#6B675F] mt-1">{activeProject.scope}</p>

                    <div className="grid grid-cols-3 gap-3 mt-6 py-4 border-y border-[#141412]/10 text-xs">
                      <div>
                        <span className="block text-[#6B675F]">Scale</span>
                        <span className="font-semibold text-[#141412] tabular-nums mt-0.5 block">
                          {activeProject.fixturesCount}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[#6B675F]">Power Load</span>
                        <span className="font-semibold text-[#141412] tabular-nums mt-0.5 block">
                          {activeProject.totalLoad}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[#6B675F]">Elevation</span>
                        <span className="font-semibold text-[#141412] tabular-nums mt-0.5 block">
                          {activeProject.ceilingHeight}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4 mt-6 text-sm">
                      <div>
                        <p className="text-xs font-semibold text-[#141412]">Site Challenge</p>
                        <p className="text-[#4A4843] leading-relaxed mt-1">
                          {activeProject.beforeSummary}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#141412]">Engineering Solution</p>
                        <p className="text-[#4A4843] leading-relaxed mt-1">
                          {activeProject.engineeringAction}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-[#F2EFE9] border border-[#141412]/10">
                    <span className="block text-[11px] text-[#8F6B28] font-medium">
                      Measured Outcome
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-[#141412] tabular-nums mt-1">
                      {activeProject.outcomeMetric}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: TURNKEY PROCESS & CLIENT ENDORSEMENTS
           ================================================================ */}
        <section id="process" className="py-20 lg:py-28 bg-[#FAF8F5]">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <ArchitecturalReveal className="max-w-2xl">
              <p className="text-xs text-[#8F6B28] tracking-wide mb-2">
                05. Turnkey Delivery &amp; Client Proof
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141412] leading-tight [text-wrap:balance]">
                From structural slab audit to final evening scene calibration.
              </h2>
            </ArchitecturalReveal>

            {/* 4-Stage Engineering & Installation Workflow */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {PROCESS_STAGES.map((stage, idx) => (
                <ArchitecturalReveal
                  key={stage.step}
                  delay={idx * 0.07}
                  className="pt-6 border-t border-[#141412]/15 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#8F6B28] tabular-nums">
                      <span>Stage {stage.step}</span>
                      <span className="text-[#6B675F]">{stage.duration}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#141412] mt-3 leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#4A4843] leading-relaxed mt-3">
                      {stage.detail}
                    </p>
                  </div>
                </ArchitecturalReveal>
              ))}
            </div>

            <AnimatedHairlineRule className="my-16" />

            {/* Claim-Adjacent Attributable Testimonials */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {TESTIMONIALS.map((item, idx) => (
                <ArchitecturalReveal
                  key={item.author}
                  delay={idx * 0.06}
                  className="bg-[#F2EFE9]/70 border border-[#141412]/10 p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <p className="text-sm sm:text-[15px] text-[#141412] leading-relaxed">
                    “{item.quote}”
                  </p>
                  <div className="pt-4 border-t border-[#141412]/10">
                    <p className="text-sm font-semibold text-[#141412]">{item.author}</p>
                    <p className="text-xs text-[#4A4843] mt-0.5">
                      {item.role} · {item.organization}
                    </p>
                    <p className="text-xs text-[#8F6B28] mt-1">{item.projectContext}</p>
                  </div>
                </ArchitecturalReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7: BESPOKE CONSULTATION, SHOWROOM & DIRECT WHATSAPP DESK
           ================================================================ */}
        <section id="consultation" className="py-20 lg:py-28 bg-[#121210] text-[#FAF8F5]">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left: Showroom Credentials & Direct Lines */}
              <ArchitecturalReveal className="lg:col-span-5 space-y-8">
                <div>
                  <p className="text-xs text-[#D4AF6A] tracking-wide mb-2">
                    06. Commission &amp; Site Survey
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF8F5] leading-tight [text-wrap:balance]">
                    Schedule a private lighting &amp; electrical consultation.
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#FAF8F5]/75 leading-relaxed mt-4">
                    Whether outfitting a single dining room or commissioning full first-fix electrical engineering
                    for a multi-story residence, our engineers deliver CAD drop elevations and itemized quotes within 48 hours.
                  </p>
                </div>

                <dl className="space-y-5 pt-6 border-t border-white/12 text-sm">
                  <div>
                    <dt className="text-xs text-[#FAF8F5]/55">Direct Engineering &amp; WhatsApp Line</dt>
                    <dd className="text-lg font-medium text-[#D4AF6A] tabular-nums mt-1">
                      <a
                        href={buildWhatsAppUrl(
                          'Hello King Luxury Light, I would like to schedule a lighting and electrical consultation.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {WHATSAPP_DISPLAY}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#FAF8F5]/55">Showroom &amp; Lighting Studio</dt>
                    <dd className="text-[#FAF8F5] mt-1">
                      14 Admiralty Way Gallery Suites, Lekki Phase 1, Lagos · Nationwide Dispatch
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#FAF8F5]/55">Studio &amp; Site Survey Hours</dt>
                    <dd className="text-[#FAF8F5] tabular-nums mt-1">
                      Monday – Saturday · 08:30 – 18:00 WAT
                    </dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      'Hello King Luxury Light, I want to book a chandelier & electrical consultation.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-stationary inline-flex items-center gap-2.5 px-5 py-3 bg-[#1E7E4C] hover:bg-[#196B40] text-white text-xs font-medium tracking-wide whitespace-nowrap"
                  >
                    <span>Message Directly on WhatsApp ({WHATSAPP_DISPLAY})</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </ArchitecturalReveal>

              {/* Right: Validated Project Inquiry Form */}
              <div className="lg:col-span-7 bg-[#1B1B18] border border-white/12 p-6 sm:p-10">
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                    className="py-8 space-y-5"
                  >
                    <div className="w-11 h-11 bg-[#1E7E4C]/20 border border-[#1E7E4C] flex items-center justify-center text-[#5CE09B]">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-3xl font-normal text-[#FAF8F5]">
                      Consultation Request Logged
                    </h3>
                    <p className="text-sm text-[#FAF8F5]/78 leading-relaxed max-w-lg">
                      Thank you, <span className="text-[#FAF8F5] font-medium">{formState.fullName}</span>. Our
                      engineering desk has recorded your <span className="text-[#FAF8F5]">{formState.serviceScope}</span>{' '}
                      inquiry for a <span className="text-[#FAF8F5]">{formState.projectType}</span> and will reach out on{' '}
                      <span className="tabular-nums text-[#D4AF6A]">{formState.phone}</span>.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-4">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello King Luxury Light, my name is ${formState.fullName}. I just submitted a request for ${formState.serviceScope} (${formState.projectType}, ceiling ${formState.ceilingHeight}). ${formState.notes}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-stationary inline-flex items-center gap-2 px-5 py-3 bg-[#B68D40] text-[#121210] hover:bg-[#D4AF6A] text-xs font-semibold tracking-wide whitespace-nowrap"
                      >
                        <span>Fast-Track via WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setFormSubmitted(false)}
                        className="btn-stationary px-5 py-3 border border-white/20 text-xs text-[#FAF8F5] hover:border-white/45 cursor-pointer whitespace-nowrap"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleConsultationSubmit} noValidate className="space-y-5">
                    <div className="pb-4 border-b border-white/10">
                      <h3 className="font-serif text-2xl font-normal text-[#FAF8F5]">
                        Project Brief &amp; Electrical Scope
                      </h3>
                      <p className="text-xs text-[#FAF8F5]/60 mt-1">
                        All architectural plans and site details remain strictly confidential.
                      </p>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="px-4 py-3 bg-[#7F1D1D]/35 border border-[#EF4444]/50 text-xs text-[#FECACA]"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="lead-name" className="block text-xs text-[#FAF8F5]/75 mb-1.5">
                          Full Name or Studio *
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          required
                          value={formState.fullName}
                          onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                          placeholder="e.g., Adewale Balogun"
                          className="w-full px-3.5 py-2.5 bg-[#121210] border border-white/15 text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/30 focus:outline-none focus:border-[#D4AF6A]"
                        />
                      </div>

                      <div>
                        <label htmlFor="lead-phone" className="block text-xs text-[#FAF8F5]/75 mb-1.5">
                          Telephone / WhatsApp *
                        </label>
                        <input
                          id="lead-phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="e.g., 0818 943 5316"
                          className="w-full px-3.5 py-2.5 bg-[#121210] border border-white/15 text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/30 tabular-nums focus:outline-none focus:border-[#D4AF6A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="lead-type" className="block text-xs text-[#FAF8F5]/75 mb-1.5">
                          Property Classification
                        </label>
                        <select
                          id="lead-type"
                          value={formState.projectType}
                          onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#121210] border border-white/15 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#D4AF6A]"
                        >
                          <option value="Private Residence">Private Residence / Villa</option>
                          <option value="Luxury Penthouse">Luxury Penthouse</option>
                          <option value="Hotel & Hospitality">Hotel &amp; Hospitality Lobby</option>
                          <option value="Commercial & Boardroom">Executive Office &amp; Gallery</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="lead-ceiling" className="block text-xs text-[#FAF8F5]/75 mb-1.5">
                          Approximate Ceiling Height
                        </label>
                        <select
                          id="lead-ceiling"
                          value={formState.ceilingHeight}
                          onChange={(e) =>
                            setFormState({ ...formState, ceilingHeight: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 bg-[#121210] border border-white/15 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#D4AF6A]"
                        >
                          <option value="3.0m – 3.8m Standard">3.0m – 3.8m Standard</option>
                          <option value="4.5m – 7.0m Double Height">4.5m – 7.0m Double Height</option>
                          <option value="7.5m+ Triple Atrium">7.5m+ Triple Atrium</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="lead-scope" className="block text-xs text-[#FAF8F5]/75 mb-1.5">
                        Required Scope
                      </label>
                      <select
                        id="lead-scope"
                        value={formState.serviceScope}
                        onChange={(e) => setFormState({ ...formState, serviceScope: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#121210] border border-white/15 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#D4AF6A]"
                      >
                        <option value="Bespoke Chandelier + Full Electrical Wiring">
                          Bespoke Chandelier + Full Electrical Wiring
                        </option>
                        <option value="Chandelier Supply & Structural Slab Rigging">
                          Chandelier Supply &amp; Structural Slab Rigging
                        </option>
                        <option value="DALI-2 Dimming & Distribution Panel Upgrade">
                          DALI-2 Dimming &amp; Distribution Panel Upgrade
                        </option>
                        <option value="Site Survey & Photometric Consultation">
                          Site Survey &amp; Photometric Consultation
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="lead-notes" className="block text-xs text-[#FAF8F5]/75 mb-1.5">
                        Architectural Notes or Preferred Chandelier Piece
                      </label>
                      <textarea
                        id="lead-notes"
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                        placeholder="Share room dimensions, construction stage, or specific fixture models..."
                        className="w-full px-3.5 py-2.5 bg-[#121210] border border-white/15 text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/30 focus:outline-none focus:border-[#D4AF6A] resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <span className="text-xs text-[#FAF8F5]/55">
                        48-hour engineering &amp; quote turnaround
                      </span>
                      <button
                        type="submit"
                        className="btn-stationary px-7 py-3.5 bg-[#B68D40] hover:bg-[#D4AF6A] text-[#121210] text-xs font-semibold tracking-wide cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Request Architectural Quote
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Minimalist Footer */}
      <footer className="bg-[#121210] text-[#FAF8F5]/70 border-t border-white/10 py-10">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl text-[#FAF8F5]">King Luxury Light</p>
            <p className="text-xs text-[#FAF8F5]/50 mt-1 tabular-nums">
              © 2026 King Luxury Light · Electrical &amp; Chandelier Atelier · {WHATSAPP_DISPLAY}
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#hero" className="hover:text-[#FAF8F5] transition-colors">
              Overview
            </a>
            <a href="#collections" className="hover:text-[#FAF8F5] transition-colors">
              Collections
            </a>
            <a href="#engineering" className="hover:text-[#FAF8F5] transition-colors">
              Engineering
            </a>
            <a href="#craft" className="hover:text-[#FAF8F5] transition-colors">
              Craft
            </a>
            <a href="#projects" className="hover:text-[#FAF8F5] transition-colors">
              Projects
            </a>
            <a href="#process" className="hover:text-[#FAF8F5] transition-colors">
              Process
            </a>
            <a href="#consultation" className="hover:text-[#FAF8F5] transition-colors">
              Consultation
            </a>
          </nav>
        </div>
      </footer>

      <CollectionModal piece={selectedPiece} onClose={() => setSelectedPiece(null)} />
      <WhatsAppWidget />
    </div>
  );
}
