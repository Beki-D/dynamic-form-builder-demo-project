import { graphql, HttpResponse } from "msw";
import { getOrganizations } from "../../data/Map.js";

export const mapHandlers = [
  graphql.query("GetOrganization", ({ variables }) => {
    const organizations = getOrganizations();
    const organization = organizations.find((o) => o.id === variables.id);

    if (!organization) {
      return HttpResponse.json({
        errors: [{ message: "Organization not found" }],
      });
    }

    return HttpResponse.json({
      data: { organization },
    });
  }),

  graphql.mutation("UpdateOrganizationLocation", ({ variables }) => {
    console.log("[MSW] UpdateOrganizationLocation mutation intercepted!");
    console.log("[MSW] Variables:", variables);

    // Get the current organization to preserve its data
    const organizations = getOrganizations();
    const organization = organizations.find((o) => o.id === variables.id);

    if (!organization) {
      return HttpResponse.json({
        errors: [{ message: "Organization not found" }],
      });
    }

    // Update the specific location
    const updatedLocations = organization.locations.map((loc) => {
      if (loc.id === variables.locationId) {
        return {
          id: variables.locationId,
          name: variables.name,
          lat: variables.lat,
          lng: variables.lng,
          isPrimary: variables.isPrimary,
          details: variables.details,
        };
      }
      // If this location was primary and user sets another as primary, unset it
      if (
        variables.isPrimary &&
        loc.isPrimary &&
        loc.id !== variables.locationId
      ) {
        return { ...loc, isPrimary: false };
      }
      return loc;
    });

    return HttpResponse.json({
      data: {
        updateOrganizationLocation: {
          id: variables.id,
          name: organization.name,
          locations: updatedLocations,
        },
      },
    });
  }),

  graphql.mutation("AddOrganizationLocation", ({ variables }) => {
    console.log("[MSW] AddOrganizationLocation mutation intercepted!");
    console.log("[MSW] Variables:", variables);

    const organizations = getOrganizations();
    const organization = organizations.find((o) => o.id === variables.id);

    if (!organization) {
      return HttpResponse.json({
        errors: [{ message: "Organization not found" }],
      });
    }

    // Generate new location ID
    const newLocationId = `loc-${Date.now()}`;

    // Create new location
    const newLocation = {
      id: newLocationId,
      name: variables.name,
      lat: variables.lat,
      lng: variables.lng,
      isPrimary: variables.isPrimary,
      details: variables.details || {
        description: "",
        contact: { name: "", phone: "" },
      },
    };

    // If new location is primary, unset other primary locations
    const updatedLocations = variables.isPrimary
      ? organization.locations.map((loc) => ({ ...loc, isPrimary: false }))
      : organization.locations;

    // Add new location
    updatedLocations.push(newLocation);

    return HttpResponse.json({
      data: {
        addOrganizationLocation: {
          id: organization.id,
          name: organization.name,
          locations: updatedLocations,
        },
      },
    });
  }),
];
