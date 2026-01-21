import { useState, useCallback, useEffect } from "react";

const useLocationEditor = (initialLocations, onLocationUpdate) => {
  const [localLocations, setLocalLocations] = useState(initialLocations || []);
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const [editingLocation, setEditingLocation] = useState(null);

  useEffect(() => {
    setLocalLocations(initialLocations || []);
  }, [initialLocations]);

  const handleLocationSelect = useCallback(
    (locationId) => {
      const location = localLocations.find((loc) => loc.id === locationId);
      if (location) {
        setSelectedLocationId(locationId);
        setEditingLocation({ ...location });
      }
    },
    [localLocations]
  );

  const handleLocationChange = useCallback((partialUpdate) => {
    setEditingLocation((prev) => ({ ...prev, ...partialUpdate }));
  }, []);

  const handleCoordinatesChange = useCallback((lat, lng) => {
    setEditingLocation((prev) => ({ ...prev, lat, lng }));
  }, []);

  const handleSave = useCallback(
    (locationToSave) => {
      const finalLocation = locationToSave || editingLocation;
      if (!finalLocation) return;

      // Enforce primary location rules
      const updatedLocations = localLocations.map((loc) => {
        if (loc.id === finalLocation.id) {
          return finalLocation;
        }
        if (
          finalLocation.isPrimary &&
          loc.isPrimary &&
          loc.id !== finalLocation.id
        ) {
          return { ...loc, isPrimary: false };
        }
        return loc;
      });

      setLocalLocations(updatedLocations);
      onLocationUpdate?.(finalLocation);
      setEditingLocation(null);
      setSelectedLocationId(null);
    },
    [editingLocation, localLocations, onLocationUpdate]
  );

  const handleCancel = useCallback(() => {
    setEditingLocation(null);
    setSelectedLocationId(null);
  }, []);

  const handleViewAll = useCallback(() => {
    setSelectedLocationId(null);
    setEditingLocation(null);
  }, []);

  return {
    localLocations,
    selectedLocationId,
    editingLocation,
    handleLocationSelect,
    handleLocationChange,
    handleCoordinatesChange,
    handleSave,
    handleCancel,
    handleViewAll,
    setLocalLocations,
  };
};

export default useLocationEditor;
