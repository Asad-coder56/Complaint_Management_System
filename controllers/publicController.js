const Complaint = require('../models/Complaint');
const User = require('../models/User');
const Department = require('../models/Department');
const Feedback = require('../models/Feedback');

// @desc    Get public stats (real data, no auth required)
// @route   GET /api/public/stats
exports.getPublicStats = async (req, res) => {
  try {
    // Basic counts
    const totalComplaints = await Complaint.countDocuments();
    const resolvedComplaints = await Complaint.countDocuments({ status: 'resolved' });
    const totalUsers = await User.countDocuments({ role: 'citizen' });
    const totalDepartments = await Department.countDocuments();

    // Compute real average response time (days between creation and resolution)
    let avgResponseTime = 0;
    const resolvedWithDates = await Complaint.aggregate([
      { $match: { status: 'resolved' } },
      { $unwind: '$updates' },
      { $match: { 'updates.status': 'resolved' } },
      {
        $project: {
          responseTimeMs: { $subtract: ['$updates.date', '$createdAt'] }
        }
      },
      {
        $group: {
          _id: null,
          avgMs: { $avg: '$responseTimeMs' },
          count: { $sum: 1 }
        }
      }
    ]);

    if (resolvedWithDates.length > 0 && resolvedWithDates[0].avgMs) {
      // Convert ms to hours
      avgResponseTime = Math.round(resolvedWithDates[0].avgMs / (1000 * 60 * 60));
    }

    // Compute real satisfaction rate from Feedback ratings
    let satisfactionRate = 0;
    const feedbackStats = await Feedback.aggregate([
      {
        $group: {
          _id: null,
          avgRating: { $avg: '$rating' },
          count: { $sum: 1 }
        }
      }
    ]);

    if (feedbackStats.length > 0 && feedbackStats[0].avgRating) {
      // Convert 1-5 scale to percentage
      satisfactionRate = Math.round((feedbackStats[0].avgRating / 5) * 100);
    }

    // Compute real AI accuracy from complaint confidence scores
    let aiAccuracy = 0;
    const aiStats = await Complaint.aggregate([
      { $match: { 'aiData.confidence': { $gt: 0 } } },
      {
        $group: {
          _id: null,
          avgConfidence: { $avg: '$aiData.confidence' },
          count: { $sum: 1 }
        }
      }
    ]);

    if (aiStats.length > 0 && aiStats[0].avgConfidence) {
      aiAccuracy = Math.round(aiStats[0].avgConfidence);
    }

    res.json({
      totalComplaints,
      resolvedComplaints,
      totalUsers,
      totalDepartments,
      avgResponseTime: avgResponseTime > 0 ? `${avgResponseTime}hrs` : 'N/A',
      satisfactionRate: satisfactionRate > 0 ? `${satisfactionRate}%` : 'N/A',
      aiAccuracy: aiAccuracy > 0 ? `${aiAccuracy}%` : 'N/A'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get public departments list (no auth required)
// @route   GET /api/public/departments
exports.getPublicDepartments = async (req, res) => {
  try {
    const departments = await Department.find()
      .select('name description category')
      .sort('name');
    res.json(departments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
