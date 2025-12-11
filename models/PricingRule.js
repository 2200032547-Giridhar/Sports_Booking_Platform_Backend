const mongoose = require("mongoose");

const PricingRuleSchema = new mongoose.Schema({
  name: { type: String, required: true },

  ruleType: {
    type: String,
    enum: [
      "peak",
      "weekend",
      "indoorPremium",
      "holiday",
      "coachFee",
      "equipmentFee"
    ],
    required: true
  },

  isEnabled: { type: Boolean, default: true },

  // optional fields depending on rule type
  startHour: Number,
  endHour: Number,
  multiplier: Number,
  surcharge: Number,
  dayOfWeek: Number, // weekend: 0 or 6
  date: Date // holiday
});

module.exports = mongoose.model("PricingRule", PricingRuleSchema);
