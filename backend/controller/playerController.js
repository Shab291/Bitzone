// controllers/playerController.js
import playerModel from "../Models/playerModel.js";

// Create Player
const createPlayer = async (req, res) => {
  try {
    const newPlayer = new playerModel(req.body);
    const savedPlayer = await newPlayer.save();
    res.status(201).json({ success: true, data: savedPlayer });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// Get All Players
const getAllPlayers = async (req, res) => {
  try {
    const players = await playerModel.find();
    res.status(200).json({ success: true, data: players });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get Single Player by ID
const getPlayerById = async (req, res) => {
  try {
    const player = await playerModel.findById(req.params.id);
    if (!player) {
      return res
        .status(404)
        .json({ success: false, message: "Player not found" });
    }
    res.status(200).json({ success: true, data: player });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update Player
const updatePlayer = async (req, res) => {
  try {
    const updated = await playerModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Player not found" });
    }
    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// Delete Player
const deletePlayer = async (req, res) => {
  try {
    const deleted = await playerModel.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Player not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Player deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export {
  createPlayer,
  getAllPlayers,
  getPlayerById,
  updatePlayer,
  deletePlayer,
};
