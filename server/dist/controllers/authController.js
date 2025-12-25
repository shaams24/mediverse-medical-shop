"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const User_1 = require("../models/User");
const generateToken_1 = require("../utils/generateToken");
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    const existing = await User_1.User.findOne({ email });
    if (existing) {
        return res.status(400).json({ message: "User already exists" });
    }
    const user = await User_1.User.create({ name, email, password });
    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: (0, generateToken_1.generateToken)(user._id.toString())
    });
};
exports.registerUser = registerUser;
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User_1.User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: (0, generateToken_1.generateToken)(user._id.toString())
    });
};
exports.loginUser = loginUser;
