import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeartbeat, FaBrain, FaDumbbell, FaUserAlt, FaBullseye, FaLightbulb, FaChartLine } from 'react-icons/fa';

const LandingPage = () => {
  return (
    <div className="font-sans min-h-screen flex flex-col bg-base-100 text-base-content transition-colors duration-300">

      {/* Hero Section */}
      <section className="py-20 bg-primary text-primary-content">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Your Smart AI Fitness Companion
          </h1>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Track workouts, monitor health, and achieve your goals with AI-powered guidance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/login" 
              className="btn btn-secondary btn-lg"
            >
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={<FaHeartbeat className="text-primary text-3xl" />} 
              title="Health Tracking" 
              description="Monitor your vitals and daily activity." 
            />
            <FeatureCard 
              icon={<FaBrain className="text-primary text-3xl" />} 
              title="AI Coaching" 
              description="Get personalized AI-driven fitness plans." 
            />
            <FeatureCard 
              icon={<FaDumbbell className="text-primary text-3xl" />} 
              title="Workout Plans" 
              description="Customized exercises based on your goals." 
            />
            <FeatureCard 
              icon={<FaUserAlt className="text-primary text-3xl" />} 
              title="Progress Reports" 
              description="Visualize improvements over time." 
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-base-200">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard 
              icon={<FaBullseye className="text-primary text-4xl mb-4" />} 
              title="Set Your Goals" 
              description="Tell us your fitness targets and preferences." 
            />
            <StepCard 
              icon={<FaLightbulb className="text-primary text-4xl mb-4" />} 
              title="Follow AI Guidance" 
              description="Let our smart coach create your ideal routine." 
            />
            <StepCard 
              icon={<FaChartLine className="text-primary text-4xl mb-4" />} 
              title="Track & Improve" 
              description="Monitor progress and evolve your journey." 
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-content">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Start Your AI Fitness Journey Now!</h2>
          <p className="text-xl opacity-90 mb-8">No gym? No problem. AI is your trainer.</p>
          <Link 
            to="/get-started" 
            className="btn btn-secondary btn-lg"
          >
            Get Fit with AI
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral text-neutral-content py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xl font-medium mb-2">FitAI Pro</p>
          <p className="opacity-80 mb-6">Empowering your health with artificial intelligence</p>
          <div className="border-t border-neutral-focus pt-6 opacity-60">
            <p>© 2025 All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Reusable Components
const FeatureCard = ({ icon, title, description }) => (
  <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="card-body items-center text-center">
      <div className="mb-4">{icon}</div>
      <h3 className="card-title text-xl">{title}</h3>
      <p className="opacity-80">{description}</p>
    </div>
  </div>
);

const StepCard = ({ icon, title, description }) => (
  <div className="card bg-white shadow-md p-6 text-center rounded-xl hover:shadow-lg transition-shadow">
    <div className="flex justify-center">{icon}</div>
    <h3 className="text-xl font-semibold mt-4 mb-2">{title}</h3>
    <p className="text-base opacity-80">{description}</p>
  </div>
);

export default LandingPage;
