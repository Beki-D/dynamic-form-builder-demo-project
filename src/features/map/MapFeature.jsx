import { useMutation, useQuery } from "@apollo/client";
import MapLoader from "./components/MapLoader";
import {
  GET_ORGANIZATION,
  UPDATE_ORGANIZATION_LOCATION,
} from "./graphql/queries";
import { MAP_DEFAULTS } from "./constants/mapDefaults";

const MapFeature = () => {
  const orgId = "org-1";

  const { data, loading, error } = useQuery(GET_ORGANIZATION, {
    variables: { id: orgId },
  });

  const [updateLocation] = useMutation(UPDATE_ORGANIZATION_LOCATION, {
    onCompleted: (data) => {
      console.log("Location updated successfully!", data);
    },
    onError: (error) => {
      console.error(`Mutation Error: ${error.message}`);
    },
    // Update the cache optimistically
    update: (cache, { data }) => {
      if (data?.updateOrganizationLocation) {
        cache.writeQuery({
          query: GET_ORGANIZATION,
          variables: { id: orgId },
          data: {
            organization: data.updateOrganizationLocation,
          },
        });
      }
    },
  });

  const handleLocationUpdate = (location) => {
    updateLocation({
      variables: {
        id: orgId,
        locationId: location.id,
        lat: parseFloat(location.lat),
        lng: parseFloat(location.lng),
        name: location.name,
        isPrimary: location.isPrimary,
        details: location.details,
      },
    });
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error)
    return <div className="p-4 text-red-500">Error: {error.message}</div>;

  const org = data?.organization;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">{org?.name}</h1>
        <p className="text-gray-600">Organization location management</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Location Overview</h2>
        <MapLoader
          locations={org?.locations || []}
          accessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
          height={MAP_DEFAULTS.HEIGHT}
        />
      </div>

      <div>
        <MapLoader
          locations={org?.locations || []}
          onLocationUpdate={handleLocationUpdate}
          accessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
          editMode={true}
        />
      </div>
    </div>
  );
};

export default MapFeature;
