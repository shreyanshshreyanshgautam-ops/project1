import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv"


import User from "../models/userSchema.js";
import sendEmail from "../utils/sendEmail.js";
dotenv.config()

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    const verifyLink = `${process.env.CLIENT_URL}/verify/${token}`;
    console.log(process.env.JWT_SECRET)

    await sendEmail(
      email,
      "Verify Your Email",
      `
      <h2>Welcome to SaaS App 🚀</h2>
      <p>Please verify your email by clicking the button below.</p>

      <a href="${verifyLink}"
         style="
           background:#2563eb;
           color:white;
           padding:12px 24px;
           text-decoration:none;
           border-radius:8px;
         ">
         Verify Email
      </a>
      `
    );

    res.status(201).json({
      success: true,
      message: "Verification email sent",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    await User.findByIdAndUpdate(decoded.id, {
      isVerified: true,
    });

    res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await User.findOne({ email }).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};