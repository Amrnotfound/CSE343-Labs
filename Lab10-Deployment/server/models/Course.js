const mongoose = require("mongoose");

// Schema = the template every course document must follow
const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  instructor: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true }, // e.g. Web Development, Design, Marketing
  enrolledStudents: { type: Number, default: 0, min: 0 },
});

// Export the Model (NOT the schema). The model "Course" talks to the "courses" collection.
module.exports = mongoose.model("Course", courseSchema);
