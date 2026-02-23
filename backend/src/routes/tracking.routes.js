import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { TrackingEvent } from '../models/TrackingEvent.js';

export function trackingRouter(io) {
  const router = express.Router();

  router.post('/location', requireAuth(['COURIER']), async (req, res) => {
    const event = await TrackingEvent.create({
      parcelId: req.body.parcelId,
      courierId: req.user.sub,
      location: req.body.location,
      etaMinutes: req.body.etaMinutes,
      speedKmph: req.body.speedKmph,
      heading: req.body.heading
    });

    io.to(`parcel:${req.body.parcelId}`).emit('tracking:update', event);
    res.status(201).json({ ok: true });
  });

  router.get('/subscribe/:parcelId', requireAuth(), async (req, res) => {
    const events = await TrackingEvent.find({ parcelId: req.params.parcelId })
      .sort({ emittedAt: -1 })
      .limit(100);
    res.json(events);
  });

  return router;
}
