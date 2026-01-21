import { useRef, useState, useEffect } from "react";
import "mapbox-gl/dist/mapbox-gl.css";
import BaseMap from "./BaseMap";
import LocationList from "./LocationList";
import LocationEditForm from "./LocationEditForm";
import MapErrorBoundary from "./MapErrorBoundary";
import useLocationEditor from "../hooks/useLocationEditor";
import useMapMarkers from "../hooks/useMapMarkers";
import useMapEditor from "../hooks/useMapEditor";
import { MAP_DEFAULTS } from "../constants/mapDefaults";

const MapEditor = ({
  locations,
  onLocationUpdate,
  onCancel,
  accessToken,
  height = MAP_DEFAULTS.HEIGHT,
  singleLocationMode = false,
}) => {
  const [lng, setLng] = useState(0);
  const [lat, setLat] = useState(0);
  const [zoom, setZoom] = useState(MAP_DEFAULTS.ZOOM);

  const {
    localLocations,
    selectedLocationId,
    editingLocation,
    handleLocationSelect,
    handleLocationChange,
    handleCoordinatesChange,
    handleSave: saveLocation,
    handleCancel: cancelEdit,
    handleViewAll,
    setLocalLocations,
  } = useLocationEditor(locations, onLocationUpdate);
  
  const { resizeMap } = useMapMarkers(useRef(null), [], () => {});
  const { mapRef, handleMapLoad, handleCoordinateChange } = useMapEditor(
    editingLocation,
    handleCoordinatesChange
  );

  const showLocationsList = !singleLocationMode && !editingLocation;

  useEffect(() => {
    if (singleLocationMode && locations.length === 1 && !selectedLocationId) {
      handleLocationSelect(locations[0].id);
    }
  }, [singleLocationMode, locations, selectedLocationId, handleLocationSelect]);

  useEffect(() => {
    resizeMap();
  }, [showLocationsList, resizeMap]);

  useEffect(() => {
    if (editingLocation && mapRef.current) {
      setLng(editingLocation.lng || 0);
      setLat(editingLocation.lat || 0);
      setZoom(MAP_DEFAULTS.EDIT_ZOOM);
    }
  }, [editingLocation]);

  const handleSave = (updatedLocation) => {
    saveLocation(updatedLocation);
  };

  const handleFormChange = (partialUpdate) => {
    handleLocationChange(partialUpdate);
  };

  const handleCancel = () => {
    cancelEdit();
    if (singleLocationMode && onCancel) {
      onCancel();
    }
  };

  return (
    <MapErrorBoundary height={height}>
      <div className="relative">
        <div className="flex flex-col">
          {/* Mobile Edit Form - slides from top */}
          {editingLocation && (
            <div className="lg:hidden mb-4">
              <LocationEditForm
                location={editingLocation}
                onChange={handleFormChange}
                onSave={handleSave}
                onCancel={handleCancel}
                onCoordinateChange={handleCoordinateChange}
              />
            </div>
          )}

          {/* Mobile Location List - slides from top (only if not single location mode and not editing) */}
          {showLocationsList && (
            <div className="lg:hidden mb-4">
              <LocationList
                locations={localLocations}
                selectedLocation={localLocations.find(
                  (loc) => loc.id === selectedLocationId
                )}
                onLocationSelect={(location) =>
                  handleLocationSelect(location.id)
                }
                onViewAll={handleViewAll}
                editingLocationId={editingLocation?.id}
                compact={true}
              />
            </div>
          )}

          <div className="flex">
            {/* Desktop Edit Form - slides from left */}
            {editingLocation && (
              <div className="hidden lg:block w-80 flex-shrink-0 mr-4">
                <LocationEditForm
                  location={editingLocation}
                  onChange={handleFormChange}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  onCoordinateChange={handleCoordinateChange}
                />
              </div>
            )}

            {/* Desktop Location List - only show if not editing and not single location mode */}
            {showLocationsList && (
              <div className="hidden lg:block w-80 flex-shrink-0 mr-4">
                <LocationList
                  locations={localLocations}
                  selectedLocation={localLocations.find(
                    (loc) => loc.id === selectedLocationId
                  )}
                  onLocationSelect={(location) =>
                    handleLocationSelect(location.id)
                  }
                  onViewAll={handleViewAll}
                  editingLocationId={editingLocation?.id}
                />
              </div>
            )}

            {/* Map Container */}
            <div className="flex-1 min-w-0">
              {selectedLocationId ? (
                <BaseMap
                  accessToken={accessToken}
                  locations={editingLocation ? [editingLocation] : []}
                  center={
                    editingLocation
                      ? [editingLocation.lng, editingLocation.lat]
                      : undefined
                  }
                  zoom={MAP_DEFAULTS.EDIT_ZOOM}
                  height={height}
                  onMapLoad={handleMapLoad}
                >
                  {/* Display coordinates */}
                  <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-slate-800 text-white font-mono rounded-md z-10 px-2 py-1 md:px-4 md:py-2 text-xs md:text-sm">
                    Lng: {lng.toFixed(6)} | Lat: {lat.toFixed(6)} | Zoom: {zoom}
                  </div>
                  
                  {/* Usage Instructions */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm border rounded-lg p-3 text-sm text-gray-700 shadow-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="font-medium">Drag the map to move the location marker</span>
                    </div>
                    <div className="text-xs text-gray-600">
                      The marker will fade during movement and return to full opacity when settled
                    </div>
                  </div>
                </BaseMap>
              ) : (
                <div
                  style={{ height }}
                  className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center"
                >
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      Select a location to edit
                    </h3>
                    <p className="text-sm text-gray-600">
                      Choose a location from the list to start editing
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MapErrorBoundary>
  );
};

export default MapEditor;
