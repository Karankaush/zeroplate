import { mongoose } from "mongoose";

const UserSchema = new mongoose.Schema({
  name :{
    type : String,
    required : true
  },
  email: { type: String, unique: true },
  password:{
    type : String,
    required : true
  },
  role: { type: String, enum: ["donor", "ngo", "volunteer"], required: true },
  location: {
    address: String,
    lat: Number,
    lng: Number,
  },
});

export default mongoose.models.User || mongoose.model("User", UserSchema);