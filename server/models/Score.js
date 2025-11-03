import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref:"User", required: true },
    gameId: { type: mongoose.Schema.Types.ObjectId, ref:"Game", required: true },
    score: { type: Number, required: true },
    date: { type: Date, default: Date.now }
},{ timestamps: true });

export default mongoose.model("Score", scoreSchema);