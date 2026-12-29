require("dotenv").config(); // on my laptop: loads MONGO_URI and PORT from the .env file
const mongoose = require("mongoose");
const app = require("./app");

// Nothing is hard-coded: Railway sets PORT, and MONGO_URI comes from its Variables tab
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/course-api";

const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Successful Connection to MongoDB");
    // 0.0.0.0 = accept requests from outside the container, not only from inside it
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Could not connect to MongoDB:", error.message);
    process.exit(1); // stop with an error, so Docker/Railway knows the app failed
  }
};

startServer();
