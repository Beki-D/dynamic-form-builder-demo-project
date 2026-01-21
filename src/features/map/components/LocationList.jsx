import { Edit2 } from "lucide-react";
import { MAP_DEFAULTS } from "../constants/mapDefaults";

// Sanitize user input to prevent XSS
const sanitizeText = (text) => {
  if (!text) return text;
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
};

const LocationList = ({
  locations,
  selectedLocation,
  onLocationSelect,
  onLocationEdit,
  showEditButtons = false,
  compact = false,
  editingLocationId = null,
}) => {
  return (
    <div className="bg-white border rounded-lg p-1 h-full flex flex-col">
      <div
        className="flex-1 overflow-y-auto space-y-2"
        style={{ maxHeight: MAP_DEFAULTS.HEIGHT }}
      >
        {locations.map((location) => {
          const isSelected = selectedLocation?.id === location.id;
          const isEditing = editingLocationId === location.id;

          return (
            <div
              key={location.id}
              className={`p-2 md:p-3 rounded cursor-pointer border transition-all duration-200 ${
                isEditing
                  ? "bg-orange-50 border-orange-300 shadow-lg ring-2 ring-orange-200"
                  : isSelected
                    ? "bg-blue-50 border-blue-300 shadow-md"
                    : "hover:bg-gray-50 border-gray-200"
              }`}
            >
              <div
                onClick={() => onLocationSelect(location)}
                className="flex-1"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div
                      className={`w-2 h-2 md:w-3 md:h-3 rounded-full flex-shrink-0 ${
                        isEditing
                          ? "bg-orange-500 shadow-lg"
                          : location.isPrimary
                            ? "bg-red-500"
                            : "bg-blue-500"
                      }`}
                    />
                    <span
                      className={`font-medium text-sm md:text-base truncate ${
                        isEditing ? "text-orange-800" : ""
                      }`}
                      dangerouslySetInnerHTML={{ __html: sanitizeText(location.name) }}
                    />
                    {location.isPrimary && (
                      <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded flex-shrink-0">
                        Primary
                      </span>
                    )}
                    {isEditing && (
                      <span className="text-xs bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded flex-shrink-0 animate-pulse">
                        Editing
                      </span>
                    )}
                  </div>
                  {showEditButtons && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onLocationEdit(location);
                      }}
                      className={`p-1 rounded flex-shrink-0 transition-colors ${
                        isEditing
                          ? "text-orange-600 bg-orange-100"
                          : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                      }`}
                      title="Edit location"
                    >
                      <Edit2 size={14} />
                    </button>
                  )}
                </div>
                <div
                  className={`text-xs mt-1 ml-4 md:ml-5 ${
                    isEditing ? "text-orange-600" : "text-gray-500"
                  }`}
                >
                  {location.lat?.toFixed(4) ?? 'N/A'}, {location.lng?.toFixed(4) ?? 'N/A'}
                </div>
                {!compact && location.details?.description && (
                  <div 
                    className="text-xs text-gray-600 mt-1 ml-4 md:ml-5 line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: sanitizeText(location.details.description) }}
                  />
                )}
                {!compact && location.details?.contact?.name && (
                  <div className="text-xs text-gray-600 mt-1 ml-4 md:ml-5">
                    Contact: <span dangerouslySetInnerHTML={{ __html: sanitizeText(location.details.contact.name) }} />
                    {location.details.contact.phone && (
                      <span className="ml-2">
                        • <span dangerouslySetInnerHTML={{ __html: sanitizeText(location.details.contact.phone) }} />
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LocationList;
