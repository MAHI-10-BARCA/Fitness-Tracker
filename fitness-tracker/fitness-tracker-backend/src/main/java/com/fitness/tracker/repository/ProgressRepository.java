package com.fitness.tracker.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.fitness.tracker.entity.Progress;

@Repository
public interface ProgressRepository extends JpaRepository<Progress, Long> {
    List<Progress> findByUserIdOrderByRecordDateDesc(Long userId);
    Optional<Progress> findByUserIdAndRecordDate(Long userId, LocalDate recordDate);
    
    @Query("SELECT p FROM Progress p WHERE p.user.id = :userId AND p.recordDate BETWEEN :startDate AND :endDate ORDER BY p.recordDate")
    List<Progress> findByUserIdAndRecordDateBetween(@Param("userId") Long userId, 
                                                   @Param("startDate") LocalDate startDate, 
                                                   @Param("endDate") LocalDate endDate);
    
    @Query(value = "SELECT * FROM progress WHERE user_id = :userId ORDER BY record_date DESC LIMIT 1", nativeQuery = true)
    Optional<Progress> findLatestByUserId(@Param("userId") Long userId);
}