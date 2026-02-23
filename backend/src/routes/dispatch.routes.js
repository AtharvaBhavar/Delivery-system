import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { autoAssignBySubstation } from '../services/dispatchService.js';
import { nowISODate } from '../utils/time.js';

const router = express.Router();

router.post('/auto-assign', requireAuth(['SUPER_ADMIN', 'SUB_ADMIN']), async (req, res) => {
  const { substationId, date = nowISODate() } = req.body;
  const result = await autoAssignBySubstation(substationId, date);
  res.json(result);
});

export default router;
