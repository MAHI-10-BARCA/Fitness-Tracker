import { API_BASE_URL } from '../utils/constants';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    console.log('🔍 API Request Details:');
    console.log('📍 URL:', url);
    console.log('📝 Endpoint:', endpoint);
    console.log('⚙️ Options:', options);

    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      // Add credentials for CORS
      credentials: 'include'
    };

    try {
      console.log('🔄 Making fetch request...');
      const response = await fetch(url, config);
      
      console.log('📨 Response Received:');
      console.log('✅ Status:', response.status, response.statusText);
      console.log('🔗 Headers:', Object.fromEntries(response.headers.entries()));
      
      if (!response.ok) {
        console.log('❌ Response not OK');
        const errorText = await response.text();
        console.log('📝 Error response body:', errorText);
        throw new Error(`HTTP ${response.status}: ${response.statusText} - ${errorText}`);
      }

      console.log('📖 Reading response as text...');
      const responseText = await response.text();
      console.log('📄 Raw response:', responseText);

      // Try to parse JSON
      let data;
      try {
        data = responseText ? JSON.parse(responseText) : {};
        console.log('📊 Parsed JSON data:', data);
      } catch (parseError) {
        console.log('⚠️ Could not parse JSON, using raw text');
        data = { message: responseText };
      }
      
      return data;
      
    } catch (error) {
      console.error('💥 FETCH ERROR DETAILS:');
      console.error('Name:', error.name);
      console.error('Message:', error.message);
      console.error('Stack:', error.stack);
      
      if (error.name === 'TypeError') {
        throw new Error(`Network error: Cannot connect to ${url}. Check if backend is running and CORS is configured.`);
      }
      throw error;
    }
  }

  async get(endpoint) {
    return this.request(endpoint);
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();