const express = require("express");
const {
  getWaitlist,
  deleteWaitlistEntry,
  acceptWaitlistBooking
} = require("../controllers/waitlistController");

const router = express.Router();

router.get("/", getWaitlist);
router.delete("/:id", deleteWaitlistEntry);

// NEW endpoint: Accept waitlist booking
router.post("/accept/:id", acceptWaitlistBooking);

module.exports = router;
