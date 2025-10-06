// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router';
// import { getActivityDetail,getActivity } from '../services/api';

// const ActivityDetail = () => {
//   const { id } = useParams();
//   const [recommendation, setRecommendation] = useState(null);
//   const [activity,setActivity] = useState(null);
//   useEffect(() => {
//     const fetchActivity = async () => {
//       try {
//         const response = await getActivity(id);
//         setActivity(response.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     const fetchActivityDetail = async () => {
//       try {
//         const response = await getActivityDetail(id);
//         setRecommendation(response.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };
//     fetchActivity();
//     fetchActivityDetail();
//   }, [id]);

//   if (!recommendation || !activity) {
//     return (
//       <div className="flex justify-center items-center h-60">
//         <span className="loading loading-spinner loading-lg text-primary"></span>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-3xl mx-auto p-4 space-y-6">
//       {/* Activity Details */}
//       <div className="card bg-base-100 shadow-md border border-base-200">
//         <div className="card-body">
//           <h2 className="card-title text-2xl text-primary">Activity Details</h2>
//           <div className="text-gray-700 space-y-1 mt-2">
//             <p><strong>Type:</strong> {activity.type}</p>
//             <p><strong>Duration:</strong> {activity.duration}</p>
//             <p><strong>Calories Burned:</strong> {activity.caloriesBurned}</p>
//             <p><strong>Date:</strong> {new Date(activity.createdAt).toLocaleString()}</p>
//           </div>
//         </div>
//       </div>

//       {/* AI Recommendation Section */}
//       <div className="card bg-base-100 shadow-md border border-base-200">
//         <div className="card-body space-y-4">
//           <h2 className="card-title text-2xl text-secondary">AI Recommendation</h2>

//           <div>
//             <h3 className="text-lg font-semibold">Analysis</h3>
//             <p className="text-gray-700">{recommendation.recommendation}</p>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold">Improvements</h3>
//             <ul className="list-disc list-inside text-gray-700 space-y-1">
//               {recommendation.improvements?.map((imp, i) => (
//                 <li key={i}>{imp}</li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold">Suggestions</h3>
//             <ul className="list-disc list-inside text-gray-700 space-y-1">
//               {recommendation.suggestions?.map((sugg, i) => (
//                 <li key={i}>{sugg}</li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold">Safety Guidelines</h3>
//             <ul className="list-disc list-inside text-gray-700 space-y-1">
//               {recommendation.safety?.map((safe, i) => (
//                 <li key={i}>{safe}</li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ActivityDetail;
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { getActivityDetail } from '../services/api';

const ActivityDetail = () => {
  const { id } = useParams();
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    const fetchActivityDetail = async () => {
      try {
        const response = await getActivityDetail(id);
        setRecommendation(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchActivityDetail();
  }, [id]);

  if (!recommendation) {
    return (
      <div className="flex justify-center items-center h-60">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      {/* Activity Details */}
      <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="card-body">
          <h2 className="card-title text-2xl text-primary">Activity Details</h2>
          <div className="text-gray-700 space-y-1 mt-2">
            <p><strong>Type:</strong> {recommendation.activityType}</p>
            <p><strong>Date:</strong> {new Date(recommendation.createdAt).toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* AI Recommendation Section */}
      <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="card-body space-y-4">
          <h2 className="card-title text-2xl text-secondary">AI Recommendation</h2>

          <div>
            <h3 className="text-lg font-semibold">Analysis</h3>
            <p className="text-gray-700">{recommendation.recommendation}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Improvements</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {recommendation.improvements?.map((imp, i) => (
                <li key={i}>{imp}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Suggestions</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {recommendation.suggestions?.map((sugg, i) => (
                <li key={i}>{sugg}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Safety Guidelines</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {recommendation.safety?.map((safe, i) => (
                <li key={i}>{safe}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityDetail;
