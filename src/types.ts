/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Creator {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  category: string;
  viewers: number;
  game: string;
  isPlaying: boolean;
  accent: string;
  metrics: {
    followersGrowth: string;
    avgViewers: string;
    monthlyRevenue: string;
    splitAdvantage: string;
  };
  testimonial: string;
}

export interface Stream {
  id: string;
  title: string;
  creator: string;
  avatar: string;
  game: string;
  category: string;
  viewers: number;
  tags: string[];
  thumbnail: string;
  isLive: boolean;
}

export interface StreamCategory {
  id: string;
  name: string;
  icon: string;
  streamCount: string;
  trendingCreators: string[];
  image: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  billing: string;
  tagline: string;
  features: string[];
  notIncluded: string[];
  isPopular?: boolean;
  ctaText: string;
  revSplit: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  image: string;
  content: string[];
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
