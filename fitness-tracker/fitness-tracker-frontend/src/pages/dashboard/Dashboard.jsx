import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useWorkouts, useMeals, useProgress } from '../../hooks/useApi';
import StatsCard from '../../components/ui/StatsCard';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { calculateCalorieTarget, calculateDailyMacros, calculateTotals, formatNumber } from '../../utils/helpers';
import ProgressChart from '../../components/charts/ProgressChart';
import WorkoutChart from '../../components/charts/WorkoutChart';

const Dashboard = () => {
  const { user } = useAuth();
  const { workouts, loading: workoutsLoading } = useWorkouts(user?.id);
  const { meals, loading: mealsLoading } = useMeals(user?.id);
  const { progress, loading: progressLoading } = useProgress(user?.id);

  const [dailyCalorieTarget, setDailyCalorieTarget] = useState(0);
  const [dailyMacros, setDailyMacros] = useState({});
  const [todayTotals, setTodayTotals] = useState({});

  useEffect(() => {
    if (user) {
      const target = calculateCalorieTarget(user);
      setDailyCalorieTarget(target);
      setDailyMacros(calculateDailyMacros(target, user.fitnessGoal));
    }
  }, [user]);

  useEffect(() => {
    // Calculate today's totals
    const today = new Date().toISOString().split('T')[0];
    const todayWorkouts = workouts.filter(w => w.date === today);
    const todayMeals = meals.filter(m => m.date === today);
    
    const workoutTotals = calculateTotals(todayWorkouts);
    const mealTotals = calculateTotals(todayMeals);
    
    setTodayTotals({
      caloriesBurned: workoutTotals.calories || 0,
      caloriesConsumed: mealTotals.calories || 0,
      protein: mealTotals.protein || 0,
      carbs: mealTotals.carbs || 0,
      fat: mealTotals.fat || 0,
      workoutDuration: workoutTotals.duration || 0,
    });
  }, [workouts, meals]);

  const netCalories = todayTotals.caloriesConsumed - todayTotals.caloriesBurned;
  const calorieProgress = Math.min(Math.round((todayTotals.caloriesConsumed / dailyCalorieTarget) * 100), 100);

  if (workoutsLoading || mealsLoading || progressLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner text="Loading your fitness dashboard..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-blue-100 text-lg">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            <p className="text-blue-200 mt-2">
              Stay motivated and keep pushing towards your {user?.fitnessGoal?.toLowerCase().replace('_', ' ')} goals!
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Calories Today"
          value={formatNumber(todayTotals.caloriesConsumed)}
          subtitle={`${calorieProgress}% of ${formatNumber(dailyCalorieTarget)} target`}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14v6m-3-3h6M6 10h2a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm10 0h2a2 2 0 002-2V6a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2zM6 20h2a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2z" />
            </svg>
          }
          color={calorieProgress > 100 ? 'orange' : 'blue'}
          trend={netCalories > 0 ? { direction: 'up', value: `+${netCalories}` } : { direction: 'down', value: netCalories.toString() }}
        />

        <StatsCard
          title="Workouts"
          value={workouts.length}
          subtitle={`${formatNumber(todayTotals.workoutDuration)} min today`}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
          color="green"
          trend={{ direction: 'up', value: '+12%' }}
        />

        <StatsCard
          title="Meals Tracked"
          value={meals.length}
          subtitle="This month"
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          color="purple"
          trend={{ direction: 'up', value: '+8%' }}
        />

        <StatsCard
          title="Progress"
          value={progress.length}
          subtitle="Records tracked"
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
          color="indigo"
          trend={{ direction: 'up', value: '+15%' }}
        />
      </div>

      {/* Charts and Detailed Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Progress Chart */}
        <Card hover className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Weight Progress</h3>
          <div className="h-80">
            <ProgressChart progressData={progress} />
          </div>
        </Card>

        {/* Workout Chart */}
        <Card hover className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Workout Activity</h3>
          <div className="h-80">
            <WorkoutChart workouts={workouts} />
          </div>
        </Card>
      </div>

      {/* Macros and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Macronutrients */}
        <Card hover className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Today's Macros</h3>
          <div className="space-y-4">
            {[
              { name: 'Protein', consumed: todayTotals.protein, target: dailyMacros.protein, color: 'bg-blue-500' },
              { name: 'Carbs', consumed: todayTotals.carbs, target: dailyMacros.carbs, color: 'bg-green-500' },
              { name: 'Fat', consumed: todayTotals.fat, target: dailyMacros.fat, color: 'bg-yellow-500' },
            ].map((macro, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-gray-700">{macro.name}</span>
                  <span className="text-gray-600">
                    {formatNumber(macro.consumed)}g / {formatNumber(macro.target)}g
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${macro.color} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${Math.min((macro.consumed / macro.target) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card hover className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors duration-200 group">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-semibold text-gray-800">Log Workout</span>
            </button>

            <button className="w-full flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors duration-200 group">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-semibold text-gray-800">Add Meal</span>
            </button>

            <button className="w-full flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors duration-200 group">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span className="font-semibold text-gray-800">Track Progress</span>
            </button>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card hover className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {workouts.slice(0, 3).map((workout, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-800">{workout.name}</p>
                  <p className="text-xs text-gray-600">{workout.duration} min • {workout.caloriesBurned} cal</p>
                </div>
              </div>
            ))}
            {meals.slice(0, 2).map((meal, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-800">{meal.name}</p>
                  <p className="text-xs text-gray-600">{meal.calories} cal • {meal.mealType}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;