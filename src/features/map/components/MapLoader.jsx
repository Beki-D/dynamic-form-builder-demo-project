import { useState } from "react";
import MapViewer from "./MapViewer";
import MapEditor from "./MapEditor";
import { MAP_DEFAULTS } from "../constants/mapDefaults";

const MapLoader = ({
  locations,
  accessToken,
  height = MAP_DEFAULTS.HEIGHT,
  showLocationsList = true,
  editMode = false,
  onLocationUpdate,
}) => {
  const [isMapVisible, setIsMapVisible] = useState(false);
  const [mode, setMode] = useState('viewing');
  const [editingLocation, setEditingLocation] = useState(null);

  const handleLocationEdit = (location) => {
    setMode('editing');
    setEditingLocation(location);
  };

  const handleEditComplete = () => {
    setMode('viewing');
    setEditingLocation(null);
  };

  if (!isMapVisible) {
    const locationCount = locations?.length || 0;
    const primaryLocation = locations?.find((loc) => loc.isPrimary);

    return (
      <div
        className="relative bg-cover bg-center rounded-lg overflow-hidden"
        style={{
          height,
          backgroundImage: "url('/static-map-image.webp')"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center">
          <div className="text-center mb-4 text-white">
            <h3 className="text-lg font-semibold mb-2">
              {editMode ? "Location Manager" : "Location Overview"}
            </h3>
            <div className="space-y-1 text-sm mb-3">
              <p>
                <strong>{locationCount}</strong> locations
              </p>
              {primaryLocation && (
                <p>
                  Primary: <strong>{primaryLocation.name}</strong>
                </p>
              )}
              {editMode && (
                <p className="text-xs text-gray-300">
                  View and edit your organization locations
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => setIsMapVisible(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors font-medium"
          >
            {editMode ? "Load Manager" : "View Interactive Map"}
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'editing' && editingLocation) {
    return (
      <MapEditor
        locations={[editingLocation]}
        onLocationUpdate={(updatedLocation) => {
          onLocationUpdate(updatedLocation);
          handleEditComplete();
        }}
        onCancel={handleEditComplete}
        accessToken={accessToken}
        height={height}
        singleLocationMode={true}
      />
    );
  }

  return (
    <MapViewer
      locations={locations}
      accessToken={accessToken}
      height={height}
      showLocationsList={showLocationsList}
      showEditButtons={editMode}
      onLocationEdit={handleLocationEdit}
    />
  );
};

export default MapLoader;
