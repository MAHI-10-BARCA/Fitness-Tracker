package com.fitness.tracker.controller;

import com.fitness.tracker.dto.RecommendationDTO;
import com.fitness.tracker.entity.Recommendation;
import com.fitness.tracker.model.ApiResponse;
import com.fitness.tracker.service.RecommendationService;
import com.fitness.tracker.utils.ResponseHandler;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "*")
public class RecommendationController {

    @Autowired
    private RecommendationService recommendationService;

    @PostMapping
    public ResponseEntity<ApiResponse<Recommendation>> createRecommendation(@Valid @RequestBody RecommendationDTO recommendationDTO) {
        try {
            Recommendation recommendation = recommendationService.createRecommendation(recommendationDTO);
            return ResponseHandler.success("Recommendation created successfully", recommendation);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Recommendation>>> getRecommendationsByUser(@PathVariable Long userId) {
        try {
            List<Recommendation> recommendations = recommendationService.getRecommendationsByUser(userId);
            return ResponseHandler.success("Recommendations retrieved successfully", recommendations);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}/type/{type}")
    public ResponseEntity<ApiResponse<List<Recommendation>>> getRecommendationsByUserAndType(
            @PathVariable Long userId, @PathVariable String type) {
        try {
            List<Recommendation> recommendations = recommendationService.getRecommendationsByUserAndType(userId, type);
            return ResponseHandler.success("Recommendations retrieved successfully", recommendations);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @PostMapping("/user/{userId}/generate-ai")
    public ResponseEntity<ApiResponse<Void>> generateAIRecommendations(@PathVariable Long userId) {
        try {
            recommendationService.generateAIRecommendations(userId);
            return ResponseHandler.success("AI recommendations generated successfully", null);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @PutMapping("/{id}/apply")
    public ResponseEntity<ApiResponse<Recommendation>> markRecommendationApplied(
            @PathVariable Long id, @RequestParam Boolean applied) {
        try {
            Recommendation recommendation = recommendationService.updateRecommendationApplied(id, applied);
            return ResponseHandler.success("Recommendation updated successfully", recommendation);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }
}