import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { startMockServiceWorker } from '../mocks/browser';

const root = ReactDOM.createRoot(document.getElementById('root'));

const renderApp = () => {
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
};

// Start MSW in development, then render the app
if (import.meta.env.MODE === 'development') {
  startMockServiceWorker().then(() => {
    renderApp();
  });
} else {
  // In production, render the app directly
  renderApp();
}
