export interface Destination {
  slug: string;
  name: string;
  region: string;
  vibe: string;
  priceFrom: number;
  currency: string;
  imageUrl: string;
  quickFacts: string[];
  description: string;
}

export interface Experience {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  imageUrl: string;
  highlights: string[];
}

export interface Tier {
  id: string;
  name: string;
  tagline: string;
  priceLabel: string;
  perks: string[];
  featured: boolean;
  gradient: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  quote: string;
  avatarInitial: string;
  rating: number;
}
