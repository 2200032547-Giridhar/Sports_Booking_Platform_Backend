const express = require("express");
const {
  getEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment
} = require("../controllers/equipmentController");

const router = express.Router();

router.get("/", getEquipment);
router.post("/", createEquipment);
router.put("/:id", updateEquipment);
router.delete("/:id", deleteEquipment);

module.exports = router;
