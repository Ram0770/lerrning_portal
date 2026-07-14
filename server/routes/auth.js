import bcrypt from "bcryptjs";
import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

router.post("/signup", async (request, response) => {
  const { name, email, password } = request.body;
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });
  response.status(201).json(toSession(user));
});

router.post("/login", async (request, response) => {
  const { email, password } = request.body;
  const user = await User.findOne({ email });

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  return response.json(toSession(user));
});

function toSession(user) {
  const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || "dev-secret", { expiresIn: "7d" });
  return { token, user: { id: user._id, name: user.name, email: user.email } };
}

export default router;
