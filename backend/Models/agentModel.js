import mongoose from "mongoose";

const agentSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true, // ensures no duplicate agent IDs
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const agentModel =
  mongoose.models.agent || mongoose.model("agent", agentSchema);

export default agentModel;
