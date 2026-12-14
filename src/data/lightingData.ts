import heroChandelierImg from '../assets/images/hero_chandelier_foyer_1797258668652.jpg';
import cascadeCrystalImg from '../assets/images/chandelier_cascade_crystal_1797258671289.jpg';
import sculpturalBrassImg from '../assets/images/chandelier_sculptural_brass_1797258671747.jpg';
import celestialOrbImg from '../assets/images/chandelier_celestial_orb_1797258670600.jpg';
import electricalPanelImg from '../assets/images/electrical_engineering_panel_1797258671995.jpg';
import penthouseAtriumImg from '../assets/images/installation_penthouse_atrium_1797258670705.jpg';

export type ChandelierCategory = 'All' | 'Crystal & Glass' | 'Sculptural Brass' | 'Linear & Dining';

export interface ChandelierPiece {
  id: string;
  name: string;
  collectionCode: string;
  category: Exclude<ChandelierCategory, 'All'>;
  summary: string;
  priceNgn: string;
  dimensions: string;
  dropRange: string;
  weightKg: number;
  lumens: string;
  kelvin: string;
  cri: string;
  dimming: string;
  cableSpec: string;
  finish: string;
  image?: string;
  blueprintVariant?: 'cascade' | 'atrium';
  availability: string;
}

export const WHATSAPP_DISPLAY = '0818 943 5316';
export const WHATSAPP_E164 = '2348189435316';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = heroChandelierImg;
export const ENGINEERING_IMAGE = electricalPanelImg;
export const PROJECT_ATRIUM_IMAGE = penthouseAtriumImg;

export const CHANDELIERS: ChandelierPiece[] = [
  {
    id: 'aurelia-tier',
    name: 'Aurelia Four-Tier Crystal Ring',
    collectionCode: 'KLL-01',
    category: 'Crystal & Glass',
    summary:
      'Concentric brushed champagne brass rings lined with precision-fluted K9 optical crystal prisms for shadowless warm radiance.',
    priceNgn: '₦4,850,000',
    dimensions: 'Ø 140 cm × H 115 cm',
    dropRange: '120 cm – 420 cm adjustable aircraft steel suspension',
    weightKg: 68,
    lumens: '14,200 lm',
    kelvin: '2700K – 3000K Tunable',
    cri: 'CRI 96+',
    dimming: 'DALI-2 / Triac Phase-Cut / 0-10V',
    cableSpec: '3 × 2.5 mm² Silicone-Sheathed Fire-Retardant Core',
    finish: 'Brushed Champagne Brass & Fluted K9 Crystal',
    image: cascadeCrystalImg,
    availability: 'Bespoke Order · 3–4 Weeks',
  },
  {
    id: 'solis-linear',
    name: 'Solis Alabaster Linear Suspension',
    collectionCode: 'KLL-02',
    category: 'Linear & Dining',
    summary:
      'Architectural solid brass truss suspending five hand-turned Spanish alabaster cylinders over dining tables and boardrooms.',
    priceNgn: '₦2,950,000',
    dimensions: 'L 185 cm × W 22 cm × H 78 cm',
    dropRange: '75 cm – 240 cm rigid brass downrods',
    weightKg: 29,
    lumens: '6,800 lm',
    kelvin: '2700K Warm Architectural',
    cri: 'CRI 97+',
    dimming: 'Lutron-Compatible Triac / DALI-2',
    cableSpec: '3 × 1.5 mm² Concealed Rod Feed',
    finish: 'Satin Brushed Brass & Honed Alabaster',
    image: sculpturalBrassImg,
    availability: 'In Showroom · Lagos Dispatch',
  },
  {
    id: 'vesper-branch',
    name: 'Vesper Cast-Bronze Opal Canopy',
    collectionCode: 'KLL-03',
    category: 'Sculptural Brass',
    summary:
      'Organic sand-cast bronze armature cradling seventeen mouth-blown triplex opal glass spheres for soft omnidirectional warmth.',
    priceNgn: '₦3,600,000',
    dimensions: 'L 160 cm × W 95 cm × H 64 cm',
    dropRange: '60 cm – 210 cm telescopic stem',
    weightKg: 34,
    lumens: '8,500 lm',
    kelvin: '2400K – 2700K Dim-to-Warm',
    cri: 'CRI 95+',
    dimming: 'ELV / Leading-Edge & Trailing-Edge Dimmer',
    cableSpec: '3 × 1.5 mm² Double-Insulated Copper',
    finish: 'Burnished Antique Bronze & Matte Opal Glass',
    image: celestialOrbImg,
    availability: 'Ready to Wire · 10 Days',
  },
  {
    id: 'sovereign-cascade',
    name: 'Sovereign Double-Height Stair Cascade',
    collectionCode: 'KLL-04',
    category: 'Crystal & Glass',
    summary:
      'Monumental vertical curtain of 128 milled brass flutes and faceted crystal finials engineered specifically for 6m+ foyers.',
    priceNgn: '₦9,400,000',
    dimensions: 'Ø 110 cm × H 360 cm',
    dropRange: '360 cm – 750 cm reinforced steel canopy',
    weightKg: 145,
    lumens: '22,400 lm',
    kelvin: '2700K – 4000K Scene Tunable',
    cri: 'CRI 96+',
    dimming: 'DALI-2 Dual-Zone + Motorized Winch Ready',
    cableSpec: '5 × 2.5 mm² Armoured Canopy Feed + Earth Bond',
    finish: 'Champagne Gold PVD & Optical Borosilicate',
    image: HERO_IMAGE,
    availability: 'Custom Engineered · Site Survey Included',
  },
  {
    id: 'monolith-prism',
    name: 'Monolith Hexagonal Atrium Array',
    collectionCode: 'KLL-05',
    category: 'Sculptural Brass',
    summary:
      'Interlocking geometric brass light-bars arranged in a stepped architectural helix for penthouses and triple-height lobbies.',
    priceNgn: '₦7,200,000',
    dimensions: 'Ø 165 cm × H 280 cm',
    dropRange: '240 cm – 600 cm tensioned cable matrix',
    weightKg: 96,
    lumens: '19,600 lm',
    kelvin: '3000K Architectural Neutral Warm',
    cri: 'CRI 95+',
    dimming: 'DALI-2 Addressable Individual Bars',
    cableSpec: '3 × 2.5 mm² Low-Voltage Remote Driver Bus',
    finish: 'Architectural Satin Brass & Frosted Polycarbonate Diffuser',
    image: PROJECT_ATRIUM_IMAGE,
    availability: 'Bespoke Order · 4 Weeks',
  },
  {
    id: 'corbel-line',
    name: 'Corbel Minimalist Fluted Tube Bar',
    collectionCode: 'KLL-06',
    category: 'Linear & Dining',
    summary:
      'Single-profile CNC-milled brass beam integrating glare-free downward task optics and ambient ceiling wash.',
    priceNgn: '₦2,150,000',
    dimensions: 'L 210 cm × W 9 cm × H 14 cm',
    dropRange: '80 cm – 260 cm braided coaxial suspension',
    weightKg: 18,
    lumens: '5,400 lm',
    kelvin: '2700K / 3000K Dual Channel',
    cri: 'CRI 98+',
    dimming: '0-10V / DALI-2 Independent Up-Down Control',
    cableSpec: '4 × 1.5 mm² Coaxial Shielded Feed',
    finish: 'Hand-Brushed Raw Brass & Micro-Louvre Baffle',
    blueprintVariant: 'cascade',
    availability: 'In Stock · Same-Week Installation',
  },
];

export interface EngineeringPillar {
  index: string;
  title: string;
  summary: string;
  specDetail: string;
}

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    index: '01',
    title: 'Certified Conduit & Distribution Architecture',
    summary:
      'Complete first-fix and retrofit wiring executed to IEC 60364 standards using 100% pure copper armoured cabling, RCBO earth-leakage protection, and balanced three-phase load distribution.',
    specDetail: 'BS 7671 / IEC 60364 Compliant · Thermal-Imaged Breakers',
  },
  {
    index: '02',
    title: 'Structural Rigging & Motorized Chandelier Hoists',
    summary:
      'Every double-height chandelier is anchored directly into reinforced concrete slabs or fabricated steel I-beam brackets—never drywall—with optional concealed electric maintenance winches.',
    specDetail: 'Up to 350 kg Dead-Load Rated · 4:1 Safety Factor Anchoring',
  },
  {
    index: '03',
    title: 'Flicker-Free DALI-2 & Architectural Scene Dimming',
    summary:
      'Precision brushed-brass wall keypads programmed for morning, entertaining, and late-evening scenes with zero LED hum, zero flicker on camera, and smooth 0.1% deep dimming.',
    specDetail: 'DALI-2 · Lutron Phase · 0-10V Constant-Current Drivers',
  },
  {
    index: '04',
    title: 'Clean Power Conditioning & Surge Isolation',
    summary:
      'Type 1+2 surge arresters and dedicated clean-power lighting sub-boards shield sensitive European LED drivers and crystal control gear from generator transfer spikes and grid harmonics.',
    specDetail: 'Type 1+2 SPD Protection · Dedicated Neutral Isolation',
  },
];

export type SpacePresetKey = 'foyer' | 'dining' | 'lounge' | 'lobby';

export interface SpacePreset {
  key: SpacePresetKey;
  label: string;
  areaSqm: string;
  lumensBase: number;
  spanCm: string;
  breakerAmps: number;
  cableGauge: string;
  riggingKg: number;
  recommendedPiece: string;
}

export const SPACE_PRESETS: SpacePreset[] = [
  {
    key: 'foyer',
    label: 'Double-Height Foyer',
    areaSqm: '38 m² Void',
    lumensBase: 14500,
    spanCm: '110 – 140 cm Ø',
    breakerAmps: 16,
    cableGauge: '2.5 mm² Flame-Retardant',
    riggingKg: 180,
    recommendedPiece: 'Sovereign Double-Height Stair Cascade',
  },
  {
    key: 'dining',
    label: 'Formal Dining Hall',
    areaSqm: '28 m² Room',
    lumensBase: 6400,
    spanCm: '165 – 210 cm Linear',
    breakerAmps: 10,
    cableGauge: '1.5 mm² Shielded Core',
    riggingKg: 65,
    recommendedPiece: 'Solis Alabaster Linear Suspension',
  },
  {
    key: 'lounge',
    label: 'Executive Living Suite',
    areaSqm: '45 m² Suite',
    lumensBase: 9200,
    spanCm: '140 – 175 cm Ø',
    breakerAmps: 16,
    cableGauge: '2.5 mm² Pure Copper',
    riggingKg: 110,
    recommendedPiece: 'Vesper Cast-Bronze Opal Canopy',
  },
  {
    key: 'lobby',
    label: 'Boutique Hotel Atrium',
    areaSqm: '85 m² Atrium',
    lumensBase: 21000,
    spanCm: '165 – 240 cm Helix',
    breakerAmps: 20,
    cableGauge: '4.0 mm² Armoured Feed',
    riggingKg: 320,
    recommendedPiece: 'Monolith Hexagonal Atrium Array',
  },
];

export interface MaterialSpec {
  id: string;
  name: string;
  code: string;
  alloy: string;
  surfaceTreatment: string;
  electricalNote: string;
  description: string;
  swatchGradient: string;
  accentHex: string;
}

export const MATERIAL_SPECS: MaterialSpec[] = [
  {
    id: 'champagne-brass',
    name: 'Brushed Champagne Brass',
    code: 'MAT-01 · C36000',
    alloy: 'Solid Architectural C36000 Brass',
    surfaceTreatment: '320-Grit Orbital Hand Brush + Clear Nano-Lacquer',
    electricalNote: 'Internal earth-continuity bonding across every modular joint',
    description:
      'Milled from solid brass billets rather than hollow plated steel, our champagne finish resists coastal humidity in Ikoyi and Victoria Island while developing an understated museum-grade warmth.',
    swatchGradient: 'linear-gradient(135deg, #D8BE84 0%, #B68D40 48%, #7F5F24 100%)',
    accentHex: '#B68D40',
  },
  {
    id: 'antique-bronze',
    name: 'Burnished Antique Bronze',
    code: 'MAT-02 · CuSn8',
    alloy: 'Sand-Cast Architectural Phosphor Bronze',
    surfaceTreatment: 'Hot Immersion Patination + Micro-Crystalline Wax Seal',
    electricalNote: 'High thermal mass dissipates LED junction heat passively',
    description:
      'Deep espresso-bronze undertones hand-relieved along chamfered edges to catch low-angle 2700K light without mirror glare.',
    swatchGradient: 'linear-gradient(135deg, #5F4C38 0%, #3A2D20 55%, #1E1711 100%)',
    accentHex: '#5F4C38',
  },
  {
    id: 'k9-crystal',
    name: 'Fluted K9 Optical Crystal',
    code: 'MAT-03 · nD 1.5168',
    alloy: 'Lead-Free High-Refractive Borosilicate & K9 Glass',
    surfaceTreatment: 'Diamond-Ground Vertical Flutes + Ultrasonic Polish',
    electricalNote: 'Zero UV yellowing under continuous 50,000-hour LED output',
    description:
      'Precision-cut vertical flutes break point-source LED beams into soft architectural ribbons of light, eliminating harsh glare from dining or staircase sightlines.',
    swatchGradient: 'linear-gradient(135deg, #FFFFFF 0%, #E7E3DB 52%, #CFC8BC 100%)',
    accentHex: '#CFC8BC',
  },
  {
    id: 'spanish-alabaster',
    name: 'Honed Spanish Alabaster',
    code: 'MAT-04 · CaSO4',
    alloy: 'Natural Quarried Aragon Translucent Alabaster',
    surfaceTreatment: 'Lathe-Turned Cylinders + Natural Matte Honing',
    electricalNote: 'Paired exclusively with 97+ CRI low-heat 2700K modules',
    description:
      'Every alabaster shade bears unrepeatable mineral veining that glows like warm candlelight when energized, turning structural stone into soft illumination.',
    swatchGradient: 'linear-gradient(135deg, #FBF7EE 0%, #EAE0CE 55%, #D3C3A8 100%)',
    accentHex: '#D3C3A8',
  },
];

export interface ProjectCaseStudy {
  id: string;
  title: string;
  location: string;
  scope: string;
  fixturesCount: string;
  totalLoad: string;
  ceilingHeight: string;
  timeline: string;
  beforeSummary: string;
  engineeringAction: string;
  outcomeMetric: string;
  image: string;
}

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'ikoyi-penthouse',
    title: 'Bourdillon Double-Height Penthouse',
    location: 'Old Ikoyi, Lagos',
    scope: 'Custom Atrium Chandelier + Complete DALI-2 Rewire',
    fixturesCount: '42 Architectural Luminaires',
    totalLoad: '18.4 kVA Balanced 3-Phase',
    ceilingHeight: '6.8 m Structural Void',
    timeline: '5 Weeks Turnkey',
    beforeSummary:
      'Exposed builder-grade gypsum ceiling lacked structural load framing and suffered severe voltage flicker during generator changeover.',
    engineeringAction:
      'Fabricated a concealed 6mm galvanized steel ceiling sub-frame rated to 350kg, installed dedicated Surge-Isolated lighting distribution, and commissioned 6-scene brass keypads.',
    outcomeMetric: 'Zero voltage flicker across 42 zones · 145 kg cascade suspended to ±1.5 mm plumb',
    image: PROJECT_ATRIUM_IMAGE,
  },
  {
    id: 'vi-gallery',
    title: 'Adeola Odeku Private Collector Lounge',
    location: 'Victoria Island, Lagos',
    scope: 'Sculptural Brass Pendants + Museum-Grade Track & Cove',
    fixturesCount: '28 Precision CRI 98+ Fixtures',
    totalLoad: '9.6 kVA Clean Sine-Wave Bus',
    ceilingHeight: '4.1 m Acoustic Coffered Ceiling',
    timeline: '3 Weeks Turnkey',
    beforeSummary:
      'Harsh 6500K commercial downlights flattened fine oil canvases and cast glare across polished travertine floors.',
    engineeringAction:
      'Re-zoned ceiling circuits into independent ambient, artwork accent, and central chandelier loops using 2700K CRI 98+ optics and recessed brass linear coves.',
    outcomeMetric: '38% reduction in connected wattage · Verified 98 CRI spectral accuracy on artwork',
    image: ENGINEERING_IMAGE,
  },
  {
    id: 'abuja-residence',
    title: 'Maitama Diplomatic Residence',
    location: 'Maitama, Abuja',
    scope: 'Grand Foyer Cascade + Full Perimeter Electrical Overhaul',
    fixturesCount: '64 Custom & Recessed Units',
    totalLoad: '24.0 kVA Dual-Inverter Sync',
    ceilingHeight: '7.4 m Stairwell Atrium',
    timeline: '6 Weeks Turnkey',
    beforeSummary:
      'Overloaded single-phase lighting sub-panels caused nuisance breaker trips whenever formal dining and foyer circuits ran together.',
    engineeringAction:
      'Replaced main lighting distribution with balanced 3-phase RCBO boards, motorized winch access for the 7.4m cascade, and automated twilight exterior scenes.',
    outcomeMetric: '100% phase load balance within 4% · Full maintenance lowering in under 90 seconds',
    image: HERO_IMAGE,
  },
  {
    id: 'lekki-villa',
    title: 'Phase 1 Waterfront Residence',
    location: 'Lekki Phase 1, Lagos',
    scope: 'Alabaster Dining Linears + Marine-Grade Coastal Cabling',
    fixturesCount: '31 Corrosion-Protected Fittings',
    totalLoad: '11.2 kVA Hybrid Solar-Ready',
    ceilingHeight: '3.8 m Open-Plan Living',
    timeline: '18 Days Turnkey',
    beforeSummary:
      'Saline lagoon humidity oxidized previous plated steel fixtures and corroded unsealed terminal blocks within 14 months.',
    engineeringAction:
      'Specified solid C36000 lacquered brass and cast bronze luminaires paired with IP65 silicone-sealed junction boxes and tinned copper conductors.',
    outcomeMetric: '10-year anti-corrosion hardware warranty · Seamless 200ms hybrid inverter transfer',
    image: sculpturalBrassImg,
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  detail: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Site Survey & Electrical Load Audit',
    duration: 'Days 1–2',
    detail:
      'Our electrical engineers measure ceiling structural thickness, phase balance, earthing resistance, and exact drop sightlines before recommending any chandelier scale.',
  },
  {
    step: '02',
    title: 'Photometric & Rigging Blueprint',
    duration: 'Days 3–6',
    detail:
      'We deliver scaled elevation drawings showing fixture diameter, drop clearance, lux distribution, breaker schedule, and brass keypad engraving.',
  },
  {
    step: '03',
    title: 'First-Fix Conduit & Steel Anchoring',
    duration: 'Week 2',
    detail:
      'Certified technicians pull fire-retardant copper feeds, mount recessed plaster-in driver boxes, and bolt rated steel suspension brackets directly into structural concrete.',
  },
  {
    step: '04',
    title: 'Precision Mounting & Scene Commissioning',
    duration: 'Final Handover',
    detail:
      'White-glove crystal dressing, laser-level alignment, full load testing on grid and backup power, and DALI dimming calibration with a 10-year wiring guarantee.',
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
  projectContext: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Before King Luxury Light stepped in, our 6.8-meter Ikoyi stairwell had no steel framing and unstable voltage. Their team engineered the concealed slab bracket, rewired the distribution board, and hung the cascade within 1.5 millimeters of plumb.',
    author: 'Engr. Tunde Adebayo',
    role: 'Principal Architect',
    organization: 'Adebayo & Partners Studio, Lagos',
    projectContext: 'Bourdillon Penthouse Commission',
  },
  {
    quote:
      'Most lighting vendors just drop boxes at the gate. King Luxury Light handled every first-fix conduit, calibrated our DALI dimming scenes so there is zero LED flicker, and delivered solid brass fixtures that elevate every dining space.',
    author: 'Amaka Okafor',
    role: 'Director of Interiors',
    organization: 'Sable & Stone Design House',
    projectContext: 'Victoria Island Collector Lounge',
  },
  {
    quote:
      'Our waterfront villa went through two sets of rusted fixtures before we switched to their solid bronze and lacquered brass line. Three rainy seasons later, both the metalwork and the hybrid power wiring perform flawlessly.',
    author: 'Dr. Babatunde Fashola-Williams',
    role: 'Private Homeowner',
    organization: 'Lekki Phase 1 Estate',
    projectContext: 'Waterfront Residence Overhaul',
  },
];
