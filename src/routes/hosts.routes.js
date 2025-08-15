import express from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import {
  getAllHosts,
  getHostById,
  createHost,
  updateHost,
  deleteHost,
} from "../services/hosts.services.js";

const router = express.Router();

// Get all hosts
router.get("/", authenticateToken, async (req, res) => {
  try {
    const hosts = await getAllHosts();
    res.json(hosts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create host
router.post("/", async (req, res) => {
  try {
    const host = await createHost(req.body);
    res.status(201).json(host);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get host by ID
router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const host = await getHostById(parseInt(req.params.id));
    if (!host) return res.status(404).json({ error: "Host not found" });
    res.json(host);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update host
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const host = await updateHost(parseInt(req.params.id), req.body);
    if (!host) return res.status(404).json({ error: "Host not found" });
    res.json(host);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete host
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    await deleteHost(parseInt(req.params.id));
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
