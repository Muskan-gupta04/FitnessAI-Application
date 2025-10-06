import React, { useState } from 'react';
import { addActivity } from '../services/api';

const ActivityForm = ({ onActivityAdded }) => {
  const [activity, setActivity] = useState({
    type: "RUNNING",
    duration: '',
    caloriesBurned: '',
    additionalMetrics: {}
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addActivity(activity);
      setActivity({ type: "RUNNING", duration: '', caloriesBurned: '' });
      if (onActivityAdded) onActivityAdded();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-base-100 p-6 rounded-lg shadow-md border border-base-200 max-w-xl mx-auto m-6">
      <div>
        <label className="label">
          <span className="label-text font-medium">Activity Type</span>
        </label>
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

      <div>
        <label className="label">
          <span className="label-text font-medium">Duration (minutes)</span>
        </label>
        <input
          type="number"
          placeholder="Enter duration"
          className="input input-bordered w-full"
          value={activity.duration}
          onChange={(e) => setActivity({ ...activity, duration: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="label">
          <span className="label-text font-medium">Calories Burned</span>
        </label>
        <input
          type="number"
          placeholder="Enter calories"
          className="input input-bordered w-full"
          value={activity.caloriesBurned}
          onChange={(e) => setActivity({ ...activity, caloriesBurned: e.target.value })}
          required
        />
      </div>

      <div className="text-right">
        <button type="submit" className="btn btn-primary">
          Add Activity
        </button>
      </div>
    </form>
  );
};

export default ActivityForm;
