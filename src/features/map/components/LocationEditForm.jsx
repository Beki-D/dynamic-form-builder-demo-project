import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const LocationEditForm = ({
  location,
  onLocationChange,
  onSave,
  onCancel,
  onCoordinateChange,
}) => {
  const [showCoordinateEdit, setShowCoordinateEdit] = useState(false);

  const updateField = (field, value) => {
    onLocationChange({ ...location, [field]: value });
  };

  const updateDetails = (field, value) => {
    onLocationChange({
      ...location,
      details: { ...location.details, [field]: value },
    });
  };

  const updateContact = (field, value) => {
    onLocationChange({
      ...location,
      details: {
        ...location.details,
        contact: { ...location.details?.contact, [field]: value },
      },
    });
  };

  const handleCoordinateChange = (field, value) => {
    const numValue = parseFloat(value);
    updateField(field, numValue);
    onCoordinateChange?.(field, numValue);
  };

  return (
    <div className="bg-white border rounded-lg p-4">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-medium">Edit Location: {location.name}</h4>
        <button
          onClick={onCancel}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          ×
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            value={location.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full p-2 border rounded text-sm"
            required
          />
        </div>

        <div className="flex items-center">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={location.isPrimary}
              onChange={(e) => updateField("isPrimary", e.target.checked)}
            />
            <span className="text-sm">Primary Location</span>
          </label>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={location.details?.description || ""}
            onChange={(e) => updateDetails("description", e.target.value)}
            className="w-full p-2 border rounded text-sm h-16"
            placeholder="Optional description..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Contact Name</label>
          <input
            type="text"
            value={location.details?.contact?.name || ""}
            onChange={(e) => updateContact("name", e.target.value)}
            className="w-full p-2 border rounded text-sm"
            placeholder="Optional contact..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Contact Phone</label>
          <input
            type="text"
            value={location.details?.contact?.phone || ""}
            onChange={(e) => updateContact("phone", e.target.value)}
            className="w-full p-2 border rounded text-sm"
            placeholder="Optional phone..."
          />
        </div>

        <div className="md:col-span-2">
          <button
            onClick={() => setShowCoordinateEdit(!showCoordinateEdit)}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-800 mb-2"
          >
            Manual Coordinates
            {showCoordinateEdit ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </button>
          {showCoordinateEdit && (
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                step="0.000001"
                value={location.lat}
                onChange={(e) => handleCoordinateChange("lat", e.target.value)}
                className="w-full p-2 border rounded text-sm"
                placeholder="Latitude"
              />
              <input
                type="number"
                step="0.000001"
                value={location.lng}
                onChange={(e) => handleCoordinateChange("lng", e.target.value)}
                className="w-full p-2 border rounded text-sm"
                placeholder="Longitude"
              />
            </div>
          )}
        </div>

        <div className="md:col-span-2 flex gap-2 pt-2">
          <button
            onClick={onSave}
            className="flex-1 bg-blue-500 text-white py-2 px-3 rounded text-sm hover:bg-blue-600"
          >
            Save
          </button>
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-3 rounded text-sm hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationEditForm;