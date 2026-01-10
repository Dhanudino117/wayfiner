const getApiBaseUrl = () => {
  // Get the API URL from environment variable or fallback
  let url = import.meta.env.VITE_API_BASE || "https://wayfinerbackend.vercel.app";
  
  // Remove trailing slash if present to avoid double slashes in requests
  if (url.endsWith('/')) {
    url = url.slice(0, -1);
  }
  
  return url;
};

export const API_BASE = getApiBaseUrl();
