import express from "express";
import Score from "../models/Score.js";
import Leaderboard from "./leaderboardRoutes.js"

const router = express.Router();

//add score
router.post("/", async(req, res) => {
    try {
        const { userId, gameId, score } = req.body;
        if(!userId || !gameId || score === undefined) {
            return res.status(400).json({message:"userId, gameId, and score are required"});
        }

        const updated = await Score.findOneAndUpdate(
            {userId, gameId},
            {$max:{score}},
            {new: true, upsert: true}
        );

        res.json(updated);
    }catch(err){
        console.error("Error saving score:",err);
        res.status(500).json({message:err.message});
    }
});
//get high score
router.get("/user/:userId/game/:gameId", async(req, res) => {
    try{
        const { userId, gameId } = req.params;
        const highScore = await Score.findOne({ userId, gameId})
            
        res.json(highScore || { score: 0 });
    } catch(err) {
        console.error("Error fetching score:", err);
        res.status(500).json({ message: err.message });
    }
});
//get all scores for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const userScores = await Score.find({ userId }).populate("gameId", "name");

    const formatted = userScores.map((s) => ({
      gameName: s.gameId?.name || "Unknown Game",
      score: s.score,
      updatedAt: s.updatedAt,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Error fetching user scores:", err);
    res.status(500).json({ message: err.message });
  }
});
export default router;