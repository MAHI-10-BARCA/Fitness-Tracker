import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CaloriesChart = ({ workouts = [], meals = [] }) => {
  // Process data for the last 7 days
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const last7Days = getLast7Days();

  const chartData = last7Days.map(date => {
    const dayWorkouts = workouts.filter(w => w.date === date);
    const dayMeals = meals.filter(m => m.date === date);
    
    const caloriesBurned = dayWorkouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0);
    const caloriesConsumed = dayMeals.reduce((sum, m) => sum + (m.calories || 0), 0);
    const netCalories = caloriesConsumed - caloriesBurned;

    return {
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
      fullDate: date,
      caloriesBurned,
      caloriesConsumed,
      netCalories
    };
  });

  if (workouts.length === 0 && meals.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
          <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <p className="mt-2">No calorie data yet</p>
          <p className="text-sm">Start tracking workouts and meals to see analytics</p>
        </div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="date" stroke="#6b7280" />
        <YAxis stroke="#6b7280" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: 'none', 
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
          }}
          formatter={(value, name) => {
            const names = {
              caloriesConsumed: 'Calories Consumed',
              caloriesBurned: 'Calories Burned',
              netCalories: 'Net Calories'
            };
            return [value, names[name]];
          }}
        />
        <Legend />
        <Bar 
          dataKey="caloriesConsumed" 
          fill="#3b82f6" 
          radius={[4, 4, 0, 0]}
          name="Calories Consumed"
        />
        <Bar 
          dataKey="caloriesBurned" 
          fill="#10b981" 
          radius={[4, 4, 0, 0]}
          name="Calories Burned"
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CaloriesChart;