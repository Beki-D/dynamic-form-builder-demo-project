import { Edit2 } from "lucide-react";

const LocationList = ({
  locations,
  selectedLocation,
  onLocationSelect,
  onLocationEdit,
  showEditButtons = false,
  compact = false,
}) => {
  return (
    <div className="bg-white border rounded-lg p-1 h-full flex flex-col">
      <div
        className="flex-1 overflow-y-auto space-y-2"
        style={{ maxHeight: "400px" }}
      >
        {locations.map((location) => (
          <div
            key={location.id}
            className={`p-2 md:p-3 rounded cursor-pointer border transition-colors ${
              selectedLocation?.id === location.id
                ? "bg-blue-50 border-blue-300"
                : "hover:bg-gray-50 border-gray-200"
            }`}
          >
            <div onClick={() => onLocationSelect(location)} className="flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div
                    className={`w-2 h-2 md:w-3 md:h-3 rounded-full flex-shrink-0 ${
                      location.isPrimary ? "bg-red-500" : "bg-blue-500"
                    }`}
                  />
                  <span className="font-medium text-sm md:text-base truncate">
                    {location.name}
                  </span>
                  {location.isPrimary && (
                    <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded flex-shrink-0">
                      Primary
                    </span>
                  )}
                </div>
                {showEditButtons && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onLocationEdit(location);
                    }}
                    className="p-1 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded flex-shrink-0"
                    title="Edit location"
                  >
                    <Edit2 size={14} />
                  </button>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1 ml-4 md:ml-5">
                {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </div>
              {!compact && location.details?.description && (
                <div className="text-xs text-gray-600 mt-1 ml-4 md:ml-5 line-clamp-2">
                  {location.details.description}
                </div>
              )}
              {!compact && location.details?.contact?.name && (
                <div className="text-xs text-gray-600 mt-1 ml-4 md:ml-5">
                  Contact: {location.details.contact.name}
                  {location.details.contact.phone && (
                    <span className="ml-2">
                      • {location.details.contact.phone}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationList;
