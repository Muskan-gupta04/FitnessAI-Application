import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { getActivities, deleteActivity,deleteActivityDetail } from '../services/api';

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      setActivities(response.data);
    } catch (error) {
      console.error('Failed to fetch activities:', error);
    }
  };
  

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      try {
        await deleteActivity(id);
        await deleteActivityDetail(id); 
        setActivities(activities.filter((activity) => activity.id !== id));
      } catch (error) {
        console.error('Failed to delete activity:', error);
      }
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
      {activities.map((activity) => (
        <div
          key={activity.id}
          className="bg-base-100 border border-gray-200 rounded-2xl shadow hover:shadow-lg transition-all cursor-pointer"
        >
          <div
            className="p-4"
            onClick={() => navigate(`/activities/${activity.id}`)}
          >
            <h6 className="text-xl font-semibold text-primary mb-2">{activity.type}</h6>
            <p className="text-base-content"> Duration: {activity.duration}</p>
            <p className="text-base-content"> Calories: {activity.caloriesBurned}</p>
          </div>
          <div className="flex justify-end px-4 pb-4">
            <button
              onClick={(e) => {
                e.stopPropagation(); // prevent navigation on delete
                handleDelete(activity.id);
              }}
              className="btn btn-sm btn-error text-white"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityList;
