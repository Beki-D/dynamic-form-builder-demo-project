import "mapbox-gl/dist/mapbox-gl.css";
import mapboxgl from "mapbox-gl";
import { useEffect, useRef } from "react";

// Base map component with shared functionality
const BaseMap = ({
  accessToken,
  locations = [],
  center,
  zoom = 12,
  height = "400px",
  style = "mapbox://styles/mapbox/streets-v12",
  onMapLoad,
  onMapMove,
  children,
  className = ""
}) => {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (map.current || !accessToken) return;

    mapboxgl.accessToken = accessToken;
    
    const mapCenter = center || (locations.length > 0 
      ? [locations[0].lng, locations[0].lat] 
      : [38.7574, 9.0143]);

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style,
      center: mapCenter,
      zoom,
      performanceMetricsCollection: false,
    });

    map.current.on('load', () => {
      onMapLoad?.(map.current);
    });

    if (onMapMove) {
      map.current.on('moveend', () => {
        const center = map.current.getCenter();
        const zoom = map.current.getZoom();
        onMapMove({ 
          lat: parseFloat(center.lat.toFixed(4)), 
          lng: parseFloat(center.lng.toFixed(4)), 
          zoom: parseFloat(zoom.toFixed(2)) 
        });
      });
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [accessToken]);

  // Only fit bounds on initial load if no center is specified
  useEffect(() => {
    if (!map.current || !locations.length || center) return;

    if (locations.length > 1) {
      const bounds = new mapboxgl.LngLatBounds();
      locations.forEach(loc => bounds.extend([loc.lng, loc.lat]));
      map.current.fitBounds(bounds, { padding: 50 });
    } else if (locations.length === 1) {
      map.current.setCenter([locations[0].lng, locations[0].lat]);
    }
  }, []);

  return (
    <div className={`relative ${className}`}>
      <div ref={mapContainer} style={{ height }} className="w-full h-full rounded-lg" />
      {children}
    </div>
  );
};

export default BaseMap;