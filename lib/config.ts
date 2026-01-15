// lib/config.ts
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '',
  endpoints: {
    properties: '/api/properties',
    bookings: '/api/bookings',
    reviews: (propertyId: string) => `/api/properties/${propertyId}/reviews`,
    property: (id: string) => `/api/properties/${id}`
  }
};

// Helper function to get full API URL
export const getApiUrl = (endpoint: string) => {
  return `${API_CONFIG.baseUrl}${endpoint}`;
};