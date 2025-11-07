package com.fitness.tracker.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fitness.tracker.ai.AIRecommendationClient;
import com.fitness.tracker.dto.RecommendationDTO;
import com.fitness.tracker.entity.Recommendation;
import com.fitness.tracker.entity.User;
import com.fitness.tracker.repository.RecommendationRepository;
import com.fitness.tracker.repository.UserRepository;
import com.fitness.tracker.service.RecommendationService;

@Service
public class RecommendationServiceImpl implements RecommendationService {

    @Autowired
    private RecommendationRepository recommendationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AIRecommendationClient aiRecommendationClient;

    @Override
    public Recommendation createRecommendation(RecommendationDTO recommendationDTO) {
        User user = userRepository.findById(recommendationDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id: " + recommendationDTO.getUserId()));

        Recommendation recommendation = new Recommendation();
        recommendation.setUser(user);
        recommendation.setType(recommendationDTO.getType());
        recommendation.setTitle(recommendationDTO.getTitle());
        recommendation.setDescription(recommendationDTO.getDescription());
        recommendation.setRecommendedCalories(recommendationDTO.getRecommendedCalories());
        recommendation.setWorkoutPlan(recommendationDTO.getWorkoutPlan());
        recommendation.setMealSuggestions(recommendationDTO.getMealSuggestions());
        recommendation.setConfidenceScore(recommendationDTO.getConfidenceScore());
        recommendation.setIsApplied(recommendationDTO.getIsApplied() != null ? recommendationDTO.getIsApplied() : false);

        return recommendationRepository.save(recommendation);
    }

    @Override
    public List<Recommendation> getRecommendationsByUser(Long userId) {
        return recommendationRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Override
    public List<Recommendation> getRecommendationsByUserAndType(Long userId, String type) {
        return recommendationRepository.findByUserIdAndTypeOrderByCreatedAtDesc(userId, type);
    }

    @Override
    public Recommendation updateRecommendationApplied(Long id, Boolean isApplied) {
        Recommendation recommendation = recommendationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Recommendation not found with id: " + id));
        
        recommendation.setIsApplied(isApplied);
        return recommendationRepository.save(recommendation);
    }

    @Override
    public void generateAIRecommendations(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        
        // Call AI service to generate recommendations
        try {
            List<RecommendationDTO> aiRecommendations = aiRecommendationClient.getRecommendations(user);
            
            for (RecommendationDTO aiRec : aiRecommendations) {
                createRecommendation(aiRec);
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate AI recommendations: " + e.getMessage());
        }
    }
}