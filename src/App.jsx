import { Routes, Route } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "./lib/apollo";
import HomePage from "./components/HomePage";
import { FormContainer } from "./features/form";
import {
  LandingPage,
  OrganizationManagementPage,
  MapFeature,
} from "./features/map";

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/organization" element={<OrganizationManagementPage />} />
        <Route path="/map" element={<MapFeature />} />
        <Route path="/form" element={<FormContainer />} />
      </Routes>
    </ApolloProvider>
  );
}
