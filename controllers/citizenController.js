const Complaint = require('../models/Complaint');
const Feedback = require('../models/Feedback');
const User = require('../models/User');
const Department = require('../models/Department'); // Needed for auto-assignment
const aiService = require('../services/aiService');
const socket = require('../socket');

// @desc    Get citizen's complaints
// @route   GET /api/citizen/complaints
exports.getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ citizen: req.user._id })
      .populate('department', 'name')
      .sort('-createdAt');
    const stats = {
      total: complaints.length,
      pending: complaints.filter(c => c.status === 'pending').length,
      inProgress: complaints.filter(c => ['processing', 'assigned', 'in-progress'].includes(c.status)).length,
      resolved: complaints.filter(c => c.status === 'resolved').length,
      aiProcessed: complaints.filter(c => c.aiData && c.aiData.confidence > 0).length,
      aiAccuracy: (() => {
        const aiComplaints = complaints.filter(c => c.aiData && c.aiData.confidence > 0);
        if (aiComplaints.length === 0) return 0;
        const avgConf = aiComplaints.reduce((sum, c) => sum + c.aiData.confidence, 0) / aiComplaints.length;
        return Math.round(avgConf);
      })()
    };
    res.json({ complaints, stats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single complaint by ID
// @route   GET /api/citizen/complaints/:id
exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      citizen: req.user._id
    }).populate('department', 'name head email phone');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json(complaint);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Submit a new complaint (with AI analysis and department auto-assignment)
// @route   POST /api/citizen/complaints
exports.submitComplaint = async (req, res) => {
  try {
    const { title, description, category, location, priority, urgencyLevel } = req.body;

    // Parse location (could be string or object)
    let parsedLocation = {};
    if (location) {
      if (typeof location === 'string') {
        try {
          parsedLocation = JSON.parse(location);
        } catch (e) {
          parsedLocation = { area: location };
        }
      } else {
        parsedLocation = location;
      }
    }

    // Handle file attachments (if any)
    const attachments = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        attachments.push({
          name: file.originalname,
          url: `/uploads/${file.filename}`,
          type: file.mimetype,
          size: file.size
        });
      });
    }

    // Create complaint object (temporarily)
    const complaint = new Complaint({
      citizen: req.user._id,
      title,
      description,
      category,
      location: parsedLocation,
      priority,
      issueImage: req.file ? `/uploads/${req.file.filename}` : undefined,
      updates: [{
        status: 'pending',
        description: 'Complaint submitted',
        by: req.user._id
      }]
    });

    // Run AI analysis
    const [categorization, fakeDetection] = await Promise.all([
      aiService.categorize(description),
      aiService.detectFake(description)
    ]);

    complaint.aiData = {
      category: categorization.category,
      confidence: categorization.confidence,
      fakeRisk: fakeDetection.risk,
      fakeScore: fakeDetection.score
    };

    // Find duplicates (optional)
    const duplicates = await aiService.findDuplicates(description, 3);
    const duplicateThreshold = 75;
    const duplicateMatches = duplicates.filter(d => d.similarity >= duplicateThreshold);
    if (duplicateMatches.length > 0) {
      // PREVENT saving duplicate complaints entirely
      const similarityPercentage = Math.round(duplicateMatches[0].similarity);
      return res.status(409).json({ message: `Duplicate blocked! Exact copy detected (${similarityPercentage}% match).` });
    } else {
      complaint.aiData.status = 'categorized';
      if (duplicates.length > 0) {
        complaint.aiData.similarTexts = duplicates.map(d => d.text);
      }
    }

    // **Auto-assign department based on AI category**
    if (categorization.category) {
      // Case‑insensitive match on department category
      const dept = await Department.findOne({
        category: { $regex: new RegExp(`^${categorization.category}$`, 'i') }
      });
      if (dept) {
        complaint.department = dept._id;
      }
    }

    // Save complaint with department assigned
    await complaint.save();

    // Add complaint to ML duplicate index dynamically
    await aiService.addDuplicate(description);

    // Real-time notification to department staff
    if (complaint.department) {
      socket.notifyDepartment(complaint.department.toString(), {
        type: 'NEW_COMPLAINT',
        message: `New ${complaint.category || 'complaint'} submitted`,
        complaint: {
          _id: complaint._id,
          title: complaint.title,
          priority: complaint.priority,
          complaintId: complaint.complaintId,
          status: 'pending'
        }
      });
    }

    res.status(201).json({
      complaintId: complaint.complaintId,
      _id: complaint._id,
      aiData: complaint.aiData,
      duplicateDetected: complaint.aiData.status === 'duplicate'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Track complaint publicly (no auth required)
// @route   GET /api/citizen/track/:complaintId
exports.trackComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.complaintId })
      .populate('citizen', 'name phone email')
      .populate('department', 'name head email phone')
      .populate('updates.by', 'name role');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    const publicData = {
      id: complaint.complaintId,
      title: complaint.title,
      description: complaint.description,
      status: complaint.status,
      priority: complaint.priority,
      department: complaint.department?.name,
      departmentContact: complaint.department?.phone,
      departmentEmail: complaint.department?.email,
      citizenName: complaint.citizen?.name,
      citizenContact: complaint.citizen?.phone,
      assignedOfficer: complaint.updates.find(u => u.status === 'assigned')?.by?.name,
      submittedDate: complaint.createdAt.toISOString().split('T')[0],
      submittedTime: complaint.createdAt.toLocaleTimeString(),
      lastUpdated: complaint.updatedAt.toLocaleDateString(),
      lastUpdateTime: complaint.updatedAt.toLocaleTimeString(),
      location: complaint.location,
      estimatedCompletion: complaint.estimatedCompletion,
      aiData: complaint.aiData,
      updates: complaint.updates
    };
    res.json(publicData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Submit feedback for a resolved complaint
// @route   POST /api/citizen/feedback/:complaintId
exports.submitFeedback = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.complaintId, citizen: req.user._id });
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    if (complaint.status !== 'resolved') {
      return res.status(400).json({ message: 'Feedback can only be given for resolved complaints' });
    }
    const feedback = new Feedback({
      complaint: complaint._id,
      citizen: req.user._id,
      ...req.body
    });
    await feedback.save();

    complaint.feedbackGiven = true;
    await complaint.save();

    res.status(201).json({ message: 'Feedback submitted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get dashboard stats for citizen
// @route   GET /api/citizen/dashboard-stats
exports.getDashboardStats = async (req, res) => {
  try {
    const complaints = await Complaint.find({ citizen: req.user._id }).sort('-createdAt');
    const stats = {
      totalComplaints: complaints.length,
      pendingComplaints: complaints.filter(c => c.status === 'pending').length,
      inProgressComplaints: complaints.filter(c => ['processing', 'assigned', 'in-progress'].includes(c.status)).length,
      resolvedComplaints: complaints.filter(c => c.status === 'resolved').length,
      pendingFeedback: complaints.filter(c => c.status === 'resolved' && !c.feedbackGiven).length,
      aiProcessed: complaints.filter(c => c.aiData && c.aiData.confidence > 0).length,
    };

    // Also return recent complaints for the dashboard
    const recentComplaints = complaints.slice(0, 5);

    res.json({ stats, recentComplaints });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update citizen profile
// @route   PUT /api/citizen/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (address) user.address = address;

    user.updatedAt = Date.now();
    await user.save();

    res.json({ message: 'Profile updated', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


// @desc    Change citizen password
// @route   POST /api/citizen/change-password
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