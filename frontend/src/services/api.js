import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE_URL = `${BACKEND_URL}/api`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      throw new Error(data?.detail || data?.message || `Server Error: ${status}`);
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('Pas de connexion au serveur. Veuillez réessayer.');
    } else {
      // Something else happened
      throw new Error(error.message || 'Une erreur inattendue s\'est produite.');
    }
  }
);

// Restaurant Information API
export const restaurantAPI = {
  // Get restaurant info
  getInfo: async () => {
    const response = await api.get('/restaurant/info');
    return response.data;
  },

  // Get opening hours
  getHours: async () => {
    const response = await api.get('/restaurant/hours');
    return response.data;
  },
};

// Menu API
export const menuAPI = {
  // Get complete menu
  getMenu: async () => {
    const response = await api.get('/menu');
    return response.data;
  },

  // Get menu by category
  getCategory: async (category) => {
    const response = await api.get(`/menu/${category}`);
    return response.data;
  },
};

// Gallery API
export const galleryAPI = {
  // Get all gallery items
  getGallery: async (category = null) => {
    const url = category ? `/gallery?category=${category}` : '/gallery';
    const response = await api.get(url);
    return response.data;
  },
};

// Reservations API
export const reservationAPI = {
  // Create new reservation
  create: async (reservationData) => {
    const response = await api.post('/reservations', reservationData);
    return response.data;
  },

  // Get all reservations (admin)
  getAll: async () => {
    const response = await api.get('/reservations');
    return response.data;
  },

  // Get specific reservation
  getById: async (id) => {
    const response = await api.get(`/reservations/${id}`);
    return response.data;
  },

  // Update reservation status (admin)
  updateStatus: async (id, status) => {
    const response = await api.put(`/reservations/${id}/status`, { status });
    return response.data;
  },
};

// Health check API
export const healthAPI = {
  check: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

// Combined API object
const API = {
  restaurant: restaurantAPI,
  menu: menuAPI,
  gallery: galleryAPI,
  reservation: reservationAPI,
  health: healthAPI,
};

export default API;