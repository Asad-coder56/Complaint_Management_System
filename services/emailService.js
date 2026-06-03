const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.sendStatusUpdateEmail = async (citizenEmail, complaintId, newStatus) => {
  const statusMap = {
    pending: 'Pending',
    'in-progress': 'In Progress',
    resolved: 'Resolved',
    rejected: 'Rejected',
    escalated: 'Escalated'
  };
  const statusText = statusMap[newStatus] || newStatus;

  const mailOptions = {
    to: citizenEmail,
    subject: `Complaint #${complaintId} status updated`,
    html: `<p>Your complaint (ID: ${complaintId}) has been updated to: <strong>${statusText}</strong>.</p>`
  };

  await transporter.sendMail(mailOptions);
};