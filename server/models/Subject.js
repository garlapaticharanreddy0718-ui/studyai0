
const mongoose = require("mongoose");
const subjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Subject name is required"],
    trim: true,
    maxlength: 50
  },
  description: {
    type: String,
    trim: true,
    default: ""
  },
  color: {
    type: String,
    default: "#3B82F6"
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, { timestamps: true });
subjectSchema.index({ user: 1, name: 1 }, { unique: true });
module.exports = mongoose.model("Subject", subjectSchema);
