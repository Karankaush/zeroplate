import mongoose from 'mongoose';

const FoodSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ngo: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // NGO claim karega
  foodType: String,
  quantity: Number,
  expiryTime: Date,
  location: {
    address: String,
    lat: Number,
    lng: Number,
  },
  status: {
    type: String,
    enum: ["available", "claimed", "picked", "delivered"],
    default: "available",
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Food || mongoose.model("Food", FoodSchema)