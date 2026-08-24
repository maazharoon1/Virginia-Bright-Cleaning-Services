export interface BeforeAfterItem {
  id: string;
  title: string;
  category: 'carpet' | 'oven' | 'kitchen' | 'walls' | 'appliances';
  categoryLabel: string;
  description: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeImg: string;
  afterImg: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'carpet' | 'kitchen' | 'appliances' | 'walls';
  categoryLabel: string;
  imageUrl: string;
  caption: string;
  badge?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  idealFor: string[];
  imageUrl: string;
  iconName: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  serviceType: string;
  rating: number;
  date: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface BookingFormData {
  name: string;
  phone: string;
  service: string;
  notes: string;
  preferredDate?: string;
}
