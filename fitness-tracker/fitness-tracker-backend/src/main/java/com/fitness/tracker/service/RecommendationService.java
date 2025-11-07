package com.fitness.tracker.service;

import java.util.List;

import com.fitness.tracker.dto.RecommendationDTO;
import com.fitness.tracker.entity.Recommendation;

public interface RecommendationService {
    Recommendation createRecommendation(RecommendationDTO recommendationDTO);
    List<Recommendation> getRecommendationsByUser(Long userId);
    List<Recommendation> getRecommendationsByUserAndType(Long userId, String type);
    Recommendation updateRecommendationApplied(Long id, Boolean isApplied);
    void generateAIRecommendations(Long userId);
}