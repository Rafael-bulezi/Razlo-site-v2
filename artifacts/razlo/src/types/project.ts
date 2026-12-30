export type Category = 'All' | 'Websites' | 'Videos' | 'Web Apps' | 'Design';
export type WorkCategory = 'All' | 'Websites' | 'Web Apps' | 'Design';
export type VideoCategory = 'All' | 'Short-Form' | 'Commercial' | 'Cinema & AI' | 'Stories';

export interface Project {
  id: string;
  title: string;
  category: Exclude<Category, 'All'>;
  videoSubcategory?: Exclude<VideoCategory, 'All'>;
  image: string;
  description: string;
  techStack: string[];
  year: string;
  videoUrl?: string;
  fullVideoUrl?: string;
  liveSiteUrl?: string;
  gallery?: string[];
}
