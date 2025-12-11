const mongoose = require("mongoose");
const EquipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  totalStock: { type: Number, required: true },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("Equipment", EquipmentSchema);