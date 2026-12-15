require("dotenv").config(); // loads MONGO_URI and PORT from the .env file
const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/course-api";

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

const databaseConnect = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Successful Connection to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Could not connect to MongoDB:", error.message);
  }
};

databaseConnect();
