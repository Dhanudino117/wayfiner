import React, { useState } from 'react';

const TripPlannerForm = ({ onPlanTrip, loading }) => {
  const [formData, setFormData] = useState({
    destination: '',
    duration: '',
    budget: '',
    preferences: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlanTrip(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-1" htmlFor="destination">Destination</label>
          <input
            type="text"
            id="destination"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
            placeholder="e.g., Coorg, India"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1" htmlFor="duration">Duration (in days)</label>
          <input
            type="number"
            id="duration"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
            placeholder="e.g., 2"
            min="1"
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-gray-700 font-semibold mb-1" htmlFor="budget">Budget (in ₹)</label>
        <input
          type="number"
          id="budget"
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
          placeholder="e.g., 5000"
        />
      </div>
      <div>
        <label className="block text-gray-700 font-semibold mb-1" htmlFor="preferences">Preferences</label>
        <textarea
          id="preferences"
          name="preferences"
          value={formData.preferences}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
          placeholder="e.g., waterfalls, coffee plantations, local food"
        ></textarea>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-300 disabled:bg-indigo-400"
      >
        {loading ? 'Planning...' : 'Generate Trip Plan'}
      </button>
    </form>
  );
};

export default TripPlannerForm;