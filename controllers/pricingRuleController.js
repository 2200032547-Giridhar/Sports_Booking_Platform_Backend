const PricingRule = require("../models/PricingRule");

const getPricingRules = async (req, res) => {
  const rules = await PricingRule.find();
  res.json(rules);
};

const createPricingRule = async (req, res) => {
  try {
    const rule = await PricingRule.create(req.body);
    res.status(201).json(rule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updatePricingRule = async (req, res) => {
  try {
    const rule = await PricingRule.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(rule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deletePricingRule = async (req, res) => {
  try {
    await PricingRule.findByIdAndDelete(req.params.id);
    res.json({ message: "Pricing rule removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getPricingRules,
  createPricingRule,
  updatePricingRule,
  deletePricingRule
};
