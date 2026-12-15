const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// This router is mounted at /api/courses in server.js,
// so "/" here means /api/courses and "/:id" means /api/courses/:id

// READ all: GET /api/courses   (optional filter: /api/courses?category=Design)
router.get("/", async (req, res) => {
  const filter = req.query.category ? { category: req.query.category } : {};
  const courses = await Course.find(filter);
  res.json(courses);
});

// READ one: GET /api/courses/:id
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }
  res.json(course);
});

// CREATE: POST /api/courses
router.post("/", async (req, res) => {
  const newCourse = await Course.create(req.body ?? {}); // ?? {} : no body -> validation error (400)
  res.status(201).json(newCourse);
});

// UPDATE: PUT /api/courses/:id   (send only the fields you want to change)
router.put("/:id", async (req, res) => {
  const result = await Course.updateOne(
    { _id: req.params.id },
    { $set: req.body },
    { runValidators: true } // check the schema rules on update too
  );
  if (result.matchedCount === 0) {
    return res.status(404).json({ message: "Course not found" });
  }
  res.json({ message: "Course updated successfully", result });
});

// DELETE: DELETE /api/courses/:id
router.delete("/:id", async (req, res) => {
  const result = await Course.deleteOne({ _id: req.params.id });
  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "Course not found" });
  }
  res.json({ message: "Course deleted successfully", result });
});

module.exports = router;
