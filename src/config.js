// API Configuration - ProfitVision FX
// Uses environment variables from .env file

export const API_BASE_URL = process.env.EXPO_PUBLIC_SOCKET_URL || 'https://api.profitvisionfx.com';
export const API_URL = process.env.EXPO_PUBLIC_API_URL || `${API_BASE_URL}/api`;
export const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL || 'https://api.profitvisionfx.com';
