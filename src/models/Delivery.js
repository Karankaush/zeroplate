import mongoose from "mongoose";

const DeliverySchema = new mongoose.Schema({
  food: { type: mongoose.Schema.Types.ObjectId, ref: "Food", required: true },
  volunteer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: {
    type: String,
    enum: ["assigned", "picked", "delivered"],
    default: "assigned",
  },
  pickedAt: Date,
  deliveredAt: Date,
});

export default mongoose.models.Delivery || mongoose.model("Delivery", DeliverySchema)