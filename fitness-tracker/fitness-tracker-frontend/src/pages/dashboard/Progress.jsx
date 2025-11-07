import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useProgress } from '../../hooks/useApi';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/ui/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Toast from '../../components/ui/Toast';
import ProgressChart from '../../components/charts/ProgressChart';
import { formatDate, formatNumber } from '../../utils/helpers';

const Progress = () => {
  const { user } = useAuth();
  const { progress, loading, addProgress } = useProgress(user?.id);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const [formData, setFormData] = useState({
    weight: '',
    recordDate: formatDate(new Date())
  });

  const resetForm = () => {
    setFormData({
      weight: '',
      recordDate: formatDate(new Date())
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const progressData = {
      userId: user.id,
      ...formData,
      weight: parseFloat(formData.weight)
    };

    try {
      await addProgress(progressData);
      setToastMessage('Progress recorded successfully!');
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

  const getProgressStats = () => {
    if (progress.length < 2) return null;

    const sortedProgress = [...progress].sort((a, b) => new Date(a.recordDate) - new Date(b.recordDate));
    const firstRecord = sortedProgress[0];
    const latestRecord = sortedProgress[sortedProgress.length - 1];
    const weightDifference = latestRecord.weight - firstRecord.weight;
    const percentageChange = ((weightDifference / firstRecord.weight) * 100).toFixed(1);

    return {
      startWeight: firstRecord.weight,
      currentWeight: latestRecord.weight,
      difference: weightDifference,
      percentage: percentageChange,
      isPositive: weightDifference < 0 // Negative difference means weight loss (positive progress)
    };
  };

  const stats = getProgressStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner text="Loading your progress..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Progress Tracking</h1>
          <p className="text-gray-600 mt-1">Monitor your fitness journey over time</p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          variant="primary"
          className="flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Record Progress</span>
        </Button>
      </div>

      {/* Progress Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{formatNumber(stats.startWeight)} kg</h3>
            <p className="text-gray-600">Starting Weight</p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{formatNumber(stats.currentWeight)} kg</h3>
            <p className="text-gray-600">Current Weight</p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className={`text-2xl font-bold ${stats.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {stats.isPositive ? '-' : '+'}{Math.abs(stats.difference).toFixed(1)} kg
            </h3>
            <p className="text-gray-600">
              {stats.isPositive ? 'Weight Loss' : 'Weight Gain'} ({stats.percentage}%)
            </p>
          </Card>
        </div>
      )}

      {/* Progress Chart */}
      <Card hover className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">Weight Progress</h3>
          <div className="text-sm text-gray-600">
            {progress.length} records tracked
          </div>
        </div>
        <div className="h-96">
          <ProgressChart progressData={progress} />
        </div>
      </Card>

      {/* Progress History */}
      <Card>
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">Progress History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Weight</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[...progress]
                .sort((a, b) => new Date(b.recordDate) - new Date(a.recordDate))
                .map((record, index, array) => {
                  const previousRecord = array[index + 1];
                  const change = previousRecord ? record.weight - previousRecord.weight : 0;
                  
                  return (
                    <tr key={record.id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {new Date(record.recordDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{formatNumber(record.weight)} kg</td>
                      <td className="px-6 py-4">
                        {change !== 0 && (
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            change < 0 
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {change < 0 ? '↓' : '↑'} {Math.abs(change).toFixed(1)} kg
                          </span>
                        )}
                        {change === 0 && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                            No change
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          
          {progress.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No progress records yet</h3>
              <p className="mt-1 text-gray-500">Start tracking your progress to see your journey!</p>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="primary"
                className="mt-4"
              >
                Record Your First Progress
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Add Progress Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title="Record Progress"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Weight (kg)"
            name="weight"
            type="number"
            step="0.1"
            placeholder="e.g., 75.5"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
            required
          />

          <Input
            label="Date"
            name="recordDate"
            type="date"
            value={formData.recordDate}
            onChange={(e) => setFormData({ ...formData, recordDate: e.target.value })}
            required
          />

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
              Record Progress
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

export default Progress;