import { API_BASE_URL } from '../utils/constants';

export const healthCheckService = {
  async checkBackendStatus() {
    try {
      const response = await fetch(`${API_BASE_URL}/users/test`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  },
};