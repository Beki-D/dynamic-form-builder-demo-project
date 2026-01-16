import { useFormData, useFormSubmit } from '../hooks/useForm';
import DynamicForm from './DynamicForm';
import Loading from '@/components/Loading';
import Error from '@/components/Error';

/**
 * Container component that handles data fetching and form submission
 * Manages loading, error, and success states
 */
export default function FormContainer({ formId = 'learning-feedback' }) {
  // Fetch form schema from GraphQL API
  const { loading, error, data, refetch } = useFormData(formId);
  
  // Setup form submission mutation
  const [submitForm, { loading: submitting }] = useFormSubmit();

  // Handle form submission
  const handleSubmit = (formData) => {
    submitForm({
      variables: {
        formId,
        responses: formData,
      },
    });
  };

  // Show loading state while fetching form schema
  if (loading) return <Loading />;
  
  // Show error state if form fetch fails
  if (error) {
    return (
      <Error 
        message={error.message} 
        onRetry={() => refetch()}
      />
    );
  }

  // Render the dynamic form with fetched schema
  return <DynamicForm formSchema={data.form} onSubmit={handleSubmit} isLoading={submitting} />;
}
