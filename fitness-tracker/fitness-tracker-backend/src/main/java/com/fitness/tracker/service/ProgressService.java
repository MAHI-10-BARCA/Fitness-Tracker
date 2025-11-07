package com.fitness.tracker.service;

import java.time.LocalDate;
import java.util.List;

import com.fitness.tracker.dto.ProgressDTO;
import com.fitness.tracker.entity.Progress;

public interface ProgressService {
    Progress createProgress(ProgressDTO progressDTO);
    Progress getProgressById(Long id);
    List<Progress> getProgressByUser(Long userId);
    Progress getLatestProgressByUser(Long userId);
    Progress updateProgress(Long id, ProgressDTO progressDTO);
    void deleteProgress(Long id);
    Progress getOrCreateDailyProgress(Long userId, LocalDate date);
    Double calculateBMI(Double weight, Double height);
}