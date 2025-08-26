import React from 'react';

const ItineraryDisplay = ({ data }) => {
  const { itinerary, images } = data;

  return (
    <div className="mt-8 bg-white p-6 rounded-xl shadow-lg animate-fade-in">
      <div className="space-y-4">
        {images && images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {images.slice(0, 3).map((imgUrl, index) => (
              <div key={index} className="rounded-lg overflow-hidden shadow-md">
                <img src={imgUrl} alt="Destination Preview" className="w-full h-48 object-cover" />
              </div>
            ))}
          </div>
        )}
        <h2 className="text-3xl font-bold text-gray-800 border-b-2 pb-2">Your Personalized Itinerary</h2>
        <div 
          className="prose max-w-none prose-lg prose-indigo" 
          dangerouslySetInnerHTML={{ __html: itinerary.replace(/\n/g, '<br />') }} 
        />
      </div>
    </div>
  );
};

export default ItineraryDisplay;