import eightThousandersRealEverestHero from '../assets/images/eight_thousanders_real_everest_hero.jpg';
import faqRealRoutePlanningHero from '../assets/images/faq_real_route_planning_hero.jpg';
import journalRealExpeditionHero from '../assets/images/journal_real_expedition_hero.jpg';
import safetyRealRopeSystemsHero from '../assets/images/safety_real_rope_systems_hero.jpg';
import trainingRealMountaineeringHero from '../assets/images/training_real_mountaineering_hero.jpg';
import teamFounderMountaineering from '../assets/images/team_founder_mountaineering.png';
import teamFounderOperations from '../assets/images/team_founder_operations.png';
import teamExpeditionLeader from '../assets/images/team_expedition_leader.png';
import teamTechnicalGuide from '../assets/images/team_technical_guide.png';
import teamSherpaTeam from '../assets/images/team_sherpa_team.png';
import teamTrekkingGuides from '../assets/images/team_trekking_guides.png';
import teamOperationsTeam from '../assets/images/team_operations_team.png';

export interface ImageAsset {
  src: string;
  alt: string;
  caption: string;
  cropFramed?: boolean;
}

export const IMAGES = {
  teamHero: {
    src: teamSherpaTeam,
    alt: 'Nepali Sherpa climbing team checking one another’s harnesses and equipment before departure',
    caption: 'The high-altitude team preparing together before moving onto the route.',
  },
  teamFounderMountaineering: {
    src: teamFounderMountaineering,
    alt: 'Senior Nepali mountaineering leaders reviewing a Himalayan route map in Kathmandu',
    caption: 'Route strategy begins around the operations table in Kathmandu.',
  },
  teamFounderOperations: {
    src: teamFounderOperations,
    alt: 'Nepali expedition operations director coordinating a radio dispatch with a colleague',
    caption: 'Kathmandu operations coordinating the moving parts behind an expedition.',
  },
  teamExpeditionLeader: {
    src: teamExpeditionLeader,
    alt: 'Nepali high-altitude expedition leader checking technical equipment with a teammate',
    caption: 'Technical checks with the expedition lead before departure.',
  },
  teamTechnicalGuide: {
    src: teamTechnicalGuide,
    alt: 'Nepali technical mountain guide demonstrating fixed-rope technique to a climber',
    caption: 'Fixed-rope instruction led by the technical guiding team.',
  },
  teamSherpaTeam: {
    src: teamSherpaTeam,
    alt: 'Nepali Sherpa climbing team preparing harnesses together at high-altitude base camp',
    caption: 'The Sherpa team checking systems together before the climb.',
  },
  teamTrekkingGuides: {
    src: teamTrekkingGuides,
    alt: 'Nepali trekking guides briefing guests over a trail map in the Khumbu',
    caption: 'Local trekking guides briefing the day’s route.',
  },
  teamOperationsTeam: {
    src: teamOperationsTeam,
    alt: 'Kathmandu expedition operations team coordinating permits, weather and communications',
    caption: 'The Kathmandu desk coordinating permits, weather and field communications.',
  },
  eightThousandersHero: {
    src: eightThousandersRealEverestHero,
    alt: 'Mount Everest illuminated by warm sunrise light above dark Himalayan ridges',
    caption: 'Mount Everest catches the first light above the Himalaya.',
  },
  faqHero: {
    src: faqRealRoutePlanningHero,
    alt: 'Travellers studying a detailed topographic map with a compass during route planning',
    caption: 'Practical planning before the journey begins.',
  },
  journalFieldHero: {
    src: journalRealExpeditionHero,
    alt: 'Mountaineer standing beside an illuminated expedition tent on a rocky alpine ridge at dusk',
    caption: 'Life in the field, after the last light leaves the ridge.',
  },
  trainingPracticeHero: {
    src: trainingRealMountaineeringHero,
    alt: 'Roped mountaineers moving together across a steep snow slope beneath an alpine glacier',
    caption: 'Roped movement on steep snow and glaciated terrain.',
  },
  safetyInspectionHero: {
    src: safetyRealRopeSystemsHero,
    alt: 'Three climbers preparing and checking rope systems against a mountain sunset',
    caption: 'Rope systems are prepared before the team commits to the route.',
  },
  aboutPrayerFlags: {
    src: '/src/assets/images/about_prayer_flags_hero.png',
    alt: 'Colorful Himalayan prayer flags above a broad snow-covered mountain valley in Nepal',
    caption: 'Prayer flags crossing a high Himalayan valley beneath the snow peaks of Nepal.',
  },
  everestDawn: {
    src: '/src/assets/images/hero_everest_dawn_1795079916531.jpg',
    alt: 'Mount Everest and Lhotse summit massif illuminated at dawn in the Khumbu Himalaya, Nepal',
    caption: 'Mount Everest (8,848.86m) and Lhotse (8,516m) caught in first light above the Khumbu Glacier.',
  },
  amaDablam: {
    src: '/src/assets/images/peak_ama_dablam_1795079916085.jpg',
    alt: 'Ama Dablam southwest ridge and fluted ice faces in Solukhumbu, Nepal',
    caption: 'The southwest ridge of Ama Dablam (6,812m) rising above Pangboche in late afternoon light.',
  },
  k2Karakoram: {
    src: '/src/assets/images/peak_k2_karakoram_1795079914922.jpg',
    alt: 'K2 pyramidal granite and ice peak above the Godwin-Austen Glacier in the Karakoram',
    caption: 'K2 (8,611m) viewed from above Concordia and the Godwin-Austen Glacier moraine.',
    cropFramed: true,
  },
  khumbuTrail: {
    src: '/src/assets/images/trek_khumbu_trail_1795079915914.jpg',
    alt: 'Stone trekking trail lined with prayer flags and mani wall leading into the Khumbu Valley, Nepal',
    caption: 'Carved stone mani walls along the upper Khumbu approach trail toward Namche and Tengboche.',
  },
  baseCamp: {
    src: '/src/assets/images/base_camp_expedition_1795079916885.jpg',
    alt: 'High-altitude Himalayan expedition base camp tents pitched on glacial moraine at twilight',
    caption: 'Expedition base camp on glacial moraine beneath surrounding seven-thousand-metre walls at dusk.',
  },
  sherpaRidge: {
    src: '/src/assets/images/sherpa_climber_ridge_1795079916016.jpg',
    alt: 'Nepalese high-altitude mountain guide ascending an exposed snow knife-edge ridge',
    caption: 'High-altitude lead guide managing fixed lines along an exposed Himalayan summit ridge.',
  },
  sevenSummits: {
    src: '/src/assets/images/seven_summits_expedition_1795079915547.jpg',
    alt: 'Mountaineer traversing a sunlit glaciated high alpine ridge at sunrise',
    caption: 'Dawn traverse across high-altitude glaciated terrain on an international continental ascent.',
  },
  manasluMassif: {
    src: '/src/assets/images/manaslu_annapurna_massif_1795079916556.jpg',
    alt: 'Manaslu Himalayan massif glowing in soft alpenglow above valley cloud layers in Nepal',
    caption: 'Morning alpenglow across the Manaslu massif above a sea of valley clouds in Gorkha District.',
  },
} as const satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof IMAGES;
