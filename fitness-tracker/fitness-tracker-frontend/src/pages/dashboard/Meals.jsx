import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMeals } from '../../hooks/useApi';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/ui/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Toast from '../../components/ui/Toast';
import { MEAL_TYPES } from '../../utils/constants';
import { getDisplayName, formatNumber } from '../../utils/helpers';

const Meals = () => {
  const { user } = useAuth();
  const { meals, loading, addMeal, updateMeal, deleteMeal } = useMeals(user?.id);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const [formData, setFormData] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    mealType: ''
  });

  const resetForm = () => {
    setFormData({
      name: '',
      calories: '',
      protein: '',
      carbs: '',
      fat: '',
      mealType: ''
    });
    setEditingMeal(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const mealData = {
      userId: user.id,
      ...formData,
      calories: parseFloat(formData.calories),
      protein: parseFloat(formData.protein),
      carbs: parseFloat(formData.carbs),
      fat: parseFloat(formData.fat)
    };

    try {
      if (editingMeal) {
        await updateMeal(editingMeal.id, mealData);
        setToastMessage('Meal updated successfully!');
      } else {
        await addMeal(mealData);
        setToastMessage('Meal added successfully!');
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

  const handleEdit = (meal) => {
    setEditingMeal(meal);
    setFormData({
      name: meal.name,
      calories: meal.calories.toString(),
      protein: meal.protein.toString(),
      carbs: meal.carbs.toString(),
      fat: meal.fat.toString(),
      mealType: meal.mealType
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (mealId) => {
    if (window.confirm('Are you sure you want to delete this meal?')) {
      try {
        await deleteMeal(mealId);
        setToastMessage('Meal deleted successfully!');
        setToastType('success');
        setShowToast(true);
      } catch (error) {
        setToastMessage(error.message || 'Failed to delete meal!');
        setToastType('error');
        setShowToast(true);
      }
    }
  };

  const totalCalories = meals.reduce((sum, meal) => sum + (meal.calories || 0), 0);
  const totalProtein = meals.reduce((sum, meal) => sum + (meal.protein || 0), 0);
  const totalCarbs = meals.reduce((sum, meal) => sum + (meal.carbs || 0), 0);
  const totalFat = meals.reduce((sum, meal) => sum + (meal.fat || 0), 0);

  const getMealTypeColor = (mealType) => {
    const colors = {
      BREAKFAST: 'bg-yellow-100 text-yellow-800',
      LUNCH: 'bg-green-100 text-green-800',
      DINNER: 'bg-purple-100 text-purple-800',
      SNACK: 'bg-blue-100 text-blue-800'
    };
    return colors[mealType] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner text="Loading your meals..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Nutrition</h1>
          <p className="text-gray-600 mt-1">Track your meals and nutrition intake</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          variant="success"
          className="flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Meal</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14v6m-3-3h6M6 10h2a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm10 0h2a2 2 0 002-2V6a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2zM6 20h2a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{formatNumber(totalCalories)}</h3>
          <p className="text-gray-600">Total Calories</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <span className="text-blue-600 font-bold text-lg">P</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{formatNumber(totalProtein)}g</h3>
          <p className="text-gray-600">Protein</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <span className="text-green-600 font-bold text-lg">C</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{formatNumber(totalCarbs)}g</h3>
          <p className="text-gray-600">Carbs</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <span className="text-yellow-600 font-bold text-lg">F</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{formatNumber(totalFat)}g</h3>
          <p className="text-gray-600">Fat</p>
        </Card>
      </div>

      {/* Meals Table */}
      <Card>
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Your Meals</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Meal</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Calories</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Protein</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Carbs</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Fat</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {meals.map((meal) => (
                <tr key={meal.id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">{meal.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getMealTypeColor(meal.mealType)}`}>
                      {getDisplayName(meal.mealType, 'mealType')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{formatNumber(meal.calories)} cal</td>
                  <td className="px-6 py-4 text-gray-900">{meal.protein}g</td>
                  <td className="px-6 py-4 text-gray-900">{meal.carbs}g</td>
                  <td className="px-6 py-4 text-gray-900">{meal.fat}g</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(meal)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(meal.id)}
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
          
          {meals.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No meals yet</h3>
              <p className="mt-1 text-gray-500">Start tracking your nutrition by adding your first meal!</p>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="success"
                className="mt-4"
              >
                Add Your First Meal
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Add/Edit Meal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title={editingMeal ? 'Edit Meal' : 'Add New Meal'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Meal Name"
              name="name"
              type="text"
              placeholder="e.g., Chicken Salad, Oatmeal"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Meal Type
              </label>
              <select
                name="mealType"
                value={formData.mealType}
                onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/50 transition-all duration-200 bg-white/80"
              >
                <option value="">Select meal type</option>
                {Object.entries(MEAL_TYPES).map(([key, value]) => (
                  <option key={key} value={value}>
                    {getDisplayName(value, 'mealType')}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Calories"
              name="calories"
              type="number"
              step="0.1"
              placeholder="e.g., 450"
              value={formData.calories}
              onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
              required
            />

            <Input
              label="Protein (g)"
              name="protein"
              type="number"
              step="0.1"
              placeholder="e.g., 35"
              value={formData.protein}
              onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
              required
            />

            <Input
              label="Carbs (g)"
              name="carbs"
              type="number"
              step="0.1"
              placeholder="e.g., 20"
              value={formData.carbs}
              onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
              required
            />

            <Input
              label="Fat (g)"
              name="fat"
              type="number"
              step="0.1"
              placeholder="e.g., 15"
              value={formData.fat}
              onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
              required
            />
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
              variant="success"
            >
              {editingMeal ? 'Update Meal' : 'Add Meal'}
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

export default Meals;