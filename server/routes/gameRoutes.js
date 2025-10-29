import express from "express";
import Game from "../models/Game.js";

const router = express.Router();

// Get all games
router.get("/", async (req, res) => {
    try {
        const games = await Game.find({});

        // Transform image field to include full URL dynamically
        const updatedGames = games.map(game => ({
            ...game._doc,
            image: game.image.startsWith("http")
                ? game.image  // already full URL, use as is
                : `${req.protocol}://${req.get("host")}/images/${game.image}`
        }));

        res.status(200).json(updatedGames);
    } catch (err) { 
        console.error("Error fetching games:", err);
        res.status(500).json({ message: "server error", error: err.message });
    }
});

// Get single game by ID
router.get("/:id", async (req, res) => {
    try {
        const game = await Game.findById(req.params.id);
        if (!game) {
            return res.status(404).json({ message: "Game not found" });
        }

        const updatedGame = {
            ...game._doc,
            image: game.image.startsWith("http")
                ? game.image
                : `${req.protocol}://${req.get("host")}/images/${game.image}`
        };

        res.status(200).json(updatedGame);
    } catch (err) {
        console.error(`Error fetching game with ID ${req.params.id}:`, err);
        if (err.name === 'CastError' && err.kind === 'ObjectId') {
            return res.status(400).json({ message: "Invalid game ID format" });
        }
        res.status(500).json({ message: "server error", error: err.message });
    }
});

export default router;