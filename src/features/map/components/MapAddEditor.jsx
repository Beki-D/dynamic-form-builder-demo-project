import { useRef, useState, useEffect } from "react";
import "mapbox-gl/dist/mapbox-gl.css";
import BaseMap from "./BaseMap";
import LocationAddForm from "./LocationAddForm";
import MapErrorBoundary from "./MapErrorBoundary";
import useMapEditor from "../hooks/useMapEditor";
import { MAP_DEFAULTS } from "../constants/mapDefaults";

const MapAddEditor = ({
  initialLocation,
  onLocationAdd,
  onCancel,
  accessToken,
  height = MAP_DEFAULTS.HEIGHT,
}) => {
  const [location, setLocation] = useState(initialLocation);
  const [lng, setLng] = useState(initialLocation?.lng || 0);
  const [lat, setLat] = useState(initialLocation?.lat || 0);
  const [zoom, setZoom] = useState(MAP_DEFAULTS.EDIT_ZOOM);

  const { mapRef, handleMapLoad, handleCoordinateChange } = useMapEditor(
    location,
    (newLat, newLng) => {
      setLocation(prev => ({ ...prev, lat: newLat, lng: newLng }));
      setLng(newLng);
      setLat(newLat);
    }
  );

  useEffect(() => {
    if (location) {
      setLng(location.lng || 0);
      setLat(location.lat || 0);
    }
  }, [location]);

  const handleSave = (newLocation) => {
    onLocationAdd(newLocation);
  };

  const handleFormChange = (partialUpdate) => {
    setLocation(prev => ({ ...prev, ...partialUpdate }));
  };

  return (
    <MapErrorBoundary height={height}>
      <div className="relative">
        <div className="flex flex-col">
          {/* Mobile Add Form - slides from top */}
          <div className="lg:hidden mb-4">
            <LocationAddForm
              location={location}
              onChange={handleFormChange}
              onSave={handleSave}
              onCancel={onCancel}
              onCoordinateChange={handleCoordinateChange}
            />
          </div>

          <div className="flex">
            {/* Desktop Add Form - slides from left */}
            <div className="hidden lg:block w-80 flex-shrink-0 mr-4">
              <LocationAddForm
                location={location}
                onChange={handleFormChange}
                onSave={handleSave}
                onCancel={onCancel}
                onCoordinateChange={handleCoordinateChange}
              />
            </div>

            {/* Map Container */}
            <div className="flex-1 min-w-0">
              <BaseMap
                accessToken={accessToken}
                locations={location ? [location] : []}
                center={location ? [location.lng, location.lat] : undefined}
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
                    <span className="font-medium">Drag the map to position the new location marker</span>
                  </div>
                  <div className="text-xs text-gray-600">
                    Fill in the location details and click "Add Location" to save
                  </div>
                </div>
              </BaseMap>
            </div>
          </div>
        </div>
      </div>
    </MapErrorBoundary>
  );
};

export default MapAddEditor;