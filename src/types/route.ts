export type ActivityType = 'running' | 'cycling' | 'walking';

export interface RoutePoint {
  lng: number;
  lat: number;
}

export interface RouteSummary {
  distanceKm: number;
  totalPoints: number;
  activityType: ActivityType;
  name: string;
}
