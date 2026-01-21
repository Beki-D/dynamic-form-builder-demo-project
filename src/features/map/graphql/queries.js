import { gql } from "@apollo/client";

export const GET_ORGANIZATION = gql`
  query GetOrganization($id: ID!) {
    organization(id: $id) {
      id
      name
      locations {
        id
        name
        lat
        lng
        isPrimary
        details {
          description
          contact {
            name
            phone
          }
        }
      }
    }
  }
`;

export const UPDATE_ORGANIZATION_LOCATION = gql`
  mutation UpdateOrganizationLocation(
    $id: ID!
    $locationId: ID!
    $lat: Float!
    $lng: Float!
    $name: String!
    $isPrimary: Boolean!
    $details: LocationDetailsInput
  ) {
    updateOrganizationLocation(
      id: $id
      locationId: $locationId
      lat: $lat
      lng: $lng
      name: $name
      isPrimary: $isPrimary
      details: $details
    ) {
      id
      name
      locations {
        id
        name
        lat
        lng
        isPrimary
        details {
          description
          contact {
            name
            phone
          }
        }
      }
    }
  }
`;

export const ADD_ORGANIZATION_LOCATION = gql`
  mutation AddOrganizationLocation(
    $id: ID!
    $name: String!
    $lat: Float!
    $lng: Float!
    $isPrimary: Boolean!
    $details: LocationDetailsInput
  ) {
    addOrganizationLocation(
      id: $id
      name: $name
      lat: $lat
      lng: $lng
      isPrimary: $isPrimary
      details: $details
    ) {
      id
      name
      locations {
        id
        name
        lat
        lng
        isPrimary
        details {
          description
          contact {
            name
            phone
          }
        }
      }
    }
  }
`;
