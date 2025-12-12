// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JobDashboard from './components/JobDashboard'; // Main dashboard component
import SignupPage from './components/SignupPage'; // Signup page component
import LoginPage from './components/LoginPage'; // Login page component
import VerifyEmailPage from './components/VerifyEmailPage'; // Verify email page component
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Define the different routes */}
        <Routes>
          {/* Route for the main dashboard (root path or /dashboard) */}
          <Route path="/" element={<JobDashboard />} />
          <Route path="/dashboard" element={<JobDashboard />} />

          {/* Route for the signup page */}
          <Route path="/signup" element={<SignupPage />} />

          {/* Route for the login page */}
          <Route path="/login" element={<LoginPage />} />

          {/* Route for the verify email page */}
          <Route path="/verify-email" element={<VerifyEmailPage />} />

          {/* Optional: Add a catch-all route for 404s if desired */}
          {/* <Route path="*" element={<div>Page Not Found</div>} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;