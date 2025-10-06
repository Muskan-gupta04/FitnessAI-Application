

import { useContext, useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { AuthContext } from 'react-oauth2-code-pkce';
import { useDispatch } from 'react-redux';
import { setCredentials } from './features/auth/authSlice';

import Navbar from "./components/Navbar";
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import About from './pages/About'; 
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";

const ActivitiesPage = () => (
  <div className="p-4 border border-dashed border-gray-400 rounded-lg">
    <ActivityForm onActivitiesAdded={() => window.location.reload()} />
    <ActivityList />
  </div>
);

function App() {
  const { token, tokenData, logIn, logOut, isAuthenticated } = useContext(AuthContext);
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
      setAuthReady(true);
    }
  }, [token, tokenData, isAuthenticated]);

  return (
    <Router>
      <Navbar isAuthenticated={!!token} onLogout={logOut} />
      
      {!token ? (
        <Routes>
           <Route path="/about" element={<About />} />
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login logIn={logIn} />} /> {/* ✅ Use component here */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        
          

          <Routes>
          <Route path="/about" element={<About />} />
            <Route path="/" element={<ActivityForm onActivitiesAdded={() => window.location.reload()}
            />} />
            <Route path="/activities" element={<ActivityList/>} />
            <Route path="/activities/:id" element={<ActivityDetail />} />
            <Route path="/" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
           
          </Routes>
        
      )}
    </Router>
  );
}

export default App;
