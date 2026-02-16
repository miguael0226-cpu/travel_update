
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Itinerary, Activity } from '../types';

interface MapComponentProps {
  itinerary: Itinerary;
  highlightedActivityId: string | null;
  onMarkerClick: (id: string) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({ itinerary, highlightedActivityId, onMarkerClick }) => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const polylineRef = useRef<L.Polyline | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Initialize map
    mapRef.current = L.map(containerRef.current, {
      center: [35.6762, 139.6503], // Default Tokyo
      zoom: 12,
      zoomControl: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapRef.current);

    L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach(m => m.remove());
    markersRef.current = {};
    if (polylineRef.current) polylineRef.current.remove();

    const allActivities: Activity[] = itinerary.days.flatMap(day => day.activities);
    const coords: L.LatLngExpression[] = [];

    allActivities.forEach((act, idx) => {
      const pos: L.LatLngExpression = [act.lat, act.lng];
      coords.push(pos);

      const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `
          <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white shadow-lg text-white font-bold transition-all duration-300 ${highlightedActivityId === act.id ? 'bg-indigo-600 scale-125 z-50' : 'bg-indigo-400'}" style="font-size: 12px;">
            ${idx + 1}
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker(pos, { icon: customIcon })
        .addTo(mapRef.current!)
        .on('click', () => onMarkerClick(act.id));
      
      markersRef.current[act.id] = marker;
    });

    if (coords.length > 0) {
      polylineRef.current = L.polyline(coords, {
        color: '#6366f1',
        weight: 3,
        dashArray: '5, 10',
        opacity: 0.6
      }).addTo(mapRef.current);

      const bounds = L.latLngBounds(coords);
      mapRef.current.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [itinerary, highlightedActivityId, onMarkerClick]);

  return <div ref={containerRef} className="w-full h-full rounded-2xl overflow-hidden shadow-inner" />;
};

export default MapComponent;
