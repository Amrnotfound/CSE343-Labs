const express = require("express");
const cors = require("cors");
const courseRouter = require("./routes/courseRouter");

// This file only builds the Express app and exports it.
// server.js starts it, and app.test.js tests it without starting a server.
const app = express();

// Allow the React frontend (another domain) to call this API.
// If CLIENT_URL is not set (on my laptop), "*" allows every origin.
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));

// Built-in middleware: parse JSON bodies into req.body
app.use(express.json());

// Application-level middleware: log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Course API is running. Try GET /api/courses");
});

// Health check: a quick way to see that the server is alive
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Mount the router: every route in courseRouter starts with /api/courses
app.use("/api/courses", courseRouter);

// No route matched
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error-handling middleware (4 arguments). Express 5 sends errors from async routes here.
app.use((err, req, res, next) => {
  // ValidationError: a required field is missing or a value breaks a rule
  // CastError: the :id is not a valid MongoDB id
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ message: err.message });
  }
  console.log(err);
  res.status(500).json({ message: "Something went wrong" });
});

module.exports = app;
