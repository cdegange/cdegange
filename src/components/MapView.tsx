import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import mapboxgl, { type Map, type MapLayerMouseEvent } from 'mapbox-gl';
import type { RoutePoint } from '../types/route';
import 'mapbox-gl/dist/mapbox-gl.css';

interface MapViewProps {
  points: RoutePoint[];
  geoJson: GeoJSON.FeatureCollection | null;
  onAddPoint: (point: RoutePoint) => void;
}

const ROUTE_SOURCE_ID = 'route-line';
const ROUTE_LAYER_ID = 'route-layer';
const POINT_LAYER_ID = 'route-points';
const DEFAULT_CENTER: [number, number] = [-122.447303, 37.753574];

const lineLayer: mapboxgl.LineLayer = {
  id: ROUTE_LAYER_ID,
  type: 'line',
  source: ROUTE_SOURCE_ID,
  layout: {
    'line-join': 'round',
    'line-cap': 'round',
  },
  paint: {
    'line-color': '#3b82f6',
    'line-width': 4,
  },
};

const pointLayer: mapboxgl.CircleLayer = {
  id: POINT_LAYER_ID,
  type: 'circle',
  source: ROUTE_SOURCE_ID,
  paint: {
    'circle-radius': 6,
    'circle-color': '#0ea5e9',
    'circle-stroke-width': 2,
    'circle-stroke-color': '#0f172a',
  },
};

const MapView = ({ points, geoJson, onAddPoint }: MapViewProps) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  const fitToRoute = useCallback(() => {
    if (!mapRef.current || !points.length) return;

    const bounds = new mapboxgl.LngLatBounds();
    points.forEach(({ lng, lat }) => bounds.extend([lng, lat]));
    mapRef.current.fitBounds(bounds, { padding: 48, duration: 500, maxZoom: 14 });
  }, [points]);

  const handleClick = useCallback(
    (event: MapLayerMouseEvent) => {
      onAddPoint({ lng: event.lngLat.lng, lat: event.lngLat.lat });
    },
    [onAddPoint]
  );

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    if (!token) {
      setMapError('Add VITE_MAPBOX_TOKEN to your environment to load the map.');
      return;
    }

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/outdoors-v12',
      center: DEFAULT_CENTER,
      zoom: 11,
      attributionControl: true,
      cooperativeGestures: true,
    });

    mapRef.current = map;

    map.on('click', handleClick);

    map.on('load', () => {
      map.addSource(ROUTE_SOURCE_ID, {
        type: 'geojson',
        data: geoJson ?? { type: 'FeatureCollection', features: [] },
      });

      map.addLayer(lineLayer);
      map.addLayer(pointLayer);

      if (points.length) {
        fitToRoute();
      }
    });

    map.on('error', (error) => {
      setMapError(error.error?.message ?? 'Unable to load Mapbox map.');
    });

    return () => {
      map.off('click', handleClick);
      map.remove();
      mapRef.current = null;
    };
  }, [fitToRoute, geoJson, handleClick, points.length, token]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    const source = map.getSource(ROUTE_SOURCE_ID) as mapboxgl.GeoJSONSource | undefined;

    if (!geoJson || !points.length) {
      source?.setData({ type: 'FeatureCollection', features: [] });
      return;
    }

    source?.setData(geoJson);
    fitToRoute();
  }, [fitToRoute, geoJson, points.length]);

  const helperMessage = useMemo(() => {
    if (mapError) return mapError;
    if (!points.length) return 'Click on the map to drop your first waypoint.';
    if (points.length === 1) return 'Add a second point to start drawing your route.';
    return 'Click to extend the path or use the controls to refine your route.';
  }, [mapError, points.length]);

  return (
    <div className="map-shell">
      <div ref={mapContainerRef} className="map-container" role="presentation" />
      <div className="map-hint" aria-live="polite">
        {helperMessage}
      </div>
    </div>
  );
};

export default MapView;
