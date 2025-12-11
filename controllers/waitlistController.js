const Waitlist = require("../models/Waitlist");
const { createBooking } = require("../services/bookingService");

const getWaitlist = async (req, res) => {
  try {
    const list = await Waitlist.find().populate("court");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteWaitlistEntry = async (req, res) => {
  try {
    await Waitlist.findByIdAndDelete(req.params.id);
    res.json({ message: "Removed from waitlist" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const acceptWaitlistBooking = async (req, res) => {
  try {
    const wait = await Waitlist.findById(req.params.id);

    if (!wait) {
      return res.status(404).json({ error: "Waitlist entry not found" });
    }

    // Move from waitlist → confirmed booking
    const booking = await createBooking({
      userName: wait.userName,
      courtId: wait.court,
      startTime: wait.startTime,
      endTime: wait.endTime,
      equipment: [],
      coachId: null
    });

    // Delete waitlist entry
    await Waitlist.findByIdAndDelete(wait._id);

    res.json({
      message: "Booking confirmed from waitlist",
      booking: booking
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getWaitlist,
  deleteWaitlistEntry,
  acceptWaitlistBooking
};
