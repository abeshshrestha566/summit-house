export interface ImageAsset {
  src: string;
  alt: string;
  caption: string;
  cropFramed?: boolean;
}

export const IMAGES = {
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
