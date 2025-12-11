const Court = require("../models/Court");

const getCourts = async (req, res) => {
  const courts = await Court.find();
  res.json(courts);
};

const createCourt = async (req, res) => {
  try {
    const court = await Court.create(req.body);
    res.status(201).json(court);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateCourt = async (req, res) => {
  try {
    const court = await Court.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(court);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteCourt = async (req, res) => {
  try {
    await Court.findByIdAndDelete(req.params.id);
    res.json({ message: "Court removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getCourts,
  createCourt,
  updateCourt,
  deleteCourt
};
