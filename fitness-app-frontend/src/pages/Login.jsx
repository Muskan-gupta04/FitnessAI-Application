// src/pages/LoginPage.jsx
import React from 'react';

const Login = ({ logIn }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-200 px-4 text-center">
      <div className="bg-base-100 shadow-xl rounded-2xl p-10 max-w-md w-full space-y-6">
        <h1 className="text-4xl font-extrabold text-primary">
          <span className="inline-block animate-bounce">🏋️‍♀️</span> FitAI Pro
        </h1>

        <p className="text-base text-base-content">
          Please login to access your personalized activities, progress tracking, and AI workout tips.
        </p>

        <button
          className="btn btn-primary btn-wide text-white text-lg hover:scale-105 transition-transform duration-300"
          onClick={() => {
                  logIn();
                }}
        >
          LOGIN
        </button>

        <p className="text-sm text-gray-500">
          Your fitness journey starts here!
        </p>
      </div>
    </div>
  );
};

export default Login;
