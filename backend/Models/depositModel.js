import mongoose from "mongoose";

const depositSchema = new mongoose.Schema(
  {
    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "player",
      required: true,
    }, // link to player
    pageName: { type: String, required: true },
    agentName: { type: String },
    game: { type: String, required: true },
    depositAmount: { type: Number },
    amountCash: { type: Number, required: true },
    coinsValue: { type: Number },
    paymentMethod: { type: String },
    freePlay: { type: Boolean, required: true, default: false },
    freePlayAmount: { type: Number },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const depositModel =
  mongoose.models.deposit || mongoose.model("deposit", depositSchema);

export default depositModel;
