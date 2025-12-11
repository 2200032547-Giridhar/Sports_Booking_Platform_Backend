const express = require("express");
const {
  getCourts,
  createCourt,
  updateCourt,
  deleteCourt
} = require("../controllers/courtController");

const router = express.Router();

router.get("/", getCourts);
router.post("/", createCourt);
router.put("/:id", updateCourt);
router.delete("/:id", deleteCourt);

module.exports = router;
