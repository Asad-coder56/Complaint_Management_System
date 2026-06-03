const mongoose = require('mongoose');

const PasswordResetSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  token: { type: String, required: true },
  expiresAt: { type: Date, required: true, default: () => Date.now() + 3600000 } // 1 hour
});

module.exports = mongoose.model('PasswordReset', PasswordResetSchema);