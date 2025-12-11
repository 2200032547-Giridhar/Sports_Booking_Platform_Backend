const PricingRule = require("../models/PricingRule");

const calculatePrice = async (court, coachId, equipmentList, startTime) => {
  const rules = await PricingRule.find({ isEnabled: true });
  const hour = new Date(startTime).getHours();
  const day = new Date(startTime).getDay();

  let breakdown = {
    basePrice: court.basePrice,
    peakFee: 0,
    weekendFee: 0,
    indoorFee: 0,
    equipmentFee: 0,
    coachFee: 0,
    total: court.basePrice
  };

  rules.forEach(rule => {
    switch (rule.ruleType) {
      case "peak":
        if (hour >= rule.startHour && hour < rule.endHour) {
          const extra = breakdown.basePrice * (rule.multiplier - 1);
          breakdown.peakFee += extra;
          breakdown.total += extra;
        }
        break;

      case "weekend":
        if (day === 0 || day === 6) {
          breakdown.weekendFee += rule.surcharge;
          breakdown.total += rule.surcharge;
        }
        break;

      case "indoorPremium":
        if (court.type === "indoor") {
          breakdown.indoorFee += rule.surcharge;
          breakdown.total += rule.surcharge;
        }
        break;

      case "coachFee":
        if (coachId) {
          breakdown.coachFee += rule.surcharge;
          breakdown.total += rule.surcharge;
        }
        break;

      case "equipmentFee":
        if (equipmentList.length) {
          const fee = equipmentList.reduce(
            (sum, item) => sum + item.quantity * rule.surcharge,
            0
          );
          breakdown.equipmentFee += fee;
          breakdown.total += fee;
        }
        break;
    }
  });

  return breakdown;
};

module.exports = { calculatePrice };
