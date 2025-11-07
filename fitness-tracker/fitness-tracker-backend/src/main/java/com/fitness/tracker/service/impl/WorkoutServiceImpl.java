package com.fitness.tracker.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fitness.tracker.dto.WorkoutDTO;
import com.fitness.tracker.entity.User;
import com.fitness.tracker.entity.Workout;
import com.fitness.tracker.repository.UserRepository;
import com.fitness.tracker.repository.WorkoutRepository;
import com.fitness.tracker.service.WorkoutService;

@Service
public class WorkoutServiceImpl implements WorkoutService {

    @Autowired
    private WorkoutRepository workoutRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public Workout createWorkout(WorkoutDTO workoutDTO) {
        User user = userRepository.findById(workoutDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id: " + workoutDTO.getUserId()));

        Workout workout = new Workout();
        workout.setUser(user);
        workout.setType(workoutDTO.getType());
        workout.setName(workoutDTO.getName());
        workout.setDuration(workoutDTO.getDuration());
        workout.setCaloriesBurned(workoutDTO.getCaloriesBurned());
        workout.setIntensity(workoutDTO.getIntensity());
        workout.setDescription(workoutDTO.getDescription());
        
        if (workoutDTO.getWorkoutDate() != null) {
            workout.setWorkoutDate(workoutDTO.getWorkoutDate());
        }

        return workoutRepository.save(workout);
    }

    @Override
    public Workout getWorkoutById(Long id) {
        return workoutRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workout not found with id: " + id));
    }

    @Override
    public List<Workout> getWorkoutsByUser(Long userId) {
        return workoutRepository.findByUserId(userId);
    }

    @Override
    public List<Workout> getWorkoutsByUserAndDateRange(Long userId, LocalDate startDate, LocalDate endDate) {
        return workoutRepository.findByUserIdAndWorkoutDateBetween(userId, startDate, endDate);
    }

    @Override
    public Workout updateWorkout(Long id, WorkoutDTO workoutDTO) {
        Workout workout = getWorkoutById(id);
        
        if (workoutDTO.getType() != null) workout.setType(workoutDTO.getType());
        if (workoutDTO.getName() != null) workout.setName(workoutDTO.getName());
        if (workoutDTO.getDuration() != null) workout.setDuration(workoutDTO.getDuration());
        if (workoutDTO.getCaloriesBurned() != null) workout.setCaloriesBurned(workoutDTO.getCaloriesBurned());
        if (workoutDTO.getIntensity() != null) workout.setIntensity(workoutDTO.getIntensity());
        if (workoutDTO.getDescription() != null) workout.setDescription(workoutDTO.getDescription());
        if (workoutDTO.getWorkoutDate() != null) workout.setWorkoutDate(workoutDTO.getWorkoutDate());

        return workoutRepository.save(workout);
    }

    @Override
    public void deleteWorkout(Long id) {
        Workout workout = getWorkoutById(id);
        workoutRepository.delete(workout);
    }

    @Override
    public Double getTotalCaloriesBurned(Long userId, LocalDate date) {
        Double total = workoutRepository.findTotalCaloriesBurnedByUserAndDate(userId, date);
        return total != null ? total : 0.0;
    }

    @Override
    public Integer getTotalWorkoutMinutes(Long userId, LocalDate date) {
        Integer total = workoutRepository.findTotalWorkoutMinutesByUserAndDate(userId, date);
        return total != null ? total : 0;
    }
}