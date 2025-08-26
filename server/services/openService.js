const OpenAI = require("openai");
const { getWeatherData, getImageUrls } = require("./externalApis.js");

const openai = new OpenAI({
  apiKey: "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", // Temporary for testing
});

async function planTrip(destination, duration, budget, preferences) {
  // Step 1: Fetch real-time data
  let weatherData, imageUrls;
  try {
    weatherData = await getWeatherData(destination);
    imageUrls = await getImageUrls(destination);
  } catch (error) {
    console.error('Error fetching data:', error);
    throw new Error('Failed to fetch real-time data.');
  }

  // Step 2: Dynamic and System Prompting
  const systemPrompt = `
    You are WAYFINER, an expert AI travel planner. Your goal is to create personalized, accurate, and up-to-date travel itineraries. You must consider the user's budget, duration, and preferences. You have access to real-time weather data and can recommend places, activities, and cost estimates. Your output should be structured, friendly, and easy to follow.
  `;

  const userPrompt = `
    Plan a ${duration}-day trip to ${destination}. The traveler's budget is ${
    budget ? `around ₹${budget}` : "flexible"
  }.
    Their preferences include: ${
      preferences || "a mix of popular attractions and local experiences"
    }.
    
    Current weather in ${destination}: ${weatherData}.
    
    Think step-by-step:
    1.  Acknowledge the destination, duration, and weather.
    2.  Create a high-level, day-wise plan.
    3.  For each day, detail the activities, including estimated costs and timings.
    4.  End with a summary of the trip and the overall estimated budget.
    
    Format the response clearly with headings for each day.
  `;

  // Step 3: Call OpenAI API (using Zero-Shot & Chain-of-Thought)
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo", // You can use gpt-4 if you have access
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    max_tokens: 1500,
  });

  const itinerary = completion.choices[0].message.content;

  // Step 4: Combine the itinerary with images
  // We're sending images separately to keep the LLM's prompt simple
  return {
    itinerary,
    images: imageUrls,
  };
}

module.exports = { planTrip };
