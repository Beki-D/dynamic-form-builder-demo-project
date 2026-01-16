import DynamicForm from './DynamicForm';

export default {
  title: 'Form/DynamicForm',
  component: DynamicForm,
};

const mockFormSchema = {
  id: 'learning-feedback',
  title: 'Learning Feedback Form',
  description: 'Help us improve your learning experience',
  fields: [
    {
      name: 'fullName',
      label: 'Full Name',
      type: 'text',
      required: true,
      regex: '^[a-zA-Z\\s]{2,50}$',
      minLength: 2,
      maxLength: 50,
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
    },
    {
      name: 'age',
      label: 'Age',
      type: 'number',
      required: true,
      min: 13,
      max: 100,
    },
    {
      name: 'rating',
      label: 'Course Rating',
      type: 'select',
      required: true,
      options: ['Excellent', 'Good', 'Average', 'Poor'],
    },
    {
      name: 'recommend',
      label: 'Would you recommend this course?',
      type: 'radio',
      required: true,
      options: ['Yes', 'No'],
    },
    {
      name: 'subscribe',
      label: 'Subscribe to newsletter',
      type: 'checkbox',
      required: false,
    },
    {
      name: 'comments',
      label: 'Additional Comments',
      type: 'textarea',
      minLength: 10,
      maxLength: 500,
    },
  ],
};

export const Default = {
  args: {
    formSchema: mockFormSchema,
    onSubmit: (data) => console.log('Form submitted:', data),
    isLoading: false,
  },
};

export const Loading = {
  args: {
    formSchema: mockFormSchema,
    onSubmit: (data) => console.log('Form submitted:', data),
    isLoading: true,
  },
};
