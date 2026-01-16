export default function Error({ message, onRetry }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <div className="max-w-md p-8 bg-white rounded-lg shadow-lg text-center">
        <div className="mb-4">
          <svg className="mx-auto h-16 w-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Oops! Something went wrong</h2>
        <p className="text-slate-600 mb-6">{message || "Unable to load the form. Please try again."}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-6 py-2 bg-slate-900 text-white rounded-md hover:bg-slate-800 transition-colors"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}
