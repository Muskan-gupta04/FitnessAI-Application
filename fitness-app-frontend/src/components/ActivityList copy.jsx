import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { getActivities } from '../services/api';

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      setActivities(response.data);
    } catch (error) {
      console.error(error);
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
          className="card bg-white rounded-lg shadow-md cursor-pointer"
          onClick={() => navigate(`/activities/${activity.id}`)}
        >
          <div className="card-body p-4">
            <h6 className="text-xl font-semibold">{activity.type}</h6>
            <p>Duration: {activity.duration}</p>
            <p>Calories: {activity.caloriesBurned}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityList;
