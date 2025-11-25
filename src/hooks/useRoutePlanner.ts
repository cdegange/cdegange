import { useMemo, useState } from 'react';
import { lineString as turfLineString, length as turfLength } from '@turf/turf';
import type { ActivityType, RoutePoint, RouteSummary } from '../types/route';

const DEFAULT_NAME = 'My Route';

export interface UseRoutePlannerConfig {
  initialActivity?: ActivityType;
  initialName?: string;
}

export const useRoutePlanner = ({
  initialActivity = 'running',
  initialName = DEFAULT_NAME,
}: UseRoutePlannerConfig = {}) => {
  const [points, setPoints] = useState<RoutePoint[]>([]);
  const [activity, setActivity] = useState<ActivityType>(initialActivity);
  const [name, setName] = useState(initialName);

  const addPoint = (point: RoutePoint) => {
    setPoints((prev) => [...prev, point]);
  };

  const undoPoint = () => {
    setPoints((prev) => prev.slice(0, -1));
  };

  const resetRoute = () => {
    setPoints([]);
  };

  const summary: RouteSummary = useMemo(() => {
    if (points.length < 2) {
      return { distanceKm: 0, totalPoints: points.length, activityType: activity, name };
    }

    const coordinates = points.map(({ lng, lat }) => [lng, lat]);
    const line = turfLineString(coordinates);
    const distanceKm = turfLength(line, { units: 'kilometers' });

    return {
      distanceKm,
      totalPoints: points.length,
      activityType: activity,
      name,
    };
  }, [activity, name, points]);

  const geoJson = useMemo(() => {
    if (!points.length) return null;

    return {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: points.map(({ lng, lat }) => [lng, lat]),
          },
        },
      ],
    } as GeoJSON.FeatureCollection;
  }, [points]);

  return {
    points,
    activity,
    name,
    summary,
    geoJson,
    addPoint,
    undoPoint,
    resetRoute,
    setActivity,
    setName,
  };
};
