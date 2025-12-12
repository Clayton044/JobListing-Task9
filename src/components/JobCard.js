// src/components/JobCard.js
import React from 'react';

// Import your images
import image1 from '../assets/1.png';
import image2 from '../assets/2.png';
import image3 from '../assets/3.png';
import image4 from '../assets/4.png';
import image5 from '../assets/5.png';

// Create a mapping object (you can add more if needed)
// For now, let's use a default image or logoUrl if available
const imageMap = {
  "Social media manager": image1,
  "Web developer": image2,
  "Graphic designer": image3,
  "Data analyst": image4,
  "Customer support specialist": image5,
};

const JobCard = ({ job }) => {
  // Fallback image in case the job doesn't have one
  // Use logoUrl from API if available, otherwise try to map by title, otherwise use placeholder
  const avatarImage = job.logoUrl || imageMap[job.title] || "https://via.placeholder.com/150";

  // Map API fields to the structure expected by the card
  // API returns strings for responsibilities and requirements, split them if needed
  const responsibilities = job.responsibilities ? job.responsibilities.split('\n') : [];
  const requirements = job.requirements ? job.requirements.split('\n') : []; // If needed, otherwise use job.requirements as a string

  // Format dates (API returns ISO strings)
  const formatDate = (dateString) => {
    if (!dateString || dateString === "0001-01-01T00:00:00Z") return "Not specified";
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (e) {
      console.error("Error formatting date:", dateString, e);
      return "Invalid date";
    }
  };

  // Map API fields to the card sections
  const cardData = {
    title: job.title,
    company: job.orgName, // Use orgName from API
    description: job.description,
    responsibilities: responsibilities, // Use the split array or the original string
    ideal_candidate: {
      age: "Any", // API doesn't provide specific age range
      gender: "Any", // API doesn't provide specific gender
      traits: [job.idealCandidate] // API provides one string, put it in an array for the list
    },
    when_where: job.whenAndWhere, // Use the field directly from API
    about: {
      posted_on: formatDate(job.datePosted),
      deadline: formatDate(job.deadline),
      location: job.location ? job.location.join(', ') : "Not specified", // Join location array into a string
      start_date: formatDate(job.startDate),
      end_date: formatDate(job.endDate),
      categories: job.categories || [], // Use categories array from API
      required_skills: job.requiredSkills || [] // Use requiredSkills array from API
    },
    image: avatarImage // Use the resolved image URL
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 max-w-4xl mx-auto">
      {/* Header Section with Avatar, Title, and Company */}
      <div className="flex items-start gap-4 mb-6">
        <img
          src={cardData.image}
          alt={`${cardData.company} logo`}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h2 className="text-xl font-bold text-gray-800">{cardData.title}</h2>
          <p className="text-gray-500 mt-1">
            {cardData.company} • {cardData.about.location}
          </p>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"> {/* Changed to 3 columns */}
        {/* Left Column - Span 2 columns on large screens */}
        <div className="lg:col-span-2">
          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed text-left">
              {cardData.description}
            </p>
          </div>

          {/* Responsibilities */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Responsibilities</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1 text-left">
              {cardData.responsibilities.map((responsibility, index) => (
                <li key={index}>{responsibility}</li>
              ))}
            </ul>
          </div>

          {/* Ideal Candidate */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Ideal Candidate we want</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1 text-left">
              {/* Note: API doesn't provide age/gender like original JSON, so we use defaults */}
              <li>Young({cardData.ideal_candidate.age}) {cardData.ideal_candidate.gender} role</li>
              {cardData.ideal_candidate.traits.map((trait, index) => (
                <li key={index}>{trait}</li>
              ))}
            </ul>
          </div>

          {/* When & Where */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">When & Where</h3>
            <div className="flex items-center text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.995 1.995 0 01-2.828 0l-4.244-4.244a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{cardData.when_where}</span>
            </div>
          </div>
        </div>

        {/* Right Column - Span 1 column on large screens */}
        <div className="lg:col-span-1">
          {/* About Section */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">About</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <div>
                  <p className="font-semibold">Posted On</p>
                  <p>{cardData.about.posted_on}</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3-3m6 6l-6-6-6 6" />
                </svg>
                <div>
                  <p className="font-semibold">Deadline</p>
                  <p>{cardData.about.deadline}</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.995 1.995 0 01-2.828 0l-4.244-4.244a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="font-semibold">Location</p>
                  <p>{cardData.about.location}</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
                </svg>
                <div>
                  <p className="font-semibold">Start Date</p>
                  <p>{cardData.about.start_date}</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
                </svg>
                <div>
                  <p className="font-semibold">End Date</p>
                  <p>{cardData.about.end_date}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {cardData.about.categories.map((category, index) => (
                <span
                  key={index}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    category === "Marketing" || category === "Education Access and Quality Improvement" ? "bg-orange-100 text-orange-800" :
                    category === "Design" || category === "Youth Empowerment and Development" ? "bg-green-100 text-green-800" :
                    category === "IT" || category === "Orphanages and Child Welfare" ? "bg-blue-100 text-blue-800" :
                    category === "Development" ? "bg-purple-100 text-purple-800" :
                    category === "Data Science" ? "bg-indigo-100 text-indigo-800" :
                    category === "Analytics" ? "bg-teal-100 text-teal-800" :
                    category === "Customer Service" ? "bg-red-100 text-red-800" :
                    category === "Support" ? "bg-yellow-100 text-yellow-800" :
                    "bg-gray-100 text-gray-800"
                  }`}
                >
                  {category}
                </span>
              ))}
            </div>
          </div>

          {/* Required Skills */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {cardData.about.required_skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-800 text-sm font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;