import { Routes, Route } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "./lib/apollo";
import HomePage from "./components/HomePage";
import { FormContainer } from "./features/form";
import MapPage from "./features/map/MapFeature";

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/form" element={<FormContainer />} />
        <Route path="/map" element={<MapPage />} />
      </Routes>
    </ApolloProvider>
  );
}
