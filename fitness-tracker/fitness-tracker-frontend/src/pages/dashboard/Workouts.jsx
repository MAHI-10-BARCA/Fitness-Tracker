import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useWorkouts } from '../../hooks/useApi';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/ui/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Toast from '../../components/ui/Toast';
import { WORKOUT_TYPES, INTENSITY_LEVELS } from '../../utils/constants';
import { getDisplayName, formatNumber } from '../../utils/helpers';

const Workouts = () => {
  const { user } = useAuth();
  const { workouts, loading, addWorkout, updateWorkout, deleteWorkout } = useWorkouts(user?.id);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const [formData, setFormData] = useState({
    type: '',
    name: '',
    duration: '',
    caloriesBurned: '',
    intensity: ''
  });

  const resetForm = () => {
    setFormData({
      type: '',
      name: '',
      duration: '',
      caloriesBurned: '',
      intensity: ''
    });
    setEditingWorkout(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const workoutData = {
      userId: user.id,
      ...formData,
      duration: parseInt(formData.duration),
      caloriesBurned: parseFloat(formData.caloriesBurned)
    };

    try {
      if (editingWorkout) {
        await updateWorkout(editingWorkout.id, workoutData);
        setToastMessage('Workout updated successfully!');
      } else {
        await addWorkout(workoutData);
        setToastMessage('Workout added successfully!');
      }
      
      setToastType('success');
      setShowToast(true);
      setIsModalOpen(false);
      resetForm();
    } catch (error) {
      setToastMessage(error.message || 'Something went wrong!');
      setToastType('error');
      setShowToast(true);
    }
  };

  const handleEdit = (workout) => {
    setEditingWorkout(workout);
    setFormData({
      type: workout.type,
      name: workout.name,
      duration: workout.duration.toString(),
      caloriesBurned: workout.caloriesBurned.toString(),
      intensity: workout.intensity
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (workoutId) => {
    if (window.confirm('Are you sure you want to delete this workout?')) {
      try {
        await deleteWorkout(workoutId);
        setToastMessage('Workout deleted successfully!');
        setToastType('success');
        setShowToast(true);
      } catch (error) {
        setToastMessage(error.message || 'Failed to delete workout!');
        setToastType('error');
        setShowToast(true);
      }
    }
  };

  const totalCalories = workouts.reduce((sum, workout) => sum + (workout.caloriesBurned || 0), 0);
  const totalDuration = workouts.reduce((sum, workout) => sum + (workout.duration || 0), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner text="Loading your workouts..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Workouts</h1>
          <p className="text-gray-600 mt-1">Track and manage your exercise routines</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          variant="primary"
          className="flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Workout</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{workouts.length}</h3>
          <p className="text-gray-600">Total Workouts</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{totalDuration}</h3>
          <p className="text-gray-600">Total Minutes</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14v6m-3-3h6M6 10h2a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm10 0h2a2 2 0 002-2V6a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2zM6 20h2a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{formatNumber(totalCalories)}</h3>
          <p className="text-gray-600">Calories Burned</p>
        </Card>
      </div>

      {/* Workouts Table */}
      <Card>
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Your Workouts</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Workout</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Duration</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Calories</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Intensity</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {workouts.map((workout) => (
                <tr key={workout.id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">{workout.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {getDisplayName(workout.type, 'workoutType')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{workout.duration} min</td>
                  <td className="px-6 py-4 text-gray-900">{formatNumber(workout.caloriesBurned)} cal</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      workout.intensity === 'HIGH' 
                        ? 'bg-red-100 text-red-800'
                        : workout.intensity === 'MEDIUM'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {getDisplayName(workout.intensity, 'intensity')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(workout)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(workout.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {workouts.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No workouts yet</h3>
              <p className="mt-1 text-gray-500">Get started by adding your first workout!</p>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="primary"
                className="mt-4"
              >
                Add Your First Workout
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Add/Edit Workout Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title={editingWorkout ? 'Edit Workout' : 'Add New Workout'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Workout Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/50 transition-all duration-200 bg-white/80"
              >
                <option value="">Select type</option>
                {Object.entries(WORKOUT_TYPES).map(([key, value]) => (
                  <option key={key} value={value}>
                    {getDisplayName(value, 'workoutType')}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Workout Name"
              name="name"
              type="text"
              placeholder="e.g., Morning Run, Yoga Session"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              label="Duration (minutes)"
              name="duration"
              type="number"
              placeholder="e.g., 30"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              required
            />

            <Input
              label="Calories Burned"
              name="caloriesBurned"
              type="number"
              step="0.1"
              placeholder="e.g., 250"
              value={formData.caloriesBurned}
              onChange={(e) => setFormData({ ...formData, caloriesBurned: e.target.value })}
              required
            />

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Intensity Level
              </label>
              <select
                name="intensity"
                value={formData.intensity}
                onChange={(e) => setFormData({ ...formData, intensity: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/50 transition-all duration-200 bg-white/80"
              >
                <option value="">Select intensity</option>
                {Object.entries(INTENSITY_LEVELS).map(([key, value]) => (
                  <option key={key} value={value}>
                    {getDisplayName(value, 'intensity')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
            >
              {editingWorkout ? 'Update Workout' : 'Add Workout'}
            </Button>
          </div>
        </form>
      </Modal>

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

export default Workouts;