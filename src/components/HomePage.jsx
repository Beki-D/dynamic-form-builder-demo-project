import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-8">BEXLabs Demo App</h1>
      <p className="text-lg text-gray-600 mb-8 text-center max-w-2xl">
        Explore our Location Management System features
      </p>
      <nav className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/landing" className="px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center">
          <div className="font-semibold">Landing Page</div>
          <div className="text-sm text-blue-100">Public website view</div>
        </Link>
        <Link to="/organization" className="px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 text-center">
          <div className="font-semibold">Organization Management</div>
          <div className="text-sm text-green-100">Edit locations & details</div>
        </Link>
        <Link to="/map" className="px-6 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-center">
          <div className="font-semibold">Map Demo</div>
          <div className="text-sm text-purple-100">Original map feature</div>
        </Link>
        <Link to="/form" className="px-6 py-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-center">
          <div className="font-semibold">Form Demo</div>
          <div className="text-sm text-orange-100">Dynamic form builder</div>
        </Link>
      </nav>
    </div>
  );
};

export default HomePage;
