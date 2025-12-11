const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const bookingRoutes = require("./routes/bookingRoutes");
const courtRoutes = require("./routes/courtRoutes");
const coachRoutes = require("./routes/coachRoutes");
const equipmentRoutes = require("./routes/equipmentRoutes");
const pricingRuleRoutes = require("./routes/pricingRuleRoutes");
const waitlistRoutes = require("./routes/waitlistRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/bookings", bookingRoutes);
app.use("/api/courts", courtRoutes);
app.use("/api/coaches", coachRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/pricing-rules", pricingRuleRoutes);
app.use("/api/waitlist", waitlistRoutes);

app.get("/", (req, res) => res.send("Sports Booking API Running"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB Error", err));
