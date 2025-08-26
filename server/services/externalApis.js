// Mock functions for external APIs
// In a real project, you would replace these with actual API calls
// and handle API keys securely (e.g., via process.env)

const mockWeatherData = {
  "Coorg, India": "Sunny, 25°C. Perfect for outdoor activities.",
  "Bangalore, India": "Partly cloudy, 28°C. Mild and pleasant.",
  // Add more mock data for other places
};

const mockImageUrls = {
  "Coorg, India": [
    "https://images.unsplash.com/photo-1596707328639-502a3a5f7004?q=80&w=2940&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1627756184288-0f7b03b302c5?q=80&w=2832&auto=format&fit=crop"
  ],
  "Bangalore, India": [
    "https://images.unsplash.com/photo-1597576596163-f112c011e442?q=80&w=2832&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1533276660143-6c8a2b5e28a9?q=80&w=2940&auto=format&fit=crop"
  ],
  "Mini Hogenakkal": [
     "https://images.unsplash.com/photo-1620608696706-53818e692131?q=80&w=2832&auto=format&fit=crop",
     "https://images.unsplash.com/photo-1563853100-3d3f96f13010?q=80&w=2832&auto=format&fit=crop"
  ]
};

async function getWeatherData(location) {
  // Use a real weather API here
  return mockWeatherData[location] || "Weather data not available.";
}

async function getImageUrls(location) {
  // Use the Unsplash API here
  return mockImageUrls[location] || ["https://via.placeholder.com/600x400.png?text=Image+Not+Found"];
}

module.exports = { getWeatherData, getImageUrls };