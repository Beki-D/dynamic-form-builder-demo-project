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
    [localLocations],
  );

  const handleLocationChange = useCallback((updatedLocation) => {
    setEditingLocation(updatedLocation);
  }, []);

  const handleSave = useCallback(() => {
    if (!editingLocation) return;

    // Enforce primary location rules
    const updatedLocations = localLocations.map((loc) => {
      if (loc.id === editingLocation.id) {
        return editingLocation;
      }
      // If setting this location as primary, unset others
      if (
        editingLocation.isPrimary &&
        loc.isPrimary &&
        loc.id !== editingLocation.id
      ) {
        return { ...loc, isPrimary: false };
      }
      return loc;
    });

    setLocalLocations(updatedLocations);
    onLocationUpdate?.(editingLocation);
    setEditingLocation(null);
    setSelectedLocationId(null);
  }, [editingLocation, localLocations, onLocationUpdate]);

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
    handleSave,
    handleCancel,
    handleViewAll,
    setLocalLocations,
  };
};

export default useLocationEditor;
