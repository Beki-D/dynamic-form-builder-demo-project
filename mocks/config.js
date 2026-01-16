// Enable MSW only in development mode with env flag
export const isMockEnabled = 
  import.meta.env.MODE === 'development' && 
  import.meta.env.VITE_ENABLE_MSW === 'true';

// Simulated network delay for realistic testing
export const mockDelay = 500;
