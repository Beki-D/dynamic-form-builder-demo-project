import { useMutation } from "@apollo/client";
import { useState } from "react";
import {
  GET_ORGANIZATION,
  UPDATE_ORGANIZATION_LOCATION,
  ADD_ORGANIZATION_LOCATION,
} from "../graphql/queries";

const useOrganizationMutations = (orgId) => {
  const [isAddingLocation, setIsAddingLocation] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState({
    isOpen: false,
    action: null,
    location: null,
  });

  const [updateLocationMutation] = useMutation(UPDATE_ORGANIZATION_LOCATION, {
    onCompleted: (data) => {
      console.log("Location updated successfully!", data);
    },
    onError: (error) => {
      console.error(`Mutation Error: ${error.message}`);
    },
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

  const [addLocationMutation] = useMutation(ADD_ORGANIZATION_LOCATION, {
    onCompleted: (data) => {
      console.log("Location added successfully!", data);
    },
    onError: (error) => {
      console.error(`Add Location Error: ${error.message}`);
    },
    update: (cache, { data }) => {
      if (data?.addOrganizationLocation) {
        cache.writeQuery({
          query: GET_ORGANIZATION,
          variables: { id: orgId },
          data: {
            organization: data.addOrganizationLocation,
          },
        });
      }
    },
  });

  const handleLocationUpdate = (location) => {
    setConfirmationModal({
      isOpen: true,
      action: "update",
      location,
      title: "Update Location",
      message: `Are you sure you want to update "${location.name}"?`,
    });
  };

  const handleLocationAdd = (location) => {
    setConfirmationModal({
      isOpen: true,
      action: "add",
      location,
      title: "Add Location",
      message: `Are you sure you want to add "${location.name}"?`,
    });
  };

  const confirmAction = () => {
    const { action, location } = confirmationModal;

    if (action === "update") {
      updateLocationMutation({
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
    } else if (action === "add") {
      addLocationMutation({
        variables: {
          orgId: orgId,
          lat: parseFloat(location.lat),
          lng: parseFloat(location.lng),
          name: location.name,
          isPrimary: location.isPrimary,
          details: location.details,
        },
      });
      setIsAddingLocation(false);
    }

    setConfirmationModal({ isOpen: false, action: null, location: null });
  };

  const cancelAction = () => {
    setConfirmationModal({ isOpen: false, action: null, location: null });
  };

  const startAddingLocation = () => {
    setIsAddingLocation(true);
  };

  const cancelAddingLocation = () => {
    setIsAddingLocation(false);
  };

  return {
    handleLocationUpdate,
    handleLocationAdd,
    startAddingLocation,
    cancelAddingLocation,
    isAddingLocation,
    confirmationModal,
    confirmAction,
    cancelAction,
  };
};

export default useOrganizationMutations;
