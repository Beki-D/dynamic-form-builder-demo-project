import { Menu, RotateCcw } from "lucide-react";

const MapFloatingControl = ({
  selectedLocation,
  locationsCount,
  onToggleList,
  onViewAll,
}) => {
  return (
    <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white px-2 py-1 md:px-3 md:py-2 rounded shadow text-xs md:text-sm flex items-center gap-2">
      <button
        onClick={onToggleList}
        className="flex items-center gap-1 hover:text-blue-600"
        title="Toggle location list"
      >
        <Menu size={16} />
      </button>
      <span>
        {selectedLocation ? (
          `Selected: ${selectedLocation.name}`
        ) : (
          `All locations (${locationsCount})`
        )}
      </span>
      <button
        onClick={onViewAll}
        className="p-1 hover:bg-gray-100 rounded"
        title="View All"
      >
        <RotateCcw size={16} />
      </button>
    </div>
  );
};

export default MapFloatingControl;