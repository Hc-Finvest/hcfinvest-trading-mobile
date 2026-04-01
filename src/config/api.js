// API Configuration - ProfitVision FX
// Uses environment variables from .env file

export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.profitvisionfx.com/api';
export const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL || 'https://api.profitvisionfx.com';
