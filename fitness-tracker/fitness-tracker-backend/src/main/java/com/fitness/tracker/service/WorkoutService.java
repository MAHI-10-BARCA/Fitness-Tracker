package com.fitness.tracker.service;

import java.time.LocalDate;
import java.util.List;

import com.fitness.tracker.dto.WorkoutDTO;
import com.fitness.tracker.entity.Workout;

public interface WorkoutService {
    Workout createWorkout(WorkoutDTO workoutDTO);
    Workout getWorkoutById(Long id);
    List<Workout> getWorkoutsByUser(Long userId);
    List<Workout> getWorkoutsByUserAndDateRange(Long userId, LocalDate startDate, LocalDate endDate);
    Workout updateWorkout(Long id, WorkoutDTO workoutDTO);
    void deleteWorkout(Long id);
    Double getTotalCaloriesBurned(Long userId, LocalDate date);
    Integer getTotalWorkoutMinutes(Long userId, LocalDate date);
}