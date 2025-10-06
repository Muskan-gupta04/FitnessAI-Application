import React, { useState } from 'react';
import { addActivity } from '../services/api';
import { useNavigate } from 'react-router-dom';

const ActivityForm = ({ onActivityAdded }) => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [activity, setActivity] = useState({
    type: "RUNNING",
    duration: '',
    caloriesBurned: '',
    additionalMetrics: {}
  });

  const [newMetric, setNewMetric] = useState({ key: '', value: '' });
  const [alert, setAlert] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addActivity(activity);
      setActivity({
        type: "RUNNING",
        duration: '',
        caloriesBurned: '',
        additionalMetrics: {}
      });
      setNewMetric({ key: '', value: '' });

      if (onActivityAdded) onActivityAdded();

      setAlert({ type: 'success', message: 'Activity added successfully!' });
      setTimeout(() => navigate('/activities'), 1200);
    } catch (error) {
      console.error(error);
      setAlert({ type: 'error', message: 'Failed to add activity. Please try again.' });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setAlert({ type: '', message: '' }), 3000);
    }
  };

  const handleAddMetric = () => {
    const { key, value } = newMetric;
    if (key && value) {
      setActivity(prev => ({
        ...prev,
        additionalMetrics: {
          ...prev.additionalMetrics,
          [key]: value
        }
      }));
      setNewMetric({ key: '', value: '' });
    }
  };

  const handleRemoveMetric = (keyToRemove) => {
    const updated = { ...activity.additionalMetrics };
    delete updated[keyToRemove];
    setActivity(prev => ({ ...prev, additionalMetrics: updated }));
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      {/* Alert */}
      {alert.message && (
        <div className={`alert ${alert.type === 'success' ? 'alert-success' : 'alert-error'} shadow-md mb-6`}>
          <span>{alert.message}</span>
        </div>
      )}

      {/* Title Section */}
      <div className="bg-primary/10 p-6 rounded-xl mb-6 text-center shadow">
        <h2 className="text-3xl font-bold mb-2 text-primary">Track Your Activity</h2>
        <p className="text-base-content text-sm md:text-base">
          Fill in the details below to log your activity and get personalized AI-powered recommendations.
        </p>
      </div>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        className="bg-base-100 p-6 rounded-2xl shadow-lg border border-base-200 space-y-6"
      >
        {/* Type */}
        <div>
          <label className="label font-medium">Activity Type</label>
          <select
            className="select select-bordered w-full"
            value={activity.type}
            onChange={(e) => setActivity({ ...activity, type: e.target.value })}
          >
            <option value="RUNNING">Running</option>
            <option value="WALKING">Walking</option>
            <option value="CYCLING">Cycling</option>
            <option value="SWIMMING">Swimming</option>
            <option value="YOGA">Yoga</option>
            <option value="CARDIO">Cardio</option>
            <option value="WEIGHT_TRAINING">Weight Training</option>
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="label font-medium">Duration (in minutes)</label>
          <input
            type="number"
            placeholder="Enter duration"
            className="input input-bordered w-full"
            value={activity.duration}
            onChange={(e) => setActivity({ ...activity, duration: e.target.value })}
            required
            min={1}
          />
        </div>

        {/* Calories */}
        <div>
          <label className="label font-medium">Calories Burned</label>
          <input
            type="number"
            placeholder="Enter calories burned"
            className="input input-bordered w-full"
            value={activity.caloriesBurned}
            onChange={(e) => setActivity({ ...activity, caloriesBurned: e.target.value })}
            required
            min={0}
          />
        </div>

        {/* Additional Metrics */}
        <div className="border-t border-base-300 pt-4">
          <h3 className="font-semibold mb-3">Additional Info (Optional)</h3>

          {/* Display added metrics */}
          {Object.entries(activity.additionalMetrics).map(([key, value]) => (
            <div key={key} className="flex justify-between items-center mb-2 p-2 bg-base-200 rounded-md">
              <span className="text-sm">
                <strong>{key}</strong>: {value}
              </span>
              <button
                type="button"
                className="btn btn-sm btn-outline btn-error"
                onClick={() => handleRemoveMetric(key)}
              >
                Remove
              </button>
            </div>
          ))}

          {/* Input new metric */}
          <div className="flex flex-wrap gap-2 items-center mt-4">
            <input
              type="text"
              placeholder="Key"
              className="input input-bordered flex-1 min-w-[100px]"
              value={newMetric.key}
              onChange={(e) => setNewMetric({ ...newMetric, key: e.target.value })}
            />
            <input
              type="text"
              placeholder="Value"
              className="input input-bordered flex-1 min-w-[100px]"
              value={newMetric.value}
              onChange={(e) => setNewMetric({ ...newMetric, value: e.target.value })}
            />
            <button
              type="button"
              className="btn btn-outline btn-success"
              onClick={handleAddMetric}
            >
              Add
            </button>
          </div>
        </div>

        {/* Submit */}
        <div className="text-right pt-4">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Add Activity'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ActivityForm;
