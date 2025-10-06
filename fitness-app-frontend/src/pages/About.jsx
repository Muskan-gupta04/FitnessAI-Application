// src/pages/AboutUs.jsx
import React from 'react';
import { FaHeartbeat, FaBrain, FaUsers, FaDumbbell, FaRegLightbulb } from 'react-icons/fa';

const About = () => {
  return (
    <div className="min-h-screen bg-base-200 text-base-content px-4 py-12">
      <div className="max-w-5xl mx-auto text-center space-y-6">
        
        {/* Header */}
        <h1 className="text-5xl font-extrabold text-primary">
          <FaHeartbeat className="inline-block mr-2 mb-1 animate-pulse" />
          About FitAI Pro
        </h1>
        <p className="text-lg text-base-content/80 max-w-2xl mx-auto">
          At FitAI Pro, we blend fitness science with artificial intelligence to personalize your wellness journey. Whether you're a beginner or an athlete, our mission is to empower your health with smart tracking and intelligent recommendations.
        </p>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {/* Card 1 */}
          <div className="card bg-base-100 shadow-xl border border-primary/20">
            <div className="card-body items-center text-center">
              <FaBrain className="text-4xl text-primary mb-4" />
              <h2 className="card-title">AI-Powered Insights</h2>
              <p>We analyze your performance and suggest smarter workouts to help you improve faster.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card bg-base-100 shadow-xl border border-primary/20">
            <div className="card-body items-center text-center">
              <FaUsers className="text-4xl text-primary mb-4" />
              <h2 className="card-title">Community Focused</h2>
              <p>You're not alone! Join our community and grow together through shared progress and motivation.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card bg-base-100 shadow-xl border border-primary/20">
            <div className="card-body items-center text-center">
              <FaDumbbell className="text-4xl text-primary mb-4" />
              <h2 className="card-title">Built for All</h2>
              <p>Whether you're tracking weight, cardio, or wellness habits, FitAI Pro has you covered.</p>
            </div>
          </div>
        </div>

        {/* Vision Statement */}
        <div className="mt-16 bg-primary text-primary-content p-8 rounded-xl shadow-lg">
          <FaRegLightbulb className="text-5xl mb-4 mx-auto" />
          <h2 className="text-3xl font-bold mb-2">Our Vision</h2>
          <p className="max-w-3xl mx-auto text-lg">
            To revolutionize personal fitness with technology — making health tracking intuitive, intelligent, and inspiring for everyone.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
