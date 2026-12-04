import type { ImageKey } from './images';

export type TeamDepartment =
  | 'Founders'
  | 'Expedition Leaders'
  | 'Senior Mountain Guides'
  | 'Sherpa Team'
  | 'Trekking Guides'
  | 'Operations & Logistics';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: TeamDepartment;
  origin: string;
  image: ImageKey;
  credentials: string;
  bio: string;
  isPlaceholderNotice: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder-1',
    name: 'Director of Mountaineering [Placeholder Profile]',
    role: 'Co-Founder & Head of High-Altitude Operations',
    department: 'Founders',
    origin: 'Solukhumbu & Kathmandu, Nepal',
    image: 'teamFounderMountaineering',
    credentials: 'IFMGA / NMA Senior Instructor Credential Slot · Replace with Verified Bio',
    bio: 'Leads route-fixing strategy, permit compliance with Nepal’s Department of Tourism, and upper-camp safety protocols across all 8,000m and 7,000m expeditions.',
    isPlaceholderNotice: 'Representative leadership role — replace with verified founder biography and official summit records prior to commercial launch.',
  },
  {
    id: 'founder-2',
    name: 'Managing Partner, Logistics [Placeholder Profile]',
    role: 'Co-Founder & Expedition Operations Director',
    department: 'Founders',
    origin: 'Kathmandu, Nepal',
    image: 'teamFounderOperations',
    credentials: 'Aviation, Evacuation & Base Camp Infrastructure Lead',
    bio: 'Oversees Kathmandu guest hospitality, helicopter charter agreements, hyperbaric medical logistics, and environmental pack-out audits across Khumbu, Manaslu, and Karakoram.',
    isPlaceholderNotice: 'Representative operational role — replace with verified executive profile prior to publication.',
  },
  {
    id: 'leader-1',
    name: 'Ram Lama',
    role: '8,000m Expedition Leader (Everest & Manaslu)',
    department: 'Expedition Leaders',
    origin: 'Pangboche, Khumbu, Nepal',
    image: 'teamExpeditionLeader',
    credentials: 'NMA Certified High-Altitude Guide · Wilderness First Responder',
    bio: 'Raised in Solukhumbu, Ram Lama brings two decades of high-altitude expedition experience to the leadership of our most committing Himalayan objectives.',
    isPlaceholderNotice: 'Departure-specific guide assignments and current credentials are reconfirmed inside every expedition dossier.',
  },
  {
    id: 'guide-1',
    name: 'Senior Alpine Guide [Placeholder Profile]',
    role: 'Technical Peak Lead (Ama Dablam & 7,000m)',
    department: 'Senior Mountain Guides',
    origin: 'Namche Bazaar / Pokhara, Nepal',
    image: 'teamTechnicalGuide',
    credentials: 'Technical Rock & Mixed Ice Specialist · NMA Certified',
    bio: 'Specializes in small-team technical ascents including Ama Dablam Southwest Ridge, Baruntse, and Chulu East, leading pre-climb crampon and fixed-line clinics.',
    isPlaceholderNotice: 'Illustrative guide slot — individual guide credentials and insurance certificates supplied in pre-departure dossier.',
  },
  {
    id: 'sherpa-1',
    name: 'High-Altitude Sherpa Climbing Team',
    role: '1:1 Summit Support & Rope-Fixing Specialists',
    department: 'Sherpa Team',
    origin: 'Khumbu, Makalu & Rolwaling Valleys, Nepal',
    image: 'teamSherpaTeam',
    credentials: 'High-Altitude Medical Insurance · Fair-Wage & Summit Bonus Charter',
    bio: 'Our backbone on every high-altitude mountain. Every Climbing Sherpa operates under direct fair-wage contracts, comprehensive life/evacuation insurance, and balanced load limits.',
    isPlaceholderNotice: 'Named 1:1 Sherpa pairing is confirmed 30 days prior to expedition arrival in Kathmandu.',
  },
  {
    id: 'trek-1',
    name: 'Lead Himalayan Trekking Guides',
    role: 'Senior Cultural & High-Pass Trek Leaders',
    department: 'Trekking Guides',
    origin: 'Solukhumbu, Gorkha & Manang, Nepal',
    image: 'teamTrekkingGuides',
    credentials: 'TAAN / NATHM Government Licensed · High-Altitude First Aid',
    bio: 'Fluent English-speaking mountain leaders trained in Lake Louise AMS recognition, daily pulse oximetry tracking, and deep regional heritage storytelling.',
    isPlaceholderNotice: 'Individual trek leader assignment is shared in your pre-trek Kathmandu briefing pack.',
  },
  {
    id: 'ops-1',
    name: 'Kathmandu Operations & Medical Desk',
    role: '24/7 Logistics, Permits & Weather Coordination',
    department: 'Operations & Logistics',
    origin: 'Lazimpat, Kathmandu, Nepal',
    image: 'teamOperationsTeam',
    credentials: '24/7 Satellite Telemetry & Helicopter Rescue Dispatch',
    bio: 'Coordinates airport pickups, Department of Tourism briefings, satellite tracking feeds, and daily upper-air meteorological interpretation for teams in the field.',
    isPlaceholderNotice: 'Staffed continuously throughout spring and autumn Himalayan climbing windows.',
  },
];

export type JournalCategory =
  | 'Expedition Updates'
  | 'Summit Achievements'
  | 'Mountain Guides'
  | 'Trekking Guides'
  | 'Nepal Travel Stories'
  | 'Climbing Preparation'
  | 'Company Announcements';

export interface JournalArticle {
  slug: string;
  title: string;
  category: JournalCategory;
  author: string;
  date: string;
  readTime: string;
  image: ImageKey;
  excerpt: string;
  content: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'acclimatization-architecture-khumbu-rotations',
    title: 'The Architecture of Acclimatization: Pacing Rotations Above 6,000 Metres',
    category: 'Climbing Preparation',
    author: 'Summit House Operations Desk',
    date: 'Autumn 2026 Briefing',
    readTime: '6 min read',
    image: 'baseCamp',
    excerpt:
      'Why disciplined slow valley ascents and strategic sleep altitudes between Base Camp and Camp II protect both summit performance and physiological safety.',
    content: [
      'High-altitude mountaineering rarely rewards impatience. When climbers rush from Lukla to Base Camp without respecting cellular erythropoietin response timelines, fatigue compounds long before reaching the Western Cwm.',
      'At Summit House, every itinerary—from the 14-day Everest Base Camp trek to our 60-day South Col expedition—is engineered around conservative vertical gain above 3,000 metres, pairing active daytime hikes with disciplined sleep elevations.',
      'Between Base Camp and Camp II, our medical protocols emphasize continuous hydration, nocturnal oxygen saturation monitoring, and structured descent recovery in lower Khumbu valleys prior to final summit staging.',
    ],
  },
  {
    slug: 'manaslu-autumn-preparation-checklist',
    title: 'Preparing for Autumn on Manaslu: Gear Calibration & True Summit Logistics',
    category: 'Expedition Updates',
    author: 'Kathmandu Gear & Safety Team',
    date: 'Seasonal Dispatch',
    readTime: '5 min read',
    image: 'manasluMassif',
    excerpt:
      'Essential technical hardware checks, cold-weather layering systems, and the physiological transition between 7,000m Himlung and 8,163m Manaslu.',
    content: [
      'Post-monsoon conditions on Manaslu deliver crystalline mornings alongside abrupt temperature drops above Camp III. Boots, crampon bindings, and oxygen mask seals must be verified in Kathmandu before departing for Samagaon.',
      'Climbers stepping up from 6,000m objectives are encouraged to complete a structured 7,000m ascent such as Himlung Himal first, testing personal cold tolerance and fixed-line efficiency under multi-day load.',
      'Our rope-fixing teams prioritize clear, safe passage all the way to the verified 8,163m true summit pinnacle whenever weather windows permit.',
    ],
  },
  {
    slug: 'ama-dablam-rock-and-ice-transition',
    title: 'Reading the Southwest Ridge of Ama Dablam: Rock-in-Crampons Technique',
    category: 'Mountain Guides',
    author: 'Technical Guiding Desk',
    date: 'Technical Note',
    readTime: '7 min read',
    image: 'amaDablam',
    excerpt:
      'Why precision footwork on the Yellow Tower and smooth descending transitions matter more than brute upper-body strength in Khumbu.',
    content: [
      'Ama Dablam’s classic Southwest Ridge surprises many physically strong trekkers who arrive without recent rock-climbing dexterity. Above Camp I, granite slabs demand quiet crampon front-pointing and calm balance.',
      'Before any team leaves Base Camp at 4,600 metres, our guides conduct structured refresher drills covering ascending device transfers, figure-eight rappelling with gloved hands, and anchor cleanliness.',
      'Mastering these fundamentals below 5,000 metres saves critical energy and thermal margin on exposed ridges above Camp II.',
    ],
  },
  {
    slug: 'fair-porterage-and-base-camp-stewardship',
    title: 'Clean Glaciers & Fair Contracts: Our Environmental Charter in Nepal',
    category: 'Company Announcements',
    author: 'Summit House Leadership',
    date: 'Operations Charter',
    readTime: '4 min read',
    image: 'khumbuTrail',
    excerpt:
      'Detailing mandatory pack-out weighing protocols, solar base camp power arrays, and transparent insurance standards for every Nepali mountain worker.',
    content: [
      'Luxury expedition hospitality cannot come at the cost of fragile Himalayan glaciers or local mountain staff welfare. Every Summit House expedition tracks cargo inflow and waste outflow pound-for-pound from Kathmandu to Base Camp.',
      'Human waste from high camps is consolidated in biodegradable carry-down barrels rather than left in glacial crevasses, while our Base Camp kitchens rely primarily on solar arrays paired with clean-burning fuel.',
      'Equally fundamental is our commitment to transparent wages, balanced porter weight ceilings, and comprehensive evacuation insurance for every crew member.',
    ],
  },
  {
    slug: 'winter-conditioning-for-eight-thousanders',
    title: 'Six Months Out: Designing Endurance Blocks for High-Altitude Mountaineering',
    category: 'Climbing Preparation',
    author: 'Pre-Expedition Advisory',
    date: 'Training Guide',
    readTime: '6 min read',
    image: 'sherpaRidge',
    excerpt:
      'Structuring Zone 2 aerobic volume, weighted stair climbs, and recovery cycles without overtraining prior to arriving in Kathmandu.',
    content: [
      'The most common training error among aspiring 8,000m climbers is over-emphasizing high-intensity interval work while neglecting five-to-eight hour low-heart-rate endurance days under pack load.',
      'In the mountains, movement is continuous, measured, and sustained for weeks. Building an expansive Zone 2 aerobic base through long weighted uphill climbs prepares connective tissue and mitochondrial efficiency far more reliably.',
      'Our pre-expedition consultation reviews each applicant’s training calendar 16 to 24 weeks ahead of departure.',
    ],
  },
  {
    slug: 'upper-mustang-rain-shadow-heritage',
    title: 'Beyond the Monsoon: Walking the Ochre Canyons of Upper Mustang',
    category: 'Nepal Travel Stories',
    author: 'Cultural Trekking Desk',
    date: 'Field Essay',
    readTime: '5 min read',
    image: 'manasluMassif',
    excerpt:
      'Inside the trans-Himalayan valleys north of Annapurna where living Tibetan monastic traditions and cliff-carved sky caves endure.',
    content: [
      'While summer monsoon clouds drench Nepal’s southern foothills, the ancient Kingdom of Lo behind Annapurna and Dhaulagiri remains crisp, sunlit, and wind-sculpted.',
      'Walking through Tsarang and walled Lo Manthang offers a rare encounter with Himalayan architecture, painted gompas, and trans-border trade history far removed from standard trekking circuits.',
      'Our restricted-area itineraries pair local Mustang horsemen and heritage guides with comfortable seasonal lodges.',
    ],
  },
  {
    slug: 'choosing-first-himalayan-trek',
    title: 'Everest Base Camp, Gokyo, or Manaslu? Selecting Your Ideal Trekking Route',
    category: 'Trekking Guides',
    author: 'Kathmandu Trekking Desk',
    date: 'Route Comparison',
    readTime: '5 min read',
    image: 'khumbuTrail',
    excerpt:
      'Comparing elevation profiles, lodge comfort, crowd levels, and permit logistics across Nepal’s signature high-altitude trails.',
    content: [
      'Choosing your first Himalayan trek comes down to three variables: desired altitude exposure, tolerance for bustling tea-house trails versus remote solitude, and available days in Nepal.',
      'Everest Base Camp delivers iconic mountaineering history and dramatic glacier contact; Gokyo Lakes offers deeper quiet and unmatched panoramic perspectives from Gokyo Ri; and the Manaslu Circuit rewards experienced walkers with restricted-area immersion.',
      'Speak with our Kathmandu specialists to tailor lodge pacing or private helicopter extensions around your schedule.',
    ],
  },
  {
    slug: 'verified-summit-reporting-standards',
    title: 'Transparency in Expedition Reporting: Why Verified Records Matter',
    category: 'Summit Achievements',
    author: 'Summit House Editorial',
    date: 'Standards Policy',
    readTime: '4 min read',
    image: 'everestDawn',
    excerpt:
      'Committed to publishing only verified seasonal ascent logs, true summit point adherence, and authentic unedited client feedback.',
    content: [
      'Modern Himalayan mountaineering deserves honest documentation. Whether reaching a true summit pinnacle on Manaslu or making a prudent weather-mandated turnaround below Camp IV, clear reporting protects climbers and honours the mountains.',
      'Summit House records only verified seasonal ascents logged with official liaison officers and partner databases, never inflating statistics or recycling unattributed client quotes.',
    ],
  },
];

export type GalleryCategory =
  | 'All'
  | 'Mountains'
  | 'Expeditions'
  | 'Summit Moments'
  | 'Trekking'
  | 'Base Camps'
  | 'Sherpa Culture'
  | 'Behind the Scenes';

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  elevation: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: ImageKey;
  aspect: 'tall' | 'portrait' | 'wide' | 'standard';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: 'First Light Across Everest & Lhotse',
    location: 'Khumbu Glacier, Nepal',
    elevation: '8,848.86m',
    category: 'Mountains',
    image: 'everestDawn',
    aspect: 'wide',
  },
  {
    id: 'g2',
    title: 'Ascending the Fixed Ridge',
    location: 'Upper Khumbu, Nepal',
    elevation: '6,800m+',
    category: 'Summit Moments',
    image: 'sherpaRidge',
    aspect: 'tall',
  },
  {
    id: 'g3',
    title: 'Southwest Ridge of Ama Dablam',
    location: 'Pangboche, Solukhumbu',
    elevation: '6,812m',
    category: 'Expeditions',
    image: 'amaDablam',
    aspect: 'standard',
  },
  {
    id: 'g4',
    title: 'Twilight at High Base Camp',
    location: 'Glacial Moraine, Himalaya',
    elevation: '5,364m',
    category: 'Base Camps',
    image: 'baseCamp',
    aspect: 'wide',
  },
  {
    id: 'g5',
    title: 'Mani Walls & Prayer Flags',
    location: 'Khumbu Approach Trail',
    elevation: '3,860m',
    category: 'Sherpa Culture',
    image: 'khumbuTrail',
    aspect: 'portrait',
  },
  {
    id: 'g6',
    title: 'Karakoram Granite Pyramid',
    location: 'Godwin-Austen Glacier',
    elevation: '8,611m',
    category: 'Mountains',
    image: 'k2Karakoram',
    aspect: 'standard',
  },
  {
    id: 'g7',
    title: 'High-Altitude Dawn Traverse',
    location: 'Continental Divide',
    elevation: '6,100m',
    category: 'Expeditions',
    image: 'sevenSummits',
    aspect: 'wide',
  },
  {
    id: 'g8',
    title: 'Alpenglow Above Manaslu Cloud Sea',
    location: 'Gorkha District, Nepal',
    elevation: '8,163m',
    category: 'Trekking',
    image: 'manasluMassif',
    aspect: 'standard',
  },
  {
    id: 'g9',
    title: 'Pre-Dawn Camp Operations & Gear Check',
    location: 'Base Camp Headquarters',
    elevation: '5,100m',
    category: 'Behind the Scenes',
    image: 'baseCamp',
    aspect: 'standard',
  },
];

export type FaqCategory =
  | 'Booking'
  | 'Payments'
  | 'Cancellation'
  | 'Travel Insurance'
  | 'Visas and Permits'
  | 'Fitness'
  | 'Altitude Sickness'
  | 'Equipment'
  | 'Accommodation'
  | 'Safety'
  | 'Weather and Seasons';

export interface GeneralFaq {
  category: FaqCategory;
  question: string;
  answer: string;
}

export const GENERAL_FAQS: GeneralFaq[] = [
  {
    category: 'Booking',
    question: 'How far in advance should I reserve a Himalayan expedition?',
    answer: 'For 8,000m expeditions (Everest, Manaslu, Kangchenjunga) we recommend confirming 6 to 12 months ahead for permit allocation and oxygen staging. Technical 6,000m–7,000m climbs and treks should ideally be booked 3 to 6 months in advance.',
  },
  {
    category: 'Booking',
    question: 'Can I book a private expedition for myself or a closed group?',
    answer: 'Yes. Every expedition and trek in our portfolio can be configured as a private departure with custom dates, dedicated guides, and tailored lodge/helicopter logistics.',
  },
  {
    category: 'Payments',
    question: 'How is pricing structured and how are deposits handled?',
    answer: 'Because permit royalties, oxygen allocations, and private helicopter transfers vary by season and group size, expeditions are quoted via formal dossier upon enquiry. Standard bookings require a deposit to secure permits with the remaining balance due 60–90 days prior to departure.',
  },
  {
    category: 'Cancellation',
    question: 'What happens if severe weather or government restrictions alter an itinerary?',
    answer: 'Mountain safety dictates every operational decision. While non-refundable government climbing royalties cannot be recovered once issued, our transparent terms outline clear rescheduling credits and unused logistics adjustments.',
  },
  {
    category: 'Travel Insurance',
    question: 'What medical and evacuation insurance is mandatory?',
    answer: 'All climbers and trekkers must carry comprehensive emergency medical and helicopter evacuation insurance explicitly covering the maximum elevation of their itinerary (e.g., up to 6,000m for treks, unlimited altitude for 8,000m peaks). Policy verification is required prior to departure.',
  },
  {
    category: 'Visas and Permits',
    question: 'Who arranges Nepalese climbing royalties and restricted area permits?',
    answer: 'Summit House handles all Department of Tourism climbing permits, TIMS cards, Sagarmatha/Annapurna conservation fees, and special restricted permits (Manaslu, Upper Mustang, Nar Phu, Kanchenjunga) on your behalf.',
  },
  {
    category: 'Fitness',
    question: 'What physical conditioning is expected before arrival?',
    answer: 'Trekkers should comfortably walk 5–7 hours daily on steep mountain steps with a 6–8kg daypack. Mountaineers targeting 6,500m–8,000m peaks require months of structured Zone 2 aerobic base work, weighted stair endurance, and prior altitude experience.',
  },
  {
    category: 'Altitude Sickness',
    question: 'How do your teams monitor and prevent altitude illness?',
    answer: 'We build conservative acclimatization days into every profile, track daily resting heart rate and SpO2 saturation, enforce Lake Louise symptom checks, carry medical oxygen and hyperbaric Gamow chambers on major climbs, and never hesitate to descend early if symptoms escalate.',
  },
  {
    category: 'Equipment',
    question: 'Can technical mountaineering gear be inspected or rented in Kathmandu?',
    answer: 'We conduct an itemized gear check upon arrival in Kathmandu. While personal 8,000m boots and down suits must be custom-fitted prior to travel, select technical hardware, sleeping bags, and down parkas can be sourced or verified with our Kathmandu outfitters.',
  },
  {
    category: 'Accommodation',
    question: 'What standard of hotels and mountain lodges is included?',
    answer: 'In Kathmandu and Pokhara we arrange curated boutique or five-star hotels. On trekking routes we reserve the finest available private-room mountain teahouses; at Base Camp we provide private heated walk-in tents and spacious dining lounges.',
  },
  {
    category: 'Safety',
    question: 'What ratios of Sherpa and mountain guides do you operate?',
    answer: 'All 8,000m peaks operate with a dedicated 1:1 personal Climbing Sherpa ratio above Base Camp alongside lead expedition directors. Technical 6,000m–7,000m climbs maintain 1:1 or 1:2 ratios depending on objective difficulty.',
  },
  {
    category: 'Weather and Seasons',
    question: 'When are the best climbing and trekking seasons in Nepal?',
    answer: 'Spring (late March to May) offers clear pre-monsoon windows ideal for Everest, Lhotse, Makalu, and trekking. Autumn (September to November) brings crisp post-monsoon skies perfect for Manaslu, Ama Dablam, Himlung, and all major treks.',
  },
];
