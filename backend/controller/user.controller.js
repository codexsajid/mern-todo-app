const User = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


async function signUpUser(req, res) {
    try {
        const { fullName, email, password } = req.body;
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const hash_password = await bcrypt.hash(password, 10);
        const user = await User.create({ fullName, email, password: hash_password });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json({
            message: "User created successfully",
            user: user
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function signInUser(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const userExists = await User.findOne({ email: email })
        if (!userExists) {
            return res.status(404).json({ message: "Invalid Credentials" });
        }

        const isPasswordValid = await bcrypt.compare(password, userExists.password);
        console.log('Password valid:', isPasswordValid);

        if (!isPasswordValid) {
            return res.status(404).json({ message: "Invalid Credentials" });
        }
        const token = jwt.sign({
            id: userExists._id,
        }, process.env.JWT_SECRET);
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "Login successful",
            user: userExists
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    signUpUser,
    signInUser
};