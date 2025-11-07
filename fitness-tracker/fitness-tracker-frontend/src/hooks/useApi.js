import { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { API_ENDPOINTS } from '../utils/constants';

// Workout hooks
export const useWorkouts = (userId) => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) { // Only fetch if userId exists
      fetchWorkouts();
    } else {
      setLoading(false); // If no userId, stop loading
    }
  }, [userId]);

  const fetchWorkouts = async () => {
    try {
      setLoading(true);
      console.log('🔄 Fetching workouts for user:', userId);
      const response = await apiService.get(`${API_ENDPOINTS.WORKOUTS.USER}/${userId}`);
      console.log('✅ Workouts response:', response);
      setWorkouts(response.data || []);
    } catch (err) {
      console.error('❌ Workouts fetch error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addWorkout = async (workoutData) => {
    try {
      const response = await apiService.post(API_ENDPOINTS.WORKOUTS.BASE, workoutData);
      setWorkouts(prev => [...prev, response.data]);
      return response;
    } catch (err) {
      throw err;
    }
  };

  const updateWorkout = async (id, workoutData) => {
    try {
      const response = await apiService.put(`${API_ENDPOINTS.WORKOUTS.BASE}/${id}`, workoutData);
      setWorkouts(prev => prev.map(w => w.id === id ? response.data : w));
      return response;
    } catch (err) {
      throw err;
    }
  };

  const deleteWorkout = async (id) => {
    try {
      await apiService.delete(`${API_ENDPOINTS.WORKOUTS.BASE}/${id}`);
      setWorkouts(prev => prev.filter(w => w.id !== id));
    } catch (err) {
      throw err;
    }
  };

  return {
    workouts,
    loading,
    error,
    addWorkout,
    updateWorkout,
    deleteWorkout,
    refetch: fetchWorkouts
  };
};

// Meal hooks
export const useMeals = (userId) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) { // Only fetch if userId exists
      fetchMeals();
    } else {
      setLoading(false);
    }
  }, [userId]);

  const fetchMeals = async () => {
    try {
      setLoading(true);
      console.log('🔄 Fetching meals for user:', userId);
      const response = await apiService.get(`${API_ENDPOINTS.MEALS.USER}/${userId}`);
      console.log('✅ Meals response:', response);
      setMeals(response.data || []);
    } catch (err) {
      console.error('❌ Meals fetch error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addMeal = async (mealData) => {
    try {
      const response = await apiService.post(API_ENDPOINTS.MEALS.BASE, mealData);
      setMeals(prev => [...prev, response.data]);
      return response;
    } catch (err) {
      throw err;
    }
  };

  const updateMeal = async (id, mealData) => {
    try {
      const response = await apiService.put(`${API_ENDPOINTS.MEALS.BASE}/${id}`, mealData);
      setMeals(prev => prev.map(m => m.id === id ? response.data : m));
      return response;
    } catch (err) {
      throw err;
    }
  };

  const deleteMeal = async (id) => {
    try {
      await apiService.delete(`${API_ENDPOINTS.MEALS.BASE}/${id}`);
      setMeals(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      throw err;
    }
  };

  return {
    meals,
    loading,
    error,
    addMeal,
    updateMeal,
    deleteMeal,
    refetch: fetchMeals
  };
};

// Progress hooks
export const useProgress = (userId) => {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) { // Only fetch if userId exists
      fetchProgress();
    } else {
      setLoading(false);
    }
  }, [userId]);

  const fetchProgress = async () => {
    try {
      setLoading(true);
      console.log('🔄 Fetching progress for user:', userId);
      const response = await apiService.get(`${API_ENDPOINTS.PROGRESS.USER}/${userId}`);
      console.log('✅ Progress response:', response);
      setProgress(response.data || []);
    } catch (err) {
      console.error('❌ Progress fetch error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addProgress = async (progressData) => {
    try {
      const response = await apiService.post(API_ENDPOINTS.PROGRESS.BASE, progressData);
      setProgress(prev => [...prev, response.data]);
      return response;
    } catch (err) {
      throw err;
    }
  };

  return {
    progress,
    loading,
    error,
    addProgress,
    refetch: fetchProgress
  };
};

// Recommendations hooks
export const useRecommendations = (userId) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) { // Only fetch if userId exists
      fetchRecommendations();
    } else {
      setLoading(false);
    }
  }, [userId]);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      console.log('🔄 Fetching recommendations for user:', userId);
      const response = await apiService.get(`${API_ENDPOINTS.RECOMMENDATIONS.USER}/${userId}`);
      console.log('✅ Recommendations response:', response);
      setRecommendations(response.data || []);
    } catch (err) {
      console.error('❌ Recommendations fetch error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const generateAIRecommendations = async () => {
    try {
      const response = await apiService.post(
        `${API_ENDPOINTS.RECOMMENDATIONS.USER}/${userId}${API_ENDPOINTS.RECOMMENDATIONS.GENERATE_AI}`
      );
      setRecommendations(response.data || []);
      return response;
    } catch (err) {
      throw err;
    }
  };

  return {
    recommendations,
    loading,
    error,
    generateAIRecommendations,
    refetch: fetchRecommendations
  };
};