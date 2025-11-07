import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const WorkoutChart = ({ workouts }) => {
  // Group workouts by type and calculate total duration
  const workoutByType = workouts.reduce((acc, workout) => {
    const type = workout.type;
    if (!acc[type]) {
      acc[type] = 0;
    }
    acc[type] += workout.duration || 0;
    return acc;
  }, {});

  const data = Object.entries(workoutByType).map(([type, duration]) => ({
    type: type.charAt(0) + type.slice(1).toLowerCase(),
    duration: Math.round(duration / 60), // Convert to hours
  }));

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
          <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <p className="mt-2">No workout data yet</p>
          <p className="text-sm">Start logging workouts to see analytics</p>
        </div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="type" stroke="#6b7280" />
        <YAxis stroke="#6b7280" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: 'none', 
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
          }}
          formatter={(value) => [`${value} hours`, 'Duration']}
        />
        <Legend />
        <Bar 
          dataKey="duration" 
          fill="#10b981" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default WorkoutChart;