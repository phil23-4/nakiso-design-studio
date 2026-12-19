export type BrandPillarId = 'nakiso' | 'mhizha' | 'rugare';

export type ProjectCategory =
  | 'Residential Sanctuary'
  | 'Architectural Renovation'
  | 'Bespoke Curation';

export interface GalleryImage {
  url: string;
  caption: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
}

export interface DesignProject {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: ProjectCategory;
  year: number;
  summary: string;
  narrative: string;
  featuredPillar: BrandPillarId;
  coverImageUrl: string;
  galleryImages: GalleryImage[];
  materialsUsed: string[];
  featured: boolean;
}
