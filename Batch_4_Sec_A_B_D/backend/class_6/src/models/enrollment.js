import mongoose from "mongoose";

const enrollementSchema = mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "users",
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "courses",
  },
});

export const Enrollment = new mongoose.model("enrollments", enrollementSchema);
