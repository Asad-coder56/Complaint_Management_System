const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  complaintId: {
    type: String,
    required: true,
    unique: true,
    default: function () {
      const timestamp = Date.now().toString().slice(-8);
      const random = Math.random().toString(36).substring(2, 6).toUpperCase();
      return `SCMS-${timestamp}${random}`;
    }
  },
  citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  status: {
    type: String,
    enum: ['pending', 'processing', 'assigned', 'in-progress', 'resolved', 'rejected', 'escalated'],
    default: 'pending'
  },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  location: {
    area: String,
    street: String,
    city: String,
    landmark: String
  },
  attachments: [mongoose.Schema.Types.Mixed], // temporary fix
  aiData: {
    category: String,
    confidence: Number,
    status: { type: String, enum: ['processing', 'categorized', 'flagged', 'duplicate', 'verified'], default: 'processing' },
    duplicateOf: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint' },
    duplicateConfidence: Number,
    fakeRisk: { type: String, enum: ['low', 'medium', 'high'] },
    hotspotRank: Number,
    similarComplaints: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Complaint' }],
    similarTexts: [String]
  },
  issueImage: { type: String },
  resolutionImage: { type: String },
  internalNotes: [{
    text: String,
    date: { type: Date, default: Date.now },
    by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }],
  updates: [{
    date: { type: Date, default: Date.now },
    status: String,
    description: String,
    by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }],
  feedbackGiven: { type: Boolean, default: false },
  isEscalated: { type: Boolean, default: false },
  estimatedCompletion: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Complaint', ComplaintSchema);