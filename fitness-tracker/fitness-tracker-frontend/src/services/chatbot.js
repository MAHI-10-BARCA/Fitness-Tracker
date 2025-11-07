import { apiService } from './api';
import { API_ENDPOINTS } from '../utils/constants';

export const chatbotService = {
  async sendMessage(userId, message) {
    return apiService.post(API_ENDPOINTS.CHATBOT.CHAT, {
      userId,
      message
    });
  }
};