import { 
  FITNESS_GOALS, 
  ACTIVITY_LEVELS, 
  WORKOUT_TYPES, 
  MEAL_TYPES, 
  INTENSITY_LEVELS 
} from './constants';

// Format date to YYYY-MM-DD
export const formatDate = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
};

// Get display name for enums
export const getDisplayName = (value, type) => {
  const maps = {
    fitnessGoal: FITNESS_GOALS,
    activityLevel: ACTIVITY_LEVELS,
    workoutType: WORKOUT_TYPES,
    mealType: MEAL_TYPES,
    intensity: INTENSITY_LEVELS,
  };

  const map = maps[type];
  if (!map) return value;

  // Convert snake_case to Title Case
  return value
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

// Calculate daily calorie target
export const calculateCalorieTarget = (user) => {
  if (!user) return 2000;

  const { weight, height, age, gender, activityLevel, fitnessGoal } = user;
  
  // Basic BMR calculation (Mifflin-St Jeor Equation)
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Activity multiplier
  const activityMultipliers = {
    SEDENTARY: 1.2,
    LIGHT: 1.375,
    MODERATE: 1.55,
    ACTIVE: 1.725,
  };

  let maintenanceCalories = bmr * (activityMultipliers[activityLevel] || 1.2);

  // Adjust based on fitness goal
  const goalAdjustments = {
    WEIGHT_LOSS: -500,
    MUSCLE_GAIN: 300,
    MAINTENANCE: 0,
  };

  return Math.round(maintenanceCalories + (goalAdjustments[fitnessGoal] || 0));
};

// Calculate total macros for the day
export const calculateDailyMacros = (calories, goal = 'MAINTENANCE') => {
  let proteinRatio, carbRatio, fatRatio;

  switch (goal) {
    case 'WEIGHT_LOSS':
      proteinRatio = 0.4;  // 40% protein
      carbRatio = 0.3;     // 30% carbs
      fatRatio = 0.3;      // 30% fat
      break;
    case 'MUSCLE_GAIN':
      proteinRatio = 0.35; // 35% protein
      carbRatio = 0.45;    // 45% carbs
      fatRatio = 0.2;      // 20% fat
      break;
    default: // MAINTENANCE
      proteinRatio = 0.3;  // 30% protein
      carbRatio = 0.4;     // 40% carbs
      fatRatio = 0.3;      // 30% fat
  }

  return {
    protein: Math.round((calories * proteinRatio) / 4), // 4 calories per gram
    carbs: Math.round((calories * carbRatio) / 4),
    fat: Math.round((calories * fatRatio) / 9), // 9 calories per gram
  };
};

// Format number with commas
export const formatNumber = (num) => {
  return num?.toLocaleString() || '0';
};

// Calculate progress percentage
export const calculateProgress = (current, target) => {
  if (!target || target === 0) return 0;
  return Math.min(Math.round((current / target) * 100), 100);
};

// Get color based on percentage
export const getProgressColor = (percentage) => {
  if (percentage >= 90) return '#48bb78'; // green
  if (percentage >= 70) return '#ed8936'; // orange
  return '#e53e3e'; // red
};

// Filter data by date range
export const filterByDateRange = (data, days = 7) => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return data.filter(item => {
    const itemDate = new Date(item.recordDate || item.date || item.createdAt);
    return itemDate >= cutoffDate;
  });
};

// Calculate totals for workouts and meals
export const calculateTotals = (data) => {
  return data.reduce((totals, item) => {
    return {
      calories: (totals.calories || 0) + (item.calories || item.caloriesBurned || 0),
      protein: (totals.protein || 0) + (item.protein || 0),
      carbs: (totals.carbs || 0) + (item.carbs || 0),
      fat: (totals.fat || 0) + (item.fat || 0),
      duration: (totals.duration || 0) + (item.duration || 0),
    };
  }, {});
};