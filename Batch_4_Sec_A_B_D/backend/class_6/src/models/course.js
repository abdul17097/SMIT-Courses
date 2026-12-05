import mongoose from "mongoose";

const courseSchema = mongoose.Schema({
  title: {
    type: String,
    unique: true,
    required: true,
  },
  duration: {
    type: String,
  },
});

export const Course = new mongoose.model("courses", courseSchema);
