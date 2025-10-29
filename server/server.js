import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import scoreRoutes from "./routes/scoreRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import leaderboardRouters from "./routes/leaderboardRoutes.js";


dotenv.config();
const app = express();

app.use(cors());
app.use('/images', express.static('images'));
app.use(express.json());

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");
  }catch (err){
    console.error("MongoDB connection error:",err);
    process.exit(1);
  }
};
connectDB();

app.use("/api/scores",scoreRoutes);
app.use("/api/games",gameRoutes);
app.use("/api/users",userRoutes);
app.use("/api/leaderboard",leaderboardRouters)

app.get("/" , (req, res) => {
  res.send("backend is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('server is running');
});