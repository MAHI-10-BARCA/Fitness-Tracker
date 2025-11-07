package com.fitness.tracker.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fitness.tracker.dto.MealDTO;
import com.fitness.tracker.entity.Meal;
import com.fitness.tracker.entity.User;
import com.fitness.tracker.repository.MealRepository;
import com.fitness.tracker.repository.UserRepository;
import com.fitness.tracker.service.MealService;

@Service
public class MealServiceImpl implements MealService {

    @Autowired
    private MealRepository mealRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public Meal createMeal(MealDTO mealDTO) {
        User user = userRepository.findById(mealDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id: " + mealDTO.getUserId()));

        Meal meal = new Meal();
        meal.setUser(user);
        meal.setName(mealDTO.getName());
        meal.setCalories(mealDTO.getCalories());
        meal.setProtein(mealDTO.getProtein());
        meal.setCarbs(mealDTO.getCarbs());
        meal.setFat(mealDTO.getFat());
        meal.setMealType(mealDTO.getMealType());
        
        if (mealDTO.getMealDate() != null) {
            meal.setMealDate(mealDTO.getMealDate());
        }

        return mealRepository.save(meal);
    }

    @Override
    public Meal getMealById(Long id) {
        return mealRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Meal not found with id: " + id));
    }

    @Override
    public List<Meal> getMealsByUser(Long userId) {
        return mealRepository.findByUserId(userId);
    }

    @Override
    public List<Meal> getMealsByUserAndDateRange(Long userId, LocalDate startDate, LocalDate endDate) {
        return mealRepository.findByUserIdAndMealDateBetween(userId, startDate, endDate);
    }

    @Override
    public Meal updateMeal(Long id, MealDTO mealDTO) {
        Meal meal = getMealById(id);
        
        if (mealDTO.getName() != null) meal.setName(mealDTO.getName());
        if (mealDTO.getCalories() != null) meal.setCalories(mealDTO.getCalories());
        if (mealDTO.getProtein() != null) meal.setProtein(mealDTO.getProtein());
        if (mealDTO.getCarbs() != null) meal.setCarbs(mealDTO.getCarbs());
        if (mealDTO.getFat() != null) meal.setFat(mealDTO.getFat());
        if (mealDTO.getMealType() != null) meal.setMealType(mealDTO.getMealType());
        if (mealDTO.getMealDate() != null) meal.setMealDate(mealDTO.getMealDate());

        return mealRepository.save(meal);
    }

    @Override
    public void deleteMeal(Long id) {
        Meal meal = getMealById(id);
        mealRepository.delete(meal);
    }

    @Override
    public Double getTotalCaloriesConsumed(Long userId, LocalDate date) {
        Double total = mealRepository.findTotalCaloriesConsumedByUserAndDate(userId, date);
        return total != null ? total : 0.0;
    }
}