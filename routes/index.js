import express from "express";
import bookingRoutes from "./bookingRoutes.js";
import courtRoutes from "./courtRoutes.js";
import coachRoutes from "./coachRoutes.js";
import equipmentRoutes from "./equipmentRoutes.js";
import pricingRuleRoutes from "./pricingRuleRoutes.js";
import waitlistRoutes from "./waitlistRoutes.js";

const router = express.Router();

router.use("/bookings", bookingRoutes);
router.use("/courts", courtRoutes);
router.use("/coaches", coachRoutes);
router.use("/equipment", equipmentRoutes);
router.use("/pricing-rules", pricingRuleRoutes);
router.use("/waitlist", waitlistRoutes);

export default router;
