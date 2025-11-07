package com.fitness.tracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.fitness.tracker.entity.Recommendation;

@Repository
public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {
    List<Recommendation> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Recommendation> findByUserIdAndTypeOrderByCreatedAtDesc(Long userId, String type);
    List<Recommendation> findByUserIdAndIsAppliedFalseOrderByCreatedAtDesc(Long userId);
}