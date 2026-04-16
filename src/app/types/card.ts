export interface SocialLink {
  type: string;
  url: string;
  icon?: string;
}

export interface BusinessCardData {
  name: string;
  full_name?: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  avatar?: string;
  logo?: string;
  website?: string;
  linkedin_url?: string;
  initials?: string;
  address?: string;
  social_links?: SocialLink[]; // Structured array for dynamic rendering
  links?: {
    professional?: SocialLink[];
    social?: SocialLink[];
    media?: SocialLink[];
    booking?: SocialLink[];
  };
  [key: string]: any;
}

export type CardOrientation = 'horizontal' | 'vertical';
export type CardSide = 'front' | 'back';
