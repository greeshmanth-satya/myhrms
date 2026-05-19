const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  employeeName: {
    type: String,
    required: true,
  },

  date: {
    type: String,
    default: new Date().toLocaleDateString(),
  },

  status: {
    type: String,
    default: "Present",
  },
});

module.exports = mongoose.model(
  "Attendance",
  attendanceSchema
);