// src/components/JobDashboard.js
import React, { useState, useEffect } from 'react';
import JobCard from './JobCard'; // Import the JobCard component

// Import the JSON data directly
// import jsonData from '../data.json';

const JobDashboard = () => {
  const [jobs, setJobs] = useState([]); // Initialize with an empty array
const [loading, setLoading] = useState(true); // State to track loading
const [error, setError] = useState(null); // State to track errors

useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('https://akil-backend.onrender.com/opportunities/search');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        if (result.success && Array.isArray(result.data)) {
          setJobs(result.data); // Set the jobs state with the fetched data array
        } else {
          setError('API response format is unexpected');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // Set loading to false after fetch completes
      }
    };

    fetchJobs(); // Call the fetch function
  }, []); // Empty dependency array means this runs once on component mount

  const [selectedJob, setSelectedJob] = useState(null); // State to hold the clicked job

  // Function to handle job card click
  const handleJobClick = (job) => {
    setSelectedJob(job);
    // Scroll to the selected job card details
    setTimeout(() => {
        const element = document.getElementById('selected-job');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);
  };
  // Check if user is logged in by looking for the token in localStorage
  if (!localStorage.getItem('accessToken')) {
    // If not logged in, redirect to login page
    window.location.href = '/login'; // Simple redirect
    return null; // Don't render anything else
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">Job Listings Dashboard</h1>

        {/* Add Loading and Error Handling Here */}
        {loading && <div className="text-center text-gray-500 mt-12">Loading jobs...</div>}
        {error && <div className="text-center text-red-500 mt-12">Error: {error}</div>}

        {/* Only render the job list and selected job section if not loading and no error */}
        {!loading && !error && (
          <>
            {/* Job List Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {jobs.map((job, index) => (
                <div
                  key={index}
                  onClick={() => handleJobClick(job)}
                  className="bg-white rounded-lg p-4 shadow cursor-pointer hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transform hover:-translate-y-1" // Added more color and animation
                >
                  <h3 className="font-bold text-lg text-gray-800">{job.title}</h3>
                  {/* Note: API data might not have 'company', using orgName instead */}
                  <p className="text-gray-600 text-sm">{job.orgName || job.company}</p>
                  <p className="text-gray-500 text-xs mt-1 truncate">{job.description}</p>
                </div>
              ))}
            </div>

            {/* Selected Job Detail Section */}
            {selectedJob && (
              <div id="selected-job" className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Selected Job Details</h2>
                <JobCard job={selectedJob} />
              </div>
            )}

            {/* Fallback if no job is selected (only show if jobs loaded successfully) */}
            {!selectedJob && jobs.length > 0 && (
              <div className="text-center text-gray-500 mt-12">
                <p>Please click on a job from the list above to view its details.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default JobDashboard;