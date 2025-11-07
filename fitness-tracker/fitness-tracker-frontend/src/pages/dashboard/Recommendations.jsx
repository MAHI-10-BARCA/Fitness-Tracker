import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRecommendations } from '../../hooks/useApi';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Toast from '../../components/ui/Toast';
import { getDisplayName } from '../../utils/helpers';

const Recommendations = () => {
  const { user } = useAuth();
  const { 
    recommendations, 
    loading, 
    generateAIRecommendations,
    refetch 
  } = useRecommendations(user?.id);
  
  const [generating, setGenerating] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [activeTab, setActiveTab] = useState('workouts');

  const handleGenerateRecommendations = async () => {
    setGenerating(true);
    try {
      await generateAIRecommendations();
      setToastMessage('AI recommendations generated successfully!');
      setToastType('success');
      setShowToast(true);
      // Refresh the recommendations list
      await refetch();
    } catch (error) {
      setToastMessage(error.message || 'Failed to generate recommendations!');
      setToastType('error');
      setShowToast(true);
    } finally {
      setGenerating(false);
    }
  };

  const workoutRecommendations = recommendations.filter(rec => rec.type === 'WORKOUT');
  const nutritionRecommendations = recommendations.filter(rec => rec.type === 'NUTRITION');
  const generalRecommendations = recommendations.filter(rec => rec.type === 'GENERAL');

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'LOW':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'WORKOUT':
        return (
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        );
      case 'NUTRITION':
        return (
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner text="Loading AI recommendations..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Fitness Coach</h1>
          <p className="text-gray-600 mt-1">Personalized recommendations powered by AI</p>
        </div>
        <Button
          onClick={handleGenerateRecommendations}
          variant="primary"
          loading={generating}
          className="flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span>Generate New Recommendations</span>
        </Button>
      </div>

      {/* AI Coach Card */}
      <Card className="bg-gradient-to-r from-purple-600 to-blue-700 text-white overflow-hidden">
        <div className="p-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Your AI Fitness Assistant</h2>
                  <p className="text-purple-100">Analyzing your data to provide personalized advice</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-sm text-purple-200">Fitness Goal</div>
                  <div className="font-semibold text-lg">{getDisplayName(user?.fitnessGoal, 'fitnessGoal')}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-sm text-purple-200">Activity Level</div>
                  <div className="font-semibold text-lg">{getDisplayName(user?.activityLevel, 'activityLevel')}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-sm text-purple-200">Recommendations</div>
                  <div className="font-semibold text-lg">{recommendations.length}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Recommendations Tabs */}
      <Card>
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'workouts', name: 'Workout Plans', count: workoutRecommendations.length },
              { id: 'nutrition', name: 'Nutrition Tips', count: nutritionRecommendations.length },
              { id: 'general', name: 'General Advice', count: generalRecommendations.length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200
                  ${activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                {tab.name}
                <span className={`
                  ml-2 py-0.5 px-2 text-xs rounded-full
                  ${activeTab === tab.id
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600'
                  }
                `}>
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Workout Recommendations */}
          {activeTab === 'workouts' && (
            <div className="space-y-4">
              {workoutRecommendations.length > 0 ? (
                workoutRecommendations.map((recommendation, index) => (
                  <div
                    key={recommendation.id}
                    className="flex items-start space-x-4 p-4 bg-blue-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-colors duration-200"
                  >
                    {getRecommendationIcon('WORKOUT')}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 text-lg">
                          {recommendation.title}
                        </h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(recommendation.priority)}`}>
                          {getDisplayName(recommendation.priority, 'intensity')} Priority
                        </span>
                      </div>
                      <p className="text-gray-700 mb-3">{recommendation.description}</p>
                      {recommendation.details && (
                        <div className="bg-white/60 rounded-lg p-3 border border-blue-100">
                          <h5 className="font-semibold text-sm text-gray-900 mb-2">Plan Details:</h5>
                          <p className="text-sm text-gray-700">{recommendation.details}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No workout recommendations</h3>
                  <p className="mt-1 text-gray-500">Generate AI recommendations to get personalized workout plans</p>
                </div>
              )}
            </div>
          )}

          {/* Nutrition Recommendations */}
          {activeTab === 'nutrition' && (
            <div className="space-y-4">
              {nutritionRecommendations.length > 0 ? (
                nutritionRecommendations.map((recommendation, index) => (
                  <div
                    key={recommendation.id}
                    className="flex items-start space-x-4 p-4 bg-green-50 rounded-xl border border-green-200 hover:border-green-300 transition-colors duration-200"
                  >
                    {getRecommendationIcon('NUTRITION')}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 text-lg">
                          {recommendation.title}
                        </h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(recommendation.priority)}`}>
                          {getDisplayName(recommendation.priority, 'intensity')} Priority
                        </span>
                      </div>
                      <p className="text-gray-700 mb-3">{recommendation.description}</p>
                      {recommendation.details && (
                        <div className="bg-white/60 rounded-lg p-3 border border-green-100">
                          <h5 className="font-semibold text-sm text-gray-900 mb-2">Nutrition Tips:</h5>
                          <p className="text-sm text-gray-700">{recommendation.details}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No nutrition recommendations</h3>
                  <p className="mt-1 text-gray-500">Generate AI recommendations to get personalized nutrition advice</p>
                </div>
              )}
            </div>
          )}

          {/* General Recommendations */}
          {activeTab === 'general' && (
            <div className="space-y-4">
              {generalRecommendations.length > 0 ? (
                generalRecommendations.map((recommendation, index) => (
                  <div
                    key={recommendation.id}
                    className="flex items-start space-x-4 p-4 bg-purple-50 rounded-xl border border-purple-200 hover:border-purple-300 transition-colors duration-200"
                  >
                    {getRecommendationIcon('GENERAL')}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 text-lg">
                          {recommendation.title}
                        </h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(recommendation.priority)}`}>
                          {getDisplayName(recommendation.priority, 'intensity')} Priority
                        </span>
                      </div>
                      <p className="text-gray-700 mb-3">{recommendation.description}</p>
                      {recommendation.details && (
                        <div className="bg-white/60 rounded-lg p-3 border border-purple-100">
                          <h5 className="font-semibold text-sm text-gray-900 mb-2">Additional Insights:</h5>
                          <p className="text-sm text-gray-700">{recommendation.details}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No general recommendations</h3>
                  <p className="mt-1 text-gray-500">Generate AI recommendations to get personalized fitness advice</p>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Quick Tips */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card hover className="p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Stay Consistent</h3>
          <p className="text-gray-600 text-sm">
            Regular exercise and consistent nutrition are key to achieving your fitness goals.
          </p>
        </Card>

        <Card hover className="p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Listen to Your Body</h3>
          <p className="text-gray-600 text-sm">
            Pay attention to how your body responds and adjust your routine accordingly.
          </p>
        </Card>

        <Card hover className="p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Celebrate Progress</h3>
          <p className="text-gray-600 text-sm">
            Every small achievement brings you closer to your ultimate fitness goals.
          </p>
        </Card>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export default Recommendations;