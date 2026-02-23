import express from 'express';
import crypto from 'crypto';
import { requireAuth } from '../middleware/auth.js';
import { Parcel } from '../models/Parcel.js';
import { Pincode } from '../models/Pincode.js';
import { predictWindows } from '../services/aiClient.js';

const router = express.Router();

router.post('/schedule', requireAuth(['SENDER']), async (req, res) => {
  const body = req.body;
  const pincode = await Pincode.findOne({ code: body.pickup.pincode });
  if (!pincode) return res.status(400).json({ message: 'Unsupported pickup pincode' });

  const ai = await predictWindows({
    senderId: req.user.sub,
    receiverId: body.receiverId,
    pickupPincode: body.pickup.pincode,
    deliveryPincode: body.delivery.pincode,
    preferredPickup: body.pickup.preferredWindow,
    preferredDelivery: body.delivery.preferredWindow
  });

  const parcel = await Parcel.create({
    trackingId: `TRK-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    senderId: req.user.sub,
    receiverId: body.receiverId,
    substationId: pincode.substationId,
    pickup: {
      ...body.pickup,
      aiWindows: ai.pickupRecommendations,
      otpCode: String(Math.floor(100000 + Math.random() * 900000))
    },
    delivery: {
      ...body.delivery,
      aiWindows: ai.deliveryRecommendations,
      otpCode: String(Math.floor(100000 + Math.random() * 900000))
    }
  });

  return res.status(201).json(parcel);
});

router.post('/:parcelId/verify-otp', requireAuth(['COURIER', 'SENDER', 'RECEIVER']), async (req, res) => {
  const { stage, otp } = req.body;
  const parcel = await Parcel.findById(req.params.parcelId);
  if (!parcel) return res.status(404).json({ message: 'Parcel not found' });

  const target = stage === 'pickup' ? parcel.pickup : parcel.delivery;
  if (target.otpCode !== otp) return res.status(400).json({ message: 'Invalid OTP' });

  target.status = 'OTP_VERIFIED';
  target.otpVerifiedAt = new Date();
  await parcel.save();

  res.json({ message: `${stage} verified` });
});

export default router;
