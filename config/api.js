// Configuration centralisée pour l'API
export const API_CONFIG = {
  // Adresse locale pour le développement
  LOCAL_URL: 'http://localhost:8000',
  
  // Adresse réseau pour les tests sur appareils
  NETWORK_URL: 'http://192.168.100.168:8000',
  
  // URL de base selon l'environnement
  BASE_URL: __DEV__ ? 'http://localhost:8000' : 'http://192.168.100.168:8000',
  
  // Endpoints
  ENDPOINTS: {
    LOGIN: '/login',
    SIGNUP: '/signup',
    ALERTES: '/alertes',
    ZONES_DANGEREUSES: '/zones-dangereuses',
    HEALTH: '/'
  }
};

// Fonction utilitaire pour construire l'URL complète
export const buildApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Fonction pour tester la connexion au serveur
export const testServerConnection = async () => {
  try {
    const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.HEALTH));
    const data = await response.json();
    console.log('Serveur accessible:', data);
    return true;
  } catch (error) {
    console.error('Erreur de connexion au serveur:', error);
    return false;
  }
};
