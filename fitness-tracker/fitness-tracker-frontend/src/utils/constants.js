// API Configuration
export const API_BASE_URL = 'http://localhost:8080/api';

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/users/register',
    LOGIN: '/users/login',
  },
  WORKOUTS: {
    BASE: '/workouts',
    USER: '/workouts/user',
  },
  MEALS: {
    BASE: '/meals',
    USER: '/meals/user',
  },
  PROGRESS: {
    BASE: '/progress',
    USER: '/progress/user',
  },
  RECOMMENDATIONS: {
    BASE: '/recommendations',
    USER: '/recommendations/user',
    GENERATE_AI: '/generate-ai',
  },
  CHATBOT: {
    CHAT: '/chatbot/chat',
  },
};

// Enums for consistent data
export const FITNESS_GOALS = {
  WEIGHT_LOSS: 'WEIGHT_LOSS',
  MUSCLE_GAIN: 'MUSCLE_GAIN',
  MAINTENANCE: 'MAINTENANCE',
};

export const ACTIVITY_LEVELS = {
  SEDENTARY: 'SEDENTARY',
  LIGHT: 'LIGHT',
  MODERATE: 'MODERATE',
  ACTIVE: 'ACTIVE',
};

export const WORKOUT_TYPES = {
  CARDIO: 'CARDIO',
  STRENGTH: 'STRENGTH',
  YOGA: 'YOGA',
  FLEXIBILITY: 'FLEXIBILITY',
};

export const MEAL_TYPES = {
  BREAKFAST: 'BREAKFAST',
  LUNCH: 'LUNCH',
  DINNER: 'DINNER',
  SNACK: 'SNACK',
};

export const INTENSITY_LEVELS = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
};