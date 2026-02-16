
export interface Transport {
  type: string;
  duration: string;
  details: string;
}

export interface Activity {
  id: string;
  time: string;
  location: string;
  description: string;
  lat: number;
  lng: number;
  tips?: string;
  transportToNext?: Transport;
}

export interface DayPlan {
  day: number;
  date: string;
  activities: Activity[];
}

export interface Itinerary {
  destination: string;
  days: DayPlan[];
  budget: string;
  interests: string[];
}

export enum ViewMode {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD'
}

export interface HiddenGem {
  name: string;
  description: string;
  rating: number;
  category: string;
}
