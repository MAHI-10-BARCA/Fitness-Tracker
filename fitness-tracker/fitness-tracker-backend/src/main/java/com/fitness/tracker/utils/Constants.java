package com.fitness.tracker.utils;

public class Constants {
    
    private Constants() {
        // Utility class - prevent instantiation
    }

    // User related constants
    public static final String DEFAULT_ACTIVITY_LEVEL = "MODERATE";
    public static final String DEFAULT_FITNESS_GOAL = "MAINTENANCE";
    
    // Workout types
    public static final String WORKOUT_TYPE_CARDIO = "CARDIO";
    public static final String WORKOUT_TYPE_STRENGTH = "STRENGTH";
    public static final String WORKOUT_TYPE_YOGA = "YOGA";
    public static final String WORKOUT_TYPE_FLEXIBILITY = "FLEXIBILITY";
    
    // Workout intensity levels
    public static final String INTENSITY_LOW = "LOW";
    public static final String INTENSITY_MEDIUM = "MEDIUM";
    public static final String INTENSITY_HIGH = "HIGH";
    
    // Meal types
    public static final String MEAL_TYPE_BREAKFAST = "BREAKFAST";
    public static final String MEAL_TYPE_LUNCH = "LUNCH";
    public static final String MEAL_TYPE_DINNER = "DINNER";
    public static final String MEAL_TYPE_SNACK = "SNACK";
    
    // Recommendation types
    public static final String RECOMMENDATION_TYPE_CALORIE = "CALORIE";
    public static final String RECOMMENDATION_TYPE_WORKOUT = "WORKOUT";
    public static final String RECOMMENDATION_TYPE_MEAL = "MEAL";
    public static final String RECOMMENDATION_TYPE_GENERAL = "GENERAL";
    
    // Gender options
    public static final String GENDER_MALE = "male";
    public static final String GENDER_FEMALE = "female";
    public static final String GENDER_OTHER = "other";
    
    // Fitness goals
    public static final String GOAL_WEIGHT_LOSS = "WEIGHT_LOSS";
    public static final String GOAL_MUSCLE_GAIN = "MUSCLE_GAIN";
    public static final String GOAL_MAINTENANCE = "MAINTENANCE";
    public static final String GOAL_ENDURANCE = "ENDURANCE";
    
    // Activity levels
    public static final String ACTIVITY_SEDENTARY = "SEDENTARY";
    public static final String ACTIVITY_LIGHT = "LIGHT";
    public static final String ACTIVITY_MODERATE = "MODERATE";
    public static final String ACTIVITY_ACTIVE = "ACTIVE";
    public static final String ACTIVITY_VERY_ACTIVE = "VERY_ACTIVE";
    
    // Error messages
    public static final String ERROR_USER_NOT_FOUND = "User not found";
    public static final String ERROR_WORKOUT_NOT_FOUND = "Workout not found";
    public static final String ERROR_MEAL_NOT_FOUND = "Meal not found";
    public static final String ERROR_PROGRESS_NOT_FOUND = "Progress record not found";
    public static final String ERROR_RECOMMENDATION_NOT_FOUND = "Recommendation not found";
    public static final String ERROR_EMAIL_EXISTS = "Email already exists";
    public static final String ERROR_INVALID_CREDENTIALS = "Invalid email or password";
    
    // Success messages
    public static final String SUCCESS_USER_CREATED = "User created successfully";
    public static final String SUCCESS_USER_UPDATED = "User updated successfully";
    public static final String SUCCESS_USER_DELETED = "User deleted successfully";
    public static final String SUCCESS_LOGIN = "Login successful";
    public static final String SUCCESS_WORKOUT_CREATED = "Workout created successfully";
    public static final String SUCCESS_MEAL_CREATED = "Meal created successfully";
    public static final String SUCCESS_PROGRESS_CREATED = "Progress record created successfully";
    public static final String SUCCESS_RECOMMENDATION_CREATED = "Recommendation created successfully";
}