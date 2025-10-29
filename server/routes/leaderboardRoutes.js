import express from "express";
import Score from "../models/Score.js";

const router = express.Router();

router.get("/:gameId", async (req, res) => {
    try{

        const {gameId} = req.params;

        const leaderboard = await Score.find({ gameId: req.params.gameId})
            .populate("userId", "username")
            .sort({ score: -1})
            .limit(10);

        res.json(leaderboard.map(entry => ({
            username: entry.userId.username,
            score: entry.score
        }))
        );
    }catch(err){
        res.status(500).json({ error: err.message });
    }
});

export default router