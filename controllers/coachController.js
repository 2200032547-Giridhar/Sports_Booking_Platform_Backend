const Coach = require("../models/Coach");

const getCoaches = async (req, res) => {
  const coaches = await Coach.find();
  res.json(coaches);
};

const createCoach = async (req, res) => {
  try {
    const coach = await Coach.create(req.body);
    res.status(201).json(coach);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateCoach = async (req, res) => {
  try {
    const coach = await Coach.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(coach);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteCoach = async (req, res) => {
  try {
    await Coach.findByIdAndDelete(req.params.id);
    res.json({ message: "Coach removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getCoaches,
  createCoach,
  updateCoach,
  deleteCoach
};
