import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User } from '../models/User.js';
import { env } from '../config/env.js';

const router = express.Router();

const loginSchema = z.object({
  phone: z.string().min(10),
  password: z.string().min(6)
});

router.post('/login', async (req, res) => {
  const payload = loginSchema.safeParse(req.body);
  if (!payload.success) return res.status(400).json(payload.error.flatten());

  const user = await User.findOne({ phone: payload.data.phone });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = await bcrypt.compare(payload.data.password, user.passwordHash);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ sub: user._id, role: user.role, phone: user.phone }, env.jwtSecret, {
    expiresIn: '12h'
  });

  res.json({ token, user: { id: user._id, role: user.role, name: user.name } });
});

export default router;
