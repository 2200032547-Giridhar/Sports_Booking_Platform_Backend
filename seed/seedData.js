const dotenv = require("dotenv");
const mongoose = require("mongoose");

const Court = require("../models/Court.js");
const Coach = require("../models/Coach.js");
const Equipment = require("../models/Equipment.js");
const PricingRule = require("../models/PricingRule.js");

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const seed = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);

    console.log("Clearing old data...");
    await Court.deleteMany();
    await Coach.deleteMany();
    await Equipment.deleteMany();
    await PricingRule.deleteMany();

    console.log("Seeding courts...");
    await Court.insertMany([
      { name: "Court A", type: "indoor", basePrice: 200 },
      { name: "Court B", type: "indoor", basePrice: 200 },
      { name: "Court C", type: "outdoor", basePrice: 150 },
      { name: "Court D", type: "outdoor", basePrice: 150 }
    ]);

    console.log("Seeding coaches...");
    await Coach.insertMany([
      { name: "John", specialization: "Tennis", isActive: true },
      { name: "Ravi", specialization: "Badminton", isActive: true },
      { name: "Maya", specialization: "Fitness", isActive: true }
    ]);

    console.log("Seeding equipment...");
    await Equipment.insertMany([
      { name: "Racket", totalStock: 10 },
      { name: "Shuttlecock", totalStock: 30 },
      { name: "Tennis Ball", totalStock: 50 }
    ]);

    console.log("Seeding pricing rules...");
    await PricingRule.insertMany([
      {
        name: "Peak Hours",
        ruleType: "peak",
        startHour: 17,
        endHour: 21,
        multiplier: 1.5
      },
      {
        name: "Weekend Charge",
        ruleType: "weekend",
        surcharge: 50
      },
      {
        name: "Indoor Premium",
        ruleType: "indoorPremium",
        surcharge: 30
      },
      {
        name: "Coach Fee",
        ruleType: "coachFee",
        surcharge: 100
      },
      {
        name: "Equipment Fee",
        ruleType: "equipmentFee",
        surcharge: 10
      }
    ]);

    console.log("Seeding completed successfully!");
    mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seed();
