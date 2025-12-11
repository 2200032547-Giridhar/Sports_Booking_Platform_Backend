const mongoose = require("mongoose");

const CoachSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: String,
  isActive: { type: Boolean, default: true },
  availability: [
    {
      dayOfWeek: Number, // 0-6 (Sun–Sat)
      startHour: Number,
      endHour: Number
    }
  ]
});

module.exports = mongoose.model("Coach", CoachSchema);
