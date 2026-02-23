import mongoose from 'mongoose';

const pincodeSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    city: String,
    state: String,
    zone: String,
    centroid: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    },
    substationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Substation', index: true }
  },
  { timestamps: true }
);

pincodeSchema.index({ centroid: '2dsphere' });

export const Pincode = mongoose.model('Pincode', pincodeSchema);
