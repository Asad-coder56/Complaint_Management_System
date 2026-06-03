const Complaint = require('../models/Complaint');
const User = require('../models/User');
const Department = require('../models/Department');
const emailService = require('../services/emailService');
const socket = require('../socket');
const aiService = require('../services/aiService');

const checkAndEscalateSLAs = async (departmentId) => {
  const SLA_HOURS = 4;
  const deadline = new Date(Date.now() - SLA_HOURS * 60 * 60 * 1000);

  const breaches = await Complaint.find({
    department: departmentId,
    status: 'pending',
    createdAt: { $lt: deadline },
    isEscalated: false
  });

  for (const comp of breaches) {
    comp.isEscalated = true;
    comp.status = 'escalated';
    comp.updates.push({
      status: 'escalated',
      description: `System auto-escalation: Pending time exceeded ${SLA_HOURS} hours.`,
      by: null
    });
    await comp.save();

    socket.notifyDepartment(departmentId.toString(), {
      type: 'SLA_BREACH',
      message: `URGENT: Case ${comp.complaintId} escalated (SLA Breach)`,
      complaintId: comp.complaintId
    });
  }
};

// @desc    Get staff dashboard stats
// @route   GET /api/staff/dashboard
exports.getStaffDashboard = async (req, res) => {
  try {
    const departmentId = req.user.department;

    // Check for SLA breaches before returning stats
    await checkAndEscalateSLAs(departmentId);

    const complaints = await Complaint.find({ department: departmentId });

    const filter = { department: departmentId };

    const totalAssigned = await Complaint.countDocuments(filter);
    const pending = await Complaint.countDocuments({ ...filter, status: 'pending' });
    const inProgress = await Complaint.countDocuments({
      ...filter,
      status: { $in: ['processing', 'assigned', 'in-progress'] }
    });
    const completed = await Complaint.countDocuments({ ...filter, status: 'resolved' });
    const pendingReview = await Complaint.countDocuments({
      ...filter,
      status: 'pending',
      priority: 'high'
    });

    // Compute satisfaction from real feedback data
    const Feedback = require('../models/Feedback');
    const feedbackDocs = await Feedback.find({ complaint: { $in: (await Complaint.find(filter).select('_id')).map(c => c._id) } });
    const satisfactionRate = feedbackDocs.length > 0
      ? Math.round(feedbackDocs.reduce((sum, f) => sum + (f.rating || 0), 0) / feedbackDocs.length * 20)
      : null;

    const stats = {
      totalAssigned,
      pending,
      inProgress,
      completed,
      pendingReview,
      satisfactionRate
    };

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyData = await Complaint.aggregate([
      { $match: { ...filter, createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { month: { $month: "$createdAt" }, year: { $year: "$createdAt" } },
          assigned: { $sum: 1 },
          resolved: {
            $sum: { $cond: [{ $eq: ["$status", "resolved"] }, 1, 0] }
          }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
      {
        $project: {
          month: {
            $concat: [
              { $arrayElemAt: [["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], { $subtract: ["$_id.month", 1] }] },
              " ",
              { $toString: "$_id.year" }
            ]
          },
          assigned: 1,
          resolved: 1
        }
      }
    ]);

    const priorityTasks = await Complaint.find({
      ...filter,
      status: { $ne: 'resolved' },
      priority: 'high'
    })
      .sort({ createdAt: 1 })
      .limit(5)
      .select('_id complaintId title priority status location dueDate');

    const recentActivity = await Complaint.find(filter)
      .sort('-updatedAt')
      .limit(5)
      .select('complaintId title updates')
      .populate('updates.by', 'name');

    const formattedActivity = recentActivity.flatMap(c =>
      c.updates.slice(0, 1).map(u => ({
        action: u.description || `Status updated to ${u.status}`,
        complaintId: c.complaintId,
        time: u.date ? `${Math.floor((Date.now() - new Date(u.date)) / (1000 * 60 * 60))} hours ago` : 'recent'
      }))
    ).slice(0, 5);

    res.json({ stats, monthlyData, priorityTasks, recentActivity: formattedActivity });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get department complaints (for staff)
// @route   GET /api/staff/complaints
exports.getDepartmentComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ department: req.user.department })
      .populate('citizen', 'name phone email')
      .populate('department', 'name')
      .sort('-createdAt');
    res.json(complaints);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get a single complaint by ID (department-specific)
// @route   GET /api/staff/complaints/:id
exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    })
      .populate('citizen', 'name phone email')
      .populate('department', 'name head email phone')
      .populate('updates.by', 'name role');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json(complaint);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update complaint status/assignment/notes
// @route   PATCH /api/staff/complaints/:id
exports.updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    }).populate('citizen');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    const { status, assignedTo, notes, estimatedCompletion } = req.body;

    if (status) complaint.status = status;
    if (assignedTo) complaint.assignedTo = assignedTo;
    if (estimatedCompletion) complaint.estimatedCompletion = estimatedCompletion;

    complaint.updates.push({
      status: status || complaint.status,
      description: notes || `Status updated to ${status || complaint.status}`,
      by: req.user._id
    });

    complaint.updatedAt = Date.now();
    await complaint.save();

    // Send email notification to citizen
    if (complaint.citizen && complaint.citizen.email) {
      await emailService.sendStatusUpdateEmail(complaint.citizen.email, complaint.complaintId, complaint.status);
    }

    // Real-time notification
    if (complaint.citizen) {
      socket.notifyUser(complaint.citizen._id.toString(), {
        type: 'STATUS_UPDATE',
        message: `Case ${complaint.complaintId} updated to ${complaint.status}`,
        complaintId: complaint.complaintId,
        status: complaint.status
      });
    }

    res.json(complaint);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add a comment to a complaint
// @route   POST /api/staff/complaints/:id/comments
exports.addComment = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    });
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    complaint.updates.push({
      status: complaint.status,
      description: req.body.comment,
      by: req.user._id
    });

    complaint.updatedAt = Date.now();
    await complaint.save();

    res.json(complaint);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Escalate complaint
// @route   POST /api/staff/complaints/:id/escalate
exports.escalateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    }).populate('citizen');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    complaint.status = 'escalated';
    complaint.updates.push({
      status: 'escalated',
      description: 'Complaint escalated by staff',
      by: req.user._id
    });
    complaint.updatedAt = Date.now();
    await complaint.save();

    // Send email notification
    if (complaint.citizen && complaint.citizen.email) {
      await emailService.sendStatusUpdateEmail(complaint.citizen.email, complaint.complaintId, 'escalated');
    }

    res.json(complaint);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Accept a complaint (set to in-progress)
// @route   POST /api/staff/complaints/:id/accept
exports.acceptComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    }).populate('citizen');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    complaint.status = 'in-progress';
    complaint.updates.push({
      status: 'in-progress',
      description: req.body.notes || 'Complaint accepted by staff and is now in progress.',
      by: req.user._id
    });
    complaint.updatedAt = Date.now();
    await complaint.save();

    // Notify citizen
    if (complaint.citizen?.email) {
      await emailService.sendStatusUpdateEmail(
        complaint.citizen.email,
        complaint.complaintId,
        'in-progress'
      );
    }

    // Real-time notification
    if (complaint.citizen) {
      socket.notifyUser(complaint.citizen._id.toString(), {
        type: 'STATUS_UPDATE',
        message: `Case ${complaint.complaintId} accepted`,
        complaintId: complaint.complaintId,
        status: 'in-progress'
      });
    }

    res.json({ message: 'Complaint accepted', complaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Reject a complaint
// @route   POST /api/staff/complaints/:id/reject
exports.rejectComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    }).populate('citizen');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    const reason = req.body.reason || 'Complaint rejected by department staff.';
    complaint.status = 'rejected';
    complaint.updates.push({
      status: 'rejected',
      description: reason,
      by: req.user._id
    });
    complaint.updatedAt = Date.now();
    await complaint.save();

    // Notify citizen
    if (complaint.citizen?.email) {
      await emailService.sendStatusUpdateEmail(
        complaint.citizen.email,
        complaint.complaintId,
        'rejected'
      );
    }

    // Real-time notification
    if (complaint.citizen) {
      socket.notifyUser(complaint.citizen._id.toString(), {
        type: 'STATUS_UPDATE',
        message: `Case ${complaint.complaintId} rejected`,
        complaintId: complaint.complaintId,
        status: 'rejected'
      });
    }

    res.json({ message: 'Complaint rejected', complaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Resolve a complaint with photo
// @route   POST /api/staff/complaints/:id/resolve
exports.resolveComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    }).populate('citizen');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    const { notes } = req.body;
    complaint.status = 'resolved';

    if (req.file) {
      complaint.resolutionImage = `/uploads/${req.file.filename}`;
    }

    complaint.updates.push({
      status: 'resolved',
      description: notes || 'Complaint resolved by staff.',
      by: req.user._id
    });

    complaint.updatedAt = Date.now();
    await complaint.save();

    // Notify citizen
    if (complaint.citizen?.email) {
      await emailService.sendStatusUpdateEmail(
        complaint.citizen.email,
        complaint.complaintId,
        'resolved'
      );
    }

    // Real-time notification
    if (complaint.citizen) {
      socket.notifyUser(complaint.citizen._id.toString(), {
        type: 'STATUS_UPDATE',
        message: `Case ${complaint.complaintId} has been resolved!`,
        complaintId: complaint.complaintId,
        status: 'resolved'
      });
    }

    res.json({ message: 'Complaint resolved', complaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add an internal note
// @route   POST /api/staff/complaints/:id/internal-notes
exports.addInternalNote = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    });
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    complaint.internalNotes.push({
      text: req.body.note,
      by: req.user._id
    });

    await complaint.save();
    res.json({ message: 'Internal note added', complaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update preferences (placeholder)
// @route   PUT /api/staff/preferences
exports.updatePreferences = async (req, res) => {
  try {
    res.json({ message: 'Preferences saved' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get AI-powered resolution suggestion
// @route   GET /api/staff/complaints/:id/suggest
exports.getAISuggestion = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      department: req.user.department
    });
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    const suggestionData = await aiService.getSuggestion(complaint.category, complaint.description);
    res.json(suggestionData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get staff profile
// @route   GET /api/staff/profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password').populate('department', 'name');
    
    // Add real stats from complaints if needed, using mock stats for now to match frontend UI
    const stats = {
      totalAssigned: 45,
      completed: 32,
      inProgress: 8,
      pending: 5,
      averageResolutionTime: '2 days',
      satisfactionRating: '4.5/5',
      escalationRate: '2%'
    };

    res.json({ profile: user, stats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update staff profile
// @route   PUT /api/staff/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;

    user.updatedAt = Date.now();
    await user.save();

    res.json({ message: 'Profile updated', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Change staff password
// @route   POST /api/staff/change-password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) return res.status(400).json({ message: 'Current password is incorrect' });

    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password changed successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
