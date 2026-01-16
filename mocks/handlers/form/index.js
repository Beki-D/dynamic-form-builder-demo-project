import { graphql, HttpResponse } from 'msw';
import { getFormFields } from '../../data/FormFields.js';

/**
 * MSW GraphQL handlers for form operations
 * Intercepts GraphQL requests and returns mock data
 */
export const formHandlers = [
  // Handle GetForm query - returns form schema
  graphql.query('GetForm', ({ variables }) => {
    const forms = getFormFields();
    const form = forms.find(f => f.id === variables.id);
    
    if (!form) {
      return HttpResponse.json({
        errors: [{ message: 'Form not found' }],
      });
    }

    const normalizedForm = {
      ...form,
      fields: form.fields.map(field => ({
        name: field.name,
        label: field.label,
        type: field.type,
        required: field.required ?? false,
        regex: field.regex ?? null,
        options: field.options ?? null,
        minLength: field.minLength ?? null,
        maxLength: field.maxLength ?? null,
        min: field.min ?? null,
        max: field.max ?? null,
      }))
    };

    return HttpResponse.json({
      data: { form: normalizedForm },
    });
  }),

  // Handle SubmitForm mutation - logs submission and returns success
  graphql.mutation('SubmitForm', ({ variables }) => {
    console.log('Form submitted:', variables);
    
    return HttpResponse.json({
      data: {
        submitForm: {
          success: true,
          message: 'Form submitted successfully!',
        },
      },
    });
  }),
];
