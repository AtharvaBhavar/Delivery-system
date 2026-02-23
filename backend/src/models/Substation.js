import mongoose from 'mongoose';

const substationSchema = new mongoose.Schema(
  {
    code: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    zone: { type: String, required: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    },
    supportedPincodes: [{ type: String, index: true }],
    capacityPerDay: { type: Number, default: 5000 }
  },
  { timestamps: true }
);

substationSchema.index({ location: '2dsphere' });

export const Substation = mongoose.model('Substation', substationSchema);
