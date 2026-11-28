// Centralized types for the Weekend Explorer brand

export type Category =
  | 'Mountains'
  | 'Forts'
  | 'Waterfalls'
  | 'Beaches'
  | 'Nature'
  | 'Road Trips';

export type Difficulty = 'Easy' | 'Moderate' | 'Challenging' | 'Expert';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Trip {
  slug: string;
  name: string;
  location: string;
  state: string;
  category: Category;
  image: string;
  gallery: string[];
  startDate: string; // ISO
  endDate: string;
  durationDays: number;
  difficulty: Difficulty;
  budgetINR: number;
  spotsLeft: number;
  groupSize: number;
  overview: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  carry: string[];
  instructions: string[];
  mapEmbed: string; // google maps embed url (q=)
  coordinates: { lat: number; lng: number };
}

export interface Destination {
  slug: string;
  name: string;
  state: string;
  category: Category;
  image: string;
  gallery: string[];
  overview: string;
  bestTime: string;
  howToReach: string;
  distanceFromPuneKm: number;
  travelTimeHours: number;
  budgetINR: number;
  thingsToExplore: string[];
  travelTips: string[];
  nearby: string[];
  visitedDate?: string;
  mapEmbed: string;
  coordinates: { lat: number; lng: number };
  rating: number;
}

export interface Story {
  slug: string;
  title: string;
  location: string;
  state: string;
  category: Category;
  cover: string;
  gallery: string[];
  date: string;
  readMins: number;
  excerpt: string;
  body: string[]; // paragraphs
  tips: string[];
  author: string;
}

export interface TripCategory {
  name: Category;
  blurb: string;
  image: string;
  count: number;
}
