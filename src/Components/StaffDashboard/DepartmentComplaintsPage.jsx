import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFilter,
  FaSearch,
  FaEye,
  FaCheck,
  FaTimes,
  FaExclamationTriangle,
  FaClock,
  FaCheckCircle,
  FaArrowUp,
  FaArrowDown,
  FaMapMarkerAlt,
  FaSpinner
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../../Components/Context/AuthContext';

const DepartmentComplaintsPage = () => {
  const { getDepartmentComplaints, acceptStaffComplaint, rejectStaffComplaint } = useAPI();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [complaints, setComplaints] = useState([]);
  
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  
  const [actionLoading, setActionLoading] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);

  const fetchComplaints = async () => {
    try {
      const data = await getDepartmentComplaints();
      const complaintsWithId = data.map(c => ({ ...c, id: c._id }));
      setComplaints(complaintsWithId);
    } catch (err) {
      setError(err.message || 'Failed to load data');
      toast.error('Error loading complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [getDepartmentComplaints]);

  const handleAccept = async (id) => {
    setActionLoading(id);
    try {
      await acceptStaffComplaint(id, "Complaint accepted by staff and work has started.");
      toast.success("Complaint accepted");
      fetchComplaints();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    setActionLoading(selectedComplaintId);
    try {
      await rejectStaffComplaint(selectedComplaintId, rejectReason);
      toast.success("Complaint rejected");
      setShowRejectModal(false);
      setRejectReason('');
      fetchComplaints();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(null);
      setSelectedComplaintId(null);
    }
  };

  const formatLocation = (location) => {
    if (!location) return 'N/A';
    if (typeof location === 'string') return location;
    const parts = [];
    if (location.area) parts.push(location.area);
    if (location.street) parts.push(location.street);
    if (location.city) parts.push(location.city);
    if (location.landmark) parts.push(location.landmark);
    return parts.length > 0 ? parts.join(', ') : 'Location not specified';
  };

  const filteredComplaints = complaints.filter(c => {
    if (filter !== 'all' && c.status !== filter) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return (
        (c.complaintId && c.complaintId.toLowerCase().includes(term)) ||
        (c.title && c.title.toLowerCase().includes(term)) ||
        (c.citizen?.name && c.citizen.name.toLowerCase().includes(term)) ||
        (typeof c.citizen === 'string' && c.citizen.toLowerCase().includes(term))
      );
    }
    return true;
  });

  const sortedComplaints = [...filteredComplaints].sort((a, b) => {
    let aVal, bVal;
    if (sortBy === 'date') {
      aVal = new Date(a.createdAt);
      bVal = new Date(b.createdAt);
    } else if (sortBy === 'priority') {
      const order = { high: 3, medium: 2, low: 1 };
      aVal = order[a.priority] || 0;
      bVal = order[b.priority] || 0;
    } else if (sortBy === 'status') {
      const order = { pending: 1, 'in-progress': 2, resolved: 3, rejected: 4 };
      aVal = order[a.status] || 0;
      bVal = order[b.status] || 0;
    } else {
      aVal = a[sortBy];
      bVal = b[sortBy];
    }
    if (aVal == null) aVal = '';
    if (bVal == null) bVal = '';
    return sortOrder === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
  });

  const getStatusBadge = (status) => {
    const config = {
      pending: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: <FaClock className="mr-1" size={10} /> },
      'in-progress': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: <FaExclamationTriangle className="mr-1" size={10} /> },
      resolved: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: <FaCheckCircle className="mr-1" size={10} /> },
      rejected: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300', icon: <FaTimes className="mr-1" size={10} /> }
    };
    const { bg, text, border, icon } = config[status?.toLowerCase()] || config.pending;
    return (
      <div className={`px-2 py-1 rounded-lg ${bg} ${text} border ${border} text-xs font-medium flex items-center w-max`}>
        {icon}{status?.replace('-', ' ') || 'Unknown'}
      </div>
    );
  };

  const getPriorityBadge = (priority) => {
    const config = {
      high: 'bg-red-50 text-red-700 border-red-200',
      medium: 'bg-amber-50 text-amber-700 border-amber-200',
      low: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
    return (
      <div className={`px-2 py-1 rounded-lg ${config[priority] || config.medium} text-xs font-medium capitalize w-max`}>
        {priority || 'N/A'}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Loading complaints...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl">
        <h3 className="text-lg font-bold mb-2">Error Loading Data</h3>
        <p className="text-sm">{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 px-5 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition text-sm font-bold">Retry</button>
      </div>
    );
  }

  const statsCount = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'pending').length,
    inProgress: complaints.filter(c => c.status === 'in-progress').length,
    resolved: complaints.filter(c => c.status === 'resolved').length,
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Workload Management</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">Review and process your department's complaints.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Taskload', value: statsCount.total, color: 'blue', icon: <FaFilter /> },
          { label: 'Unassigned', value: statsCount.pending, color: 'red', icon: <FaClock /> },
          { label: 'Ongoing', value: statsCount.inProgress, color: 'amber', icon: <FaExclamationTriangle /> },
          { label: 'Completed', value: statsCount.resolved, color: 'emerald', icon: <FaCheckCircle /> },
        ].map(({ label, value, color, icon }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">{label}</p>
                <p className={`text-2xl font-bold text-${color}-600`}>{value}</p>
              </div>
              <div className={`p-2.5 bg-${color}-50 rounded-xl text-${color}-600`}>{icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Search</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                placeholder="ID, title, citizen..."
                className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50 transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status</label>
            <select value={filter} onChange={e => setFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Sort By</label>
            <div className="flex gap-2">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50">
                <option value="date">Date</option>
                <option value="priority">Priority</option>
                <option value="status">Status</option>
              </select>
              <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-3 py-2.5 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100 transition text-slate-600" title="Toggle Sort Order">
                {sortOrder === 'asc' ? <FaArrowUp size={13} /> : <FaArrowDown size={13} />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Actions</label>
            <button onClick={() => { setFilter('all'); setSearchTerm(''); setSortBy('date'); setSortOrder('desc'); }}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100 transition text-sm font-semibold text-slate-700">
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Complaint', 'Citizen', 'Category', 'Status', 'Priority', 'Actions'].map(h => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {sortedComplaints.length === 0 ? (
                <tr><td colSpan="6" className="px-5 py-12 text-center text-slate-400 font-medium">No complaints found.</td></tr>
              ) : (
                sortedComplaints.map(complaint => (
                  <tr key={complaint.id} className="hover:bg-slate-50/60 transition-colors group">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                          <FaExclamationTriangle className="text-blue-500" size={13} />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 text-sm truncate max-w-[180px]">{complaint.title}</p>
                          <p className="text-xs text-slate-400 font-medium mt-0.5">#{complaint.complaintId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-sm font-semibold text-slate-800">{complaint.citizen?.name || 'Anonymous'}</p>
                      <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-0.5">
                        <FaMapMarkerAlt size={9} />
                        {formatLocation(complaint.location).slice(0, 25)}{formatLocation(complaint.location).length > 25 ? '...' : ''}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-sm font-semibold text-slate-700">{complaint.category || 'N/A'}</p>
                    </td>
                    <td className="px-5 py-3.5">{getStatusBadge(complaint.status)}</td>
                    <td className="px-5 py-3.5">{getPriorityBadge(complaint.priority)}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <Link to={`/staff/complaints/${complaint.id}`}
                          className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition" title="View Details">
                          <FaEye size={13} />
                        </Link>
                        {complaint.status === 'pending' && (
                          <>
                            <button onClick={() => handleAccept(complaint.id)}
                              disabled={actionLoading === complaint.id}
                              className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition" title="Accept">
                              {actionLoading === complaint.id ? <FaSpinner className="animate-spin" size={13}/> : <FaCheck size={13} />}
                            </button>
                            <button onClick={() => { setSelectedComplaintId(complaint.id); setShowRejectModal(true); }}
                              disabled={actionLoading === complaint.id}
                              className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition" title="Reject">
                              <FaTimes size={13} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl shadow-slate-900/20">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <FaExclamationTriangle className="text-rose-600" />
                Reject Complaint
              </h3>
              <button onClick={() => { setShowRejectModal(false); setSelectedComplaintId(null); setRejectReason(''); }} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition">
                <FaTimes size={18} />
              </button>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600 mb-3">Please provide a reason for rejecting this complaint:</p>
              <textarea
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-400 transition-all font-medium text-slate-800 min-h-[120px]"
                placeholder="Case type not in jurisdiction? Insufficient evidence? Duplicate?"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
              />
              <div className="flex gap-3 justify-end mt-5">
                <button
                  onClick={() => { setShowRejectModal(false); setSelectedComplaintId(null); setRejectReason(''); }}
                  className="px-5 py-2.5 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReject}
                  className="px-5 py-2.5 bg-rose-600 text-white rounded-xl font-semibold shadow-md shadow-rose-500/25 hover:bg-rose-700 transition-all text-sm flex items-center gap-2"
                >
                  {actionLoading === selectedComplaintId ? <FaSpinner className="animate-spin" /> : 'Confirm Rejection'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepartmentComplaintsPage;