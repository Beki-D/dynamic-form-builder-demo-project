import React from 'react';

class MapErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Map Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div 
          className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center"
          style={{ height: this.props.height || '400px' }}
        >
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Map Loading Error
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Unable to load the map. Please check your connection.
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default MapErrorBoundary;