package com.fitness.tracker.controller;

import com.fitness.tracker.chatbot.ChatbotClient;
import com.fitness.tracker.model.ApiResponse;
import com.fitness.tracker.utils.ResponseHandler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/chatbot")
@CrossOrigin(origins = "*")
public class ChatbotController {

    @Autowired
    private ChatbotClient chatbotClient;

    @PostMapping("/chat")
    public ResponseEntity<ApiResponse<Map<String, String>>> chatWithBot(
            @RequestBody ChatRequest chatRequest) {
        try {
            String response = chatbotClient.getChatResponse(chatRequest.getUserId(), chatRequest.getMessage());
            
            Map<String, String> responseData = new HashMap<>();
            responseData.put("response", response);
            responseData.put("userId", chatRequest.getUserId().toString());
            responseData.put("timestamp", String.valueOf(System.currentTimeMillis()));

            return ResponseHandler.success("Chat response generated successfully", responseData);
        } catch (Exception e) {
            return ResponseHandler.error("Failed to get chatbot response: " + e.getMessage());
        }
    }

    @GetMapping("/welcome")
    public ResponseEntity<ApiResponse<Map<String, String>>> getWelcomeMessage(@RequestParam Long userId) {
        try {
            String welcomeMessage = "Hello! I'm your fitness assistant. I can help you with workout plans, nutrition advice, progress tracking, and answer any fitness-related questions. How can I assist you today?";
            
            Map<String, String> responseData = new HashMap<>();
            responseData.put("response", welcomeMessage);
            responseData.put("userId", userId.toString());
            responseData.put("timestamp", String.valueOf(System.currentTimeMillis()));

            return ResponseHandler.success("Welcome message generated successfully", responseData);
        } catch (Exception e) {
            return ResponseHandler.error("Failed to generate welcome message: " + e.getMessage());
        }
    }

    // Inner class for chat request
    public static class ChatRequest {
        private Long userId;
        private String message;

        // Getters and setters
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }
}