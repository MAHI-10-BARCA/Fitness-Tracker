package com.fitness.tracker.ai;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import com.fitness.tracker.entity.Progress;
import com.fitness.tracker.entity.User;

@Component
public class ProgressPredictionClient {

    @Value("${ai.prediction.service.url:http://localhost:5001/api/predict}")
    private String predictionServiceUrl;

    private final RestTemplate restTemplate;

    public ProgressPredictionClient() {
        this.restTemplate = new RestTemplate();
    }

    public Map<String, Object> predictFutureProgress(User user, List<Progress> pastProgress) {
        try {
            PredictionRequest request = new PredictionRequest(user, pastProgress);
            
            PredictionResponse response = restTemplate.postForObject(
                predictionServiceUrl + "/progress", 
                request, 
                PredictionResponse.class
            );

            if (response != null) {
                return response.getPredictions();
            }
            
            return getFallbackPredictions(user);
        } catch (Exception e) {
            return getFallbackPredictions(user);
        }
    }

    private Map<String, Object> getFallbackPredictions(User user) {
        Map<String, Object> predictions = new HashMap<>();
        predictions.put("predictedWeight", user.getWeight());
        predictions.put("predictedBMI", 25.0);
        predictions.put("confidence", 0.5);
        predictions.put("message", "Basic prediction based on current data");
        return predictions;
    }

    private static class PredictionRequest {
        private User user;
        private List<Progress> progressHistory;

        public PredictionRequest(User user, List<Progress> progressHistory) {
            this.user = user;
            this.progressHistory = progressHistory;
        }

        public User getUser() { return user; }
        public void setUser(User user) { this.user = user; }
        public List<Progress> getProgressHistory() { return progressHistory; }
        public void setProgressHistory(List<Progress> progressHistory) { this.progressHistory = progressHistory; }
    }

    private static class PredictionResponse {
        private Map<String, Object> predictions;

        public Map<String, Object> getPredictions() { return predictions; }
        public void setPredictions(Map<String, Object> predictions) { this.predictions = predictions; }
    }
}