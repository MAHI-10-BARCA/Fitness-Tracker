import { apiService } from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const authService = {
  async register(userData) {
    console.log('👤 Registration attempt with data:', userData);
    
    try {
      const response = await apiService.post(API_ENDPOINTS.AUTH.REGISTER, userData);
      console.log('🎉 Registration response:', response);
      
      // Your backend might return data in different formats
      if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
        return response;
      } else if (response.id) {
        // If response is the user object directly
        localStorage.setItem('user', JSON.stringify(response));
        return { data: response };
      } else {
        throw new Error('Unexpected response format from server');
      }
    } catch (error) {
      console.error('❌ Registration failed:', error);
      throw error;
    }
  },

  async login(credentials) {
    console.log('🔐 Login attempt with:', credentials);
    
    try {
      const response = await apiService.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
      console.log('🔑 Login response:', response);
      
      if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
        return response;
      } else if (response.id) {
        localStorage.setItem('user', JSON.stringify(response));
        return { data: response };
      } else {
        throw new Error('Unexpected response format from server');
      }
    } catch (error) {
      console.error('❌ Login failed:', error);
      throw error;
    }
  },

  logout() {
    localStorage.removeItem('user');
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated() {
    return !!this.getCurrentUser();
  }
};