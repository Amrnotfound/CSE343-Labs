import { useEffect, useState } from "react";
import { getCourses } from "./api.js";

export default function App() {
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("Loading...");

  // Runs once when the page opens: ask the backend for the courses
  useEffect(() => {
    getCourses()
      .then((loadedCourses) => {
        setCourses(loadedCourses);
        setMessage(loadedCourses.length === 0 ? "No courses yet." : "");
      })
      .catch((error) => setMessage(error.message));
  }, []);

  return (
    <div className="page">
      <h1>Courses</h1>
      {message && <p>{message}</p>}
      {courses.map((course) => (
        <div className="card" key={course._id}>
          <h2>{course.title}</h2>
          <p>{course.description}</p>
          <p>
            {course.instructor} | {course.category} | ${course.price} | {course.enrolledStudents} students
          </p>
        </div>
      ))}
    </div>
  );
}
