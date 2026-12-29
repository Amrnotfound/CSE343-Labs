// Tests every endpoint with sample data. Start the server first, then run: npm run test:api
// To test the deployed API: $env:API_URL="https://your-api.up.railway.app"; npm run test:api
const BASE = (process.env.API_URL || "http://localhost:5000") + "/api/courses";

const sampleCourses = [
  {
    title: "The Complete Web Development Bootcamp",
    description: "HTML, CSS, JavaScript, Node.js, Express and MongoDB from zero.",
    instructor: "Angela Yu",
    price: 19.99,
    category: "Web Development",
  },
  {
    title: "UI/UX Design Fundamentals",
    description: "Learn Figma, wireframes and user research.",
    instructor: "Sara Ali",
    price: 14.99,
    category: "Design",
  },
  {
    title: "Digital Marketing Masterclass",
    description: "SEO, social media ads and email marketing.",
    instructor: "Mazen Ahmed",
    price: 24.99,
    category: "Marketing",
  },
];

// Small helper: send a request and print the method, url, status and body
const call = async (method, url, body) => {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  console.log(`\n${method} ${url} -> ${res.status}`);
  console.log(JSON.stringify(data, null, 2));
  return data;
};

const run = async () => {
  // CREATE
  const created = [];
  for (const course of sampleCourses) {
    created.push(await call("POST", BASE, course));
  }
  const id = created[0]._id;

  // READ
  await call("GET", BASE);
  await call("GET", `${BASE}?category=Design`);
  await call("GET", `${BASE}/${id}`);

  // UPDATE
  await call("PUT", `${BASE}/${id}`, { price: 9.99, enrolledStudents: 150 });
  await call("GET", `${BASE}/${id}`);

  // DELETE
  await call("DELETE", `${BASE}/${created[2]._id}`);
  await call("GET", BASE);

  // Errors
  await call("POST", BASE, { title: "Missing fields" }); // 400 ValidationError
  await call("GET", `${BASE}/123`); // 400 invalid id
  await call("GET", `${BASE}/${created[2]._id}`); // 404 deleted course
};

run();
