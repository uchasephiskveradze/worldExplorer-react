import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './CountryMap.scss';

function createPinIcon() {
  return L.divIcon({
    className: '',
    html: '<div class="country-map__pin" aria-hidden="true"></div>',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
  });
}

interface CountryMapProps {
  lat: number;
  lng: number;
  name: string;
}

function CountryMap({ lat, lng, name }: CountryMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const map = L.map(container).setView([lat, lng], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const marker = L.marker([lat, lng], { icon: createPinIcon() })
      .addTo(map)
      .bindPopup(name);

    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !markerRef.current) return;

    mapRef.current.setView([lat, lng], 5);
    markerRef.current.setLatLng([lat, lng]);
    markerRef.current.setPopupContent(name);
  }, [lat, lng, name]);

  return (
    <div
      ref={containerRef}
      className="country-map"
      role="img"
      aria-label={name}
    />
  );
}

export default CountryMap;
