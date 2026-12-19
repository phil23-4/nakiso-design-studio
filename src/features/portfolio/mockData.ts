import type { DesignProject } from './types';

export const MOCK_PROJECTS: DesignProject[] = [
  {
    id: 'proj-01',
    slug: 'msasa-ridge-sanctuary',
    title: 'Msasa Ridge Sanctuary',
    location: 'Borrowdale, Harare',
    category: 'Residential Sanctuary',
    year: 2025,
    summary:
      'A sunlit family residence grounded in hand-troweled lime plaster, indigenous mukwa timber, and quiet indoor-outdoor courtyards.',
    narrative:
      'Guided by Rugare (Peace), every threshold in Msasa Ridge was designed to slow the pace of daily life. Deep overhangs filter the afternoon sun across raw stone floors, creating a serene refuge that breathes with the surrounding canopy.',
    featuredPillar: 'rugare',
    coverImageUrl: '',
    galleryImages: [
      {
        url: '',
        caption: 'Main living pavilion with custom linen seating and hand-carved timber joinery.',
        aspectRatio: 'landscape',
      },
      {
        url: '',
        caption: 'Quiet reading alcove bathed in morning light.',
        aspectRatio: 'portrait',
      },
    ],
    materialsUsed: ['Mukwa Timber', 'Hand-Troweled Lime Plaster', 'Brushed Travertine', 'Raw Belgian Linen'],
    featured: true,
  },
  {
    id: 'proj-02',
    slug: 'atelier-kambanji',
    title: 'Atelier Kambanji',
    location: 'Kambanji, Harare',
    category: 'Architectural Renovation',
    year: 2025,
    summary:
      'Transforming a 1970s modernist structure into a tactile celebration of local stone masonry and bespoke bronze hardware.',
    narrative:
      'Rooted in Mhizha (Craftsmanship), this renovation partnered directly with local stonemasons, ceramicists, and metalworkers. Every door pull, fluted timber screen, and hearth tells a story of human dedication and mastery.',
    featuredPillar: 'mhizha',
    coverImageUrl: '',
    galleryImages: [
      {
        url: '',
        caption: 'Bespoke monolithic stone dining table and hand-thrown clay vessels.',
        aspectRatio: 'landscape',
      },
    ],
    materialsUsed: ['Local Granite', 'Cast Bronze', 'Smoked Oak', 'Hand-Thrown Stoneware'],
    featured: true,
  },
  {
    id: 'proj-03',
    slug: 'the-courtyard-residence',
    title: 'The Courtyard Residence',
    location: 'Highlands, Harare',
    category: 'Bespoke Curation',
    year: 2024,
    summary:
      'Full-home art, textile, and collectible furniture curation balancing contemporary silhouettes with heritage craft.',
    narrative:
      'Embodying Nakiso (Beautification), this curation harmonizes proportion, light, and heirloom pieces so each room feels effortless, personal, and deeply considered down to the smallest brass accent.',
    featuredPillar: 'nakiso',
    coverImageUrl: '',
    galleryImages: [
      {
        url: '',
        caption: 'Curated gallery corridor featuring woven wall textiles and warm oak.',
        aspectRatio: 'portrait',
      },
    ],
    materialsUsed: ['Woven Raffia', 'Aged Brass', 'Warm Teak', 'Bouclé Wool'],
    featured: true,
  },
];
