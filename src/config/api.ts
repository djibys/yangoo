// Configuration centralisée de l'API
// Pour tester sur appareil physique, remplace localhost par l'IP de ton PC (ex: 192.168.1.50)

export const API_CONFIG = {
  BASE_URL: 'http://192.168.1.38:3000',
  
  ENDPOINTS: {
    HEALTH: '/api/health',
    PROFILE: '/api/profile',
    HISTORY: '/api/history',
    ROUTES: '/api/routes',
  },
  TIMEOUT: 10000, // 10 secondes
};

// Helper pour construire les URLs complètes
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Log helper pour debug
export const logApi = (message: string, data?: any) => {
  console.log(`[API] ${message}`, data || '');
};
