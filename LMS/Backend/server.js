
const express = require("express");
const cors = require("cors");
const connectDb = require("./config/db.config");
const env = require("dotenv");
const User = require("./models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

env.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDb();

const PORT = 5000;

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    { username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

// User Registration API
app.post("/create/user", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validate required fields
    if (!username || !email || !password) {
      return res.status(400).json({
        msg: "Please fill in all required fields.",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        msg: "Email already registered.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = new User({
      username,
      email,
      password: hashedPassword,
    });

    await user.save();

    // Generate JWT Token
    const token = generateToken(user);

    return res.status(201).json({
      message: "User created successfully",
      success: true,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
      JWT: token,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      msg: "Error at creating the user",
      error: error.message,
    });
  }
});

// User Login API
app.post("/login/user", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate fields
    if (!email || !password) {
      return res.status(400).json({
        msg: "Email and password are required.",
      });
    }

    // Find user
    const firstUser = await User.findOne({ email });

    if (!firstUser) {
      return res.status(404).json({
        msg: "User not found. Please register first",
        success: false,
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      firstUser.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        msg: "Invalid Credentials",
        success: false,
      });
    }

    // Generate JWT Token
    const token = generateToken(firstUser);

    return res.status(200).json({
      msg: "Login successful",
      success: true,
      user: {
        _id: firstUser._id,
        username: firstUser.username,
        email: firstUser.email,
      },
      JWT: token,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      msg: "Error at login",
      error: error.message,
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
