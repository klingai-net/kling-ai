export interface NavLink {
  label: string;
  href: string;
}

export interface TestimonialType {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface FeatureCardType {
  icon: string;
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}
