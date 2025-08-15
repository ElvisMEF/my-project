import express from "express";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const router = express.Router();

// Export the login function
export const login = async (username, password) => {
  const user = await prisma.user.findUnique({
    where: { username },
  });

  if (!user || user.password !== password) {
    throw new Error("Invalid username or password");
  }

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      type: "user",
    },
    process.env.AUTH_SECRET_KEY,
    { expiresIn: "24h" }
  );

  return token;
};

export const loginHost = async (username, password) => {
  const host = await prisma.host.findUnique({
    where: { username },
  });

  if (!host || host.password !== password) {
    throw new Error("Invalid username or password");
  }

  const token = jwt.sign(
    {
      id: host.id,
      username: host.username,
      type: "host",
    },
    process.env.AUTH_SECRET_KEY,
    { expiresIn: "24h" }
  );

  return token;
};

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const token = await login(username, password);
    res.json({ token });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
});

export default router;
