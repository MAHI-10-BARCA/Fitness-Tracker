package com.fitness.tracker.ai;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import com.fitness.tracker.dto.RecommendationDTO;
import com.fitness.tracker.entity.User;

@Component
public class AIRecommendationClient {

    @Value("${ai.recommendation.service.url:http://localhost:5000/api/recommendations}")
    private String aiServiceUrl;

    private final RestTemplate restTemplate;

    public AIRecommendationClient() {
        this.restTemplate = new RestTemplate();
    }

    public List<RecommendationDTO> getRecommendations(User user) {
        try {
            // Prepare user data for AI service
            UserData userData = new UserData(user);
            
            // Call AI service
            AIRecommendationResponse response = restTemplate.postForObject(
                aiServiceUrl + "/generate", 
                userData, 
                AIRecommendationResponse.class
            );

            if (response != null && response.getRecommendations() != null) {
                return response.getRecommendations();
            }
            
            return getFallbackRecommendations(user);
        } catch (Exception e) {
            // Fallback to basic recommendations if AI service is unavailable
            return getFallbackRecommendations(user);
        }
    }

    private List<RecommendationDTO> getFallbackRecommendations(User user) {
        RecommendationDTO calorieRec = new RecommendationDTO();
        calorieRec.setUserId(user.getId());
        calorieRec.setType("CALORIE");
        calorieRec.setTitle("Daily Calorie Target");
        calorieRec.setDescription("Based on your profile, aim for " + calculateBasicCalories(user) + " calories per day.");
        calorieRec.setRecommendedCalories(calculateBasicCalories(user));
        calorieRec.setConfidenceScore(0.7);

        RecommendationDTO workoutRec = new RecommendationDTO();
        workoutRec.setUserId(user.getId());
        workoutRec.setType("WORKOUT");
        workoutRec.setTitle("Weekly Workout Plan");
        workoutRec.setDescription("Try 30 minutes of cardio 3 times per week and strength training 2 times per week.");
        workoutRec.setConfidenceScore(0.6);

        return Arrays.asList(calorieRec, workoutRec);
    }

    private Double calculateBasicCalories(User user) {
        // Basic Harris-Benedict equation for calorie calculation
        double bmr;
        if ("male".equalsIgnoreCase(user.getGender())) {
            bmr = 88.362 + (13.397 * user.getWeight()) + (4.799 * user.getHeight()) - (5.677 * user.getAge());
        } else {
            bmr = 447.593 + (9.247 * user.getWeight()) + (3.098 * user.getHeight()) - (4.330 * user.getAge());
        }

        // Apply activity multiplier
        double activityMultiplier = switch (user.getActivityLevel()) {
            case "SEDENTARY" -> 1.2;
            case "LIGHT" -> 1.375;
            case "MODERATE" -> 1.55;
            case "ACTIVE" -> 1.725;
            default -> 1.2;
        };

        // Apply goal adjustment
        double goalAdjustment = switch (user.getFitnessGoal()) {
            case "WEIGHT_LOSS" -> -500;
            case "MUSCLE_GAIN" -> 300;
            default -> 0;
        };

        return bmr * activityMultiplier + goalAdjustment;
    }

    // Inner classes for AI service communication
    private static class UserData {
        private Long userId;
        private Integer age;
        private String gender;
        private Double weight;
        private Double height;
        private String fitnessGoal;
        private String activityLevel;

        public UserData(User user) {
            this.userId = user.getId();
            this.age = user.getAge();
            this.gender = user.getGender();
            this.weight = user.getWeight();
            this.height = user.getHeight();
            this.fitnessGoal = user.getFitnessGoal();
            this.activityLevel = user.getActivityLevel();
        }

        // Getters and setters
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        public Integer getAge() { return age; }
        public void setAge(Integer age) { this.age = age; }
        public String getGender() { return gender; }
        public void setGender(String gender) { this.gender = gender; }
        public Double getWeight() { return weight; }
        public void setWeight(Double weight) { this.weight = weight; }
        public Double getHeight() { return height; }
        public void setHeight(Double height) { this.height = height; }
        public String getFitnessGoal() { return fitnessGoal; }
        public void setFitnessGoal(String fitnessGoal) { this.fitnessGoal = fitnessGoal; }
        public String getActivityLevel() { return activityLevel; }
        public void setActivityLevel(String activityLevel) { this.activityLevel = activityLevel; }
    }

    private static class AIRecommendationResponse {
        private List<RecommendationDTO> recommendations;

        public List<RecommendationDTO> getRecommendations() { return recommendations; }
        public void setRecommendations(List<RecommendationDTO> recommendations) { this.recommendations = recommendations; }
    }
}