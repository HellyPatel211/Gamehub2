import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

//helper to generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

//register a new user
router.post("/register", async (req, res) => {

    const { username, email, password } = req.body;
    try {
        const existingEmail = await User.findOne({ email });
        if (existingEmail) return res.status(400).json({ message: "Email already exists" });
        const existingUsername = await User.findOne({ username })
        if (existingUsername) return res.status(400).json({ message: "Username already exists" })

        //new user
        const hashedPasword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPasword });
        await newUser.save();

        //send response with token
        res.status(201).json({ _id: newUser._id, username: newUser.username, email: newUser.email, token: generateToken(newUser._id), });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

//Login
router.post("/login", async (req, res) => {
    const { username, password } = req.body;
    console.log("Login attempt for user:", username); // Check if data is received
    try {
        const foundUser = await User.findOne({ username });
        console.log("User found:", foundUser ? "Yes" : "No");
        
        //check user
        if (foundUser && (await foundUser.matchPassword(password))) {
            console.log("Password matched. Generating token...");
            res.json({
                _id: foundUser._id,
                username: foundUser.username,
                email: foundUser.email,
                token: generateToken(foundUser._id),
            });
        } else {
            console.log("Invalid credentials.");
            res.status(401).json({ message: "Invalid username or password" });
        }
    } catch (error) {
        console.error("Login route catch block error:", error); // Log the specific error
        res.status(500).json({ message: "server error" });
    }
});


// Get a user by ID
router.get("/:id", async (req, res) => {
    try {
        const foundUser = await User.findById(req.params.id);
        if (!foundUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(foundUser);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(500).json({ message: err.message });
    }
});

export default router;