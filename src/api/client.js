import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const publicApi = axios.create({ baseURL: API_URL });

// sends the login cookie with each request
export const secureApi = axios.create({ baseURL: API_URL, withCredentials: true });
