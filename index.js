const mongoose = require("mongoose");
const app = require("./server");

const start = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/JestDB_test");

    console.log("MongoDB connected");

    app.listen(5000, () => {
      console.log("Server has started on port 5000!");
    });
  } catch (err) {
    console.error("DB connection error:", err);
  }
};

start();