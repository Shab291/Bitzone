import agentModel from "../models/agentModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

//Controller function for agent login
const loginAgent = async (req, res) => {
  try {
    const { userId, password } = req.body;

    const agent = await agentModel.findOne({ userId });
    if (!agent) {
      return res.json({ success: false, message: "Agent doesn't exists" });
    }

    const isMatch = await bcrypt.compare(password, agent.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(agent._id);
    res.json({ success: true, token, message: "Login successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

//Controller function for agent logout
const registerAgent = async (req, res) => {
  try {
    const { name, userId, password } = req.body;

    //checking if user already exists
    const exists = await agentModel.findOne({ userId });
    if (exists) {
      return res
        .status(400)
        .json({ success: false, message: "Agent already exists" });
    }

    //Validate Password and checking password strength
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    //Hashing User Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAgent = new agentModel({
      name,
      userId,
      password: hashedPassword,
    });

    const agent = await newAgent.save();

    const token = createToken(agent._id);
    res.json({
      success: true,
      token,
      message: "Agent registered successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

//get All Agents
const getAllAgents = async (req, res) => {
  try {
    const agent = await agentModel
      .find()
      .sort({ createdAt: -1 })
      .select("-password");

    res.json({
      success: true,
      agent,
    });
  } catch (error) {
    console.error("Agent get error", error);
    res
      .status(500)
      .json({ success: false, message: "Server error fetching agents." });
  }
};

//Controller for resetting the Agent Password
const resetAgentPassword = async (req, res) => {
  try {
    const { userId, previousPassword, newPassword, confirmPassword } = req.body;

    if (!userId || !previousPassword || !newPassword || !confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: "All fields required" });
    }

    if (newPassword !== confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: "Passwords do not match." });
    }

    const agent = await agentModel.findOne({ userId });
    if (!agent) {
      return res
        .status(404)
        .json({ success: false, message: "Agent is not found." });
    }

    // Verify old password
    const isMatch = await bcrypt.compare(previousPassword, agent.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Previous password is incorrect",
      });
    }

    // Check if new password is different from old password
    const isSamePassword = await bcrypt.compare(newPassword, agent.password);
    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        message: "New password must be different from the previous password",
      });
    }

    //Validate Password and checking password strength
    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    agent.password = await bcrypt.hash(newPassword, salt);
    await agent.save();

    res.json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export { loginAgent, registerAgent, getAllAgents, resetAgentPassword };
