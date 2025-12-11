const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Waitlist = require("../models/Waitlist");
const Court = require("../models/Court");

const {
  checkCourtAvailability,
  checkCoachAvailability,
  checkEquipmentAvailability
} = require("./availabilityService");

const { calculatePrice } = require("./pricingService");

const createBooking = async (data) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { userName, courtId, coachId, equipment, startTime, endTime } = data;

    const court = await Court.findById(courtId);

    const courtFree = await checkCourtAvailability(courtId, startTime, endTime);
    const coachFree = await checkCoachAvailability(coachId, startTime, endTime);
    const equipmentFree = await checkEquipmentAvailability(
      equipment,
      startTime,
      endTime
    );

    if (!courtFree || !coachFree || !equipmentFree) {
      // Add to waitlist
      const wait = await Waitlist.create({
        userName,
        court: courtId,
        startTime,
        endTime
      });

      await session.commitTransaction();
      return { waitlist: true, wait };
    }

    const pricingBreakdown = await calculatePrice(
      court,
      coachId,
      equipment,
      startTime
    );

    const booking = await Booking.create(
      [
        {
          userName,
          court: courtId,
          coach: coachId || null,
          equipment,
          startTime,
          endTime,
          pricingBreakdown,
          status: "confirmed"
        }
      ],
      { session }
    );

    await session.commitTransaction();
    return booking[0];
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};

module.exports = { createBooking };
