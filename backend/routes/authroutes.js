import express from "express";

import {
  signup,
  verifyEmail,
  getProfile
} from "../controllers/authController.js";

const router = express.Router();


router.post("/signup", signup);

router.get("/verify/:token", verifyEmail);

router.get("/profile", getProfile);

export default router;