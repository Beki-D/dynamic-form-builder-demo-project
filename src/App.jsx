import { ApolloProvider } from '@apollo/client';
import { apolloClient } from './lib/apollo';
import { FormContainer } from './features/form';

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <div className="min-h-screen bg-slate-50 py-8">
        <FormContainer />
      </div>
    </ApolloProvider>
  );
}
