package com.fitness.tracker.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotNull;

public class ProgressDTO {
    private Long id;

    @NotNull(message = "User ID is required")
    private Long userId;

    private Double weight;
    private Double bmi;
    private Double bodyFatPercentage;
    private Integer steps;
    private Double caloriesBurned;
    private Double caloriesConsumed;
    private Integer workoutMinutes;

    @NotNull(message = "Record date is required")
    private LocalDate recordDate;

    // Constructors
    public ProgressDTO() {}

    public ProgressDTO(Long userId, Double weight, LocalDate recordDate) {
        this.userId = userId;
        this.weight = weight;
        this.recordDate = recordDate;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Double getWeight() { return weight; }
    public void setWeight(Double weight) { this.weight = weight; }

    public Double getBmi() { return bmi; }
    public void setBmi(Double bmi) { this.bmi = bmi; }

    public Double getBodyFatPercentage() { return bodyFatPercentage; }
    public void setBodyFatPercentage(Double bodyFatPercentage) { this.bodyFatPercentage = bodyFatPercentage; }

    public Integer getSteps() { return steps; }
    public void setSteps(Integer steps) { this.steps = steps; }

    public Double getCaloriesBurned() { return caloriesBurned; }
    public void setCaloriesBurned(Double caloriesBurned) { this.caloriesBurned = caloriesBurned; }

    public Double getCaloriesConsumed() { return caloriesConsumed; }
    public void setCaloriesConsumed(Double caloriesConsumed) { this.caloriesConsumed = caloriesConsumed; }

    public Integer getWorkoutMinutes() { return workoutMinutes; }
    public void setWorkoutMinutes(Integer workoutMinutes) { this.workoutMinutes = workoutMinutes; }

    public LocalDate getRecordDate() { return recordDate; }
    public void setRecordDate(LocalDate recordDate) { this.recordDate = recordDate; }
}