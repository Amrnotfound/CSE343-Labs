// The backend URL comes from VITE_API_URL. Vite writes it into the code when it builds.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getCourses = async () => {
  const response = await fetch(`${API_URL}/api/courses`);
  if (!response.ok) {
    throw new Error("Could not load the courses");
  }
  return response.json();
};
