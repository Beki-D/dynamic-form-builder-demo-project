import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { startMockServiceWorker } from '../mocks/browser';

// Only start MSW in development mode for API mocking
if (import.meta.env.MODE === 'development') {
  startMockServiceWorker().then(() => {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  });
} else {
  // Production mode - no MSW, expects real API
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
