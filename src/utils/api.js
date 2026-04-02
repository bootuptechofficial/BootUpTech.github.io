import axios from 'axios';
import { API_URL } from '../config';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Public API calls
export const fetchPosts = (params) => api.get('/posts', { params });
export const fetchFeaturedPosts = () => api.get('/posts/featured');
export const fetchPostBySlug = (slug) => api.get(`/posts/slug/${slug}`);
export const fetchCategories = () => api.get('/posts/categories');
export const fetchTags = () => api.get('/posts/tags');

export const fetchDownloads = (params) => api.get('/downloads', { params });
export const fetchDownloadBySlug = (slug) => api.get(`/downloads/slug/${slug}`);
export const fetchDownloadCategories = () => api.get('/downloads/categories');

export const fetchMenus = () => api.get('/menus');
export const fetchSettings = () => api.get('/settings/public');
export const fetchDonationInfo = () => api.get('/payments/donation-info');
export const fetchAdsByPlacement = (placement) => api.get(`/ads/placement/${placement}`);

export const trackPageView = (data) => api.post('/analytics/track', data).catch(() => {});

export default api;
