const express = require("express");
const {
  createBookingController,
  getBookings,
  cancelBooking
} = require("../controllers/bookingController");

const router = express.Router();

router.post("/", createBookingController);
router.get("/", getBookings);
router.put("/cancel/:id", cancelBooking);

module.exports = router;
