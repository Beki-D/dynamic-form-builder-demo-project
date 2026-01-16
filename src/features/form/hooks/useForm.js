import { useQuery, useMutation } from '@apollo/client';
import { GET_FORM, SUBMIT_FORM } from '../graphql/queries';

/**
 * Custom hook to fetch form schema from GraphQL API
 * @param {string} formId - The ID of the form to fetch
 * @returns {object} Apollo query result with loading, error, data, and refetch
 */
export const useFormData = (formId) => {
  return useQuery(GET_FORM, {
    variables: { id: formId },
  });
};

/**
 * Custom hook to handle form submission
 * @returns {array} [submitForm function, mutation result with loading state]
 */
export const useFormSubmit = () => {
  return useMutation(SUBMIT_FORM, {
    onCompleted: (data) => {
      alert(data.submitForm.message);
    },
    onError: (error) => {
      alert('Error: ' + error.message);
    },
  });
};
