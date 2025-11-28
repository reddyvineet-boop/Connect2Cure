import mongoose from "mongoose";

const sharedInfoSchema = new mongoose.Schema({
  shareId: { type: String, required: true, unique: true },
  userType: { type: String, enum: ["doctor", "patient"], required: true },
  data: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("SharedInfo", sharedInfoSchema);
