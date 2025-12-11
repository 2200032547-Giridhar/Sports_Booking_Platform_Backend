const mongoose = require("mongoose");

const ObjectId = mongoose.Schema.Types.ObjectId;

const BookingSchema = new mongoose.Schema({
  userName: { type: String, required: true },

  court: { type: ObjectId, ref: "Court", required: true },

  coach: { type: ObjectId, ref: "Coach", default: null },

  equipment: [
    {
      equipmentId: { type: ObjectId, ref: "Equipment" },
      quantity: Number
    }
  ],

  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },

  pricingBreakdown: {
    basePrice: Number,
    peakFee: Number,
    weekendFee: Number,
    indoorFee: Number,
    equipmentFee: Number,
    coachFee: Number,
    total: Number
  },

  status: {
    type: String,
    enum: ["confirmed", "cancelled", "waitlist"],
    default: "confirmed"
  }
});

module.exports = mongoose.model("Booking", BookingSchema);
