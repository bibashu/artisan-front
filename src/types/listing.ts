export type MediaType = 'image' | 'video' | 'audio';

export interface Media {
  id: string;
  type: MediaType;
  url: string;
  thumbnail?: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  category: string;
  artisanName: string;
  artisanPhone: string;
  artisanEmail: string;
  location: string;
  price?: string;
  media: Media[];
  createdAt: Date;
  views: number;
  likes: number;
  isLiked: boolean;
}

export const CATEGORIES = [
  'Menuiserie',
  'Plomberie',
  'Électricité',
  'Maçonnerie',
  'Peinture',
  'Carrelage',
  'Couture',
  'Bijouterie',
  'Poterie',
  'Forge',
  'Autre'
] as const;
