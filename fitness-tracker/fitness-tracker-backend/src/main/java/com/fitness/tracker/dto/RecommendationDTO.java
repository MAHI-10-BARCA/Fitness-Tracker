package com.fitness.tracker.dto;

public class RecommendationDTO {
    private Long id;
    private Long userId;
    private String type;
    private String title;
    private String description;
    private Double recommendedCalories;
    private String workoutPlan;
    private String mealSuggestions;
    private Double confidenceScore;
    private Boolean isApplied;

    // Constructors
    public RecommendationDTO() {}

    public RecommendationDTO(Long userId, String type, String title, String description) {
        this.userId = userId;
        this.type = type;
        this.title = title;
        this.description = description;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Double getRecommendedCalories() { return recommendedCalories; }
    public void setRecommendedCalories(Double recommendedCalories) { this.recommendedCalories = recommendedCalories; }

    public String getWorkoutPlan() { return workoutPlan; }
    public void setWorkoutPlan(String workoutPlan) { this.workoutPlan = workoutPlan; }

    public String getMealSuggestions() { return mealSuggestions; }
    public void setMealSuggestions(String mealSuggestions) { this.mealSuggestions = mealSuggestions; }

    public Double getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(Double confidenceScore) { this.confidenceScore = confidenceScore; }

    public Boolean getIsApplied() { return isApplied; }
    public void setIsApplied(Boolean isApplied) { this.isApplied = isApplied; }
}