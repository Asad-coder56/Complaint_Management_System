import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFilter, FaSearch, FaEye, FaClock, FaCheckCircle, FaExclamationTriangle,
  FaDownload, FaMapMarkerAlt, FaBuilding, FaCalendarAlt, FaPlusCircle,
  FaFileAlt, FaRobot, FaBrain, FaShieldAlt, FaChartLine, FaSpinner,
  FaCogs, FaRedoAlt
} from 'react-icons/fa';
import { AIStatusBadge } from '../AIIntegration';
import { useAPI } from '../../Components/Context/AuthContext';

const MyComplaintsPage = () => {
  const { getMyComplaints } = useAPI();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [aiFilter, setAiFilter] = useState('all');
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    total: 0, pending: 0, inProgress: 0, resolved: 0, aiProcessed: 0, aiAccuracy: 0
  });

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMyComplaints();
      setComplaints(data.complaints || []);
      setStats(data.stats || {});
    } catch (err) {
      setError(err.message || 'Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const processedComplaints = complaints.map(c => ({
    ...c, id: c._id,
    citizenName: c.citizen?.name || 'N/A',
    departmentName: c.department?.name || 'N/A',
    aiConfidence: c.aiData?.confidence || 0,
    aiStatus: c.aiData?.status || 'processing',
    location: typeof c.location === 'object' ? c.location.area || c.location : c.location,
    submittedDate: new Date(c.createdAt).toLocaleDateString(),
  }));

  const filteredComplaints = processedComplaints.filter(complaint => {
    if (filter !== 'all' && complaint.status !== filter) return false;
    if (aiFilter !== 'all') {
      if (aiFilter === 'ai-high-confidence' && (complaint.aiConfidence || 0) < 80) return false;
      if (aiFilter === 'ai-flagged' && complaint.aiStatus !== 'flagged') return false;
      if (aiFilter === 'ai-duplicate' && complaint.aiStatus !== 'duplicate') return false;
    }
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return (complaint.complaintId?.toLowerCase().includes(term) || complaint.title?.toLowerCase().includes(term));
    }
    return true;
  });

  const sortedComplaints = [...filteredComplaints].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
    if (sortBy === 'priority') { const p = { high: 3, medium: 2, low: 1 }; return p[b.priority] - p[a.priority]; }
    if (sortBy === 'ai-confidence') return (b.aiConfidence || 0) - (a.aiConfidence || 0);
    return 0;
  });

  const statusConfig = {
    pending: { color: 'bg-amber-50 text-amber-700 border-amber-100', icon: <FaClock />, bg: 'bg-amber-50' },
    'in-progress': { color: 'bg-blue-50 text-blue-700 border-blue-100', icon: <FaExclamationTriangle />, bg: 'bg-blue-50' },
    resolved: { color: 'bg-emerald-50 text-emerald-700 border-emerald-100', icon: <FaCheckCircle />, bg: 'bg-emerald-50' }
  };

  const priorityColors = {
    high: 'bg-red-50 text-red-700 border-red-100',
    medium: 'bg-amber-50 text-amber-700 border-amber-100',
    low: 'bg-emerald-50 text-emerald-700 border-emerald-100'
  };

  if (loading) {
    return (
      <div className="p-6 md:p-8">
        <div className="mb-8 h-8 bg-slate-200 rounded w-48"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 animate-pulse shadow-sm">
              <div className="h-4 bg-slate-100 rounded w-20 mb-2"></div>
              <div className="h-8 bg-slate-200 rounded w-16"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 md:p-8 flex items-center justify-center min-h-[60vh]">
        <div className="bg-white rounded-2xl border border-red-100 p-8 max-w-md text-center shadow-sm">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FaExclamationTriangle className="text-red-500 text-2xl" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Unable to load complaints</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button onClick={fetchData} className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all">
            <FaRedoAlt className="mr-2" /> Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-slate-900 mr-3">My Complaints</h1>
              <span className="px-2.5 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-xs font-semibold rounded-full flex items-center border border-blue-100">
                <FaRobot className="mr-1" /> AI Analyzed
              </span>
            </div>
            <p className="text-slate-500 mt-1 text-sm font-medium">View and manage all your AI-analyzed complaints</p>
          </div>
          <Link to="/citizen/submit-complaint" className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-200">
            <FaPlusCircle className="mr-2" /> New Complaint with AI
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          { label: 'Total Complaints', value: stats.total, sub: `${stats.aiProcessed} AI processed`, icon: FaFileAlt, iconBg: 'bg-blue-50', iconColor: 'text-blue-600' },
          { label: 'Pending', value: stats.pending, icon: FaClock, iconBg: 'bg-amber-50', iconColor: 'text-amber-600' },
          { label: 'AI Accuracy', value: `${stats.aiAccuracy}%`, icon: FaShieldAlt, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
          { label: 'AI Insights', value: stats.aiProcessed, icon: FaBrain, iconBg: 'bg-purple-50', iconColor: 'text-purple-600' }
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</h3>
                {stat.sub && <p className="text-xs text-slate-400 mt-1"><FaRobot className="inline mr-1" />{stat.sub}</p>}
              </div>
              <div className={`p-3 rounded-xl ${stat.iconBg}`}><stat.icon className={`text-xl ${stat.iconColor}`} /></div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-2.5 text-slate-400" />
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search by ID or title..."
              className="pl-10 w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none text-sm font-medium transition-all" />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium">
            <option value="all">All Status</option><option value="pending">Pending</option><option value="in-progress">In Progress</option><option value="resolved">Resolved</option>
          </select>
          <select value={aiFilter} onChange={(e) => setAiFilter(e.target.value)} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium">
            <option value="all">All AI</option><option value="ai-high-confidence">High Confidence</option><option value="ai-flagged">Flagged</option><option value="ai-duplicate">Duplicates</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium">
            <option value="newest">Newest</option><option value="oldest">Oldest</option><option value="priority">Priority</option><option value="ai-confidence">AI Confidence</option>
          </select>
          <button onClick={() => { setFilter('all'); setSearchTerm(''); setAiFilter('all'); setSortBy('newest'); }}
            className="px-4 py-2 text-blue-600 hover:text-blue-800 text-sm font-semibold">Clear</button>
        </div>
      </div>

      {/* Complaints List */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="px-6 py-3 border-b border-slate-100 bg-slate-50/50">
          <p className="text-sm text-slate-500 font-medium">{sortedComplaints.length} complaints found</p>
        </div>

        {sortedComplaints.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-50 rounded-2xl flex items-center justify-center">
              <FaRobot className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No complaints found</h3>
            <p className="text-slate-500 mb-4 text-sm">Try adjusting your filters or submit a new complaint</p>
            <Link to="/citizen/submit-complaint" className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700">
              Submit New Complaint with AI
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {sortedComplaints.map((complaint) => (
              <div key={complaint.id} className="p-5 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start space-x-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${statusConfig[complaint.status]?.bg || 'bg-slate-50'}`}>
                        {statusConfig[complaint.status]?.icon || <FaFileAlt />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <Link to={`/citizen/complaints/${complaint.id}`} className="text-sm font-semibold text-slate-900 hover:text-blue-600 truncate">{complaint.title}</Link>
                          <span className={`ml-2 px-2.5 py-1 text-xs font-semibold rounded-full border ${priorityColors[complaint.priority]}`}>{complaint.priority?.toUpperCase()}</span>
                        </div>
                        <div className="flex items-center mb-2">
                          <AIStatusBadge status={complaint.aiStatus || 'processing'} confidence={complaint.aiConfidence} category={complaint.category} />
                        </div>
                        <div className="flex flex-wrap gap-2 mb-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusConfig[complaint.status]?.color}`}>
                            {complaint.status?.charAt(0).toUpperCase() + complaint.status?.slice(1).replace('-', ' ')}
                          </span>
                          <span className="inline-flex items-center text-xs text-slate-500 font-medium"><FaBuilding className="w-3 h-3 mr-1" />{complaint.departmentName}</span>
                          <span className="inline-flex items-center text-xs text-slate-500 font-medium"><FaMapMarkerAlt className="w-3 h-3 mr-1" />{complaint.location}</span>
                        </div>
                        <div className="flex items-center text-xs text-slate-400 font-medium">
                          <FaCalendarAlt className="w-3 h-3 mr-1" /><span>Submitted: {complaint.submittedDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4">
                    <Link to={`/citizen/complaints/${complaint.id}`} className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-xl transition-colors" title="View Details">
                      <FaEye className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyComplaintsPage;