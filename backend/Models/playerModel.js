import mongoose from "mongoose";

const playerSchema = new mongoose.Schema(
  {
    playerName: { type: String, required: true },
    fbProfileLink: { type: String },
    pageName: { type: String, required: true },
    sourceMethod: { type: String, required: true },
    adLink: { type: String },
    agents: [{ type: String }],
    payment: { type: Boolean, required: true, default: false },
    game: [{ type: String }],
  },
  { timestamps: true }
);

const playerModel =
  mongoose.models.player || mongoose.model("player", playerSchema);

export default playerModel;
