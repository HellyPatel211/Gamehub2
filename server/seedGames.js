import mongoose from "mongoose";
import dotenv from "dotenv";
import Game from "./models/Game.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("✅ Connected to MongoDB");

        const games = [
            { name: "Snack Game", description: "feed snack and make it bigger",image:"http://localhost:5000/images/snake.webp" },
            { name: "Tic Tac Toe", description: "",image:"http://localhost:5000/images/ttt.png" },
            { name: "Flappy Bird", description: "avoid the pipes",image:"http://localhost:5000/images/flappy.png" },
            { name: "Rock Paper Scissor", description: "make stronger move then opposition",image:"http://localhost:5000/images/spc.jpg" },
            { name: "Reaction time", description: "check reaction time",image:"http://localhost:5000/images/time.png" },
            { name: "Stick Hero", description: "creat perfact length and avoid gaps",image:"http://localhost:5000/images/stick.png" },
            { name: "Malc in hole", description: "beat that malc",image:"http://localhost:5000/images/mole.jpg" },
            { name: "Hangman", description: "guess the word",image:"http://localhost:5000/images/hangman.jpeg" }
        ]

        await Game.deleteMany();
        await Game.insertMany(games);
        console.log("✅ Seeded Games");

        mongoose.connection.close()

    })
    .catch(err => {
        console.error("MongoDB connection error:", err);
        mongoose.connection.close();
    });