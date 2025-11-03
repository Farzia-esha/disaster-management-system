// src/pages/News.jsx
import React, { useState, useEffect } from "react";
import disasterMap from '../assets/Bangladesh_Map.jpg';
import resultImage from '../assets/Fire.jpg';
import { queryDocuments } from "../firebase/firestore"; // <-- CHANGE: queryDocuments

const News = () => {
  const [searchLocation, setSearchLocation] = useState("");
  const [searchType, setSearchType] = useState("");
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load only VERIFIED reports from Firestore
  useEffect(() => {
    const loadReports = async () => {
      setLoading(true);
      try {
        // Only fetch reports with status === "verified"
        const data = await queryDocuments("disasterReports", "status", "==", "verified");
        
        // Sort by date (latest first)
        const sorted = data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setReports(sorted);
      } catch (err) {
        console.error("Failed to load verified reports:", err);
      } finally {
        setLoading(false);
      }
    };
    loadReports();
  }, []);

  // Filter reports (client-side search)
  const filteredReports = reports.filter(report => {
    const matchesLocation = !searchLocation || 
      report.location.toLowerCase().includes(searchLocation.toLowerCase());
    const matchesType = !searchType || report.type === searchType;
    return matchesLocation && matchesType;
  });

  const handleSearch = (e) => {
    e.preventDefault();
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const reportDate = new Date(dateString);
    const diffInMs = now - reportDate;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    return diffInDays === 0 ? "Today" : `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Latest Verified Disaster News
        </h1>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
          <input
            type="text"
            placeholder="Search by location..."
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            className="w-full sm:w-1/3 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
            className="w-full sm:w-1/3 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Types</option>
            <option value="Flood">Flood</option>
            <option value="Fire">Fire</option>
            <option value="Earthquake">Earthquake</option>
            <option value="Cyclone">Cyclone</option>
            <option value="Landslide">Landslide</option>
            <option value="Drought">Drought</option>
            <option value="Accident">Accident</option>
            <option value="Other">Other</option>
          </select>
          <button
            type="submit"
            className="w-full sm:w-1/6 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Search
          </button>
        </form>

        <div className="flex flex-col lg:flex-row lg:space-x-8">

          {/* Reports List */}
          <div className="w-full lg:w-3/5 space-y-6">
            {loading ? (
              <div className="text-center py-10">
                <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
                <p className="mt-2 text-gray-600">Loading verified news...</p>
              </div>
            ) : filteredReports.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-lg shadow p-8">
                <p className="text-gray-500 text-lg">No verified disaster news found.</p>
                <p className="text-sm text-gray-400 mt-2">Check back later or submit a report!</p>
              </div>
            ) : (
              filteredReports.map((item) => (
                <div key={item.id} className="flex bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 p-4 hover:shadow-xl transition-shadow">
                  <div className="w-40 h-40 flex-shrink-0 mr-4">
                    <img
                      src={item.imageUrl || resultImage}
                      alt={item.title}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>

                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <span className="text-md font-semibold text-gray-600">
                        {item.location}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="px-3 py-1 bg-green-100 text-green-700 font-medium rounded-full">
                        Verified
                      </span>
                      <span className="px-2 py-1 bg-red-100 text-red-700 font-medium rounded">
                        {new Date(item.date).toLocaleDateString()}
                      </span>
                      <span className="px-2 py-1 bg-gray-200 text-gray-700 font-medium rounded">
                        {formatTimeAgo(item.date)}
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 font-medium rounded">
                        {item.type}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Map */}
          <div className="w-full lg:w-2/5 mt-10 lg:mt-0">
            <div className="bg-white rounded-lg shadow-lg p-4">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Disaster Map</h3>
              <div className="h-96 rounded-lg overflow-hidden border">
                <img
                  src={disasterMap}
                  alt="Bangladesh Disaster Map"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;