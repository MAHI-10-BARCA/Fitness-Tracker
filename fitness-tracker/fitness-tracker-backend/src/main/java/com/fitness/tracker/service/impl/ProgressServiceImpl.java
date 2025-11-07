package com.fitness.tracker.service.impl;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fitness.tracker.dto.ProgressDTO;
import com.fitness.tracker.entity.Progress;
import com.fitness.tracker.entity.User;
import com.fitness.tracker.repository.ProgressRepository;
import com.fitness.tracker.repository.UserRepository;
import com.fitness.tracker.service.MealService;
import com.fitness.tracker.service.ProgressService;
import com.fitness.tracker.service.WorkoutService;

@Service
public class ProgressServiceImpl implements ProgressService {

    @Autowired
    private ProgressRepository progressRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private WorkoutService workoutService;

    @Autowired
    private MealService mealService;

    @Override
    public Progress createProgress(ProgressDTO progressDTO) {
        User user = userRepository.findById(progressDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id: " + progressDTO.getUserId()));

        // Check if progress already exists for this date
        Optional<Progress> existingProgress = progressRepository.findByUserIdAndRecordDate(
            progressDTO.getUserId(), progressDTO.getRecordDate());
        
        if (existingProgress.isPresent()) {
            throw new RuntimeException("Progress record already exists for this date");
        }

        Progress progress = new Progress();
        progress.setUser(user);
        progress.setWeight(progressDTO.getWeight());
        progress.setRecordDate(progressDTO.getRecordDate());
        
        // Calculate BMI if weight and user height are available
        if (progressDTO.getWeight() != null && user.getHeight() != null) {
            progress.setBmi(calculateBMI(progressDTO.getWeight(), user.getHeight()));
        }
        
        progress.setBodyFatPercentage(progressDTO.getBodyFatPercentage());
        progress.setSteps(progressDTO.getSteps());
        
        // Calculate daily totals
        LocalDate date = progressDTO.getRecordDate();
        progress.setCaloriesBurned(workoutService.getTotalCaloriesBurned(progressDTO.getUserId(), date));
        progress.setCaloriesConsumed(mealService.getTotalCaloriesConsumed(progressDTO.getUserId(), date));
        progress.setWorkoutMinutes(workoutService.getTotalWorkoutMinutes(progressDTO.getUserId(), date));

        return progressRepository.save(progress);
    }

    @Override
    public Progress getProgressById(Long id) {
        return progressRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Progress not found with id: " + id));
    }

    @Override
    public List<Progress> getProgressByUser(Long userId) {
        return progressRepository.findByUserIdOrderByRecordDateDesc(userId);
    }

    @Override
    public Progress getLatestProgressByUser(Long userId) {
        return progressRepository.findLatestByUserId(userId)
                .orElseThrow(() -> new RuntimeException("No progress records found for user id: " + userId));
    }

    @Override
    public Progress updateProgress(Long id, ProgressDTO progressDTO) {
        Progress progress = getProgressById(id);
        
        if (progressDTO.getWeight() != null) {
            progress.setWeight(progressDTO.getWeight());
            if (progress.getUser().getHeight() != null) {
                progress.setBmi(calculateBMI(progressDTO.getWeight(), progress.getUser().getHeight()));
            }
        }
        if (progressDTO.getBodyFatPercentage() != null) progress.setBodyFatPercentage(progressDTO.getBodyFatPercentage());
        if (progressDTO.getSteps() != null) progress.setSteps(progressDTO.getSteps());
        if (progressDTO.getRecordDate() != null) progress.setRecordDate(progressDTO.getRecordDate());

        return progressRepository.save(progress);
    }

    @Override
    public void deleteProgress(Long id) {
        Progress progress = getProgressById(id);
        progressRepository.delete(progress);
    }

    @Override
    public Progress getOrCreateDailyProgress(Long userId, LocalDate date) {
        return progressRepository.findByUserIdAndRecordDate(userId, date)
                .orElseGet(() -> {
                    ProgressDTO progressDTO = new ProgressDTO(userId, null, date);
                    return createProgress(progressDTO);
                });
    }

    @Override
    public Double calculateBMI(Double weight, Double height) {
        if (weight == null || height == null) return null;
        // Convert height from cm to meters
        double heightInMeters = height / 100;
        return weight / (heightInMeters * heightInMeters);
    }
}