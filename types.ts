export type ProjectCategory = 'All' | 'Residential' | 'Commercial' | 'Interiors' | 'Landscape' | 'Visualization' | 'Renovation';

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  location: string;
  year: number;
  imageUrls: string[];
  description: string;
  materials: string[];
  concept: string;
}

export interface Service {
  id?: number;
  title: string;
  description: string;
  details: string;
  imageUrl: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

export interface BlogContent {
  type: 'heading' | 'paragraph';
  text: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  author: string;
  date: string;
  imageUrl: string;
  excerpt: string;
  content: BlogContent[];
}
