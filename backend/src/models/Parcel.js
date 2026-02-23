import mongoose from 'mongoose';

const windowSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    source: { type: String, enum: ['USER', 'AI'], default: 'USER' },
    confidence: { type: Number, default: null }
  },
  { _id: false }
);

const stopSchema = new mongoose.Schema(
  {
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    pincode: { type: String, required: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    },
    preferredWindow: windowSchema,
    aiWindows: [windowSchema],
    otpCode: String,
    otpVerifiedAt: Date,
    status: {
      type: String,
      enum: ['PENDING', 'ARRIVED', 'OTP_VERIFIED', 'COMPLETED'],
      default: 'PENDING'
    }
  },
  { _id: false }
);

const parcelSchema = new mongoose.Schema(
  {
    trackingId: { type: String, unique: true, index: true },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    substationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Substation', index: true },
    pickup: stopSchema,
    delivery: stopSchema,
    status: {
      type: String,
      enum: ['SCHEDULED', 'ASSIGNED', 'PICKED', 'IN_TRANSIT', 'DELIVERED', 'FAILED'],
      default: 'SCHEDULED'
    },
    slaBreached: { type: Boolean, default: false },
    assignedCourierId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true }
  },
  { timestamps: true }
);

parcelSchema.index({ 'pickup.location': '2dsphere' });
parcelSchema.index({ 'delivery.location': '2dsphere' });

export const Parcel = mongoose.model('Parcel', parcelSchema);
