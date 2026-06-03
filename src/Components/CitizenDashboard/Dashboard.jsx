import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaRobot, FaPlusCircle, FaSearch, FaFileAlt, FaUserCircle,
  FaSpinner, FaRedoAlt, FaCheckCircle, FaClock, FaCogs,
  FaArrowRight, FaCalendarAlt, FaExclamationCircle, FaStar
} from 'react-icons/fa';
import { useAPI } from '../../Components/Context/AuthContext';
import FeedbackModal from './FeedbackModal';

const CitizenDashboard = () => {
  const { getCitizenDashboard, user, submitFeedback } = useAPI();
  const [stats, setStats] = useState(null);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Feedback specific state
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCitizenDashboard();
      setStats(data.stats || {});
      setRecentComplaints(data.recentComplaints || []);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const openFeedback = (complaint) => {
    setSelectedComplaint(complaint);
    setShowFeedbackModal(true);
  };

  const handleFeedbackSubmit = async (complaintId, feedbackData) => {
    await submitFeedback(complaintId, feedbackData);
    fetchDashboardData();
  };

  const StatSkeleton = () => (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 animate-pulse shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="h-4 bg-slate-100 rounded w-20 mb-3"></div>
          <div className="h-8 bg-slate-200 rounded w-16"></div>
        </div>
        <div className="p-4 bg-slate-100 rounded-xl w-12 h-12"></div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="p-6 md:p-8">
        <div className="mb-8 space-y-4">
          <div className="h-10 bg-slate-200 rounded-lg w-64"></div>
          <div className="h-4 bg-slate-200 rounded-lg w-96"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {[1, 2, 3, 4, 5].map(i => <StatSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 md:p-8 flex items-center justify-center min-h-[60vh]">
        <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-12 max-w-md text-center">
          <div className="w-20 h-20 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FaExclamationCircle className="text-red-500 text-4xl" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Dashboard Error</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="w-full inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-200"
          >
            <FaRedoAlt className="mr-2" /> Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total', value: stats.totalComplaints, icon: FaFileAlt, color: 'blue' },
    { label: 'Pending', value: stats.pendingComplaints, icon: FaClock, color: 'amber' },
    { label: 'Progress', value: stats.inProgressComplaints, icon: FaCogs, color: 'indigo' },
    { label: 'Resolved', value: stats.resolvedComplaints, icon: FaCheckCircle, color: 'emerald' },
    { label: 'AI Processed', value: stats.aiProcessed, icon: FaRobot, color: 'purple' },
  ];

  const colorMap = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', gradient: 'from-blue-500 to-blue-600' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-600', gradient: 'from-amber-500 to-amber-600' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', gradient: 'from-indigo-500 to-indigo-600' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', gradient: 'from-emerald-500 to-emerald-600' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', gradient: 'from-purple-500 to-purple-600' },
  };

  const getStatusInfo = (status) => {
    const s = (status || '').toLowerCase();
    if (s === 'resolved') return { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: <FaCheckCircle /> };
    if (s === 'in-progress' || s === 'processing' || s === 'assigned') return { bg: 'bg-blue-50', text: 'text-blue-700', icon: <FaCogs /> };
    if (s === 'rejected') return { bg: 'bg-rose-50', text: 'text-rose-700', icon: <FaExclamationCircle /> };
    return { bg: 'bg-amber-50', text: 'text-amber-700', icon: <FaClock /> };
  };

  const pendingFeedbackComplaints = recentComplaints.filter(c => c.status === 'resolved' && !c.feedbackGiven);

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{user?.name || 'Citizen'}</span>
          </h1>
          <p className="text-slate-500 mt-2 text-base font-medium">
            Monitor your reports and community impact in real-time.
          </p>
        </div>
        <Link
          to="/citizen/submit-complaint"
          className="inline-flex items-center px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-200"
        >
          <FaPlusCircle className="mr-2" />
          File New Complaint
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
        {statCards.map((stat, idx) => {
          const colors = colorMap[stat.color];
          return (
            <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-slate-800 mt-1">{stat.value || 0}</h3>
                </div>
                <div className={`p-3 rounded-xl ${colors.bg} ${colors.text} group-hover:scale-110 transition-transform`}>
                  <stat.icon className="text-xl" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pending Feedback Alert */}
      {pendingFeedbackComplaints.length > 0 && (
        <div className="mb-8 bg-gradient-to-r from-rose-500 to-rose-600 rounded-2xl p-6 text-white shadow-lg shadow-rose-100 relative overflow-hidden group">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-2xl group-hover:rotate-12 transition-transform">
                <FaStar />
              </div>
              <div>
                <h3 className="text-lg font-bold">Feedback Required</h3>
                <p className="text-rose-100 font-medium text-sm">{pendingFeedbackComplaints.length} of your cases were resolved. Help us improve with your feedback!</p>
              </div>
            </div>
            <button
              onClick={() => openFeedback(pendingFeedbackComplaints[0])}
              className="px-5 py-2.5 bg-white text-rose-600 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-rose-50 transition-colors shadow-md"
            >
              Give Feedback
            </button>
          </div>
          <FaCheckCircle className="absolute -bottom-8 -right-8 text-[12rem] text-white/5 group-hover:scale-110 transition-transform duration-700" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content: Recent Complaints */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden min-h-[400px]">
            <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-slate-50">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
                <p className="text-sm text-slate-400 mt-0.5">Latest 5 updates from your reports</p>
              </div>
              <Link to="/citizen/complaints" className="text-sm font-semibold text-blue-600 hover:text-indigo-600 flex items-center bg-blue-50 px-4 py-2 rounded-xl transition-colors">
                View History <FaArrowRight className="ml-2" />
              </Link>
            </div>

            <div className="p-4">
              {recentComplaints.length > 0 ? (
                <div className="space-y-2">
                  {recentComplaints.map((complaint) => {
                    const status = getStatusInfo(complaint.status);
                    return (
                      <div key={complaint._id || complaint.id} className="group p-4 rounded-xl border border-transparent hover:border-slate-100 hover:bg-slate-50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-xl ${status.bg} ${status.text} flex items-center justify-center text-lg`}>
                            {status.icon}
                          </div>
                          <div>
                            <h4 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                              {complaint.title}
                            </h4>
                            <div className="flex items-center space-x-3 mt-1">
                              <span className="text-xs font-medium text-slate-400 flex items-center">
                                <FaCalendarAlt className="mr-1" /> {new Date(complaint.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {complaint.status === 'resolved' && !complaint.feedbackGiven ? (
                            <button
                              onClick={() => openFeedback(complaint)}
                              className="px-3 py-1.5 bg-amber-50 text-amber-600 border border-amber-100 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-amber-100 transition-all"
                            >
                              Rate Result
                            </button>
                          ) : (
                            <span className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider ${status.bg} ${status.text}`}>
                              {complaint.status}
                            </span>
                          )}
                          <Link to={`/citizen/complaints/${complaint._id}`} className="p-2 text-slate-300 hover:text-blue-600 hover:bg-white rounded-lg transition-all">
                            <FaArrowRight />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-16 flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
                    <FaFileAlt className="text-slate-200 text-3xl" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">No Complaints Yet</h4>
                  <p className="text-slate-500 mt-2 max-w-xs mx-auto text-sm">
                    Your recent reports will appear here. Click the button above to file your first complaint.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar: Quick Actions & Profile */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-base font-bold text-slate-900 mb-5 flex items-center">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center mr-3 shadow-md shadow-blue-500/20">
                <FaCogs className="text-white text-sm" />
              </span>
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                { to: '/citizen/submit-complaint', icon: FaRobot, name: 'AI Submission', desc: 'Auto-route your issue' },
                { to: '/citizen/track-complaint', icon: FaSearch, name: 'Status Tracker', desc: 'Find report by ID' },
                { to: '/citizen/profile', icon: FaUserCircle, name: 'Account Settings', desc: 'Update your details' }
              ].map((action, i) => (
                <Link key={i} to={action.to} className="group flex items-center p-3 rounded-xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/50 transition-all">
                  <div className="p-3 rounded-xl bg-slate-50 group-hover:bg-white transition-colors text-slate-400 group-hover:text-blue-600">
                    <action.icon className="text-lg" />
                  </div>
                  <div className="ml-3">
                    <p className="font-semibold text-slate-800 text-sm">{action.name}</p>
                    <p className="text-xs text-slate-400">{action.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-2">Need Help?</h3>
              <p className="text-indigo-100 text-sm leading-relaxed mb-5">
                Our AI-driven system automatically routes your complaints for faster resolution.
              </p>
              <Link to="/contact" className="inline-flex items-center font-semibold text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all">
                Contact Support <FaArrowRight className="ml-2" />
              </Link>
            </div>
            <FaRobot className="absolute -bottom-4 -right-4 text-8xl text-white/5 group-hover:scale-110 transition-transform duration-500" />
          </div>
        </div>
      </div>

      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        complaint={selectedComplaint}
        onSubmit={handleFeedbackSubmit}
      />
    </div>
  );
};

export default CitizenDashboard;