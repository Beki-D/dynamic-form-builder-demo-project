import { gql } from '@apollo/client';

/**
 * GraphQL query to fetch form schema by ID
 * Returns form structure with all field definitions and validation rules
 */
export const GET_FORM = gql`
  query GetForm($id: ID!) {
    form(id: $id) {
      id
      title
      description
      fields {
        name
        label
        type
        required
        regex
        options
        minLength
        maxLength
        min
        max
      }
    }
  }
`;

/**
 * GraphQL mutation to submit form responses
 * Accepts formId and responses as JSON object
 */
export const SUBMIT_FORM = gql`
  mutation SubmitForm($formId: ID!, $responses: JSON!) {
    submitForm(formId: $formId, responses: $responses) {
      success
      message
    }
  }
`;
