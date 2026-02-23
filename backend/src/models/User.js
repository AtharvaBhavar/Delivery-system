import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true, index: true },
    email: { type: String, unique: true, sparse: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['SUPER_ADMIN', 'SUB_ADMIN', 'COURIER', 'SENDER', 'RECEIVER'],
      required: true
    },
    homeLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }
    },
    assignedSubstationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Substation' },
    serviceablePincodes: [{ type: String }],
    efficiencyScore: { type: Number, default: 0 }
  },
  { timestamps: true }
);

userSchema.index({ homeLocation: '2dsphere' });

export const User = mongoose.model('User', userSchema);
