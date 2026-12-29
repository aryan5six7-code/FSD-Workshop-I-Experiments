import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      unique: true
    },
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [1, "Age must be a positive number"]
    },
    branch: {
      type: String,
      required: [true, "Branch is required"],
      trim: true
    }
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
