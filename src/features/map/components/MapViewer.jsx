import { useRef, useState, useEffect } from "react";
import BaseMap from "./BaseMap";
import LocationList from "./LocationList";
import MapFloatingControl from "./MapFloatingControl";
import MapErrorBoundary from "./MapErrorBoundary";
import useMapMarkers from "../hooks/useMapMarkers";
import { MAP_DEFAULTS } from "../constants/mapDefaults";

const MapViewer = ({
  locations,
  accessToken,
  height = MAP_DEFAULTS.HEIGHT,
  showLocationsList = true,
  showEditButtons = false,
  onLocationEdit,
}) => {
  const mapRef = useRef(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showLocations, setShowLocations] = useState(false);

  const { updateMarkers, focusOnLocation, fitBoundsToLocations, resizeMap } =
    useMapMarkers(mapRef, locations, handleLocationSelect);

  const handleMapLoad = (map) => {
    mapRef.current = map;
    updateMarkers();
  };

  function handleLocationSelect(location) {
    setSelectedLocation(location);
    focusOnLocation(location);
  }

  const handleViewAll = () => {
    setSelectedLocation(null);
    fitBoundsToLocations();
  };

  useEffect(() => {
    resizeMap();
  }, [showLocations, resizeMap]);

  useEffect(() => {
    updateMarkers();
  }, [locations, updateMarkers]);

  return (
    <MapErrorBoundary height={height}>
      <div className="relative">
        <div className="flex flex-col">
          {showLocationsList && showLocations && (
            <div className="lg:hidden mb-4">
              <LocationList
                locations={locations}
                selectedLocation={selectedLocation}
                onLocationSelect={handleLocationSelect}
                onLocationEdit={onLocationEdit}
                showEditButtons={showEditButtons}
                compact={true}
              />
            </div>
          )}

          <div className="flex">
            {showLocationsList && showLocations && (
              <div className="hidden lg:block w-80 flex-shrink-0 mr-4">
                <LocationList
                  locations={locations}
                  selectedLocation={selectedLocation}
                  onLocationSelect={handleLocationSelect}
                  onLocationEdit={onLocationEdit}
                  showEditButtons={showEditButtons}
                />
              </div>
            )}

            <div className="flex-1 min-w-0">
              <BaseMap
                accessToken={accessToken}
                locations={locations}
                height={height}
                onMapLoad={handleMapLoad}
              >
                {showLocationsList && (
                  <MapFloatingControl
                    selectedLocation={selectedLocation}
                    locationsCount={locations.length}
                    onToggleList={() => setShowLocations(!showLocations)}
                    onViewAll={handleViewAll}
                  />
                )}
              </BaseMap>
            </div>
          </div>
        </div>
      </div>
    </MapErrorBoundary>
  );
};

export default MapViewer;
