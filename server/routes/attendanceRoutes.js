const express = require("express");

const router = express.Router();

const Attendance = require("../models/Attendance");

// GET ATTENDANCE
router.get("/", async (req, res) => {

  try {

    const attendance =
      await Attendance.find();

    res.json(attendance);

  } catch (error) {
    res.status(500).json(error);
  }

});

// ADD ATTENDANCE
router.post("/", async (req, res) => {

  try {

    const newAttendance =
      new Attendance(req.body);

    await newAttendance.save();

    res.json(newAttendance);

  } catch (error) {
    res.status(500).json(error);
  }

});

module.exports = router;