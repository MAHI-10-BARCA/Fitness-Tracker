package com.fitness.tracker.chatbot;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class ChatbotClient {

    @Value("${chatbot.service.url:http://localhost:5002/api/chat}")
    private String chatbotServiceUrl;

    private final RestTemplate restTemplate;

    public ChatbotClient() {
        this.restTemplate = new RestTemplate();
    }

    public String getChatResponse(Long userId, String userMessage) {
        try {
            Map<String, Object> request = new HashMap<>();
            request.put("userId", userId);
            request.put("message", userMessage);
            request.put("timestamp", System.currentTimeMillis());

            Map<String, Object> response = restTemplate.postForObject(
                chatbotServiceUrl + "/respond", 
                request, 
                Map.class
            );

            if (response != null && response.containsKey("response")) {
                return (String) response.get("response");
            }
            
            return getFallbackResponse(userMessage);
        } catch (Exception e) {
            return getFallbackResponse(userMessage);
        }
    }

    private String getFallbackResponse(String userMessage) {
        String lowerMessage = userMessage.toLowerCase();
        
        if (lowerMessage.contains("calorie") || lowerMessage.contains("eat")) {
            return "For weight management, aim for a balanced diet with appropriate calorie intake based on your goals.";
        } else if (lowerMessage.contains("workout") || lowerMessage.contains("exercise")) {
            return "I recommend a mix of cardio and strength training. Start with 30 minutes, 3 times per week.";
        } else if (lowerMessage.contains("weight") || lowerMessage.contains("lose")) {
            return "Consistent exercise and a calorie-controlled diet are key for weight management.";
        } else {
            return "I'm here to help with your fitness journey! Ask me about workouts, nutrition, or progress tracking.";
        }
    }
}