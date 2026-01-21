import { useRef, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import { MAP_DEFAULTS } from "../constants/mapDefaults";

const useMapEditor = (editingLocation, onCoordinatesChange) => {
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  const setupMarker = useCallback((map) => {
    if (!editingLocation) return;

    if (markerRef.current) {
      markerRef.current.remove();
    }

    markerRef.current = new mapboxgl.Marker({
      color: "#3b82f6",
      scale: 1.2,
    })
      .setLngLat([editingLocation.lng || 0, editingLocation.lat || 0])
      .addTo(map);

    const markerElement = markerRef.current.getElement();
    markerElement.style.transition = "opacity 0.3s ease";

    map.on("movestart", () => {
      if (markerElement) {
        markerElement.style.opacity = "0.4";
      }
    });

    map.on("move", () => {
      const center = map.getCenter();
      const newLng = parseFloat(center.lng.toFixed(6));
      const newLat = parseFloat(center.lat.toFixed(6));

      onCoordinatesChange(newLat, newLng);

      if (markerRef.current) {
        markerRef.current.setLngLat([newLng, newLat]);
      }
      
      if (markerElement) {
        markerElement.style.opacity = "0.4";
      }
    });

    map.on("moveend", () => {
      if (markerElement) {
        markerElement.style.opacity = "1";
      }
    });
  }, [editingLocation, onCoordinatesChange]);

  const handleMapLoad = useCallback((map) => {
    mapRef.current = map;
    setupMarker(map);
  }, [setupMarker]);

  const handleCoordinateChange = useCallback((field, value) => {
    if (mapRef.current && markerRef.current) {
      const newLat = field === "lat" ? value : editingLocation?.lat || 0;
      const newLng = field === "lng" ? value : editingLocation?.lng || 0;

      mapRef.current.setCenter([newLng, newLat]);
      markerRef.current.setLngLat([newLng, newLat]);
    }
  }, [editingLocation]);

  return {
    mapRef,
    handleMapLoad,
    handleCoordinateChange,
  };
};

export default useMapEditor;