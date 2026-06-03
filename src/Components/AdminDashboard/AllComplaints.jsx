import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFilter,
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaDownload,
  FaExclamationTriangle,
  FaClock,
  FaCheckCircle,
  FaArrowUp,
  FaArrowDown,
  FaCalendarAlt,
  FaUser,
  FaBuilding,
  FaChartBar,
  FaPlus,
  FaTimes,
  FaMapMarkerAlt,
  FaPhone,
  FaUserCircle,
  FaSpinner
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAPI } from '../../Components/Context/AuthContext';

const AllComplaintsPage = () => {
  const {
    getAllComplaints,
    deleteAdminComplaint,
    updateAdminComplaint,
    addAdminComplaint,
    getAllUsers,
    getAllDepartments,
  } = useAPI();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [citizens, setCitizens] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [complaintToDelete, setComplaintToDelete] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    highPriority: 0
  });

  // Form state for adding new complaint
  const [newComplaint, setNewComplaint] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'medium',
    location: '',
    citizenId: '',
    departmentId: '',
    status: 'pending'
  });

  // Fetch all required data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [complaintsData, usersData, deptsData] = await Promise.all([
          getAllComplaints(),
          getAllUsers(),
          getAllDepartments()
        ]);

        // Ensure each complaint has an 'id' field (using _id from backend)
        const complaintsWithId = complaintsData.complaints.map(c => ({ ...c, id: c._id }));
        setComplaints(complaintsWithId);
        setStats(complaintsData.stats);

        // Filter users to only citizens
        setCitizens(usersData.users.filter(u => u.role === 'citizen'));
        setDepartments(deptsData);
      } catch (err) {
        setError(err.message || 'Failed to load data');
        toast.error('Error loading complaints');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [getAllComplaints, getAllUsers, getAllDepartments]);

  // Format location object or string into a readable address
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

  // Filter complaints based on status and search term
  const filteredComplaints = complaints.filter(c => {
    if (filter !== 'all' && c.status !== filter) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return (
        (c.id && c.id.toLowerCase().includes(term)) ||
        (c.title && c.title.toLowerCase().includes(term)) ||
        (c.citizen?.name && c.citizen.name.toLowerCase().includes(term)) ||
        (typeof c.citizen === 'string' && c.citizen.toLowerCase().includes(term))
      );
    }
    return true;
  });

  // Sort complaints
  const sortedComplaints = [...filteredComplaints].sort((a, b) => {
    let aVal, bVal;
    if (sortBy === 'date') {
      aVal = new Date(a.submittedDate || a.createdAt);
      bVal = new Date(b.submittedDate || b.createdAt);
    } else if (sortBy === 'priority') {
      const order = { high: 3, medium: 2, low: 1 };
      aVal = order[a.priority] || 0;
      bVal = order[b.priority] || 0;
    } else if (sortBy === 'status') {
      const order = { pending: 1, 'in-progress': 2, resolved: 3 };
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

  // Helper to render status badge
  const getStatusBadge = (status) => {
    const config = {
      pending: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: <FaClock className="mr-1" size={10} /> },
      'in-progress': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: <FaExclamationTriangle className="mr-1" size={10} /> },
      resolved: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: <FaCheckCircle className="mr-1" size={10} /> }
    };
    const { bg, text, border, icon } = config[status] || config.pending;
    return (
      <div className={`px-2 py-1 rounded-lg ${bg} ${text} border ${border} text-xs font-medium flex items-center`}>
        {icon}{status?.replace('-', ' ') || 'Unknown'}
      </div>
    );
  };

  const getDuplicateBadge = (complaint) => {
    const isDuplicate = complaint.aiData?.status === 'duplicate' || complaint.aiData?.duplicateConfidence >= 75;
    if (!isDuplicate) return null;

    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full bg-orange-100 text-orange-700 border border-orange-200 text-[10px] font-semibold mt-1">
        <FaExclamationTriangle className="mr-1" size={10} />
        Duplicate{complaint.aiData?.duplicateConfidence ? ` ${Math.round(complaint.aiData.duplicateConfidence)}%` : ''}
      </span>
    );
  };

  // Helper to render priority badge
  const getPriorityBadge = (priority) => {
    const config = {
      high: 'bg-red-50 text-red-700 border-red-200',
      medium: 'bg-amber-50 text-amber-700 border-amber-200',
      low: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
    return (
      <div className={`px-2 py-1 rounded-lg ${config[priority] || config.medium} text-xs font-medium capitalize`}>
        {priority || 'N/A'}
      </div>
    );
  };

  // Delete complaint handler (opens modal)
  const confirmDelete = (complaint) => {
    setComplaintToDelete(complaint);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!complaintToDelete) return;
    try {
      await deleteAdminComplaint(complaintToDelete.id);
      setComplaints(complaints.filter(c => c.id !== complaintToDelete.id));
      toast.success('Complaint deleted successfully');
      setShowDeleteModal(false);
      setComplaintToDelete(null);
    } catch (err) {
      toast.error(err.message || 'Failed to delete complaint');
    }
  };

  // Add complaint submit handler
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await addAdminComplaint(newComplaint);
      toast.success('Complaint added successfully');
      setShowAddModal(false);

      // Refresh the list
      const data = await getAllComplaints();
      const complaintsWithId = data.complaints.map(c => ({ ...c, id: c._id }));
      setComplaints(complaintsWithId);
      setStats(data.stats);

      // Reset form
      setNewComplaint({
        title: '',
        description: '',
        category: '',
        priority: 'medium',
        location: '',
        citizenId: '',
        departmentId: '',
        status: 'pending'
      });
    } catch (err) {
      toast.error(err.message || 'Failed to add complaint');
    }
  };

  // Edit complaint submit handler
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateAdminComplaint(selectedComplaint.id, selectedComplaint);
      toast.success('Complaint updated successfully');
      setShowEditModal(false);

      // Refresh list
      const data = await getAllComplaints();
      const complaintsWithId = data.complaints.map(c => ({ ...c, id: c._id }));
      setComplaints(complaintsWithId);
      setStats(data.stats);
    } catch (err) {
      toast.error(err.message || 'Failed to update complaint');
    }
  };

  // Loading state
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

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">All Complaints</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">View and manage all complaints in the system</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold"
        >
          <FaPlus size={13} /> Add New Complaint
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total', value: stats.total, color: 'blue', icon: <FaExclamationTriangle /> },
          { label: 'Pending', value: stats.pending, color: 'red', icon: <FaClock /> },
          { label: 'In Progress', value: stats.inProgress, color: 'amber', icon: <FaExclamationTriangle /> },
          { label: 'Resolved', value: stats.resolved, color: 'emerald', icon: <FaCheckCircle /> },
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
                className="px-3 py-2.5 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100 transition text-slate-600">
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
                          {getDuplicateBadge(complaint)}
                          <p className="text-xs text-slate-400 font-medium mt-0.5">#{complaint.id?.slice(-8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-sm font-semibold text-slate-800">{complaint.citizen?.name || complaint.citizen || 'N/A'}</p>
                      <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-0.5">
                        <FaMapMarkerAlt size={9} />
                        {formatLocation(complaint.location).slice(0, 25)}{formatLocation(complaint.location).length > 25 ? '...' : ''}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-sm font-semibold text-slate-700">{complaint.category || 'N/A'}</p>
                      <p className="text-xs text-slate-400 font-medium">{complaint.department?.name || 'N/A'}</p>
                    </td>
                    <td className="px-5 py-3.5">{getStatusBadge(complaint.status)}</td>
                    <td className="px-5 py-3.5">{getPriorityBadge(complaint.priority)}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <Link to={`/admin/complaints/${complaint.id}`}
                          className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition" title="View">
                          <FaEye size={13} />
                        </Link>
                        <button onClick={() => { setSelectedComplaint(complaint); setShowEditModal(true); }}
                          className="p-2 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100 transition" title="Edit">
                          <FaEdit size={13} />
                        </button>
                        <button onClick={() => confirmDelete(complaint)}
                          className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition" title="Delete">
                          <FaTrash size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Complaint Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl shadow-slate-900/20">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900">Add New Complaint</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition">
                <FaTimes size={18} />
              </button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={newComplaint.title}
                    onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    required
                    rows="3"
                    value={newComplaint.description}
                    onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={newComplaint.category}
                    onChange={(e) => setNewComplaint({ ...newComplaint, category: e.target.value })}
                    placeholder="e.g., garbage, water"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select
                    value={newComplaint.priority}
                    onChange={(e) => setNewComplaint({ ...newComplaint, priority: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Citizen *</label>
                  <select
                    required
                    value={newComplaint.citizenId}
                    onChange={(e) => setNewComplaint({ ...newComplaint, citizenId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select citizen</option>
                    {citizens.map(c => (
                      <option key={c._id} value={c._id}>{c.name} ({c.email})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <select
                    value={newComplaint.departmentId}
                    onChange={(e) => setNewComplaint({ ...newComplaint, departmentId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select department</option>
                    {departments.map(d => (
                      <option key={d._id} value={d._id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={newComplaint.status}
                    onChange={(e) => setNewComplaint({ ...newComplaint, status: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="assigned">Assigned</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location (JSON)</label>
                  <textarea
                    rows="2"
                    value={newComplaint.location}
                    onChange={(e) => setNewComplaint({ ...newComplaint, location: e.target.value })}
                    placeholder='{"area":"G-8","city":"Islamabad"}'
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="mt-5 flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm">
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm shadow-md shadow-blue-500/25">
                  Add Complaint
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedComplaint && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl shadow-slate-900/20">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900">Edit Complaint</h3>
              <button onClick={() => setShowEditModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition">
                <FaTimes size={18} />
              </button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={selectedComplaint.status}
                    onChange={(e) => setSelectedComplaint({ ...selectedComplaint, status: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="assigned">Assigned</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select
                    value={selectedComplaint.priority}
                    onChange={(e) => setSelectedComplaint({ ...selectedComplaint, priority: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                  <input
                    type="text"
                    value={selectedComplaint.assignedTo || ''}
                    onChange={(e) => setSelectedComplaint({ ...selectedComplaint, assignedTo: e.target.value })}
                    placeholder="Officer name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Completion</label>
                  <input
                    type="date"
                    value={selectedComplaint.estimatedCompletion ? new Date(selectedComplaint.estimatedCompletion).toISOString().split('T')[0] : ''}
                    onChange={(e) => setSelectedComplaint({ ...selectedComplaint, estimatedCompletion: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="mt-5 flex gap-3">
                <button type="button" onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm">
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm shadow-md shadow-blue-500/25">
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && complaintToDelete && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl shadow-slate-900/20 text-center">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaExclamationTriangle className="text-red-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Delete Complaint?</h3>
            <p className="text-slate-500 text-sm font-medium mb-6">
              Delete "<strong>{complaintToDelete.title}</strong>"? This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm">
                Cancel
              </button>
              <button onClick={handleDelete}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition font-bold text-sm">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllComplaintsPage;