import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaHome,
  FaSignInAlt,
  FaSignOutAlt,
  FaRunning,
  FaUserCircle,
  FaInfoCircle
} from 'react-icons/fa';

const Navbar = ({ isAuthenticated, onLogout }) => {
  return (
    <div className="navbar bg-base-100 shadow-md px-4 sticky top-0 z-50">
      <div className="flex-1">
        <Link to="/" className="text-2xl font-bold text-primary inline-flex items-center gap-2">
          <FaRunning className="text-secondary" />
          FitAI Pro
        </Link>
      </div>

      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-2">
          {!isAuthenticated ? (
            <>
              <li>
                <Link to="/" className="btn btn-ghost flex items-center gap-2">
                  <FaHome /> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="btn btn-ghost flex items-center gap-2">
                  <FaInfoCircle /> About Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="btn btn-primary text-white flex items-center gap-2">
                  <FaSignInAlt /> Login
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/activities" className="btn btn-ghost flex items-center gap-2">
                  <FaRunning /> Activities
                </Link>
              </li>
              <li>
                <Link to="/about" className="btn btn-ghost flex items-center gap-2">
                  <FaInfoCircle /> About Us
                </Link>
              </li>
              <li>
                <button onClick={onLogout} className="btn btn-error text-white flex items-center gap-2">
                  <FaSignOutAlt /> Logout
                </button>
              </li>
              <li>
                <div className="btn btn-ghost text-xl">
                  <FaUserCircle className="text-accent" />
                </div>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
