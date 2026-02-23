import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { Parcel } from '../models/Parcel.js';

const router = express.Router();

router.get('/kpis', requireAuth(['SUPER_ADMIN', 'SUB_ADMIN']), async (_req, res) => {
  const [total, delivered, slaBreaches] = await Promise.all([
    Parcel.countDocuments(),
    Parcel.countDocuments({ status: 'DELIVERED' }),
    Parcel.countDocuments({ slaBreached: true })
  ]);

  res.json({
    total,
    delivered,
    deliveryRate: total ? Number(((delivered / total) * 100).toFixed(2)) : 0,
    slaBreaches
  });
});

export default router;
