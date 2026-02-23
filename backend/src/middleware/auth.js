import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function requireAuth(roles = []) {
  return (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth?.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
      const token = auth.split(' ')[1];
      const payload = jwt.verify(token, env.jwtSecret);
      if (roles.length > 0 && !roles.includes(payload.role)) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      req.user = payload;
      next();
    } catch {
      return res.status(401).json({ message: 'Invalid token' });
    }
  };
}
