const Booking = require("../models/Booking");
const Coach = require("../models/Coach");
const Equipment = require("../models/Equipment");

const checkCourtAvailability = async (courtId, startTime, endTime) => {
  const overlap = await Booking.findOne({
    court: courtId,
    status: "confirmed",
    $or: [
      { startTime: { $lt: endTime, $gte: startTime } },
      { endTime: { $gt: startTime, $lte: endTime } },
      { startTime: { $lte: startTime }, endTime: { $gte: endTime } }
    ]
  });

  return overlap ? false : true;
};

const checkCoachAvailability = async (coachId, startTime, endTime) => {
  if (!coachId) return true;

  const coach = await Coach.findById(coachId);
  if (!coach.isActive) return false;

  const day = new Date(startTime).getDay();
  const hour = new Date(startTime).getHours();

  const rule = coach.availability.find(a => a.dayOfWeek === day);
  if (!rule) return false;

  if (!(hour >= rule.startHour && hour < rule.endHour)) return false;

  const conflict = await Booking.findOne({
    coach: coachId,
    status: "confirmed",
    $or: [
      { startTime: { $lt: endTime, $gte: startTime } },
      { endTime: { $gt: startTime, $lte: endTime } },
      { startTime: { $lte: startTime }, endTime: { $gte: endTime } }
    ]
  });

  return conflict ? false : true;
};

const checkEquipmentAvailability = async (equipmentList, startTime, endTime) => {
  for (const item of equipmentList) {
    const equipment = await Equipment.findById(item.equipmentId);
    const total = equipment.totalStock;

    const booked = await Booking.aggregate([
      {
        $match: {
          "equipment.equipmentId": equipment._id,
          startTime: { $lt: endTime },
          endTime: { $gt: startTime },
          status: "confirmed"
        }
      },
      { $unwind: "$equipment" },
      {
        $group: {
          _id: null,
          totalBooked: { $sum: "$equipment.quantity" }
        }
      }
    ]);

    const bookedAmount = booked.length ? booked[0].totalBooked : 0;

    if (bookedAmount + item.quantity > total) return false;
  }

  return true;
};

module.exports = {
  checkCourtAvailability,
  checkCoachAvailability,
  checkEquipmentAvailability
};
