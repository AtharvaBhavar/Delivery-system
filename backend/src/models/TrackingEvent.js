import mongoose from 'mongoose';

const trackingEventSchema = new mongoose.Schema(
  {
    parcelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Parcel', required: true, index: true },
    courierId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    },
    etaMinutes: Number,
    speedKmph: Number,
    heading: Number,
    emittedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

trackingEventSchema.index({ location: '2dsphere' });
trackingEventSchema.index({ emittedAt: -1 });

export const TrackingEvent = mongoose.model('TrackingEvent', trackingEventSchema);
