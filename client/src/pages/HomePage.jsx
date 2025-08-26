import React, { useState } from 'react';
import TripPlannerForm from '../components/TripPlannerForm';
import ItineraryDisplay from '../components/ItineraryDisplay';

const HomePage = () => {
  const [itineraryData, setItineraryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePlanTrip = async (formData) => {
    setLoading(true);
    setError(null);
    setItineraryData(null); // Clear previous itinerary

    try {
      const response = await fetch('http://localhost:5000/api/plan-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch itinerary.');
      }

      const data = await response.json();
      setItineraryData(data.itinerary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-8">
          <span className="text-indigo-600">WAYFINER</span>
        </h1>

        <TripPlannerForm onPlanTrip={handlePlanTrip} loading={loading} />

        {loading && (
          <div className="flex justify-center items-center mt-8">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        )}

        {error && (
          <div className="text-red-500 text-center mt-8 p-4 bg-red-100 rounded-lg">
            {error}
          </div>
        )}

        {itineraryData && <ItineraryDisplay data={itineraryData} />}
      </div>
    </div>
  );
};

export default HomePage;