import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  mobile: {
    type: String,
    required: true
  },
  name: { type: String },
  role: { type: String, enum: ['superadmin', 'banquetadmin', 'user'], required: true },
  // Add more fields as needed (email, address, etc.)
  createdAt: { type: Date, default: Date.now }
});

// ✅ Compound unique index on mobile + role (allows same mobile with different roles)
userSchema.index({ mobile: 1, role: 1 }, { unique: true });

const User = mongoose.model('User', userSchema);
export default User;
