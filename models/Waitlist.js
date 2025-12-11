const mongoose = require("mongoose");

const ObjectId = mongoose.Schema.Types.ObjectId;

const WaitlistSchema = new mongoose.Schema({
  court: { type: ObjectId, ref: "Court", required: true },
  userName: { type: String, required: true },

  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Waitlist", WaitlistSchema);
