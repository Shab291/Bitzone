// controllers/depositController.js
import depositModel from "../Models/depositModel.js";
import playerModel from "../models/playerModel.js";

// Create Deposit
const createDeposit = async (req, res) => {
  try {
    const { playerId } = req.body;

    // Optional: validate if player exists
    const player = await playerModel.findById(playerId);
    if (!player) {
      return res
        .status(404)
        .json({ success: false, message: "Player not found" });
    }

    const newDeposit = new depositModel(req.body);
    const savedDeposit = await newDeposit.save();

    res.status(201).json({ success: true, data: savedDeposit });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// Get All Deposits
const getAllDeposits = async (req, res) => {
  try {
    const deposits = await depositModel
      .find()
      .populate("playerId", "playerName pageName");
    res.status(200).json({ success: true, data: deposits });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get Deposit by ID
const getDepositById = async (req, res) => {
  try {
    const deposit = await depositModel
      .findById(req.params.id)
      .populate("playerId");
    if (!deposit) {
      return res
        .status(404)
        .json({ success: false, message: "Deposit not found" });
    }
    res.status(200).json({ success: true, data: deposit });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update Deposit
const updateDeposit = async (req, res) => {
  try {
    const updated = await depositModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Deposit not found" });
    }
    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// Delete Deposit
const deleteDeposit = async (req, res) => {
  try {
    const deleted = await depositModel.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Deposit not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Deposit deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export {
  createDeposit,
  updateDeposit,
  deleteDeposit,
  getAllDeposits,
  getDepositById,
};
