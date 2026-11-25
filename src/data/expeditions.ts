import type { ImageKey } from './images';

export type ExpeditionCategory =
  | '8000m'
  | '7000m'
  | '6000m'
  | 'seven-summits'
  | 'international'
  | 'private'
  | 'trekking';

export interface CampStop {
  name: string;
  elevationMeters: number;
  note: string;
}

export interface ItineraryDay {
  day: string;
  title: string;
  altitude: string;
  description: string;
}

export interface EquipmentGroup {
  category: string;
  items: string[];
}

export interface DepartureWindow {
  season: string;
  dates: string;
  status: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Expedition {
  slug: string;
  name: string;
  subtitle: string;
  routeBase: 'expeditions' | 'trekking';
  primaryCategory: '8000m' | '7000m' | '6000m' | 'seven-summits' | 'trekking';
  categories: ExpeditionCategory[];
  continent?: 'Asia' | 'South America' | 'North America' | 'Africa' | 'Europe' | 'Antarctica' | 'Oceania';
  mapCoords?: { x: number; y: number };
  location: string;
  region: string;
  elevationMeters: number;
  elevationDisplay: string;
  durationDays: number;
  durationDisplay: string;
  difficulty: 'Alpine Grade V–VI (Extreme)' | 'Technical Alpine Grade IV' | 'Technical Alpine Grade III' | 'Glaciated Alpine Grade II' | 'Strenuous High-Altitude Trek' | 'Moderate-to-Challenging Trek';
  bestSeason: string;
  pricingLabel: string;
  featured: boolean;
  image: ImageKey;
  gallery: ImageKey[];
  heroIntro: string;
  overview: string[];
  highlights: string[];
  camps: CampStop[];
  itinerary: ItineraryDay[];
  acclimatization: string;
  accommodation: string;
  mealsAndLogistics: string;
  teamRatio: string;
  safetyAndMedical: string;
  requiredExperience: string;
  equipmentCategories: EquipmentGroup[];
  included: string[];
  excluded: string[];
  departureWindows: DepartureWindow[];
  faqs: FaqItem[];
}

const GEAR_8000M: EquipmentGroup[] = [
  {
    category: 'High-Altitude Outerwear',
    items: [
      'One-piece 8,000m expedition down suit with reinforced knees and seat',
      '3-layer GORE-TEX Pro alpine hardshell jacket and full-zip salopettes',
      'Midweight grid-fleece jacket and merino 260gsm base layers (2 sets)',
      'Expedition windproof down mitts, technical ice gloves, and liner gloves',
    ],
  },
  {
    category: 'Footwear & Traction',
    items: [
      '8,000m triple-insulated high-altitude mountaineering boots',
      'Approach trekking boots (waterproof Vibram sole) for base camp trail',
      '12-point steel crampons fitted to 8,000m boots with anti-balling plates',
      'Expedition vapor-barrier socks and heavyweight merino mountaineering socks',
    ],
  },
  {
    category: 'Technical Climbing Hardware',
    items: [
      'UIAA-certified alpine climbing harness with gear loops and adjustable leg loops',
      'Ascender (Jumar) right or left hand with safety tether and foot loop',
      'Figure-8 or tube belay/rappel device with 4 HMS locking carabiners',
      'Classic 55–65cm mountaineering ice axe, UIAA helmet, and glacier goggles (Cat. 4)',
    ],
  },
  {
    category: 'Sleep & Personal Medical',
    items: [
      '-40°C expedition down sleeping bag plus -15°C bag for Base Camp',
      'Insulated inflatable sleeping pad (R-value 5.0+) and closed-cell foam mat',
      'Personal first-aid kit, blister care, SPF 50+ lip/skin block, 2x insulated 1L bottles',
      'High-lumen headlamp (400+ lm) with cold-weather lithium spare batteries',
    ],
  },
];

const GEAR_ALPINE_PEAK: EquipmentGroup[] = [
  {
    category: 'Alpine Layering',
    items: [
      '800-fill hooded expedition down parka for summit push and camps',
      'Breathable waterproof hardshell jacket and alpine softshell trousers',
      'Merino wool thermal top and bottom layers (200–250gsm)',
      'Insulated lobster/guide gloves, midweight softshell gloves, and fleece liners',
    ],
  },
  {
    category: 'Boots & Crampons',
    items: [
      'Double-insulated 6,000m–7,000m mountaineering boots (B2/B3 rigid sole)',
      '12-point semi-automatic or step-in steel crampons',
      'Waterproof approach boots for valley trekking stages',
    ],
  },
  {
    category: 'Technical Hardware',
    items: [
      'Lightweight alpine harness, UIAA helmet, and glacier sunglasses (Cat. 3/4)',
      'Ascender (Jumar), belay/rappel device, 2 cowstails, and 4 locking carabiners',
      'General mountaineering ice axe (55–65cm) and collapsible trekking poles',
    ],
  },
  {
    category: 'Camp & Hydration',
    items: [
      '-25°C expedition sleeping bag and insulated R-4.5+ sleeping pad',
      'Headlamp with spare batteries and 2x Nalgene 1L wide-mouth bottles with thermal sleeves',
      '55–65L alpine climbing pack plus 90–120L waterproof expedition duffel',
    ],
  },
];

const GEAR_TREK: EquipmentGroup[] = [
  {
    category: 'Trail & Lodge Layering',
    items: [
      '800-fill packable down jacket for mornings and high passes',
      'Waterproof breathable rain/wind shell jacket and pants',
      'Trekking trousers, thermal base layers, and breathable merino trail shirts',
      'Warm fleece beanie, sun cap, neck gaiter, and windproof trekking gloves',
    ],
  },
  {
    category: 'Footwear',
    items: [
      'Broken-in mid-cut waterproof trekking boots with Vibram traction',
      'Microspikes / slip-on traction chains for icy high passes',
      'Camp shoes or insulated down booties for teahouse evenings',
    ],
  },
  {
    category: 'Trekking Essentials',
    items: [
      '30–35L daypack with rain cover and 80L duffel bag (provided/porter carried)',
      'Adjustable carbon/aluminum trekking poles and UV-400 glacier sunglasses',
      '-15°C four-season sleeping bag and silk/fleece liner',
    ],
  },
  {
    category: 'Hydration & Health',
    items: [
      '2x 1L reusable water bottles plus water purification tablets or SteriPEN',
      'Personal blister kit, pulse oximeter (guide carries team unit), and high-SPF sunscreen',
      'Headlamp with spare batteries and power bank for high-altitude charging',
    ],
  },
];

const INCLUDED_8000M = [
  'Government climbing royalty, expedition permit fees, Sagarmatha/region conservation fees, and liaison officer coordination',
  'All Kathmandu airport transfers and boutique hotel accommodation in Kathmandu (twin/single occupancy as requested)',
  'Domestic mountain flights or private overland transfers and full porter/yak cargo logistics to Base Camp',
  'Dedicated 1:1 personal Climbing Sherpa support above Base Camp, including summit-day oxygen logistics',
  'Summit House heated Base Camp dining dome, individual spacious walk-in sleeping tents, shower/toilet tents, and solar/generator power',
  'Three freshly prepared expedition meals daily at Base Camp plus high-altitude freeze-dried/boil-in-bag rations for upper camps',
  'Poisk or Summit Oxygen high-flow supplemental oxygen cylinders, TopOut/Summit regulators, and dual masks per climber (standard 8,000m allocation)',
  'Satellite communications, daily Swiss/Meteotest high-altitude weather forecasting, VHF radios, and hyperbaric Gamow bag at Base Camp',
  'Comprehensive medical kit, base camp health monitoring, and emergency helicopter evacuation coordination (billed to client insurance)',
];

const EXCLUDED_EXPEDITION = [
  'International airfare to and from Kathmandu (or Islamabad / international gateway)',
  'Nepalese or host-country entry visa fees and personal travel/high-altitude helicopter rescue insurance (mandatory)',
  'Personal mountaineering clothing, 8,000m/6,000m boots, sleeping bag, and technical hardware',
  'Personal extra oxygen cylinders beyond standard expedition allocation, extra satellite data usage, and bar/laundry bills in Kathmandu',
  'Customary end-of-expedition summit bonus and staff gratuities for Climbing Sherpa and Base Camp crew',
];

const INCLUDED_TREK = [
  'All Kathmandu airport transfers and curated boutique hotel stays in Kathmandu with breakfast',
  'Domestic flights (e.g., Lukla / Pokhara / Jomsom) or private 4x4 overland transport as per route',
  'All national park permits, TIMS cards, and restricted area permits (Upper Mustang / Manaslu / Kanchenjunga)',
  'Experienced government-licensed Himalayan trekking leader and assistant guides',
  'Porter support (one porter per two trekkers, up to 15kg personal duffel allowance per guest)',
  'Best available private-room mountain lodges / teahouses along the route and all three daily meals during the trek',
  'Medical kit, daily blood-oxygen (SpO2) checks, VHF/satellite emergency communication, and evacuation coordination',
];

const EXCLUDED_TREK = [
  'International flights and Nepal entry visa fees',
  'Mandatory high-altitude trekking & emergency helicopter evacuation insurance',
  'Lunch and dinner in Kathmandu, personal beverages, hot showers, Wi-Fi, and battery charging fees at mountain lodges',
  'Personal trekking gear, sleeping bag, and tips for guides and porters',
];

function buildStandardExpedition(cfg: {
  slug: string;
  name: string;
  subtitle: string;
  primaryCategory: '8000m' | '7000m' | '6000m' | 'seven-summits';
  categories: ExpeditionCategory[];
  continent?: Expedition['continent'];
  mapCoords?: { x: number; y: number };
  location: string;
  region: string;
  elevationMeters: number;
  elevationDisplay: string;
  durationDays: number;
  difficulty: Expedition['difficulty'];
  bestSeason: string;
  featured?: boolean;
  image: ImageKey;
  gallery: ImageKey[];
  heroIntro: string;
  overview: string[];
  highlights: string[];
  camps: CampStop[];
  itinerary: ItineraryDay[];
  acclimatization: string;
  accommodation: string;
  mealsAndLogistics: string;
  teamRatio: string;
  safetyAndMedical: string;
  requiredExperience: string;
  departureWindows: DepartureWindow[];
  faqs: FaqItem[];
}): Expedition {
  const is8k = cfg.primaryCategory === '8000m';
  return {
    ...cfg,
    routeBase: 'expeditions',
    durationDisplay: `${cfg.durationDays} Days`,
    pricingLabel: 'Enquiry Only · Custom Expedition Dossier',
    featured: Boolean(cfg.featured),
    equipmentCategories: is8k ? GEAR_8000M : GEAR_ALPINE_PEAK,
    included: INCLUDED_8000M,
    excluded: EXCLUDED_EXPEDITION,
  };
}

function buildTrek(cfg: {
  slug: string;
  name: string;
  subtitle: string;
  location: string;
  region: string;
  elevationMeters: number;
  elevationDisplay: string;
  durationDays: number;
  difficulty: Expedition['difficulty'];
  bestSeason: string;
  featured?: boolean;
  image: ImageKey;
  gallery: ImageKey[];
  heroIntro: string;
  overview: string[];
  highlights: string[];
  camps: CampStop[];
  itinerary: ItineraryDay[];
  acclimatization: string;
  accommodation: string;
  mealsAndLogistics: string;
  requiredExperience: string;
  departureWindows: DepartureWindow[];
  faqs: FaqItem[];
}): Expedition {
  return {
    ...cfg,
    routeBase: 'trekking',
    primaryCategory: 'trekking',
    categories: ['trekking', 'private'],
    continent: 'Asia',
    durationDisplay: `${cfg.durationDays} Days`,
    pricingLabel: 'Enquiry Only · Private or Small Group',
    featured: Boolean(cfg.featured),
    teamRatio: 'Licensed Trekking Lead + Assistant Guides + Local Porter Crew',
    safetyAndMedical:
      'Daily morning and evening SpO2 pulse-oximetry monitoring, Lake Louise AMS symptom scoring, wilderness first-aid kits, and 24/7 Kathmandu helicopter evacuation desk.',
    equipmentCategories: GEAR_TREK,
    included: INCLUDED_TREK,
    excluded: EXCLUDED_TREK,
  };
}

export const EXPEDITIONS: Expedition[] = [
  // =========================================================
  // 14 EIGHT-THOUSANDERS
  // =========================================================
  buildStandardExpedition({
    slug: 'everest',
    name: 'Mount Everest',
    subtitle: 'South Col Route · Nepal',
    primaryCategory: '8000m',
    categories: ['8000m', 'seven-summits', 'private'],
    continent: 'Asia',
    mapCoords: { x: 706, y: 214 },
    location: 'Khumbu Region, Nepal',
    region: 'Mahalangur Himal',
    elevationMeters: 8848.86,
    elevationDisplay: '8,848.86m',
    durationDays: 60,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'April – May (Spring)',
    featured: true,
    image: 'everestDawn',
    gallery: ['everestDawn', 'baseCamp', 'sherpaRidge', 'khumbuTrail'],
    heroIntro:
      'The world’s highest summit via the historic South Col line, supported by Kathmandu-led logistics, personal 1:1 Climbing Sherpa teams, and disciplined acclimatization.',
    overview: [
      'Ascending Mount Everest from Nepal demands far more than physical endurance; it requires methodical logistical precision across sixty days in the Khumbu Himalaya. From the stone trails of Namche Bazaar to the shifting seracs of the Khumbu Icefall and the exposed crest of the Hillary Step, every rotation is timed to physiological adaptation and verified weather windows.',
      'Summit House structures our Everest South Col programme around low client-to-guide ratios, private heated Base Camp quarters, dedicated 1:1 personal Climbing Sherpa support, and redundant high-flow oxygen systems calibrated prior to departure.',
    ],
    highlights: [
      'Acclimatization rotations through the Khumbu Valley, Lobuche East, and Western Cwm',
      'Private walk-in sleeping tents, dining lounge, and medical station at Everest Base Camp (5,364m)',
      'Dedicated 1:1 personal Climbing Sherpa above Base Camp with redundant oxygen regulators',
      'High-resolution daily upper-tropospheric jet stream forecasting from dedicated meteorologists',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 5364, note: 'Khumbu Glacier moraine headquarters & medical hub' },
      { name: 'Camp I', elevationMeters: 6065, note: 'Upper lip of the Khumbu Icefall into Western Cwm' },
      { name: 'Camp II', elevationMeters: 6400, note: 'Advance Base Camp beneath the Lhotse Face' },
      { name: 'Camp III', elevationMeters: 7200, note: 'Anchored snow shelves mid-Lhotse Face' },
      { name: 'Camp IV (South Col)', elevationMeters: 7906, note: 'High pass launch point for the summit ridge' },
      { name: 'Summit', elevationMeters: 8848.86, note: 'Southeast Ridge via Balcony, South Summit & Hillary Step' },
    ],
    itinerary: [
      { day: 'Days 01–03', title: 'Arrival in Kathmandu & Expedition Briefing', altitude: '1,400m', description: 'Equipment audit, Ministry of Tourism permit clearance, oxygen mask fitting, and welcome dinner.' },
      { day: 'Days 04–12', title: 'Lukla Flight & Khumbu Valley Approach', altitude: '2,860m – 5,364m', description: 'Gradual trek via Phakding, Namche Bazaar, Tengboche, Dingboche, and Lobuche to Everest Base Camp.' },
      { day: 'Days 13–20', title: 'Puja Ceremony & Base Camp Skills Training', altitude: '5,364m', description: 'Traditional Sherpa Puja blessing, fixed-line ladder drills, and ascender/rappel proficiency sessions.' },
      { day: 'Days 21–35', title: 'Acclimatization Rotations (Camp I – Camp III)', altitude: '6,065m – 7,200m', description: 'Two structured rotations through the Khumbu Icefall and Western Cwm, sleeping at Camp II and touching Camp III on the Lhotse Face.' },
      { day: 'Days 36–43', title: 'Active Rest & Weather Window Staging', altitude: '4,240m – 5,364m', description: 'Optional descent to Pheriche/Namche for dense-air recovery while meteorologists track the May jet stream drop.' },
      { day: 'Days 44–52', title: 'Summit Push via South Col', altitude: '7,906m – 8,848.86m', description: 'Climb to Camp II, Camp III, and Camp IV on the South Col, followed by nocturnal ascent over the Balcony and South Summit.' },
      { day: 'Days 53–60', title: 'Descent, Base Camp Pack-Out & Kathmandu Return', altitude: '5,364m – 1,400m', description: 'Full clean-up audit, trek or helicopter return to Lukla, flight to Kathmandu, and debriefing.' },
    ],
    acclimatization:
      'Staged 9-day valley approach with rest days in Namche Bazaar (3,440m) and Dingboche (4,410m), followed by two progressive Western Cwm rotations touching 7,200m prior to summit staging.',
    accommodation:
      'Five-star Kathmandu hotel before and after expedition; curated mountain lodges during the Khumbu trek; heated individual expedition tents at Base Camp; alpine dome tents at Camps I–IV.',
    mealsAndLogistics:
      'Experienced Himalayan Base Camp culinary crew preparing fresh high-calorie meals, bakery items, and hydration protocols; freeze-dried and boil-in-bag rations above Camp II.',
    teamRatio: '1:1 Personal Climbing Sherpa Ratio + Lead IFMGA / Senior Expedition Director',
    safetyAndMedical:
      'Base Camp medical tent staffed during peak rotation windows, portable hyperbaric Gamow chamber, continuous SpO2 checks, VHF/Garmin InReach tracking, and pre-coordinated helicopter evacuation.',
    requiredExperience:
      'Prior ascent of at least one 6,500m–7,000m+ peak (such as Ama Dablam, Himlung, Aconcagua, or Denali), confident crampon and jumar efficiency on steep ice, and sustained multi-day winter endurance.',
    departureWindows: [
      { season: 'Spring Window (Pre-Monsoon)', dates: 'Provisional: Late March – Late May', status: 'Accepting Dossier Applications' },
    ],
    faqs: [
      {
        question: 'What is the prerequisite climb before applying for Mount Everest?',
        answer: 'Applicants should demonstrate prior high-altitude experience above 6,500m–7,000m, proficiency on fixed lines with ascenders and descenders, and recent endurance conditioning.',
      },
      {
        question: 'How is supplemental oxygen managed?',
        answer: 'Each climber receives calibrated high-flow regulators, two masks, and standard expedition cylinder caches stocked from Camp II upward, carried and staged by our Sherpa support team.',
      },
    ],
  }),

  buildStandardExpedition({
    slug: 'k2',
    name: 'K2',
    subtitle: 'Abruzzi Spur · Karakoram, Pakistan',
    primaryCategory: '8000m',
    categories: ['8000m', 'international', 'private'],
    location: 'Baltoro Muztagh, Gilgit-Baltistan, Pakistan',
    region: 'Karakoram Range',
    elevationMeters: 8611,
    elevationDisplay: '8,611m',
    durationDays: 62,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'June – August (Summer)',
    featured: true,
    image: 'k2Karakoram',
    gallery: ['k2Karakoram', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'The Savage Mountain via the classic Abruzzi Spur—a sustained, steep technical challenge of rock, black ice, House’s Chimney, and the Bottleneck.',
    overview: [
      'Rising sharply above the Godwin-Austen Glacier, K2 presents far steeper sustained technical climbing than any eight-thousander in Nepal. Rock barriers, exposed knife-edge snow arêtes, and rapidly shifting Karakoram weather demand decisive alpine competence.',
      'Summit House coordinates our K2 expeditions in partnership with seasoned Nepalese high-altitude Climbing Sherpas and vetted Karakoram logistics crews from Islamabad and Skardu to Concordia.',
    ],
    highlights: [
      'Baltoro Glacier approach via Askole and Concordia amphitheater',
      'Technical fixed-line progression through House’s Chimney, Black Pyramid, and the Shoulder',
      'Senior Nepalese Climbing Sherpa team paired with local Balti high-altitude porters',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 5150, note: 'Godwin-Austen Glacier moraine' },
      { name: 'Camp I', elevationMeters: 6065, note: 'Exposed ridge shelf above base gully' },
      { name: 'Camp II', elevationMeters: 6700, note: 'Below House’s Chimney rock pitch' },
      { name: 'Camp III', elevationMeters: 7350, note: 'Top of the Black Pyramid' },
      { name: 'Camp IV', elevationMeters: 7960, note: 'The Shoulder beneath the Bottleneck' },
      { name: 'Summit', elevationMeters: 8611, note: 'Traverse under the Great Serac to crest' },
    ],
    itinerary: [
      { day: 'Days 01–04', title: 'Islamabad Arrival & Skardu Transfer', altitude: '500m – 2,228m', description: 'Briefing, domestic flight or Karakoram Highway drive to Skardu.' },
      { day: 'Days 05–13', title: 'Askole to Concordia & K2 Base Camp', altitude: '3,050m – 5,150m', description: 'Trek along the Baltoro Glacier past Trango Towers and Broad Peak to Base Camp.' },
      { day: 'Days 14–40', title: 'Abruzzi Spur Rotations (Camps I–III)', altitude: '6,065m – 7,350m', description: 'Acclimatization rotations ascending House’s Chimney and the Black Pyramid.' },
      { day: 'Days 41–51', title: 'Summit Window via the Shoulder & Bottleneck', altitude: '7,960m – 8,611m', description: 'Ascent through the Bottleneck couloir and traverse onto the summit snowfield.' },
      { day: 'Days 52–62', title: 'Return Trek via Baltoro & Islamabad Departure', altitude: '5,150m – 500m', description: 'Trek out to Askole, jeep to Skardu, and return flight to Islamabad.' },
    ],
    acclimatization:
      'Nine-day Baltoro approach to 5,150m followed by two rotations reaching 6,700m and 7,350m before staging on the Shoulder.',
    accommodation: 'Serena/boutique hotels in Islamabad and Skardu; expedition Base Camp dome tents; high-altitude alpine tents.',
    mealsAndLogistics: 'Dedicated expedition kitchen crew at Base Camp with fresh Skardu produce and high-altitude summit rations.',
    teamRatio: '1:1 Nepalese High-Altitude Climbing Sherpa per member',
    safetyAndMedical: 'Askole/BC medical station, satellite weather forecasting, hyperbaric chamber, and Pakistan Army Askari helicopter rescue coordination.',
    requiredExperience:
      'Mandatory prior 8,000m summit or multiple technical 7,000m+ ascents; strong mixed rock and steep ice crampon skills.',
    departureWindows: [
      { season: 'Karakoram Summer Window', dates: 'Provisional: Mid-June – Mid-August', status: 'Application Review Required' },
    ],
    faqs: [
      {
        question: 'Can first-time 8,000m climbers join K2?',
        answer: 'No. K2 requires verified previous success on an 8,000m peak or equivalent technical high-altitude expeditions.',
      },
    ],
  }),

  buildStandardExpedition({
    slug: 'kangchenjunga',
    name: 'Kangchenjunga',
    subtitle: 'Southwest Face · Eastern Nepal',
    primaryCategory: '8000m',
    categories: ['8000m', 'private'],
    location: 'Taplejung, Eastern Nepal',
    region: 'Kangchenjunga Himal',
    elevationMeters: 8586,
    elevationDisplay: '8,586m',
    durationDays: 56,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'April – May (Spring)',
    featured: false,
    image: 'manasluMassif',
    gallery: ['manasluMassif', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'The world’s third-highest peak in Nepal’s remote far east—a long, serious glaciated ascent prized by experienced eight-thousander mountaineers.',
    overview: [
      'Remote, expansive, and deeply atmospheric, Kangchenjunga sits on the border of eastern Nepal and Sikkim. Without the crowds of the Khumbu, its Southwest Face from Yalung Glacier demands self-reliance and stamina.',
      'Following historic mountaineering respect for local Sikkimese and Nepali traditions, climbers halt a few steps below the highest rock pinnacle.',
    ],
    highlights: [
      'Remote Yalung Glacier Base Camp (5,400m) far from commercial trekking corridors',
      'Four-camp high-altitude progression across steep icefalls and mixed gullies',
      'Experienced Eastern Nepal and Sherpa climbing team',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 5400, note: 'Pangpema / Yalung Glacier' },
      { name: 'Camp I', elevationMeters: 6150, note: 'Upper icefall crest' },
      { name: 'Camp II', elevationMeters: 6800, note: 'Glacial plateau below Great Shelf' },
      { name: 'Camp III', elevationMeters: 7450, note: 'Upper face ridge' },
      { name: 'Camp IV', elevationMeters: 7850, note: 'Summit staging bench' },
      { name: 'Summit', elevationMeters: 8586, note: 'Mixed summit ridge finish' },
    ],
    itinerary: [
      { day: 'Days 01–03', title: 'Kathmandu Briefing & Bhadrapur Flight', altitude: '1,400m', description: 'Gear check, permits, and eastern domestic flight.' },
      { day: 'Days 04–14', title: 'Approach through Taplejung to Base Camp', altitude: '1,820m – 5,400m', description: 'Lush cardamom valleys rising into glacial alpine terrain.' },
      { day: 'Days 15–38', title: 'Acclimatization Rotations (Camps I–III)', altitude: '6,150m – 7,450m', description: 'Fixed-rope rotations establishing high camps on the Southwest Face.' },
      { day: 'Days 39–48', title: 'Summit Push from Camp IV', altitude: '7,850m – 8,586m', description: 'Long summit day climbing above 8,500m.' },
      { day: 'Days 49–56', title: 'Return Trek & Kathmandu Debrief', altitude: '5,400m – 1,400m', description: 'Descent to roadhead/airstrip and flight back to Kathmandu.' },
    ],
    acclimatization: 'Long 10-day valley approach followed by two rotations to Camp II and Camp III.',
    accommodation: 'Kathmandu boutique hotel, rustic village teahouses on approach, full Base Camp tents.',
    mealsAndLogistics: 'Dedicated expedition cooks, yak/porter supply lines from Taplejung.',
    teamRatio: '1:1 Personal Climbing Sherpa above Base Camp',
    safetyAndMedical: 'Full remote medical kit, hyperbaric chamber, satellite telemetry, and emergency heli-charter protocol.',
    requiredExperience: 'Previous 8,000m summit or substantial 7,000m+ expedition record.',
    departureWindows: [{ season: 'Spring Window', dates: 'Provisional: April – May', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Why is Kangchenjunga considered more remote than Everest?', answer: 'Its approach begins in Taplejung far from Kathmandu with fewer support camps on the mountain, requiring stronger autonomous logistics.' }],
  }),

  buildStandardExpedition({
    slug: 'lhotse',
    name: 'Lhotse',
    subtitle: 'West Face · Khumbu, Nepal',
    primaryCategory: '8000m',
    categories: ['8000m', 'private'],
    location: 'Khumbu Region, Nepal',
    region: 'Mahalangur Himal',
    elevationMeters: 8516,
    elevationDisplay: '8,516m',
    durationDays: 50,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'April – May (Spring)',
    featured: true,
    image: 'everestDawn',
    gallery: ['everestDawn', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'The fourth-highest peak on Earth, sharing the Khumbu Icefall and Western Cwm with Everest before carving steeply up the famous Lhotse Couloir.',
    overview: [
      'Lhotse shares the approach and lower camps of Everest’s South Col route before diverging sharply above the Yellow Band toward Camp IV on the West Face. Its narrow, steep summit couloir offers one of the purest finishes among the eight-thousanders.',
      'Climbers may tackle Lhotse as a focused standalone 8,516m expedition or pair it with Everest under specialized dual-permit logistics.',
    ],
    highlights: [
      'Shared Khumbu Base Camp infrastructure with dedicated Lhotse Camp IV team',
      'Dramatic 50-degree snow and ice ascent up the Lhotse Couloir',
      'Shorter exposure window above 8,000m compared to Everest',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 5364, note: 'Khumbu Glacier' },
      { name: 'Camp I', elevationMeters: 6065, note: 'Western Cwm' },
      { name: 'Camp II', elevationMeters: 6400, note: 'Advance Base Camp' },
      { name: 'Camp III', elevationMeters: 7200, note: 'Lhotse Face' },
      { name: 'Camp IV', elevationMeters: 7850, note: 'Base of Lhotse Couloir' },
      { name: 'Summit', elevationMeters: 8516, note: 'Sharp rocky summit crest' },
    ],
    itinerary: [
      { day: 'Days 01–12', title: 'Kathmandu to Everest/Lhotse Base Camp', altitude: '1,400m – 5,364m', description: 'Trek through Khumbu Valley with acclimatization stops.' },
      { day: 'Days 13–34', title: 'Western Cwm & Lhotse Face Rotations', altitude: '6,065m – 7,200m', description: 'Icefall training and two rotations up to Camp III.' },
      { day: 'Days 35–44', title: 'Lhotse Camp IV & Summit Couloir Push', altitude: '7,850m – 8,516m', description: 'Ascend directly up the Reiss Couloir to the narrow 8,516m summit.' },
      { day: 'Days 45–50', title: 'Descent & Kathmandu Return', altitude: '5,364m – 1,400m', description: 'Return via Lukla to Kathmandu.' },
    ],
    acclimatization: 'Identical disciplined Khumbu acclimatization curve with rotations to Camp III (7,200m).',
    accommodation: 'Kathmandu luxury hotel, Khumbu lodges, private Base Camp tents.',
    mealsAndLogistics: 'Full Base Camp culinary team and high-altitude freeze-dried meals.',
    teamRatio: '1:1 Personal Climbing Sherpa',
    safetyAndMedical: 'Base Camp medical team, Gamow bag, oxygen systems, helicopter evacuation coordination.',
    requiredExperience: 'Prior ascent of a 6,500m–7,000m+ technical mountain.',
    departureWindows: [{ season: 'Spring Window', dates: 'Provisional: April – May', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Can Lhotse be combined with Everest?', answer: 'Yes, qualified climbers can request a custom Everest–Lhotse dual-permit dossier with extended oxygen support.' }],
  }),

  buildStandardExpedition({
    slug: 'makalu',
    name: 'Makalu',
    subtitle: 'Northwest Ridge · Makalu Barun, Nepal',
    primaryCategory: '8000m',
    categories: ['8000m', 'private'],
    location: 'Sankhuwasabha, Eastern Nepal',
    region: 'Makalu Barun National Park',
    elevationMeters: 8485,
    elevationDisplay: '8,485m',
    durationDays: 54,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'April – May (Spring)',
    image: 'amaDablam',
    gallery: ['amaDablam', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'A stark granite and ice pyramid standing isolated east of Everest—renowned for exposed mixed climbing above the Makalu La.',
    overview: [
      'Makalu’s unmistakable four-sided pyramid rises above the untouched Barun Valley. Its Northwest Ridge route pairs sustained glacial climbing up to Makalu La (7,400m) with crisp exposed rock and snow pitches near the summit.',
    ],
    highlights: [
      'Trek through lush Makalu Barun valleys into high glacial moraine',
      'Scenic Base Camp at 5,700m overlooking the Barun Glacier',
      'Technical ridge climbing above Makalu La',
    ],
    camps: [
      { name: 'Advance Base Camp', elevationMeters: 5700, note: 'Upper Barun moraine' },
      { name: 'Camp I', elevationMeters: 6400, note: 'Glacial basin' },
      { name: 'Camp II', elevationMeters: 6850, note: 'Below Makalu La headwall' },
      { name: 'Camp III', elevationMeters: 7400, note: 'Makalu La col' },
      { name: 'Camp IV', elevationMeters: 7800, note: 'Northwest Ridge terrace' },
      { name: 'Summit', elevationMeters: 8485, note: 'Exposed summit knife-edge' },
    ],
    itinerary: [
      { day: 'Days 01–14', title: 'Kathmandu, Tumlingtar & Barun Approach', altitude: '1,400m – 5,700m', description: 'Flight to Tumlingtar and scenic trek up the Barun Valley to ABC.' },
      { day: 'Days 15–38', title: 'Rotations to Camp II & Makalu La', altitude: '6,400m – 7,400m', description: 'Establish camps and acclimatize on the snow headwall.' },
      { day: 'Days 39–47', title: 'Northwest Ridge Summit Push', altitude: '7,800m – 8,485m', description: 'High camp staging and technical summit ridge climb.' },
      { day: 'Days 48–54', title: 'Return to Tumlingtar & Kathmandu', altitude: '5,700m – 1,400m', description: 'Descent through Makalu Barun corridor.' },
    ],
    acclimatization: 'Gradual Barun ascent plus rotations up to Makalu La.',
    accommodation: 'Kathmandu hotel, village teahouses/tents, ABC expedition camp.',
    mealsAndLogistics: 'Full ABC kitchen staff and dedicated Makalu Sherpa rigging team.',
    teamRatio: '1:1 Personal Climbing Sherpa',
    safetyAndMedical: 'Medical kit, Gamow chamber, satellite weather, helicopter rescue protocol.',
    requiredExperience: 'Previous 8,000m or technical 7,000m+ peak experience.',
    departureWindows: [{ season: 'Spring Window', dates: 'Provisional: April – May', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'How technical is Makalu compared to Manaslu?', answer: 'Makalu is noticeably steeper and more exposed, particularly on the headwall below Makalu La and the final mixed summit ridge.' }],
  }),

  buildStandardExpedition({
    slug: 'cho-oyu',
    name: 'Cho Oyu',
    subtitle: 'Northwest Ridge · Tibet / Nepal Frontier',
    primaryCategory: '8000m',
    categories: ['8000m', 'international', 'private'],
    location: 'Mahalangur Himal, Nepal–Tibet Border',
    region: 'Tingri / Khumbu Frontier',
    elevationMeters: 8188,
    elevationDisplay: '8,188m',
    durationDays: 42,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'April – May & September – October',
    image: 'sevenSummits',
    gallery: ['sevenSummits', 'baseCamp', 'everestDawn'],
    heroIntro:
      'Known in Tibetan as the Turquoise Goddess, Cho Oyu’s Northwest Ridge is widely respected as an approachable technical introduction to 8,000m mountaineering.',
    overview: [
      'Sitting west of Everest on the Nepal–Tibet frontier, Cho Oyu offers consistent snow slopes, straightforward glacial navigation, and vehicle-assisted access to Chinese Base Camp when Tibet permits are open.',
    ],
    highlights: [
      'High-plateau acclimatization in Tingri prior to Advance Base Camp (5,700m)',
      'Clear progression across three upper camps',
      'Expansive summit plateau overlooking Everest and Lhotse',
    ],
    camps: [
      { name: 'Advance Base Camp', elevationMeters: 5700, note: 'Gyabrag Glacier' },
      { name: 'Camp I', elevationMeters: 6400, note: 'Snow ridge above scree slopes' },
      { name: 'Camp II', elevationMeters: 7100, note: 'Above Ice Cliff' },
      { name: 'Camp III', elevationMeters: 7500, note: 'Summit launch bench' },
      { name: 'Summit', elevationMeters: 8188, note: 'Broad summit snow plateau' },
    ],
    itinerary: [
      { day: 'Days 01–10', title: 'Kathmandu, Kerung/Lhasa & Tingri Acclimatization', altitude: '1,400m – 4,300m', description: 'Permit clearance and staged Tibetan plateau acclimatization.' },
      { day: 'Days 11–16', title: 'Chinese Base Camp to Advance Base Camp', altitude: '4,900m – 5,700m', description: 'Yak caravan trek up to ABC beneath the Northwest Face.' },
      { day: 'Days 17–30', title: 'Rotations through Camp I & Camp II', altitude: '6,400m – 7,100m', description: 'Fixed-line skills on the Ice Cliff and acclimatization.' },
      { day: 'Days 31–37', title: 'Camp III & Summit Push', altitude: '7,500m – 8,188m', description: 'Final ascent across Yellow Band rock steps to summit plateau.' },
      { day: 'Days 38–42', title: 'Return to Kathmandu', altitude: '5,700m – 1,400m', description: 'Overland exit and Kathmandu celebration.' },
    ],
    acclimatization: 'Gradual Tibetan plateau stops before establishing ABC at 5,700m.',
    accommodation: 'Kathmandu & Tibet hotels, expedition ABC tents.',
    mealsAndLogistics: 'Tibetan yak support to ABC and Nepalese Sherpa high-altitude team.',
    teamRatio: '1:1 Personal Climbing Sherpa',
    safetyAndMedical: 'Dual-team oxygen system, Gamow bag, satellite forecasting.',
    requiredExperience: 'Prior 6,500m+ alpine summit and solid crampon proficiency.',
    departureWindows: [{ season: 'Autumn / Spring', dates: 'Subject to Tibet CTMA Permit Opening', status: 'Enquiry Only' }],
    faqs: [{ question: 'Are Tibet permits required for Cho Oyu from the north?', answer: 'Yes, the classic Northwest Ridge operates under Tibet Mountaineering Association permits, which we arrange alongside Nepal alternatives if closed.' }],
  }),

  buildStandardExpedition({
    slug: 'dhaulagiri',
    name: 'Dhaulagiri I',
    subtitle: 'Northeast Ridge · Western Nepal',
    primaryCategory: '8000m',
    categories: ['8000m', 'private'],
    location: 'Myagdi District, Nepal',
    region: 'Dhaulagiri Himal',
    elevationMeters: 8167,
    elevationDisplay: '8,167m',
    durationDays: 48,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'April – May & September – October',
    image: 'manasluMassif',
    gallery: ['manasluMassif', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'The White Mountain—a wind-scoured, exposed ridge climbing steeply above the Kali Gandaki gorge.',
    overview: [
      'Rising dramatically above the deepest river gorge in the world, Dhaulagiri I presents exposed knife-edge snow ridges and notable wind exposure along its Northeast Ridge.',
    ],
    highlights: [
      'Dramatic helicopter or trek approach via Marpha and French Pass',
      'Continuous ridge views over Annapurna and Mustang',
      'Low-crowd spring and autumn windows',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4750, note: 'Chonbardan Glacier' },
      { name: 'Camp I', elevationMeters: 5900, note: 'Northeast Col' },
      { name: 'Camp II', elevationMeters: 6400, note: 'Exposed ridge crest' },
      { name: 'Camp III', elevationMeters: 7400, note: 'Summit staging shoulder' },
      { name: 'Summit', elevationMeters: 8167, note: 'Steep rocky/snow summit horn' },
    ],
    itinerary: [
      { day: 'Days 01–10', title: 'Kathmandu, Pokhara & Italian/Dhaulagiri Base Camp', altitude: '1,400m – 4,750m', description: 'Trek or heli-approach into the Dhaulagiri sanctuary.' },
      { day: 'Days 11–32', title: 'Northeast Col & Camp II Rotations', altitude: '5,900m – 7,100m', description: 'Establish camps and navigate crevassed col terrain.' },
      { day: 'Days 33–42', title: 'Camp III & Summit Ascent', altitude: '7,400m – 8,167m', description: 'Early morning climb along exposed Northeast Ridge.' },
      { day: 'Days 43–48', title: 'Return to Pokhara & Kathmandu', altitude: '4,750m – 1,400m', description: 'Descent via Marpha/Jomsom.' },
    ],
    acclimatization: 'Multi-stage valley approach and rotations to Camp II/III.',
    accommodation: 'Kathmandu & Pokhara luxury hotels, Base Camp tents.',
    mealsAndLogistics: 'Base Camp culinary team and Sherpa fixed-rope crew.',
    teamRatio: '1:1 Personal Climbing Sherpa',
    safetyAndMedical: 'Weather monitoring for wind shears, medical tent, Gamow bag.',
    requiredExperience: 'Prior 7,000m+ or 8,000m expedition experience recommended.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: April–May / Sept–Oct', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'What makes Dhaulagiri challenging?', answer: 'High wind exposure on the Northeast Ridge and long stretches between camps require disciplined weather timing.' }],
  }),

  buildStandardExpedition({
    slug: 'manaslu',
    name: 'Manaslu',
    subtitle: 'Northeast Face · Gorkha, Nepal',
    primaryCategory: '8000m',
    categories: ['8000m', 'private'],
    location: 'Gorkha District, Nepal',
    region: 'Mansiri Himal',
    elevationMeters: 8163,
    elevationDisplay: '8,163m',
    durationDays: 42,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'September – October (Autumn)',
    featured: true,
    image: 'manasluMassif',
    gallery: ['manasluMassif', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'The Mountain of the Spirit—Nepal’s premier autumn eight-thousander, ascending sweeping glacial plateaus from Samagaon to the true summit pinnacle.',
    overview: [
      'Manaslu anchors our autumn high-altitude calendar. Accessible through the dramatic Budhi Gandaki gorge or helicopter transfer into Samagaon, its Northeast Face offers disciplined crevasse travel, fixed-line steep snow slopes between Camp II and Camp III, and a true summit pinnacle finish.',
      'Summit House ensures every Manaslu climber ascends to the true highest point with experienced Sherpa guides who know every variation of the upper ridge.',
    ],
    highlights: [
      'Autumn prime season with crisp post-monsoon Himalayan clarity',
      'Cultural immersion in Tibetan-influenced Samagaon (3,530m)',
      'True summit ridge guiding with 1:1 Sherpa support and oxygen staging',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4800, note: 'Glacial moraine above Samagaon' },
      { name: 'Camp I', elevationMeters: 5700, note: 'Snow shelf above rocky moraine' },
      { name: 'Camp II', elevationMeters: 6400, note: 'Icefall & crevasse plateau' },
      { name: 'Camp III', elevationMeters: 6800, note: 'Wind-sheltered bowl below Camp IV' },
      { name: 'Camp IV', elevationMeters: 7450, note: 'Final summit launch camp' },
      { name: 'True Summit', elevationMeters: 8163, note: 'Exposed ridge traverse to highest spire' },
    ],
    itinerary: [
      { day: 'Days 01–08', title: 'Kathmandu & Budhi Gandaki Trek to Samagaon', altitude: '1,400m – 3,530m', description: 'Permits and approach trek (or optional charter flight) into Samagaon.' },
      { day: 'Days 09–12', title: 'Manaslu Base Camp Establishment & Puja', altitude: '4,800m', description: 'Base camp induction, crampon/ladder drills, and Sherpa Puja.' },
      { day: 'Days 13–28', title: 'Acclimatization Rotations (Camp I – Camp III)', altitude: '5,700m – 6,800m', description: 'Two methodical rotations through the icefall to Camp III.' },
      { day: 'Days 29–37', title: 'Camp IV Staging & True Summit Push', altitude: '7,450m – 8,163m', description: 'Nocturnal ascent from Camp IV to the true summit of Manaslu.' },
      { day: 'Days 38–42', title: 'Descent & Return to Kathmandu', altitude: '4,800m – 1,400m', description: 'Trek or helicopter out to Kathmandu.' },
    ],
    acclimatization: 'Samagaon hikes to Birendra Lake/Pungyen Gompa plus two rotations up to 6,800m.',
    accommodation: 'Kathmandu 5-star hotel, local Gorkha lodges, private heated Base Camp tents.',
    mealsAndLogistics: 'Dedicated BC chefs and high-altitude summit food packs.',
    teamRatio: '1:1 Personal Climbing Sherpa above Base Camp',
    safetyAndMedical: 'Oxygen management from Camp III/IV, Base Camp doctor/medic station, Gamow chamber.',
    requiredExperience: 'Prior ascent of a 6,000m–6,500m+ alpine peak (e.g., Island Peak, Lobuche, or Ama Dablam).',
    departureWindows: [
      { season: 'Autumn Window (Primary)', dates: 'Provisional: Early September – Mid-October', status: 'Accepting Applications' },
    ],
    faqs: [
      {
        question: 'Does your Manaslu expedition climb to the True Summit?',
        answer: 'Yes. All Summit House Manaslu expeditions rope and fix to the verified highest true summit pinnacle at 8,163m.',
      },
    ],
  }),

  buildStandardExpedition({
    slug: 'nanga-parbat',
    name: 'Nanga Parbat',
    subtitle: 'Diamir Face · Kinshofer Route, Pakistan',
    primaryCategory: '8000m',
    categories: ['8000m', 'international'],
    location: 'Diamir District, Gilgit-Baltistan, Pakistan',
    region: 'Western Himalaya',
    elevationMeters: 8125,
    elevationDisplay: '8,125m',
    durationDays: 50,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'June – July (Summer)',
    image: 'k2Karakoram',
    gallery: ['k2Karakoram', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'The western anchor of the Himalayan chain—climbing the steep rock-and-ice Kinshofer Wall above Diamir Valley.',
    overview: [
      'Towering 7,000 meters above the Indus River, Nanga Parbat combines massive vertical relief with technical steep mixed pitches on the Kinshofer Route.',
    ],
    highlights: [
      'Lush green Diamir Base Camp (4,200m) beneath immense glaciated walls',
      'Technical Kinshofer Wall fixed-line climbing',
      'Upper plateau traverse toward the Bazhin Gap and summit trapezoid',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4200, note: 'Diamir meadow' },
      { name: 'Camp I', elevationMeters: 4950, note: 'Snow basin below wall' },
      { name: 'Camp II', elevationMeters: 6100, note: 'Top of Kinshofer Wall' },
      { name: 'Camp III', elevationMeters: 6850, note: 'Upper snow ridge' },
      { name: 'Camp IV', elevationMeters: 7350, note: 'Bazhin Basin' },
      { name: 'Summit', elevationMeters: 8125, note: 'Summit trapezoid crest' },
    ],
    itinerary: [
      { day: 'Days 01–07', title: 'Islamabad, Chilas & Diamir Base Camp', altitude: '500m – 4,200m', description: 'Karakoram Highway travel and 2-day Diamir approach trek.' },
      { day: 'Days 08–34', title: 'Kinshofer Wall Rotations', altitude: '4,950m – 6,850m', description: 'Establish Camps I–III across sustained mixed rock and ice.' },
      { day: 'Days 35–44', title: 'Camp IV & Summit Push', altitude: '7,350m – 8,125m', description: 'Long high-altitude summit ascent above Bazhin Gap.' },
      { day: 'Days 45–50', title: 'Return to Islamabad', altitude: '4,200m – 500m', description: 'Trek out and overland return.' },
    ],
    acclimatization: 'Gradual Base Camp hikes plus progressive rotations to 6,850m.',
    accommodation: 'Hotels in Islamabad/Chilas, full expedition tents at Diamir Base Camp.',
    mealsAndLogistics: 'Dedicated expedition cooks and Nepalese/Pakistani high-altitude team.',
    teamRatio: '1:1 Climbing Sherpa Support',
    safetyAndMedical: 'Full satellite communications, medical kit, Askari helicopter evacuation support.',
    requiredExperience: 'Prior 8,000m summit or advanced alpine mixed climbing pedigree.',
    departureWindows: [{ season: 'Summer Window', dates: 'Provisional: June – July', status: 'Enquiry Only' }],
    faqs: [{ question: 'Is Nanga Parbat technically harder than Manaslu?', answer: 'Yes. The Kinshofer Wall demands confident rock-in-crampons climbing and significant vertical stamina.' }],
  }),

  buildStandardExpedition({
    slug: 'annapurna-i',
    name: 'Annapurna I',
    subtitle: 'North Face · Gandaki, Nepal',
    primaryCategory: '8000m',
    categories: ['8000m', 'private'],
    location: 'Myagdi / Mustang, Nepal',
    region: 'Annapurna Himal',
    elevationMeters: 8091,
    elevationDisplay: '8,091m',
    durationDays: 45,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'March – April (Spring)',
    featured: false,
    image: 'amaDablam',
    gallery: ['amaDablam', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'The first eight-thousander ever climbed—an early-spring technical undertaking requiring rapid movement through objective ice terrain.',
    overview: [
      'Annapurna I holds legendary mountaineering history and demands utmost respect. Its North Face route features steep mixed ice sections between Camp II and Camp III where decisive speed, seasoned rope-fixing, and vigilant avalanche forecasting are essential.',
    ],
    highlights: [
      'Dramatic helicopter or trek entry into North Annapurna Base Camp (4,190m)',
      'Early spring climb ahead of monsoon warmth',
      'Senior Sherpa rope team focused on route stability and speed',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4190, note: 'North Annapurna Sanctuary' },
      { name: 'Camp I', elevationMeters: 5200, note: 'Lower glacier shelf' },
      { name: 'Camp II', elevationMeters: 5700, note: 'Below Dutch Rib' },
      { name: 'Camp III', elevationMeters: 6500, note: 'Upper plateau' },
      { name: 'Camp IV', elevationMeters: 7200, note: 'Summit snowbowl' },
      { name: 'Summit', elevationMeters: 8091, note: 'Narrow summit crest' },
    ],
    itinerary: [
      { day: 'Days 01–07', title: 'Kathmandu, Pokhara & North Base Camp', altitude: '1,400m – 4,190m', description: 'Permits and approach via Tatopani/Hum Khola to Base Camp.' },
      { day: 'Days 08–28', title: 'Rotations through Camp I–III', altitude: '5,200m – 6,500m', description: 'Acclimatization climbs navigating the Dutch Rib.' },
      { day: 'Days 29–39', title: 'Camp IV & Summit Ascent', altitude: '7,200m – 8,091m', description: 'Nocturnal push to the summit ridge.' },
      { day: 'Days 40–45', title: 'Descent & Return to Kathmandu', altitude: '4,190m – 1,400m', description: 'Clean extraction and debriefing.' },
    ],
    acclimatization: 'Focused valley hikes around 4,800m plus rotations up to 6,500m.',
    accommodation: 'Kathmandu/Pokhara hotels and full Base Camp expedition tents.',
    mealsAndLogistics: 'Helicopter cargo lift options to minimize exposure in lower gorge.',
    teamRatio: '1:1 Elite Climbing Sherpa',
    safetyAndMedical: 'Real-time snowpack monitoring, oxygen from Camp III, Gamow chamber.',
    requiredExperience: 'Prior 8,000m summit strongly recommended.',
    departureWindows: [{ season: 'Early Spring Window', dates: 'Provisional: Late March – Late April', status: 'Vetted Applications Only' }],
    faqs: [{ question: 'Why is Annapurna I climbed earlier in spring?', answer: 'Cooler late-March and April temperatures improve snow-bridge and serac stability along the North Face.' }],
  }),

  buildStandardExpedition({
    slug: 'gasherbrum-i',
    name: 'Gasherbrum I (Hidden Peak)',
    subtitle: 'Japanese Couloir · Karakoram, Pakistan',
    primaryCategory: '8000m',
    categories: ['8000m', 'international'],
    location: 'Baltoro Glacier, Pakistan',
    region: 'Karakoram Range',
    elevationMeters: 8080,
    elevationDisplay: '8,080m',
    durationDays: 55,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'June – August (Summer)',
    image: 'k2Karakoram',
    gallery: ['k2Karakoram', 'baseCamp', 'sevenSummits'],
    heroIntro:
      'Known as Hidden Peak for its seclusion deep up the Baltoro Glacier—a steep alpine ascent culminating in the dramatic Japanese Couloir.',
    overview: [
      'Often paired with Gasherbrum II from shared Base Camp at 5,100m, Gasherbrum I offers wild, uncrowded Karakoram climbing via the Northwest Ridge and Japanese Couloir.',
    ],
    highlights: [
      'Shared Base Camp logistics with Gasherbrum II option',
      'Technical climbing through the 55-degree Japanese Couloir',
      'Panoramic views of K2 and Broad Peak from the upper ridge',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 5100, note: 'Abruzzi Glacier moraine' },
      { name: 'Camp I', elevationMeters: 5900, note: 'Upper icefall exit' },
      { name: 'Camp II', elevationMeters: 6500, note: 'Gasherbrum La col' },
      { name: 'Camp III', elevationMeters: 7100, note: 'Above Japanese Couloir' },
      { name: 'Summit', elevationMeters: 8080, note: 'Narrow snow cornice crest' },
    ],
    itinerary: [
      { day: 'Days 01–14', title: 'Islamabad, Skardu & Baltoro Trek to Gasherbrum BC', altitude: '500m – 5,100m', description: 'Trek past Concordia to Base Camp.' },
      { day: 'Days 15–38', title: 'Icefall & Gasherbrum La Rotations', altitude: '5,900m – 7,100m', description: 'Navigation of the glacier bowl and Japanese Couloir.' },
      { day: 'Days 39–47', title: 'Summit Push', altitude: '7,100m – 8,080m', description: 'Ascent along upper mixed ridge to 8,080m.' },
      { day: 'Days 48–55', title: 'Baltoro Return & Islamabad', altitude: '5,100m – 500m', description: 'Trek out via Hushe or Askole.' },
    ],
    acclimatization: 'Baltoro trek plus progressive rotations to Camp II/III.',
    accommodation: 'Hotels in Islamabad/Skardu, full Gasherbrum Base Camp tents.',
    mealsAndLogistics: 'Shared Base Camp culinary team and high-altitude rations.',
    teamRatio: '1:1 Climbing Sherpa Support',
    safetyAndMedical: 'Medical kit, Gamow bag, Askari heli coordination.',
    requiredExperience: 'Previous 7,000m+ or 8,000m peak summit.',
    departureWindows: [{ season: 'Summer Window', dates: 'Provisional: June – August', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Can GI and GII be climbed together?', answer: 'Yes, both peaks share Base Camp and Camp I, making a double-8000m expedition logistically efficient.' }],
  }),

  buildStandardExpedition({
    slug: 'broad-peak',
    name: 'Broad Peak',
    subtitle: 'West Spur · Karakoram, Pakistan',
    primaryCategory: '8000m',
    categories: ['8000m', 'international'],
    location: 'Godwin-Austen Glacier, Pakistan',
    region: 'Karakoram Range',
    elevationMeters: 8051,
    elevationDisplay: '8,051m',
    durationDays: 52,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'June – August (Summer)',
    image: 'k2Karakoram',
    gallery: ['k2Karakoram', 'baseCamp', 'sevenSummits'],
    heroIntro:
      'Standing directly across the glacier from K2, Broad Peak tests endurance across steep fixed snow slopes and a long high-altitude summit ridge.',
    overview: [
      'Named for its massive 1.5-kilometer-wide summit ridge, Broad Peak rewards strong endurance climbers with direct views onto the Abruzzi Spur of K2.',
    ],
    highlights: [
      'Direct sightlines onto K2 throughout every high camp',
      'Clear three-camp West Spur progression',
      'Ideal Karakoram acclimatization precursor to K2',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4850, note: 'Godwin-Austen Glacier' },
      { name: 'Camp I', elevationMeters: 5800, note: 'Steep snow ridge' },
      { name: 'Camp II', elevationMeters: 6400, note: 'Mixed spur bench' },
      { name: 'Camp III', elevationMeters: 7100, note: 'Upper basin' },
      { name: 'Summit', elevationMeters: 8051, note: 'True Main Summit past Rocky Summit' },
    ],
    itinerary: [
      { day: 'Days 01–13', title: 'Islamabad to Concordia & Broad Peak BC', altitude: '500m – 4,850m', description: 'Baltoro trek to Base Camp.' },
      { day: 'Days 14–34', title: 'West Spur Rotations', altitude: '5,800m – 7,100m', description: 'Fixed-rope rotations to Camp II and Camp III.' },
      { day: 'Days 35–44', title: 'Summit Ridge Ascent', altitude: '7,100m – 8,051m', description: 'Col push and long ridge traverse to Main Summit.' },
      { day: 'Days 45–52', title: 'Return Trek & Islamabad', altitude: '4,850m – 500m', description: 'Return down the Baltoro Glacier.' },
    ],
    acclimatization: 'Baltoro approach plus rotations to 7,100m.',
    accommodation: 'Hotels in Islamabad/Skardu, full Base Camp infrastructure.',
    mealsAndLogistics: 'Base Camp chefs and Nepalese/Balti high-altitude guides.',
    teamRatio: '1:1 Climbing Sherpa',
    safetyAndMedical: 'Full oxygen allocation, Gamow chamber, satellite forecasting.',
    requiredExperience: 'Prior 7,000m+ climb and strong glacier fitness.',
    departureWindows: [{ season: 'Summer Window', dates: 'Provisional: June – August', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'What is the difference between Rocky Summit and Main Summit?', answer: 'Our team guides strictly to the true Main Summit at 8,051m beyond the rocky foresummit.' }],
  }),

  buildStandardExpedition({
    slug: 'gasherbrum-ii',
    name: 'Gasherbrum II',
    subtitle: 'Southwest Ridge · Karakoram, Pakistan',
    primaryCategory: '8000m',
    categories: ['8000m', 'international'],
    location: 'Baltoro Glacier, Pakistan',
    region: 'Karakoram Range',
    elevationMeters: 8035,
    elevationDisplay: '8,035m',
    durationDays: 50,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'June – August (Summer)',
    image: 'sevenSummits',
    gallery: ['sevenSummits', 'k2Karakoram', 'baseCamp'],
    heroIntro:
      'A classic Karakoram pyramid rising cleanly above the Gasherbrum basin—widely regarded as the most balanced 8,000m peak in Pakistan.',
    overview: [
      'Gasherbrum II pairs the wild adventure of the Baltoro Glacier trek with clean ridge climbing up to a sharp, unmistakable pyramidal crest.',
    ],
    highlights: [
      'Scenic Concordia and Upper Baltoro approach',
      'Clean ridge progression above Camp I snow basin',
      'Option to combine with Gasherbrum I',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 5100, note: 'Abruzzi Glacier' },
      { name: 'Camp I', elevationMeters: 5900, note: 'Gasherbrum glacial basin' },
      { name: 'Camp II', elevationMeters: 6450, note: 'Banana Ridge base' },
      { name: 'Camp III', elevationMeters: 7050, note: 'Upper pyramid bench' },
      { name: 'Summit', elevationMeters: 8035, note: 'Pyramidal summit crest' },
    ],
    itinerary: [
      { day: 'Days 01–14', title: 'Islamabad, Skardu & Base Camp', altitude: '500m – 5,100m', description: 'Baltoro trek via Concordia.' },
      { day: 'Days 15–32', title: 'Rotations through Banana Ridge', altitude: '5,900m – 7,050m', description: 'Acclimatization climbs up to Camp III.' },
      { day: 'Days 33–42', title: 'Summit Push', altitude: '7,050m – 8,035m', description: 'Traverse under summit pyramid to the crest.' },
      { day: 'Days 43–50', title: 'Return to Islamabad', altitude: '5,100m – 500m', description: 'Trek out to Skardu and fly to Islamabad.' },
    ],
    acclimatization: 'Baltoro trek plus rotations up to Camp III.',
    accommodation: 'Hotels in Islamabad/Skardu and full expedition Base Camp.',
    mealsAndLogistics: 'Base Camp kitchen and Nepalese Sherpa support.',
    teamRatio: '1:1 Climbing Sherpa',
    safetyAndMedical: 'Oxygen support, Gamow bag, satellite forecasting.',
    requiredExperience: 'Prior 6,500m–7,000m alpine summit.',
    departureWindows: [{ season: 'Summer Window', dates: 'Provisional: June – August', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Is Gasherbrum II suitable as a first 8,000m peak?', answer: 'For fit mountaineers with 7,000m experience who want a wild Karakoram setting, GII is one of the best options.' }],
  }),

  buildStandardExpedition({
    slug: 'shishapangma',
    name: 'Shishapangma',
    subtitle: 'North Ridge · Tibet',
    primaryCategory: '8000m',
    categories: ['8000m', 'international'],
    location: 'Nyalam County, Tibet',
    region: 'Jugal Himal',
    elevationMeters: 8027,
    elevationDisplay: '8,027m',
    durationDays: 40,
    difficulty: 'Alpine Grade V–VI (Extreme)',
    bestSeason: 'April – May & September – October',
    image: 'everestDawn',
    gallery: ['everestDawn', 'sevenSummits', 'baseCamp'],
    heroIntro:
      'The fourteenth eight-thousander and the only peak above 8,000m located entirely within Tibet, culminating in a delicate knife-edge ridge to the True Summit.',
    overview: [
      'Situated in the Langtang–Jugal massif just north of the Nepalese border, Shishapangma demands careful navigation from the Central Summit along an exposed snow-and-rock arête to reach the true 8,027m apex.',
    ],
    highlights: [
      'True Main Summit guiding beyond the Central foresummit',
      'High-altitude Tibetan plateau access to 5,600m ABC',
      'Sweeping Himalayan views back into Langtang',
    ],
    camps: [
      { name: 'Advance Base Camp', elevationMeters: 5600, note: 'Yebokangal Glacier' },
      { name: 'Camp I', elevationMeters: 6350, note: 'Lower snow slope' },
      { name: 'Camp II', elevationMeters: 6850, note: 'Mid-ridge camp' },
      { name: 'Camp III', elevationMeters: 7400, note: 'Upper face launch point' },
      { name: 'True Summit', elevationMeters: 8027, note: 'Knife-edge ridge past Central Summit' },
    ],
    itinerary: [
      { day: 'Days 01–10', title: 'Kathmandu/Lhasa & Nyalam Acclimatization', altitude: '1,400m – 4,900m', description: 'Overland acclimatization up to Chinese Base Camp.' },
      { day: 'Days 11–15', title: 'Trek to Advance Base Camp', altitude: '5,600m', description: 'Yak-supported trek onto Yebokangal moraine.' },
      { day: 'Days 16–28', title: 'Rotations to Camp I & II', altitude: '6,350m – 6,850m', description: 'Acclimatization rotations on North Ridge.' },
      { day: 'Days 29–35', title: 'Camp III & True Summit Push', altitude: '7,400m – 8,027m', description: 'Summit ascent across the exposed arête.' },
      { day: 'Days 36–40', title: 'Return to Kathmandu', altitude: '5,600m – 1,400m', description: 'Exit via Kerung or Lhasa.' },
    ],
    acclimatization: 'Gradual Tibetan plateau ascent prior to ABC.',
    accommodation: 'Hotels in Tibet/Kathmandu, full expedition ABC tents.',
    mealsAndLogistics: 'Tibetan yak logistics paired with Nepalese Climbing Sherpas.',
    teamRatio: '1:1 Climbing Sherpa Support',
    safetyAndMedical: 'Full oxygen reserve, Gamow bag, satellite forecasting.',
    requiredExperience: 'Prior 7,000m+ or 8,000m expedition background.',
    departureWindows: [{ season: 'Spring / Autumn', dates: 'Subject to CTMA Permit Release', status: 'Enquiry Only' }],
    faqs: [{ question: 'Why is the ridge past Central Summit emphasised?', answer: 'Many historical ascents stopped at the lower Central Summit; our permits and guides target the true 8,027m apex when safe.' }],
  }),

  // =========================================================
  // 6,000M - 7,000M TECHNICAL PEAKS
  // =========================================================
  buildStandardExpedition({
    slug: 'ama-dablam',
    name: 'Ama Dablam',
    subtitle: 'Southwest Ridge · Khumbu, Nepal',
    primaryCategory: '6000m',
    categories: ['6000m', 'private'],
    location: 'Khumbu Region, Nepal',
    region: 'Sagarmatha National Park',
    elevationMeters: 6812,
    elevationDisplay: '6,812m',
    durationDays: 28,
    difficulty: 'Technical Alpine Grade IV',
    bestSeason: 'October – November (Autumn) & April',
    featured: true,
    image: 'amaDablam',
    gallery: ['amaDablam', 'sherpaRidge', 'khumbuTrail', 'baseCamp'],
    heroIntro:
      'Widely revered as one of the finest alpine summits on Earth—a sculptural ridge of granite towers, steep mixed rock, and fluted snow above Pangboche.',
    overview: [
      'Ama Dablam rewards precision rock-in-crampons climbing and disciplined camp placement. Its classic Southwest Ridge rises through boulder fields to Camp I, scales the exposed Yellow Tower to Camp II, and climbs steep snow ridges past the Dablam hanging glacier to a panoramic summit.',
    ],
    highlights: [
      'Technical mixed granite climbing on the Yellow Tower and Grey Tower',
      'Dramatic perched bivouac ledges at Camp I (5,700m) and Camp II (6,000m)',
      'Intimate small-team guiding with Sherpa technical rope specialists',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4600, note: 'Green meadow above Pangboche' },
      { name: 'Camp I', elevationMeters: 5700, note: 'Rock ridge ledges' },
      { name: 'Camp II', elevationMeters: 6000, note: 'Perched atop Yellow Tower' },
      { name: 'Camp III', elevationMeters: 6300, note: 'Mushroom Ridge snow camp (weather dependent)' },
      { name: 'Summit', elevationMeters: 6812, note: 'Broad snow dome overlooking Everest' },
    ],
    itinerary: [
      { day: 'Days 01–09', title: 'Kathmandu, Lukla & Khumbu Approach to Base Camp', altitude: '1,400m – 4,600m', description: 'Trek via Namche and Pangboche with acclimatization ridge hikes.' },
      { day: 'Days 10–13', title: 'Base Camp Technical Skills & Yak-Trough Drills', altitude: '4,600m', description: 'Vertical fixed-line passing, rappelling in crampons, and rock-scrambling refresher.' },
      { day: 'Days 14–19', title: 'Acclimatization Rotation to Camp I & Yellow Tower', altitude: '5,700m – 6,000m', description: 'Tag Camp I and touch Camp II before returning to Base Camp for rest.' },
      { day: 'Days 20–24', title: 'Summit Rotation via Camp II / III', altitude: '6,000m – 6,812m', description: 'Ascend Mushroom Ridge and steep summit snowfield to 6,812m.' },
      { day: 'Days 25–28', title: 'Descent to Lukla & Kathmandu Return', altitude: '4,600m – 1,400m', description: 'Celebration trek back to Lukla and flight to Kathmandu.' },
    ],
    acclimatization: 'Staged Khumbu trek plus one full rotation sleeping at Camp I (5,700m).',
    accommodation: 'Kathmandu boutique hotel, curated Khumbu lodges, comfortable Base Camp tents.',
    mealsAndLogistics: 'Base Camp hot kitchen and lightweight high-camp rations.',
    teamRatio: '1:1 or 1:2 IFMGA / Senior Climbing Sherpa Ratio',
    safetyAndMedical: 'Fixed-line redundancy, daily pulse oximetry, Base Camp medical kit, heli-rescue readiness.',
    requiredExperience: 'Solid 6,000m peak ascent (Island Peak / Lobuche), confident exposed UIAA Grade III–IV rock climbing in mountaineering boots, and smooth rappelling.',
    departureWindows: [
      { season: 'Autumn Peak Window', dates: 'Provisional: Mid-October – Late November', status: 'Accepting Applications' },
      { season: 'Spring Window', dates: 'Provisional: April', status: 'Private Departures' },
    ],
    faqs: [
      {
        question: 'Is Ama Dablam harder technically than Mera or Island Peak?',
        answer: 'Significantly. Ama Dablam involves sustained exposed granite rock pitches in crampons and steep snow ridges, making it an essential stepping stone for technical mountaineers.',
      },
    ],
  }),

  buildStandardExpedition({
    slug: 'island-peak',
    name: 'Island Peak (Imja Tse)',
    subtitle: 'South Ridge · Khumbu, Nepal',
    primaryCategory: '6000m',
    categories: ['6000m', 'private'],
    location: 'Chhukung Valley, Nepal',
    region: 'Khumbu Himalaya',
    elevationMeters: 6189,
    elevationDisplay: '6,189m',
    durationDays: 18,
    difficulty: 'Glaciated Alpine Grade II',
    bestSeason: 'March – May & October – November',
    image: 'khumbuTrail',
    gallery: ['khumbuTrail', 'sherpaRidge', 'amaDablam'],
    heroIntro:
      'Nepal’s benchmark introductory 6,000m Himalayan peak—combining the Khumbu approach with glacier travel, crevasse ladders, and a steep summit headwall.',
    overview: [
      'Rising like an island out of the Imja Glacier surrounded by the South Face of Lhotse, Imja Tse offers an ideal balance of Himalayan scenery and practical fixed-line training.',
    ],
    highlights: [
      'Acclimatization via Kala Patthar or Chhukung Ri prior to summit push',
      'Hands-on crampon, ice axe, and jumar instruction at Base Camp',
      '150-meter steep snow headwall leading to a dramatic knife-edge ridge',
    ],
    camps: [
      { name: 'Chhukung', elevationMeters: 4730, note: 'Final lodge staging village' },
      { name: 'Base Camp', elevationMeters: 5087, note: 'Imja Tse moraine camp' },
      { name: 'High Camp', elevationMeters: 5600, note: 'Optional staging below crampon point' },
      { name: 'Summit', elevationMeters: 6189, note: 'Knife-edge ridge beneath Lhotse Face' },
    ],
    itinerary: [
      { day: 'Days 01–09', title: 'Kathmandu, Lukla & Khumbu Acclimatization', altitude: '1,400m – 4,730m', description: 'Trek via Namche and Dingboche up into Chhukung.' },
      { day: 'Days 10–12', title: 'Island Peak Base Camp & Rope Skills', altitude: '5,087m', description: 'Crampon, ascender, and rappel drills on glacier slabs.' },
      { day: 'Days 13–14', title: 'Summit Push & Return to Chhukung', altitude: '6,189m', description: 'Alpine start over glacier and fixed headwall to summit.' },
      { day: 'Days 15–18', title: 'Trek to Lukla & Kathmandu Return', altitude: '4,730m – 1,400m', description: 'Descent through Khumbu Valley.' },
    ],
    acclimatization: 'Gradual trek with two-night stays in Namche and Dingboche/Chhukung.',
    accommodation: 'Kathmandu hotel, Khumbu lodges, seasonal Base Camp tents.',
    mealsAndLogistics: 'Lodge meals en route and Base Camp kitchen staff.',
    teamRatio: '1:2 Mountain Guide / Climbing Sherpa Ratio',
    safetyAndMedical: 'SpO2 monitoring, wilderness trauma kit, helicopter evacuation link.',
    requiredExperience: 'Strong hill-walking stamina; no prior 6,000m summit required (basic rope training included).',
    departureWindows: [
      { season: 'Spring & Autumn', dates: 'Provisional: March–May & Oct–Nov', status: 'Open for Private & Small Groups' },
    ],
    faqs: [{ question: 'Can Island Peak be combined with Everest Base Camp?', answer: 'Yes. Extending the Everest Base Camp trek by 3–4 days into Chhukung is the most popular acclimatization profile.' }],
  }),

  buildStandardExpedition({
    slug: 'lobuche-east',
    name: 'Lobuche East',
    subtitle: 'Southeast Ridge · Khumbu, Nepal',
    primaryCategory: '6000m',
    categories: ['6000m', 'private'],
    location: 'Lobuche, Khumbu, Nepal',
    region: 'Mahalangur Himal',
    elevationMeters: 6119,
    elevationDisplay: '6,119m',
    durationDays: 18,
    difficulty: 'Technical Alpine Grade III',
    bestSeason: 'March – May & October – November',
    image: 'sherpaRidge',
    gallery: ['sherpaRidge', 'everestDawn', 'baseCamp'],
    heroIntro:
      'A crisp technical granite-and-snow peak overlooking the Khumbu Glacier—preferred by Everest candidates for its sustained 45-degree fixed-line summit ridge.',
    overview: [
      'Lobuche East features steeper sustained snow-and-ice climbing than Island Peak and rewards climbers with unobstructed frontal views of Everest, Lhotse, Nuptse, and Pumori.',
    ],
    highlights: [
      'High Camp pitched on sculpted granite slabs at 5,400m',
      'Sustained 45–50 degree fixed snow slopes to the False Summit',
      'Direct preparation climb used before 8,000m Khumbu expeditions',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4950, note: 'Lobuche lake shore' },
      { name: 'High Camp', elevationMeters: 5400, note: 'Granite slab ledges' },
      { name: 'Summit', elevationMeters: 6119, note: 'Southeast Ridge crest' },
    ],
    itinerary: [
      { day: 'Days 01–10', title: 'Lukla to Lobuche via Everest Base Camp / Kala Patthar', altitude: '2,860m – 5,550m', description: 'Acclimatization trek along the classic Khumbu trail.' },
      { day: 'Days 11–13', title: 'High Camp & Technical Summit Ascent', altitude: '5,400m – 6,119m', description: 'Slab scramble to High Camp and alpine start up steep snow ridge.' },
      { day: 'Days 14–18', title: 'Return Trek to Lukla & Kathmandu', altitude: '4,950m – 1,400m', description: 'Descent down the valley and flight to Kathmandu.' },
    ],
    acclimatization: 'Kala Patthar (5,550m) acclimatization prior to High Camp.',
    accommodation: 'Kathmandu hotel, Khumbu teahouses, alpine dome tents at High Camp.',
    mealsAndLogistics: 'Lodge support plus dedicated alpine cook at High Camp.',
    teamRatio: '1:2 Climbing Guide Ratio',
    safetyAndMedical: 'Daily pulse oximetry, fixed-line anchoring, helicopter readiness.',
    requiredExperience: 'Good cardiovascular fitness and prior crampon/ice axe familiarity recommended.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: March–May & Oct–Nov', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Lobuche East vs Island Peak—which should I choose?', answer: 'Lobuche East is slightly steeper and rockier down low, making it better conditioning for Ama Dablam or Everest.' }],
  }),

  buildStandardExpedition({
    slug: 'mera-peak',
    name: 'Mera Peak',
    subtitle: 'Hinku Valley · Solukhumbu, Nepal',
    primaryCategory: '6000m',
    categories: ['6000m', 'private'],
    location: 'Hinku Valley, Nepal',
    region: 'Makalu Barun Border',
    elevationMeters: 6476,
    elevationDisplay: '6,476m',
    durationDays: 19,
    difficulty: 'Glaciated Alpine Grade II',
    bestSeason: 'April – May & October – November',
    image: 'sevenSummits',
    gallery: ['sevenSummits', 'khumbuTrail', 'everestDawn'],
    heroIntro:
      'Nepal’s highest trekking peak at 6,476m—a sweeping glacial dome rewarding climbers with simultaneous views of five eight-thousanders.',
    overview: [
      'Approached through the tranquil rhododendron forests of the Hinku Valley rather than the busy main Everest trail, Mera Peak delivers immense high-altitude exposure on a non-technical glacier dome.',
    ],
    highlights: [
      'Quiet Hinku Valley trail through Kothe and Khare',
      'High Camp perched dramatically on a rock outcrop at 5,780m',
      'Panoramic summit vista spanning Everest, Lhotse, Makalu, Cho Oyu, and Kangchenjunga',
    ],
    camps: [
      { name: 'Khare', elevationMeters: 5045, note: 'Acclimatization base village' },
      { name: 'Mera High Camp', elevationMeters: 5780, note: 'Perched on rocky glacier rim' },
      { name: 'Summit', elevationMeters: 6476, note: 'Snow dome crest' },
    ],
    itinerary: [
      { day: 'Days 01–11', title: 'Lukla, Zatrwa La & Hinku Valley to Khare', altitude: '2,860m – 5,045m', description: 'Quiet forest trail crossing Zatrwa La Pass to Khare.' },
      { day: 'Days 12–14', title: 'Glacier Training, High Camp & Summit', altitude: '5,780m – 6,476m', description: 'Snow-dome climb up to 6,476m and descent back to Khare.' },
      { day: 'Days 15–19', title: 'Return over Zatrwa La to Lukla & Kathmandu', altitude: '5,045m – 1,400m', description: 'Return trek and flight to Kathmandu.' },
    ],
    acclimatization: 'Measured elevation profile through Tangnag and Khare.',
    accommodation: 'Kathmandu hotel, rustic Hinku valley lodges, tents at High Camp.',
    mealsAndLogistics: 'Experienced Hinku guides and porters.',
    teamRatio: '1:2 or 1:3 Climbing Guide Ratio',
    safetyAndMedical: 'SpO2 monitoring, wilderness medical kit, helicopter evacuation coordination.',
    requiredExperience: 'Strong multi-day trekking fitness; ideal first 6,400m+ glacier summit.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: April–May & Oct–Nov', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Why is Mera Peak popular for altitude testing?', answer: 'At 6,476m with moderate glacier angles, it safely tests personal physiological tolerance above 6,000m before tackling technical peaks.' }],
  }),

  buildStandardExpedition({
    slug: 'pisang-peak',
    name: 'Pisang Peak',
    subtitle: 'Southwest Ridge · Annapurna Region, Nepal',
    primaryCategory: '6000m',
    categories: ['6000m', 'private'],
    location: 'Manang Valley, Nepal',
    region: 'Annapurna Himalayas',
    elevationMeters: 6091,
    elevationDisplay: '6,091m',
    durationDays: 16,
    difficulty: 'Technical Alpine Grade III',
    bestSeason: 'March – May & October – November',
    image: 'manasluMassif',
    gallery: ['manasluMassif', 'khumbuTrail', 'sherpaRidge'],
    heroIntro:
      'A classic pyramid rising directly opposite the Annapurna II massif—blending Manang alpine culture with clean snow-ridge climbing.',
    overview: [
      'Accessed along the iconic Annapurna Circuit, Pisang Peak rises steeply above Upper Pisang village through pine forests to an exposed snow slope leading to its 6,091m apex.',
    ],
    highlights: [
      'Direct views across the Marsyangdi Valley onto Annapurna II and IV',
      'Optional extension across the Thorong La Pass (5,416m)',
      'Balanced rock-slab and snow-ridge ascent',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4380, note: 'Alpine clearing above Upper Pisang' },
      { name: 'High Camp', elevationMeters: 5400, note: 'Southwest ridge shoulder' },
      { name: 'Summit', elevationMeters: 6091, note: 'Exposed snow crest' },
    ],
    itinerary: [
      { day: 'Days 01–07', title: 'Kathmandu, Chame & Upper Pisang', altitude: '1,400m – 3,300m', description: 'Overland drive and acclimatization trek up the Marsyangdi Valley.' },
      { day: 'Days 08–11', title: 'Base Camp, High Camp & Summit Ascent', altitude: '4,380m – 6,091m', description: 'Alpine climb up the Southwest Ridge and descent.' },
      { day: 'Days 12–16', title: 'Thorong La Option or Manang Exit', altitude: '3,540m – 1,400m', description: 'Return overland via Besisahar or cross Thorong La to Jomsom.' },
    ],
    acclimatization: 'Gradual Marsyangdi ascent and rest day at Base Camp.',
    accommodation: 'Kathmandu hotel, Annapurna teahouses, alpine tents above Base Camp.',
    mealsAndLogistics: 'Local trekking crew and certified NMA climbing guides.',
    teamRatio: '1:2 Guide Ratio',
    safetyAndMedical: 'SpO2 checks, fixed ropes on upper snow wall, heli coordination.',
    requiredExperience: 'Fit trekkers comfortable with crampons and basic fixed-line ascent.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: March–May & Oct–Nov', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Can Pisang Peak include the Thorong La Pass?', answer: 'Yes, many climbers continue west through Manang over Thorong La to Jomsom after summiting.' }],
  }),

  buildStandardExpedition({
    slug: 'chulu-east',
    name: 'Chulu East',
    subtitle: 'Northeast Ridge · Manang, Nepal',
    primaryCategory: '6000m',
    categories: ['6000m', 'private'],
    location: 'Manang District, Nepal',
    region: 'Damodar / Annapurna Himal',
    elevationMeters: 6584,
    elevationDisplay: '6,584m',
    durationDays: 20,
    difficulty: 'Technical Alpine Grade III',
    bestSeason: 'April – May & October – November',
    image: 'sevenSummits',
    gallery: ['sevenSummits', 'manasluMassif', 'baseCamp'],
    heroIntro:
      'Towering north of the Marsyangdi Valley at 6,584m, Chulu East delivers authentic expedition camp living and sweeping Himalayan panoramas.',
    overview: [
      'A step higher and more remote than standard 6,000m trekking peaks, Chulu East combines glacial travel and crisp alpine ridge work north of Manang.',
    ],
    highlights: [
      'Approached through the hidden Julu Khola valley',
      'Over 6,500m high-altitude endurance conditioning',
      'Seamless link with Thorong La Pass exit to Mustang/Pokhara',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 5100, note: 'Julu Khola glacier valley' },
      { name: 'High Camp', elevationMeters: 5600, note: 'Below upper glacier snowfield' },
      { name: 'Summit', elevationMeters: 6584, note: 'Long alpine ridge finish' },
    ],
    itinerary: [
      { day: 'Days 01–09', title: 'Kathmandu to Manang & Julu Khola', altitude: '1,400m – 3,900m', description: 'Drive to Chame and trek through Upper Pisang and Ngawal.' },
      { day: 'Days 10–14', title: 'Base Camp, High Camp & Summit Push', altitude: '5,100m – 6,584m', description: 'Glacier skills and summit push to 6,584m.' },
      { day: 'Days 15–20', title: 'Thorong La Crossing & Pokhara/Kathmandu', altitude: '5,416m – 1,400m', description: 'Cross into Lower Mustang and fly from Jomsom.' },
    ],
    acclimatization: 'High-ridge stays in Ngawal (3,660m) before Base Camp.',
    accommodation: 'Kathmandu/Pokhara hotels, Manang lodges, expedition Base/High Camp tents.',
    mealsAndLogistics: 'Dedicated expedition cooks for the Chulu Base Camp phase.',
    teamRatio: '1:2 Climbing Guide Ratio',
    safetyAndMedical: 'Daily pulse oximetry, full climbing medical kit, emergency extraction readiness.',
    requiredExperience: 'Prior high-altitude trek or 6,000m peak recommended.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: April–May & Oct–Nov', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'How cold is Chulu East High Camp?', answer: 'At 5,600m overnight temperatures regularly drop below -15°C; a -25°C bag and double boots are required.' }],
  }),

  buildStandardExpedition({
    slug: 'himlung-himal',
    name: 'Himlung Himal',
    subtitle: 'Northwest Ridge · Nar Phu, Nepal',
    primaryCategory: '7000m',
    categories: ['7000m', 'private'],
    location: 'Nar Phu Valley, Manang, Nepal',
    region: 'Peri Himal',
    elevationMeters: 7126,
    elevationDisplay: '7,126m',
    durationDays: 28,
    difficulty: 'Technical Alpine Grade III',
    bestSeason: 'April – May & October – November',
    featured: true,
    image: 'manasluMassif',
    gallery: ['manasluMassif', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'Nepal’s premier 7,000m bridge peak—located in the restricted Tibetan-heritage valley of Nar Phu as a direct proving ground for 8,000m climbers.',
    overview: [
      'Himlung Himal bridges the physiological gap between 6,000m trekking peaks and 8,000m expeditions. With three structured camps above a comfortable 4,900m Base Camp, climbers practice multi-day rotation living without extreme objective icefall hazards.',
    ],
    highlights: [
      'Restricted-area approach through historic stone villages of Phu',
      'Full 8,000m-style multi-camp rotation logistics above 7,000m',
      'Ideal qualification ascent prior to Manaslu or Everest',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 4900, note: 'Pangri Glacier moraine' },
      { name: 'Camp I', elevationMeters: 5450, note: 'Glacial snow shelf' },
      { name: 'Camp II', elevationMeters: 6000, note: 'Wide snow saddle' },
      { name: 'Camp III', elevationMeters: 6350, note: 'Launch point for long summit ridge' },
      { name: 'Summit', elevationMeters: 7126, note: 'Sweeping ridge crest' },
    ],
    itinerary: [
      { day: 'Days 01–09', title: 'Kathmandu, Koto & Phu Valley to Base Camp', altitude: '1,400m – 4,900m', description: 'Restricted Nar Phu trek through dramatic canyons and medieval Phu village.' },
      { day: 'Days 10–17', title: 'Acclimatization Rotations (Camp I – Camp II)', altitude: '5,450m – 6,000m', description: 'Load carries and acclimatization sleep at Camp I/II.' },
      { day: 'Days 18–23', title: 'Camp III & Summit Push', altitude: '6,350m – 7,126m', description: 'Summit day ascending steady 35–45 degree snow slopes.' },
      { day: 'Days 24–28', title: 'Return to Besisahar & Kathmandu', altitude: '4,900m – 1,400m', description: 'Descent to roadhead and drive back to Kathmandu.' },
    ],
    acclimatization: 'Rest days in Phu (4,080m) and Base Camp rotations.',
    accommodation: 'Kathmandu hotel, Nar Phu lodges, full expedition Base Camp.',
    mealsAndLogistics: 'Dedicated BC chefs, porter/mule caravan, restricted area permits included.',
    teamRatio: '1:1 or 1:2 Climbing Sherpa Ratio',
    safetyAndMedical: '8,000m-grade medical kit, SpO2 tracking, backup oxygen at Base Camp for emergencies.',
    requiredExperience: 'Prior 6,000m peak ascent (Island Peak, Lobuche, or Mera) and crampon fluency.',
    departureWindows: [{ season: 'Autumn & Spring', dates: 'Provisional: Oct–Nov & April–May', status: 'Accepting Applications' }],
    faqs: [{ question: 'Do I need supplemental oxygen on Himlung?', answer: 'No. Himlung is climbed without bottled oxygen as a physiological preparation for 8,000m peaks, though emergency medical oxygen is carried.' }],
  }),

  buildStandardExpedition({
    slug: 'baruntse',
    name: 'Baruntse',
    subtitle: 'Southeast Ridge · Makalu–Khumbu, Nepal',
    primaryCategory: '7000m',
    categories: ['7000m', 'private'],
    location: 'Hinku / Hongu Basin, Nepal',
    region: 'Mahalangur / Makalu Himal',
    elevationMeters: 7129,
    elevationDisplay: '7,129m',
    durationDays: 29,
    difficulty: 'Technical Alpine Grade IV',
    bestSeason: 'April – May & October – November',
    image: 'amaDablam',
    gallery: ['amaDablam', 'baseCamp', 'sevenSummits'],
    heroIntro:
      'Rising at the heart of the Makalu–Everest massif, Baruntse offers steep 50-degree ice walls, knife-edge snow ridges, and complete alpine wilderness.',
    overview: [
      'Positioned between Everest, Lhotse, and Makalu, Baruntse is approached via Mera La or Amphu Lapcha Pass. Its Southeast Ridge presents sharper technical demands than Himlung, making it a prized 7,000m objective.',
    ],
    highlights: [
      'Wild glacial approach through the uninhabited Hongu Basin',
      'Technical 50-degree snow/ice pitch between Camp I and Camp II',
      'Front-row views of Makalu’s West Face and Lhotse',
    ],
    camps: [
      { name: 'Base Camp', elevationMeters: 5250, note: 'Frozen lakes of Hongu Basin' },
      { name: 'Camp I', elevationMeters: 5700, note: 'Below West Col icefall' },
      { name: 'Camp II', elevationMeters: 6400, note: 'Southeast Ridge crest' },
      { name: 'Summit', elevationMeters: 7129, note: 'Exposed knife-edge summit' },
    ],
    itinerary: [
      { day: 'Days 01–12', title: 'Lukla, Mera La & Hongu Basin to Base Camp', altitude: '2,860m – 5,250m', description: 'Trek up Hinku Valley over Mera La into the wild Hongu Basin.' },
      { day: 'Days 13–21', title: 'Camp I, Camp II & Summit Ascent', altitude: '5,700m – 7,129m', description: 'Fixed-rope ascent over steep ice steps to the 7,129m crest.' },
      { day: 'Days 22–29', title: 'Amphu Lapcha or Hinku Exit to Lukla', altitude: '5,850m – 1,400m', description: 'Exit over Amphu Lapcha Pass into Chhukung or return via Hinku.' },
    ],
    acclimatization: 'Gradual Mera La crossing (5,415m) prior to Base Camp.',
    accommodation: 'Kathmandu hotel, Hinku teahouses, full wilderness expedition camps.',
    mealsAndLogistics: 'Self-contained expedition kitchen and technical Sherpa crew.',
    teamRatio: '1:1 or 1:2 Climbing Sherpa Ratio',
    safetyAndMedical: 'Satellite comms, medical kit, hyperbaric chamber on demand, heli evacuation.',
    requiredExperience: 'Prior 6,000m technical peak (Lobuche / Ama Dablam) and strong ice-climbing stamina.',
    departureWindows: [{ season: 'Autumn & Spring', dates: 'Provisional: Oct–Nov & April–May', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Can Baruntse be combined with Mera Peak?', answer: 'Yes. Climbers frequently acclimatize on Mera Peak before crossing Mera La to climb Baruntse.' }],
  }),

  // =========================================================
  // SEVEN SUMMITS (Plus Everest already defined above)
  // =========================================================
  buildStandardExpedition({
    slug: 'aconcagua',
    name: 'Aconcagua',
    subtitle: 'Polish Glacier Traverse · Andes, Argentina',
    primaryCategory: 'seven-summits',
    categories: ['seven-summits', 'international', 'private'],
    continent: 'South America',
    mapCoords: { x: 288, y: 392 },
    location: 'Mendoza Province, Argentina',
    region: 'High Andes',
    elevationMeters: 6961,
    elevationDisplay: '6,961m',
    durationDays: 20,
    difficulty: 'Technical Alpine Grade III',
    bestSeason: 'December – February (Austral Summer)',
    featured: true,
    image: 'sevenSummits',
    gallery: ['sevenSummits', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'The highest mountain in the Americas and the highest peak outside Asia—climbed via our preferred Vacas Valley & Polish Glacier Traverse for lower crowds and deeper immersion.',
    overview: [
      'Standing at 6,961m in the Argentine Andes, Aconcagua tests high-altitude endurance against dry Andean winds and steep scree climbs up the Canaleta without bottled oxygen.',
    ],
    highlights: [
      'Scenic Vacas Valley approach avoiding crowded Horcones trail',
      'Full mule porterage to Plaza Argentina Base Camp (4,200m)',
      'Acclimatization rotations led by Nepalese and Argentine high-altitude guides',
    ],
    camps: [
      { name: 'Plaza Argentina BC', elevationMeters: 4200, note: 'Base camp above Vacas Valley' },
      { name: 'Camp I', elevationMeters: 4950, note: 'Lower Ameghino Valley' },
      { name: 'Camp II (Guanacos)', elevationMeters: 5500, note: 'High ridge camp' },
      { name: 'Camp III (Cólera)', elevationMeters: 5970, note: 'Summit staging camp' },
      { name: 'Summit', elevationMeters: 6961, note: 'Highest point in the Western Hemisphere' },
    ],
    itinerary: [
      { day: 'Days 01–06', title: 'Mendoza Permit & Vacas Valley Trek', altitude: '750m – 4,200m', description: 'Permits, Penitentes staging, and 3-day trek to Plaza Argentina.' },
      { day: 'Days 07–14', title: 'Upper Camp Carries & Acclimatization', altitude: '4,950m – 5,970m', description: 'Progressive carries to Camp I, Guanacos, and Cólera.' },
      { day: 'Days 15–17', title: 'Summit Push via Canaleta', altitude: '6,961m', description: 'Ascent via Independencia and La Canaleta to the South American apex.' },
      { day: 'Days 18–20', title: 'Horcones Exit & Mendoza Return', altitude: '4,300m – 750m', description: 'Descend via Plaza de Mulas and celebrate in Mendoza.' },
    ],
    acclimatization: 'Measured carries and rest days at Plaza Argentina and Camp I.',
    accommodation: 'Boutique Mendoza hotel, full expedition dome tents on mountain.',
    mealsAndLogistics: 'Base Camp dining tents and Argentine mule/porter logistics.',
    teamRatio: '1:3 Guide Ratio + Local High-Altitude Porters',
    safetyAndMedical: 'Park medical clinics at Plaza Argentina & Plaza de Mulas, daily SpO2 checks.',
    requiredExperience: 'Strong endurance conditioning and cold-weather camping familiarity.',
    departureWindows: [{ season: 'Austral Summer', dates: 'Provisional: Dec – Feb', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Why choose the Polish Traverse over the Normal Route?', answer: 'The Vacas Valley approach is quieter, more scenic, and descends via Plaza de Mulas for a complete traverse.' }],
  }),

  buildStandardExpedition({
    slug: 'denali',
    name: 'Denali',
    subtitle: 'West Buttress · Alaska Range, USA',
    primaryCategory: 'seven-summits',
    categories: ['seven-summits', 'international', 'private'],
    continent: 'North America',
    mapCoords: { x: 148, y: 122 },
    location: 'Denali National Park, Alaska',
    region: 'Alaska Range',
    elevationMeters: 6190,
    elevationDisplay: '6,190m',
    durationDays: 22,
    difficulty: 'Technical Alpine Grade IV',
    bestSeason: 'May – June (Spring)',
    image: 'sevenSummits',
    gallery: ['sevenSummits', 'baseCamp', 'sherpaRidge'],
    heroIntro:
      'North America’s Arctic giant—self-sufficient glacier travel, heavy sled-hauling, and sub-zero ridge climbing from the Kahiltna Glacier.',
    overview: [
      'Though lower in altitude than Himalayan peaks, Denali’s sub-arctic latitude yields thinner air pressure, extreme cold, and intense Alaskan storms. Teams haul sleds and snow-camp every single night.',
    ],
    highlights: [
      'Ski-plane landing onto the Kahiltna Glacier from Talkeetna',
      'Hands-on winter snow-wall building, sled rigging, and rope-team glacier travel',
      'Iconic ascent up the fixed lines of the West Buttress Headwall',
    ],
    camps: [
      { name: 'Kahiltna Base Camp', elevationMeters: 2200, note: 'Airfield on glacier' },
      { name: 'Camp I (Ski Hill)', elevationMeters: 2380, note: 'Lower Kahiltna' },
      { name: 'Camp II', elevationMeters: 3400, note: 'Motorcycle Hill base' },
      { name: 'Camp III (Basin)', elevationMeters: 4330, note: '14,200ft Medical Camp' },
      { name: 'High Camp', elevationMeters: 5240, note: '17,200ft windswept ridge' },
      { name: 'Summit', elevationMeters: 6190, note: 'Kahiltna Horn & Summit Ridge' },
    ],
    itinerary: [
      { day: 'Days 01–04', title: 'Anchorage, Talkeetna Briefing & Kahiltna Fly-In', altitude: '2,200m', description: 'NPS ranger check-in and bush plane glacier landing.' },
      { day: 'Days 05–13', title: 'Sled Hauling & Caching to 14,200ft Basin', altitude: '2,380m – 4,330m', description: 'Double-carry progression up Ski Hill, Motorcycle Hill, and Windy Corner.' },
      { day: 'Days 14–19', title: 'West Buttress Headwall, High Camp & Summit', altitude: '5,240m – 6,190m', description: 'Fixed-line ascent to 17,200ft camp and summit via Denali Pass.' },
      { day: 'Days 20–22', title: 'Descent to Base Camp & Talkeetna Return', altitude: '2,200m', description: 'Rapid descent and fly-out to Anchorage.' },
    ],
    acclimatization: 'Double-carry load-caching strategy built into NPS West Buttress protocol.',
    accommodation: 'Anchorage/Talkeetna lodges and four-season winter mountaineering tents.',
    mealsAndLogistics: 'Guided expedition team cooking and sled cache logistics.',
    teamRatio: '1:3 Certified Alpine Guide Ratio',
    safetyAndMedical: 'NPS 14,200ft ranger medical clinic coordination and full winter survival gear.',
    requiredExperience: 'Prior winter camping, crampon proficiency, and heavy endurance conditioning.',
    departureWindows: [{ season: 'Alaska Spring', dates: 'Provisional: May – June', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Do I need to carry my own load on Denali?', answer: 'Yes. Denali is an expedition-style climb where members carry backpacks and pull loaded sleds roped together.' }],
  }),

  buildStandardExpedition({
    slug: 'kilimanjaro',
    name: 'Mount Kilimanjaro',
    subtitle: 'Lemosho Route · Tanzania',
    primaryCategory: 'seven-summits',
    categories: ['seven-summits', 'international', 'private'],
    continent: 'Africa',
    mapCoords: { x: 586, y: 318 },
    location: 'Kilimanjaro National Park, Tanzania',
    region: 'East African Rift',
    elevationMeters: 5895,
    elevationDisplay: '5,895m',
    durationDays: 10,
    difficulty: 'Strenuous High-Altitude Trek',
    bestSeason: 'January – March & July – October',
    image: 'khumbuTrail',
    gallery: ['khumbuTrail', 'sevenSummits', 'baseCamp'],
    heroIntro:
      'Africa’s free-standing volcanic roof—approached along the 8-day Lemosho Glades traverse for maximum acclimatization and quiet alpine camps.',
    overview: [
      'Climbing through five distinct ecological zones from montane rainforest to high-altitude arctic glaciers, our extended Lemosho itinerary prioritizes gradual adaptation before the midnight push to Uhuru Peak.',
    ],
    highlights: [
      '8-day extended Lemosho itinerary for superior altitude adaptation',
      'Private expedition dining tent and spacious walk-in camp comfort',
      'Led by veteran Tanzanian mountain guides alongside Summit House leaders',
    ],
    camps: [
      { name: 'Mti Mkubwa', elevationMeters: 2785, note: 'Montane rainforest camp' },
      { name: 'Shira II', elevationMeters: 3850, note: 'Shira volcanic plateau' },
      { name: 'Barranco', elevationMeters: 3960, note: 'Beneath the Breach Wall' },
      { name: 'Barafu / Kosovo', elevationMeters: 4673, note: 'High summit staging ridge' },
      { name: 'Uhuru Peak', elevationMeters: 5895, note: 'Crater rim apex of Africa' },
    ],
    itinerary: [
      { day: 'Days 01–02', title: 'Kilimanjaro Arrival & Arusha Briefing', altitude: '1,400m', description: 'Gear check and lodge overnight.' },
      { day: 'Days 03–07', title: 'Lemosho Trail to Barranco & Karanga', altitude: '2,785m – 4,035m', description: 'Climb high to Lava Tower (4,630m) and sleep low.' },
      { day: 'Days 08–09', title: 'Barafu Camp, Uhuru Peak & Mweka Descent', altitude: '4,673m – 5,895m', description: 'Midnight ascent past Stella Point to Uhuru Peak.' },
      { day: 'Day 10', title: 'Mweka Gate & Departure', altitude: '1,640m', description: 'Celebration lunch and airport transfer.' },
    ],
    acclimatization: 'Climb-high-sleep-low Lava Tower profile over eight mountain days.',
    accommodation: 'Arusha luxury lodge and full-service four-season expedition tents.',
    mealsAndLogistics: 'Hot three-course mountain meals prepared by private safari chefs.',
    teamRatio: '1:2 Mountain Guide Ratio + Full Porter Support',
    safetyAndMedical: 'Daily SpO2 monitoring, emergency oxygen cylinders, and park ranger coordination.',
    requiredExperience: 'Good hiking endurance; non-technical walking route.',
    departureWindows: [{ season: 'Dry Seasons', dates: 'Provisional: Jan–Mar & July–Oct', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Why choose the 8-day Lemosho route?', answer: 'Extra days on the mountain significantly reduce acute mountain sickness and keep teams off congested lower trails.' }],
  }),

  buildStandardExpedition({
    slug: 'elbrus',
    name: 'Mount Elbrus',
    subtitle: 'South or North Side · Caucasus',
    primaryCategory: 'seven-summits',
    categories: ['seven-summits', 'international'],
    continent: 'Europe',
    mapCoords: { x: 598, y: 186 },
    location: 'Caucasus Mountains',
    region: 'Greater Caucasus',
    elevationMeters: 5642,
    elevationDisplay: '5,642m',
    durationDays: 10,
    difficulty: 'Glaciated Alpine Grade II',
    bestSeason: 'June – September (Summer)',
    image: 'sevenSummits',
    gallery: ['sevenSummits', 'sherpaRidge'],
    heroIntro:
      'Europe’s highest volcanic twin-cone massif—featuring structured Baksan Valley acclimatization and glaciated summit slopes.',
    overview: [
      'Rising to 5,642m at its West Summit, Mount Elbrus combines straightforward glacier crampon travel with dramatic Caucasus ridgelines and unpredictable high-altitude storms.',
    ],
    highlights: [
      'Acclimatization hikes on Mount Cheget and Observatory ridge',
      'Structured crampon and self-arrest glacier workshop',
      'Choice of North Side wilderness traverse or South Side hut logistics',
    ],
    camps: [
      { name: 'Terskol Valley', elevationMeters: 2150, note: 'Valley acclimatization base' },
      { name: 'Garabashi / Barrels', elevationMeters: 3800, note: 'High mountain huts' },
      { name: 'Pastukhov Rocks', elevationMeters: 4700, note: 'Acclimatization high point' },
      { name: 'West Summit', elevationMeters: 5642, note: 'Highest point in Europe' },
    ],
    itinerary: [
      { day: 'Days 01–04', title: 'Mineralnye Vody, Terskol & Cheget Acclimatization', altitude: '2,150m – 3,400m', description: 'Valley acclimatization climbs overlooking Elbrus.' },
      { day: 'Days 05–06', title: 'High Hut Move & Pastukhov Rocks', altitude: '3,800m – 4,700m', description: 'Crampon drills and acclimatization hike.' },
      { day: 'Days 07–08', title: 'Summit Push & Reserve Weather Day', altitude: '5,642m', description: 'Ascent across the Saddle to the West Summit.' },
      { day: 'Days 09–10', title: 'Valley Return & Departure', altitude: '2,150m', description: 'Celebration dinner and airport transfer.' },
    ],
    acclimatization: 'Cheget ridge plus Pastukhov Rocks climb.',
    accommodation: 'Valley alpine hotels and heated mountain huts.',
    mealsAndLogistics: 'Full hut catering and IFMGA/local mountain guides.',
    teamRatio: '1:3 Guide Ratio',
    safetyAndMedical: 'VHF radios, emergency sled/snowcat options on South Side, medical kit.',
    requiredExperience: 'Basic crampon and ice axe familiarity.',
    departureWindows: [{ season: 'Summer Window', dates: 'Custom Private Departures Only', status: 'Subject to Travel Advisory Check' }],
    faqs: [{ question: 'Are Elbrus departures currently scheduled?', answer: 'Elbrus is offered strictly on bespoke private consultation subject to current regional travel advisories and permit conditions.' }],
  }),

  buildStandardExpedition({
    slug: 'vinson-massif',
    name: 'Vinson Massif',
    subtitle: 'Sentinel Range · Antarctica',
    primaryCategory: 'seven-summits',
    categories: ['seven-summits', 'international', 'private'],
    continent: 'Antarctica',
    mapCoords: { x: 256, y: 505 },
    location: 'Ellsworth Mountains, Antarctica',
    region: 'Sentinel Range',
    elevationMeters: 4892,
    elevationDisplay: '4,892m',
    durationDays: 14,
    difficulty: 'Glaciated Alpine Grade II',
    bestSeason: 'December – January (Austral Summer)',
    image: 'sevenSummits',
    gallery: ['sevenSummits', 'baseCamp'],
    heroIntro:
      'The remote polar jewel of the Seven Summits—operating out of Punta Arenas via Ilyushin flight to Union Glacier and Twin Otter ski-plane onto the Branscomb Glacier.',
    overview: [
      'Climbing Vinson under 24-hour polar daylight offers surreal beauty alongside stark sub-zero temperatures down to -35°C. Technical terrain is moderate, making thermal discipline and polar camp craft paramount.',
    ],
    highlights: [
      'Charter Ilyushin flight from Punta Arenas to Union Glacier blue-ice runway',
      'Ski-plane transfer onto Branscomb Glacier Base Camp',
      'Fixed-line headwall ascent beneath 24-hour Antarctic sun',
    ],
    camps: [
      { name: 'Union Glacier', elevationMeters: 700, note: 'Antarctic logistics hub' },
      { name: 'Vinson Base Camp', elevationMeters: 2100, note: 'Branscomb Glacier' },
      { name: 'Low Camp', elevationMeters: 2750, note: 'Mid-glacier snow camp' },
      { name: 'High Camp', elevationMeters: 3770, note: 'Above fixed headwall' },
      { name: 'Summit', elevationMeters: 4892, note: 'Highest point in Antarctica' },
    ],
    itinerary: [
      { day: 'Days 01–03', title: 'Punta Arenas Gear Check & Union Glacier Flight', altitude: '700m', description: 'Polar kit inspection and flight across Drake Passage.' },
      { day: 'Days 04–08', title: 'Branscomb Glacier to High Camp', altitude: '2,100m – 3,770m', description: 'Sled-assisted glacier ascent and fixed-line headwall.' },
      { day: 'Days 09–11', title: 'Summit Ridge Push & Return to Base Camp', altitude: '4,892m', description: 'Summit ascent in constant polar sun.' },
      { day: 'Days 12–14', title: 'Return Flight to Punta Arenas', altitude: '0m', description: 'Weather-window dependent flight back to Chile.' },
    ],
    acclimatization: 'Slow polar pace minimizing respiratory frostbite.',
    accommodation: 'Punta Arenas hotel, Union Glacier heated tents, polar alpine tents.',
    mealsAndLogistics: 'ALE-coordinated Antarctic flight logistics paired with Summit House guides.',
    teamRatio: '1:3 Polar Mountain Guide Ratio',
    safetyAndMedical: 'Strict cold-injury prevention protocols and Antarctic search/rescue cover.',
    requiredExperience: 'Prior winter camping and crampon proficiency.',
    departureWindows: [{ season: 'Antarctic Summer', dates: 'Provisional: Dec – Jan', status: 'Early Allocation Recommended' }],
    faqs: [{ question: 'How cold does it get on Vinson?', answer: 'Temperatures at High Camp routinely range between -25°C and -38°C; triple expedition boots and -40°C down systems are mandatory.' }],
  }),

  buildStandardExpedition({
    slug: 'puncak-jaya',
    name: 'Puncak Jaya (Carstensz Pyramid)',
    subtitle: 'Sudirman Range · Papua, Indonesia',
    primaryCategory: 'seven-summits',
    categories: ['seven-summits', 'international'],
    continent: 'Oceania',
    mapCoords: { x: 856, y: 312 },
    location: 'Papua, Indonesia',
    region: 'Sudirman Range',
    elevationMeters: 4884,
    elevationDisplay: '4,884m',
    durationDays: 12,
    difficulty: 'Technical Alpine Grade IV',
    bestSeason: 'Year-Round (Dry Windows May–Oct)',
    image: 'amaDablam',
    gallery: ['amaDablam', 'sherpaRidge'],
    heroIntro:
      'Oceania’s limestone spire—unlike any other Seven Summit, demanding pure rock-climbing agility, Tyrolean traverses, and exposed limestone ridge work.',
    overview: [
      'Rising dramatically out of equatorial cloud forest, Carstensz Pyramid is an athletic limestone wall climbed via fixed ropes, exposed knife-edge ridges, and a dramatic Tyrolean traverse spanning a deep summit notch.',
    ],
    highlights: [
      'Helicopter access from Timika to Yellow Valley Base Camp (when operational)',
      'Pure technical rock ascent on high-friction Sudirman limestone',
      'Exhilarating Tyrolean cable traverse near the summit crest',
    ],
    camps: [
      { name: 'Timika', elevationMeters: 40, note: 'Lowland staging town' },
      { name: 'Yellow Valley BC', elevationMeters: 4250, note: 'Alpine limestone basin' },
      { name: 'Summit Ridge', elevationMeters: 4884, note: 'Technical fixed-line rock finish' },
    ],
    itinerary: [
      { day: 'Days 01–03', title: 'Bali / Jakarta to Timika & Base Camp', altitude: '40m – 4,250m', description: 'Permits and helicopter staging into Yellow Valley.' },
      { day: 'Days 04–06', title: 'Acclimatization & Fixed-Rope Rock Drills', altitude: '4,250m', description: 'Ascender, descending, and Tyrolean traverse rehearsal.' },
      { day: 'Days 07–09', title: 'Summit Push & Reserve Weather Days', altitude: '4,884m', description: 'Single-day alpine rock push from Yellow Valley.' },
      { day: 'Days 10–12', title: 'Heli Exit to Timika & Bali Return', altitude: '40m', description: 'Flight out and debrief.' },
    ],
    acclimatization: 'Rest days at 4,250m Yellow Valley Base Camp.',
    accommodation: 'Timika hotel and waterproof expedition camp in Yellow Valley.',
    mealsAndLogistics: 'Local Indonesian expedition team and helicopter charter coordination.',
    teamRatio: '1:2 Technical Rock Guide Ratio',
    safetyAndMedical: 'Continuous harness tethering, rain-hypothermia protection, emergency heli link.',
    requiredExperience: 'Confident vertical ascender/rappel proficiency on exposed rock.',
    departureWindows: [{ season: 'Charter Windows', dates: 'Custom Consultation Only', status: 'Subject to Permit & Heli Access' }],
    faqs: [{ question: 'How is Carstensz Pyramid accessed?', answer: 'Most itineraries utilize chartered helicopter access from Timika into Yellow Valley when local permits are active.' }],
  }),

  // =========================================================
  // HIMALAYAN TREKKING ROUTES (9 Classic Routes)
  // =========================================================
  buildTrek({
    slug: 'everest-base-camp',
    name: 'Everest Base Camp Trek',
    subtitle: 'Classic Khumbu Trail · Solukhumbu, Nepal',
    location: 'Khumbu Region, Nepal',
    region: 'Sagarmatha National Park',
    elevationMeters: 5545,
    elevationDisplay: '5,545m (Kala Patthar)',
    durationDays: 14,
    difficulty: 'Moderate-to-Challenging Trek',
    bestSeason: 'March – May & October – November',
    featured: true,
    image: 'khumbuTrail',
    gallery: ['khumbuTrail', 'everestDawn', 'baseCamp', 'amaDablam'],
    heroIntro:
      'Follow the historic footsteps of Himalayan pioneers through Sherpa villages, suspension bridges, and glacial valleys to Base Camp and Kala Patthar.',
    overview: [
      'The Everest Base Camp trek remains one of the world’s defining mountain journeys. Beyond the drama of standing beneath the Khumbu Icefall, the rhythm of Sherpa hospitality in Namche Bazaar, Tengboche Monastery, and Pangboche anchors the journey in living Himalayan culture.',
      'Summit House elevates this route with seasoned Khumbu guides, handpicked mountain lodges, and proactive daily pulse-oximetry monitoring.',
    ],
    highlights: [
      'Guided morning sunrise climb to Kala Patthar (5,545m) facing Everest’s West Shoulder',
      'Acclimatization hikes above Namche Bazaar and Dingboche',
      'Visit to Tengboche Monastery beneath the soaring spire of Ama Dablam',
    ],
    camps: [
      { name: 'Lukla', elevationMeters: 2860, note: 'Mountain airstrip arrival' },
      { name: 'Namche Bazaar', elevationMeters: 3440, note: 'Sherpa capital & acclimatization' },
      { name: 'Dingboche', elevationMeters: 4410, note: 'Imja Valley highland village' },
      { name: 'Everest Base Camp', elevationMeters: 5364, note: 'Khumbu Glacier moraine' },
      { name: 'Kala Patthar', elevationMeters: 5545, note: 'Highest panoramic viewpoint' },
    ],
    itinerary: [
      { day: 'Days 01–02', title: 'Kathmandu Arrival & Trek Briefing', altitude: '1,400m', description: 'Airport reception, gear review, and heritage valley tour.' },
      { day: 'Days 03–05', title: 'Lukla Flight, Phakding & Namche Bazaar', altitude: '2,860m – 3,440m', description: 'Cross Dudh Koshi suspension bridges and acclimatize above Namche.' },
      { day: 'Days 06–09', title: 'Tengboche, Dingboche & Lobuche', altitude: '3,860m – 4,940m', description: 'Ascend past monastery ridges into high alpine yak pastures.' },
      { day: 'Days 10–11', title: 'Everest Base Camp & Kala Patthar', altitude: '5,364m – 5,545m', description: 'Walk onto the moraine below the Khumbu Icefall and climb Kala Patthar at dawn.' },
      { day: 'Days 12–14', title: 'Descent to Lukla & Kathmandu Return', altitude: '2,860m – 1,400m', description: 'Trek down the valley (or optional helicopter return) and fly to Kathmandu.' },
    ],
    acclimatization: 'Built-in 2-night acclimatization stops in both Namche Bazaar (3,440m) and Dingboche (4,410m).',
    accommodation: '5-star Kathmandu hotel and best available private-room mountain teahouses.',
    mealsAndLogistics: 'Three freshly cooked meals daily along the trail with porter baggage support.',
    requiredExperience: 'Consistent walking fitness (5–7 hours daily on stone steps); no technical gear needed.',
    departureWindows: [
      { season: 'Spring & Autumn', dates: 'Provisional: March–May & Oct–Nov', status: 'Private & Small-Group Departures' },
    ],
    faqs: [{ question: 'Can we return from Gorak Shep by helicopter?', answer: 'Yes. Private helicopter return flights from Gorak Shep or Lukla can be arranged upon request.' }],
  }),

  buildTrek({
    slug: 'annapurna-base-camp',
    name: 'Annapurna Base Camp Trek',
    subtitle: 'Annapurna Sanctuary · Kaski, Nepal',
    location: 'Pokhara / Kaski, Nepal',
    region: 'Annapurna Conservation Area',
    elevationMeters: 4130,
    elevationDisplay: '4,130m',
    durationDays: 11,
    difficulty: 'Moderate-to-Challenging Trek',
    bestSeason: 'March – May & September – December',
    image: 'manasluMassif',
    gallery: ['manasluMassif', 'khumbuTrail', 'amaDablam'],
    heroIntro:
      'Step inside a natural amphitheater of seven- and eight-thousand-metre granite walls in the heart of the Annapurna Sanctuary.',
    overview: [
      'Winding from terraced Gurung hillside villages and bamboo forests above Modi Khola straight into a glacial bowl surrounded by Annapurna I, Annapurna South, and Machhapuchhre, this trek delivers extraordinary scenery in under two weeks.',
    ],
    highlights: [
      '360-degree sunrise amphitheater at Annapurna Base Camp (4,130m)',
      'Cultural stays in Ghandruk and Chhomrong villages',
      'Natural hot springs at Jhinu Danda on the descent',
    ],
    camps: [
      { name: 'Pokhara', elevationMeters: 820, note: 'Lakeside trailhead gateway' },
      { name: 'Chhomrong', elevationMeters: 2170, note: 'Gurung stone village' },
      { name: 'Machhapuchhre BC', elevationMeters: 3700, note: 'Gateway to Sanctuary' },
      { name: 'Annapurna BC', elevationMeters: 4130, note: 'Glacial amphitheater' },
    ],
    itinerary: [
      { day: 'Days 01–03', title: 'Kathmandu, Pokhara & Chhomrong', altitude: '820m – 2,170m', description: 'Fly to Pokhara and begin trekking through terraced villages.' },
      { day: 'Days 04–07', title: 'Bamboo, Deurali & Annapurna Base Camp', altitude: '2,310m – 4,130m', description: 'Follow the Modi Khola gorge up into the glacial sanctuary.' },
      { day: 'Days 08–11', title: 'Jhinu Hot Springs, Pokhara & Kathmandu', altitude: '1,780m – 1,400m', description: 'Descend via Jhinu Danda and fly back to Kathmandu.' },
    ],
    acclimatization: 'Moderate max elevation (4,130m) with steady daily climbs.',
    accommodation: 'Kathmandu & Pokhara boutique hotels, private-room mountain lodges.',
    mealsAndLogistics: 'Three trail meals daily and local Gurung/Nepali guiding team.',
    requiredExperience: 'Moderate hiking fitness comfortable with sustained stone staircases.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: Mar–May & Sept–Dec', status: 'Open for Enquiries' }],
    faqs: [{ question: 'Is ABC suitable for first-time Himalayan trekkers?', answer: 'Yes. At 4,130m maximum altitude, it offers dramatic big-wall scenery with lower altitude risk than Khumbu routes.' }],
  }),

  buildTrek({
    slug: 'everest-three-passes',
    name: 'Everest Three Passes Trek',
    subtitle: 'Kongma La, Cho La & Renjo La · Khumbu, Nepal',
    location: 'Khumbu Region, Nepal',
    region: 'Sagarmatha National Park',
    elevationMeters: 5545,
    elevationDisplay: '5,545m (Kongma La 5,535m)',
    durationDays: 20,
    difficulty: 'Strenuous High-Altitude Trek',
    bestSeason: 'March – May & October – November',
    featured: true,
    image: 'everestDawn',
    gallery: ['everestDawn', 'khumbuTrail', 'amaDablam', 'baseCamp'],
    heroIntro:
      'The complete Khumbu circuit—linking three high alpine passes above 5,300m, Everest Base Camp, Kala Patthar, and the turquoise Gokyo Lakes.',
    overview: [
      'Designed for strong trekkers seeking the fullest expression of the Khumbu without technical climbing, the Three Passes loop traverses Kongma La (5,535m), Cho La (5,420m), and Renjo La (5,360m) in one sweeping anti-clockwise circuit.',
    ],
    highlights: [
      'Cross three iconic passes above 5,300m with microspike glacier traction',
      'Combine Everest Base Camp with the serene Gokyo Valley & Gokyo Ri',
      'Return through the remote Tibetan-influenced Bhote Koshi valley via Thame',
    ],
    camps: [
      { name: 'Namche Bazaar', elevationMeters: 3440, note: 'Circuit hub' },
      { name: 'Kongma La Pass', elevationMeters: 5535, note: 'Highest pass overlooking Nuptse' },
      { name: 'Everest BC / Kala Patthar', elevationMeters: 5545, note: 'Upper Khumbu glacier' },
      { name: 'Cho La Pass', elevationMeters: 5420, note: 'Glaciated saddle to Gokyo' },
      { name: 'Renjo La Pass', elevationMeters: 5360, note: 'Panoramic pass above Gokyo Lakes' },
    ],
    itinerary: [
      { day: 'Days 01–07', title: 'Lukla, Namche & Chhukung', altitude: '2,860m – 4,730m', description: 'Acclimatized approach up the Imja Valley.' },
      { day: 'Days 08–12', title: 'Kongma La, Everest BC & Kala Patthar', altitude: '5,535m – 5,545m', description: 'First high pass crossing into Lobuche and Gorak Shep.' },
      { day: 'Days 13–16', title: 'Cho La Pass, Gokyo Lakes & Gokyo Ri', altitude: '5,420m – 5,357m', description: 'Cross Ngozumpa Glacier and climb Gokyo Ri.' },
      { day: 'Days 17–20', title: 'Renjo La Pass, Thame & Kathmandu', altitude: '5,360m – 1,400m', description: 'Final pass crossing and descent via Thame to Lukla.' },
    ],
    acclimatization: 'Multi-pass altitude staging with dedicated acclimatization days.',
    accommodation: 'Kathmandu hotel and curated Khumbu lodges throughout.',
    mealsAndLogistics: 'Expert pass-crossing guides, microspikes, and full porterage.',
    requiredExperience: 'Strong prior multi-day trekking experience and 8–9 hour pass-day endurance.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: April–May & Oct–Nov', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Are crampons required on Cho La Pass?', answer: 'Heavy microspikes are usually sufficient and provided/recommended depending on seasonal ice conditions.' }],
  }),

  buildTrek({
    slug: 'gokyo-lakes',
    name: 'Gokyo Lakes & Gokyo Ri Trek',
    subtitle: 'Dudh Pokhari · Khumbu, Nepal',
    location: 'Gokyo Valley, Nepal',
    region: 'Sagarmatha National Park',
    elevationMeters: 5357,
    elevationDisplay: '5,357m (Gokyo Ri)',
    durationDays: 13,
    difficulty: 'Moderate-to-Challenging Trek',
    bestSeason: 'March – May & October – November',
    image: 'khumbuTrail',
    gallery: ['khumbuTrail', 'everestDawn', 'amaDablam'],
    heroIntro:
      'Trace the sacred turquoise glacial lakes of Gokyo below Cho Oyu to the summit ridge of Gokyo Ri—offering arguably the finest panoramic viewpoint in Nepal.',
    overview: [
      'Branching northwest from Namche Bazaar up the quieter Dudh Koshi valley, the Gokyo Lakes trek trades the congestion of the main Base Camp trail for sapphire glacial lakes and sweeping views of four eight-thousanders from Gokyo Ri.',
    ],
    highlights: [
      'Six sacred high-altitude turquoise lakes along Ngozumpa Glacier',
      'Sunrise ascent of Gokyo Ri (5,357m) viewing Everest, Lhotse, Makalu, and Cho Oyu',
      'Optional day hike to Fifth Lake overlooking Cho Oyu Base Camp',
    ],
    camps: [
      { name: 'Namche Bazaar', elevationMeters: 3440, note: 'Sherpa gateway' },
      { name: 'Dole & Machhermo', elevationMeters: 4470, note: 'Quiet upper alpine pastures' },
      { name: 'Gokyo Lakes', elevationMeters: 4790, note: 'Sacred Dudh Pokhari shoreline' },
      { name: 'Gokyo Ri', elevationMeters: 5357, note: 'Premier panoramic ridge' },
    ],
    itinerary: [
      { day: 'Days 01–06', title: 'Lukla, Namche & Dole', altitude: '2,860m – 4,110m', description: 'Acclimatized trek branching up toward Machhermo.' },
      { day: 'Days 07–09', title: 'Gokyo Lakes, Fifth Lake & Gokyo Ri', altitude: '4,790m – 5,357m', description: 'Explore the glacial lakes and climb Gokyo Ri at dawn.' },
      { day: 'Days 10–13', title: 'Descent via Phortse to Lukla & Kathmandu', altitude: '3,810m – 1,400m', description: 'Loop back through wildlife-rich Phortse village.' },
    ],
    acclimatization: 'Rest days at Namche Bazaar and Machhermo.',
    accommodation: 'Kathmandu hotel and lakeside Gokyo teahouses.',
    mealsAndLogistics: 'Three daily meals, experienced Sherpa guides, and porters.',
    requiredExperience: 'Good hill-walking fitness; non-technical trails.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: Mar–May & Oct–Nov', status: 'Open for Enquiries' }],
    faqs: [{ question: 'How does Gokyo compare to Everest Base Camp?', answer: 'Gokyo is noticeably quieter and offers superior mountain views from Gokyo Ri, including Cho Oyu and the Ngozumpa Glacier.' }],
  }),

  buildTrek({
    slug: 'manaslu-circuit',
    name: 'Manaslu Circuit Trek',
    subtitle: 'Larkya La Pass · Gorkha, Nepal',
    location: 'Gorkha & Manang, Nepal',
    region: 'Manaslu Conservation Area',
    elevationMeters: 5106,
    elevationDisplay: '5,106m (Larkya La)',
    durationDays: 15,
    difficulty: 'Strenuous High-Altitude Trek',
    bestSeason: 'March – May & September – November',
    image: 'manasluMassif',
    gallery: ['manasluMassif', 'khumbuTrail', 'baseCamp'],
    heroIntro:
      'Circle the eighth-highest mountain in the world through deep Tibetan-border valleys, hanging bridges, and the sweeping 5,106m crossing of Larkya La.',
    overview: [
      'Protected as a restricted trekking corridor requiring special permits and an accompanying licensed guide, the Manaslu Circuit preserves raw Himalayan village life along the Budhi Gandaki before rising to Samagaon and crossing Larkya La into Manang.',
    ],
    highlights: [
      'Dramatic canyon trails along the turquoise Budhi Gandaki River',
      'Acclimatization hike to Manaslu Base Camp (4,800m) or Pungyen Gompa from Samagaon',
      'High glacial pass crossing over Larkya La (5,106m)',
    ],
    camps: [
      { name: 'Jagat', elevationMeters: 1340, note: 'Restricted permit checkpoint' },
      { name: 'Samagaon', elevationMeters: 3530, note: 'Base of Manaslu massif' },
      { name: 'Dharamsala (Larkya Phedi)', elevationMeters: 4460, note: 'Pass staging camp' },
      { name: 'Larkya La Pass', elevationMeters: 5106, note: 'High glacial crossing' },
    ],
    itinerary: [
      { day: 'Days 01–06', title: 'Kathmandu, Soti Khola & Namrung', altitude: '1,400m – 2,630m', description: 'Overland journey and progressive canyon trek.' },
      { day: 'Days 07–10', title: 'Samagaon, Manaslu BC Hike & Samdo', altitude: '3,530m – 4,800m', description: 'Explore Tibetan border culture and acclimatize.' },
      { day: 'Days 11–12', title: 'Larkya La Pass Crossing to Bimtang', altitude: '5,106m – 3,590m', description: 'Dawn pass crossing overlooking Himlung and Annapurna II.' },
      { day: 'Days 13–15', title: 'Dharapani Exit & Return to Kathmandu', altitude: '1,960m – 1,400m', description: 'Drive back via Besisahar to Kathmandu.' },
    ],
    acclimatization: 'Rest day in Samagaon (3,530m) and Samdo (3,875m).',
    accommodation: 'Kathmandu hotel and remote stone teahouses.',
    mealsAndLogistics: 'Restricted area permits, private transport, licensed guide & porter crew.',
    requiredExperience: 'Strong trekking stamina for long 7–9 hour pass-crossing day.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: Mar–May & Sept–Nov', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Do I need a minimum group size for Manaslu?', answer: 'Nepal restricted area regulations require at least two trekkers on a permit, plus a licensed Nepali guide.' }],
  }),

  buildTrek({
    slug: 'langtang-valley',
    name: 'Langtang Valley Trek',
    subtitle: 'Kyanjin Gompa · Rasuwa, Nepal',
    location: 'Rasuwa District, Nepal',
    region: 'Langtang National Park',
    elevationMeters: 4984,
    elevationDisplay: '4,984m (Tserko Ri)',
    durationDays: 10,
    difficulty: 'Moderate-to-Challenging Trek',
    bestSeason: 'March – May & October – December',
    image: 'khumbuTrail',
    gallery: ['khumbuTrail', 'manasluMassif'],
    heroIntro:
      'Accessible overland directly north of Kathmandu—a lush Tamang valley rising into high glacial pastures beneath Langtang Lirung.',
    overview: [
      'Without domestic mountain flights required, Langtang offers an intimate, culturally resilient valley surrounded by sweeping 7,000m snow walls and rewarding day scrambles up Kyanjin Ri and Tserko Ri.',
    ],
    highlights: [
      'No domestic flights required—direct private overland access from Kathmandu',
      'Tamang heritage villages and yak-cheese dairy at Kyanjin Gompa',
      'Panoramic 4,984m summit ridge hike up Tserko Ri',
    ],
    camps: [
      { name: 'Syabrubesi', elevationMeters: 1550, note: 'Trailhead river town' },
      { name: 'Langtang Village', elevationMeters: 3430, note: 'Rebuilt alpine community' },
      { name: 'Kyanjin Gompa', elevationMeters: 3870, note: 'Monastery & glacier hub' },
      { name: 'Tserko Ri', elevationMeters: 4984, note: 'High viewpoint' },
    ],
    itinerary: [
      { day: 'Days 01–04', title: 'Kathmandu, Syabrubesi & Langtang Village', altitude: '1,400m – 3,430m', description: 'Private drive north and forest ascent.' },
      { day: 'Days 05–07', title: 'Kyanjin Gompa & Tserko Ri Ascent', altitude: '3,870m – 4,984m', description: 'Explore glacial moraines and climb Tserko Ri.' },
      { day: 'Days 08–10', title: 'Return Trek & Drive to Kathmandu', altitude: '1,550m – 1,400m', description: 'Descent to Syabrubesi and return drive.' },
    ],
    acclimatization: 'Steady elevation climb with exploratory day hikes.',
    accommodation: 'Kathmandu hotel and family-run mountain lodges.',
    mealsAndLogistics: 'Three trail meals daily and private overland transfers.',
    requiredExperience: 'Moderate hiking fitness.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Flexible Private Dates', status: 'Open for Enquiries' }],
    faqs: [{ question: 'Why choose Langtang?', answer: 'It avoids domestic flight weather delays while delivering dramatic 7,000m proximity in just 10 days.' }],
  }),

  buildTrek({
    slug: 'upper-mustang',
    name: 'Upper Mustang Trek',
    subtitle: 'Forbidden Kingdom of Lo · Mustang, Nepal',
    location: 'Mustang District, Nepal',
    region: 'Trans-Himalayan Rain Shadow',
    elevationMeters: 4280,
    elevationDisplay: '4,280m (Lo La / Ghar Gompa)',
    durationDays: 14,
    difficulty: 'Moderate-to-Challenging Trek',
    bestSeason: 'March – November (Includes Monsoon)',
    image: 'manasluMassif',
    gallery: ['manasluMassif', 'khumbuTrail'],
    heroIntro:
      'Venture into the wind-carved Tibetan plateau of Lo Manthang—ancient sky caves, ochre canyons, and living monastic heritage inside Nepal’s Himalayan rain shadow.',
    overview: [
      'Protected in the rain shadow north of Annapurna and Dhaulagiri, Upper Mustang remains trek-friendly even during the summer monsoon months. Its walled capital of Lo Manthang preserves centuries-old Tibetan Buddhist monasteries and dramatic arid canyons.',
    ],
    highlights: [
      'Explore walled medieval Lo Manthang and centuries-old cliff sky-caves',
      'Trek through ochre wind-sculpted canyons in the Himalayan rain shadow',
      'Optional 4x4 overland hybrid itinerary for flexible pacing',
    ],
    camps: [
      { name: 'Jomsom / Kagbeni', elevationMeters: 2800, note: 'Gateway to Upper Mustang' },
      { name: 'Tsarang', elevationMeters: 3560, note: 'Fortress monastery village' },
      { name: 'Lo Manthang', elevationMeters: 3840, note: 'Walled capital of Lo' },
      { name: 'Yara / Dhakmar', elevationMeters: 3820, note: 'Ochre cliffs & Luri Gompa' },
    ],
    itinerary: [
      { day: 'Days 01–04', title: 'Kathmandu, Pokhara, Jomsom & Chele', altitude: '1,400m – 3,050m', description: 'Flight into Kali Gandaki gorge and entry into restricted Mustang.' },
      { day: 'Days 05–09', title: 'Tsarang & Lo Manthang Exploration', altitude: '3,560m – 3,840m', description: 'Two full days visiting monasteries and Chhoser sky caves.' },
      { day: 'Days 10–14', title: 'Dhakmar, Kagbeni & Return to Kathmandu', altitude: '3,820m – 1,400m', description: 'High-canyon return route to Jomsom and flight back.' },
    ],
    acclimatization: 'Gradual plateau pacing mostly between 3,000m and 4,000m.',
    accommodation: 'Kathmandu & Pokhara luxury hotels, heritage lodges in Lo Manthang.',
    mealsAndLogistics: 'Upper Mustang Restricted Area Permit included.',
    requiredExperience: 'Moderate desert-mountain walking endurance.',
    departureWindows: [{ season: 'Spring through Autumn', dates: 'March – November (Including Summer)', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Can Upper Mustang be trekked in summer?', answer: 'Yes! Because Mustang sits north of the Annapurna rain shadow, June–August remains largely dry and vibrant.' }],
  }),

  buildTrek({
    slug: 'annapurna-circuit',
    name: 'Annapurna Circuit Trek',
    subtitle: 'Thorong La Crossing · Manang to Mustang, Nepal',
    location: 'Manang & Mustang, Nepal',
    region: 'Annapurna Conservation Area',
    elevationMeters: 5416,
    elevationDisplay: '5,416m (Thorong La)',
    durationDays: 15,
    difficulty: 'Strenuous High-Altitude Trek',
    bestSeason: 'March – May & October – November',
    image: 'khumbuTrail',
    gallery: ['khumbuTrail', 'manasluMassif', 'sevenSummits'],
    heroIntro:
      'Traverse two distinct Himalayan worlds—from lush Marsyangdi waterfalls and Tibetan-styled Manang across the 5,416m Thorong La Pass into arid Mustang.',
    overview: [
      'Connecting the green rice terraces of Lamjung with the arid Tibetan desert of Lower Mustang, our curated Annapurna Circuit focuses on the finest upper trail segments through Upper Pisang, Ngawal, and Ice Lake acclimatization before crossing Thorong La.',
    ],
    highlights: [
      'High-trail route through Upper Pisang and Ngawal facing Annapurna II',
      'Acclimatization hike to Tilicho Lake or Ice Lake above Manang',
      'Crossing the iconic 5,416m Thorong La Pass into Muktinath',
    ],
    camps: [
      { name: 'Chame', elevationMeters: 2670, note: 'Upper Marsyangdi trailhead' },
      { name: 'Manang', elevationMeters: 3540, note: 'Alpine valley hub' },
      { name: 'Thorong Phedi', elevationMeters: 4525, note: 'High pass launch camp' },
      { name: 'Thorong La Pass', elevationMeters: 5416, note: 'High watershed divide' },
    ],
    itinerary: [
      { day: 'Days 01–06', title: 'Kathmandu, Chame, Upper Pisang & Manang', altitude: '1,400m – 3,540m', description: 'Private 4x4 bypass of lower roads into pristine high trails.' },
      { day: 'Days 07–10', title: 'Acclimatization & Climb to Thorong Phedi', altitude: '3,540m – 4,525m', description: 'Side trek toward Tilicho/Ice Lake before staging below the pass.' },
      { day: 'Days 11–15', title: 'Thorong La Pass, Muktinath, Jomsom & Kathmandu', altitude: '5,416m – 1,400m', description: 'Early pass crossing into Mustang, flight to Pokhara and Kathmandu.' },
    ],
    acclimatization: '2-night stay in Manang (3,540m) with active altitude hikes.',
    accommodation: 'Kathmandu & Pokhara boutique hotels, comfortable lodges throughout.',
    mealsAndLogistics: '4x4 trailhead transfer avoiding dusty lower roads.',
    requiredExperience: 'Good stamina for 7–8 hour high-pass crossing day.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: Mar–May & Oct–Nov', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Do we walk along vehicle roads?', answer: 'Our itinerary uses private 4x4 transport to bypass lower road construction and focuses on the high Upper Pisang–Ngawal walking trails.' }],
  }),

  buildTrek({
    slug: 'kanchenjunga-base-camp',
    name: 'Kanchenjunga Base Camp Trek',
    subtitle: 'North & South Base Camps · Taplejung, Nepal',
    location: 'Taplejung, Eastern Nepal',
    region: 'Kanchenjunga Conservation Area',
    elevationMeters: 5143,
    elevationDisplay: '5,143m (Pangpema North BC)',
    durationDays: 22,
    difficulty: 'Strenuous High-Altitude Trek',
    bestSeason: 'April – May & October – November',
    image: 'baseCamp',
    gallery: ['baseCamp', 'khumbuTrail', 'manasluMassif'],
    heroIntro:
      'Nepal’s grandest wilderness trek—visiting both the North (Pangpema) and South (Oktang) Base Camps of the world’s third-highest mountain.',
    overview: [
      'Far removed from major tourist corridors, the Kanchenjunga circuit links remote Limbu and Sherpa highland hamlets, deep rhododendron forests, and Sele La Pass across eastern Nepal.',
    ],
    highlights: [
      'Both North (5,143m) and South (4,730m) Base Camps in one expedition trek',
      'Remote Sele La Pass traverse linking Ghunsa and Tortong valleys',
      'Authentic teahouse and camp hospitality in eastern Nepal',
    ],
    camps: [
      { name: 'Taplejung', elevationMeters: 1820, note: 'Eastern ridge gateway' },
      { name: 'Ghunsa', elevationMeters: 3595, note: 'Sherpa valley settlement' },
      { name: 'Pangpema (North BC)', elevationMeters: 5143, note: 'Facing Kangchenjunga North Face' },
      { name: 'Oktang (South BC)', elevationMeters: 4730, note: 'Yalung Glacier overlook' },
    ],
    itinerary: [
      { day: 'Days 01–07', title: 'Kathmandu, Bhadrapur & Trek to Ghunsa', altitude: '1,400m – 3,595m', description: 'Fly east and ascend along the Tamor and Ghunsa rivers.' },
      { day: 'Days 08–12', title: 'Kambachen, Lhonak & Pangpema North BC', altitude: '4,050m – 5,143m', description: 'Glacial exploration beneath the colossal North Face.' },
      { day: 'Days 13–18', title: 'Sele La Pass & Oktang South BC', altitude: '4,480m – 4,730m', description: 'Cross Sele La into the Yalung basin.' },
      { day: 'Days 19–22', title: 'Return Trek to Bhadrapur & Kathmandu', altitude: '1,820m – 1,400m', description: 'Descend out of the valleys and fly back to Kathmandu.' },
    ],
    acclimatization: 'Rest days in Ghunsa (3,595m) and Kambachen (4,050m).',
    accommodation: 'Kathmandu hotel, rustic eastern homestays/teahouses.',
    mealsAndLogistics: 'Special Restricted Area Permits, senior eastern guides, and full porterage.',
    requiredExperience: 'Experienced multi-week trekkers seeking genuine Himalayan solitude.',
    departureWindows: [{ season: 'Spring & Autumn', dates: 'Provisional: April–May & Oct–Nov', status: 'Accepting Enquiries' }],
    faqs: [{ question: 'Are lodges available along the Kanchenjunga trail?', answer: 'Simple locally run teahouses now operate across the circuit; our team inspects and pre-books the cleanest rooms available.' }],
  }),
];

export function getExpeditionBySlug(slug: string): Expedition | undefined {
  return EXPEDITIONS.find((item) => item.slug === slug);
}

export function getEightThousanders(): Expedition[] {
  return EXPEDITIONS.filter((item) => item.primaryCategory === '8000m');
}

export function getPeakClimbing(): Expedition[] {
  return EXPEDITIONS.filter((item) => item.primaryCategory === '6000m' || item.primaryCategory === '7000m');
}

export function getSevenSummits(): Expedition[] {
  return EXPEDITIONS.filter((item) => item.categories.includes('seven-summits'));
}

export function getTreks(): Expedition[] {
  return EXPEDITIONS.filter((item) => item.primaryCategory === 'trekking');
}
