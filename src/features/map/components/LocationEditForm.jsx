import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import { locationEditSchema } from "../validations/locationSchema";

const LocationEditForm = ({
  location,
  onChange,
  onSave,
  onCancel,
  onCoordinateChange,
}) => {
  const [showCoordinateEdit, setShowCoordinateEdit] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(locationEditSchema),
    values: {
      name: location?.name || "",
      lat: location?.lat || 0,
      lng: location?.lng || 0,
      isPrimary: location?.isPrimary || false,
      details: {
        description: location?.details?.description || "",
        contact: {
          name: location?.details?.contact?.name || "",
          phone: location?.details?.contact?.phone || "",
        },
      },
    },
  });

  const handleFieldChange = (field, value) => {
    const update = {};
    
    if (field.startsWith("details.")) {
      const nestedField = field.replace("details.", "");
      if (nestedField.startsWith("contact.")) {
        const contactField = nestedField.replace("contact.", "");
        update.details = {
          ...location?.details,
          contact: {
            ...location?.details?.contact,
            [contactField]: value,
          },
        };
      } else {
        update.details = {
          ...location?.details,
          [nestedField]: value,
        };
      }
    } else {
      update[field] = value;
    }
    
    onChange(update);
  };

  const onSubmit = (data) => {
    const updatedLocation = {
      ...location,
      ...data,
    };
    onSave(updatedLocation);
  };

  return (
    <div className="bg-white border rounded-lg p-4">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-medium">
          Edit Location: {location?.name || "Unnamed Location"}
        </h4>
        <button
          onClick={onCancel}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          <X size={16} />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Name *</label>
            <input
              type="text"
              {...register("name")}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              className="w-full p-2 border rounded text-sm"
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div className="flex items-center">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                {...register("isPrimary")}
                onChange={(e) =>
                  handleFieldChange("isPrimary", e.target.checked)
                }
              />
              <span className="text-sm">Primary Location</span>
            </label>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              {...register("details.description")}
              onChange={(e) =>
                handleFieldChange("details.description", e.target.value)
              }
              className="w-full p-2 border rounded text-sm h-16"
              placeholder="Optional description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Contact Name
            </label>
            <input
              type="text"
              {...register("details.contact.name")}
              onChange={(e) =>
                handleFieldChange("details.contact.name", e.target.value)
              }
              className="w-full p-2 border rounded text-sm"
              placeholder="Optional contact..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Contact Phone
            </label>
            <input
              type="text"
              {...register("details.contact.phone")}
              onChange={(e) =>
                handleFieldChange("details.contact.phone", e.target.value)
              }
              className="w-full p-2 border rounded text-sm"
              placeholder="+251 9XX XXX XXX"
            />
            {errors.details?.contact?.phone && (
              <p className="text-xs text-red-500 mt-1">
                {errors.details.contact.phone.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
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
                <div>
                  <input
                    type="number"
                    step="0.000001"
                    {...register("lat")}
                    onChange={(e) => {
                      const value = parseFloat(e.target.value);
                      if (!isNaN(value)) {
                        handleFieldChange("lat", value);
                        onCoordinateChange?.("lat", value);
                      }
                    }}
                    className="w-full p-2 border rounded text-sm"
                    placeholder="Latitude"
                  />
                  {errors.lat && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.lat.message}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    type="number"
                    step="0.000001"
                    {...register("lng")}
                    onChange={(e) => {
                      const value = parseFloat(e.target.value);
                      if (!isNaN(value)) {
                        handleFieldChange("lng", value);
                        onCoordinateChange?.("lng", value);
                      }
                    }}
                    className="w-full p-2 border rounded text-sm"
                    placeholder="Longitude"
                  />
                  {errors.lng && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.lng.message}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-2 flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 bg-blue-500 text-white py-2 px-3 rounded text-sm hover:bg-blue-600"
            >
              Update
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-3 rounded text-sm hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LocationEditForm;
