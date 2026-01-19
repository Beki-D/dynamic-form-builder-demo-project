import { useRef, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import { MAP_DEFAULTS } from "../constants/mapDefaults";

const useMapMarkers = (mapRef, locations, onMarkerClick) => {
  const markersRef = useRef({});

  const updateMarkers = useCallback(() => {
    if (!mapRef.current || !mapRef.current.getCanvasContainer()) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach((marker) => marker.remove());
    markersRef.current = {};

    // Add markers for all locations
    locations.forEach((location) => {
      const marker = new mapboxgl.Marker({
        color: location.isPrimary ? "#ef4444" : "#3b82f6",
      })
        .setLngLat([location.lng, location.lat])
        .addTo(mapRef.current);

      marker.getElement().addEventListener("click", () => {
        onMarkerClick?.(location);
      });
      marker.getElement().title = location.name;

      markersRef.current[location.id] = marker;
    });
  }, [locations, onMarkerClick]);

  const clearMarkers = useCallback(() => {
    Object.values(markersRef.current).forEach((marker) => marker.remove());
    markersRef.current = {};
  }, []);

  const focusOnLocation = useCallback((location) => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [location.lng, location.lat],
        zoom: 15,
        duration: MAP_DEFAULTS.FLY_TO_DURATION,
      });
    }
  }, []);

  const fitBoundsToLocations = useCallback(
    (locationList = locations) => {
      if (mapRef.current && locationList.length > 1) {
        const bounds = new mapboxgl.LngLatBounds();
        locationList.forEach((loc) => bounds.extend([loc.lng, loc.lat]));
        mapRef.current.fitBounds(bounds, {
          padding: MAP_DEFAULTS.BOUNDS_PADDING,
        });
      }
    },
    [locations],
  );

  const resizeMap = useCallback(() => {
    if (mapRef.current) {
      setTimeout(() => {
        mapRef.current.resize();
      }, 100);
    }
  }, []);

  return {
    updateMarkers,
    clearMarkers,
    focusOnLocation,
    fitBoundsToLocations,
    resizeMap,
    markersRef,
  };
};

export default useMapMarkers;
