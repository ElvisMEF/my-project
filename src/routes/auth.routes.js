import express from "express";
import { login } from "../services/auth.services.js";

const router = express.Router();

// POST /login - User authentication
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const token = await login(username, password);
    res.status(200).json({ token });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
});

export default router;
