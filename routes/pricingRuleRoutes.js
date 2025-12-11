const express = require("express");
const {
  getPricingRules,
  createPricingRule,
  updatePricingRule,
  deletePricingRule
} = require("../controllers/pricingRuleController");

const router = express.Router();

router.get("/", getPricingRules);
router.post("/", createPricingRule);
router.put("/:id", updatePricingRule);
router.delete("/:id", deletePricingRule);

module.exports = router;
