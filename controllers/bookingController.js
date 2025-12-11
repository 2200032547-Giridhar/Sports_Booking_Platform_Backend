const Booking = require("../models/Booking");
const Waitlist = require("../models/Waitlist");
const { createBooking } = require("../services/bookingService");

const createBookingController = async (req, res) => {
  try {
    const booking = await createBooking(req.body);

    if (booking.waitlist) {
      return res.status(200).json({
        message: "No resources available. Added to waitlist.",
        waitlist: booking.wait
      });
    }

    return res.status(201).json(booking);
  } catch (error) {
    console.error("Booking Error:", error);
    return res.status(500).json({ error: error.message });
  }
};

const getBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate("court coach equipment.equipmentId");

  res.json(bookings);
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: "Booking not found" });

    booking.status = "cancelled";
    await booking.save();

    // Promote waitlisted user
    const waitlistEntry = await Waitlist.findOne({
      court: booking.court,
      startTime: booking.startTime
    }).sort({ createdAt: 1 });

    if (waitlistEntry) {
      await createBooking({
        userName: waitlistEntry.userName,
        courtId: waitlistEntry.court,
        startTime: waitlistEntry.startTime,
        endTime: waitlistEntry.endTime,
        equipment: [],
        coachId: null
      });

      await Waitlist.findByIdAndDelete(waitlistEntry._id);
    }

    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createBookingController,
  getBookings,
  cancelBooking
};
