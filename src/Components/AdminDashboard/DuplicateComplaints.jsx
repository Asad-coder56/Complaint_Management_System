import React, { useState, useEffect, useRef } from 'react';
import {
  FaCopy, FaSearch, FaFilter, FaEye, FaCheckCircle, FaTimesCircle,
  FaTrash, FaExclamationTriangle, FaDownload, FaRobot, FaPercentage,
  FaArrowUp, FaArrowDown, FaPlus, FaTimes, FaSpinner
} from 'react-icons/fa';
import { useAPI } from '../../Components/Context/AuthContext';
import toast from 'react-hot-toast';

const DuplicateComplaints = () => {
  const { getDuplicates, mergeDuplicates, ignoreDuplicates, deleteAdminComplaint } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [duplicateGroups, setDuplicateGroups] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('similarity');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedIds, setSelectedIds] = useState([]);
  const [aiStats, setAiStats] = useState({ totalDetected: 0, accuracy: 0, highConfidence: 0 });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [actionInProgress, setActionInProgress] = useState(false);

  // Stable ref to prevent infinite fetch loops
  const getDuplicatesRef = useRef(getDuplicates);
  useEffect(() => { getDuplicatesRef.current = getDuplicates; });

  // Fetch data on mount
  useEffect(() => {
    let cancelled = false;
    const fetchDuplicates = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getDuplicatesRef.current();
        if (!cancelled && data) {
          setDuplicateGroups(data.duplicates || []);
          setAiStats(data.stats || { totalDetected: 0, accuracy: 0, highConfidence: 0 });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          toast.error('Failed to load duplicates');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchDuplicates();
    return () => { cancelled = true; };
  }, []);

  // Derive confidence from similarity and set default status
  const getConfidenceFromSimilarity = (similarity) => {
    if (similarity >= 90) return 'High';
    if (similarity >= 70) return 'Medium';
    return 'Low';
  };

  // Flatten all duplicate items for easier selection and display
  const allItems = duplicateGroups.flatMap(group =>
    group.similar.map(sim => ({
      id: sim.id,
      title: sim.title,
      similarity: sim.similarity,
      confidence: getConfidenceFromSimilarity(sim.similarity),
      originalId: group.id,
      originalTitle: group.title,
      groupId: group.id,
      status: 'pending' // default; can be updated via API later
    }))
  );

  // Apply filters and search
  const filteredItems = allItems.filter(item => {
    if (filter !== 'all' && item.status !== filter) return false;
    if (searchTerm && !item.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    let aVal, bVal;
    if (sortBy === 'similarity') {
      aVal = a.similarity;
      bVal = b.similarity;
    } else if (sortBy === 'date') {
      // If you have detectionDate in the future, you can add it; otherwise fallback to 0
      aVal = 0;
      bVal = 0;
    } else if (sortBy === 'confidence') {
      const order = { High: 3, Medium: 2, Low: 1 };
      aVal = order[a.confidence] || 0;
      bVal = order[b.confidence] || 0;
    }
    return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
  });

  // Selection handlers
  const handleSelectAll = () => {
    if (selectedIds.length === sortedItems.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(sortedItems.map(item => item.id));
    }
  };

  const handleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Bulk actions
  const handleBulkAction = async (action) => {
    if (selectedIds.length === 0) {
      toast.error('No items selected');
      return;
    }

    let confirmMessage = '';
    if (action === 'merge') confirmMessage = `Merge ${selectedIds.length} duplicate(s) into the original?`;
    else if (action === 'ignore') confirmMessage = `Ignore ${selectedIds.length} duplicate(s)?`;
    else if (action === 'delete') confirmMessage = `Delete ${selectedIds.length} duplicate(s)? This cannot be undone.`;

    if (!window.confirm(confirmMessage)) return;

    setActionInProgress(true);
    try {
      if (action === 'merge') {
        await mergeDuplicates(selectedIds);
        toast.success('Duplicates merged successfully');
      } else if (action === 'ignore') {
        await ignoreDuplicates(selectedIds);
        toast.success('Duplicates ignored');
      } else if (action === 'delete') {
        // Delete one by one (or use bulk delete endpoint if available)
        for (const id of selectedIds) {
          await deleteAdminComplaint(id);
        }
        toast.success('Duplicates deleted');
      }
      // Refresh data
      const data = await getDuplicates();
      setDuplicateGroups(data.duplicates);
      setAiStats(data.stats);
      setSelectedIds([]);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionInProgress(false);
    }
  };

  // Individual action
  const handleSingleAction = async (action, id) => {
    setActionInProgress(true);
    try {
      if (action === 'merge') {
        await mergeDuplicates([id]);
        toast.success('Duplicate merged');
      } else if (action === 'ignore') {
        await ignoreDuplicates([id]);
        toast.success('Duplicate ignored');
      } else if (action === 'delete') {
        await deleteAdminComplaint(id);
        toast.success('Duplicate deleted');
      }
      const data = await getDuplicates();
      setDuplicateGroups(data.duplicates);
      setAiStats(data.stats);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionInProgress(false);
    }
  };

  // Badge helpers
  const getStatusBadge = (status) => {
    const config = {
      pending: 'bg-amber-50 text-amber-700 border-amber-200',
      resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      ignored: 'bg-gray-50 text-gray-700 border-gray-200'
    };
    return <span className={`px-2 py-1 text-xs rounded-lg border ${config[status] || config.pending}`}>{status}</span>;
  };

  const getConfidenceBadge = (conf) => {
    const colors = {
      High: 'bg-red-50 text-red-700',
      Medium: 'bg-amber-50 text-amber-700',
      Low: 'bg-emerald-50 text-emerald-700'
    };
    return <span className={`px-2 py-1 text-xs rounded-lg ${colors[conf] || colors.Medium}`}>{conf}</span>;
  };

  const getSimilarityBar = (similarity) => {
    let color = 'bg-emerald-600';
    if (similarity >= 90) color = 'bg-red-600';
    else if (similarity >= 80) color = 'bg-amber-600';
    return (
      <div className="flex items-center">
        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
          <div className={`h-2 rounded-full ${color}`} style={{ width: `${similarity}%` }} />
        </div>
        <span className="text-sm">{similarity}%</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Loading duplicate data...</p>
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
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Duplicate Detection</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">AI-powered duplicate complaint detection and management</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold">
            <FaPlus size={13} /> Add Manual
          </button>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition text-sm font-bold">
            <FaDownload size={13} /> Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Detected', value: aiStats.totalDetected, color: 'blue', icon: <FaCopy /> },
          { label: 'AI Accuracy', value: `${aiStats.accuracy}%`, color: 'emerald', icon: <FaRobot /> },
          { label: 'High Confidence', value: aiStats.highConfidence, color: 'red', icon: <FaExclamationTriangle /> },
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

      {selectedIds.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <span className="font-bold text-blue-900 mb-2 sm:mb-0 text-sm">{selectedIds.length} item(s) selected</span>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => handleBulkAction('merge')} disabled={actionInProgress}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition text-sm font-bold disabled:opacity-50">Merge</button>
            <button onClick={() => handleBulkAction('ignore')} disabled={actionInProgress}
              className="px-4 py-2 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition text-sm font-bold disabled:opacity-50">Ignore</button>
            <button onClick={() => setShowDeleteModal(true)} disabled={actionInProgress}
              className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition text-sm font-bold disabled:opacity-50">Delete</button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Search by ID</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                placeholder="Complaint ID..."
                className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50 transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status</label>
            <select value={filter} onChange={e => setFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
              <option value="ignored">Ignored</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Sort By</label>
            <div className="flex gap-2">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50">
                <option value="similarity">Similarity</option>
                <option value="date">Date</option>
                <option value="confidence">Confidence</option>
              </select>
              <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-3 py-2.5 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100 transition text-slate-600">
                {sortOrder === 'asc' ? <FaArrowUp size={13} /> : <FaArrowDown size={13} />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Actions</label>
            <button onClick={() => { setFilter('all'); setSearchTerm(''); setSortBy('similarity'); setSortOrder('desc'); setSelectedIds([]); }}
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
                <th className="px-5 py-3.5 w-10">
                  <input type="checkbox" checked={selectedIds.length === sortedItems.length && sortedItems.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                </th>
                {['Duplicate', 'Original', 'Similarity', 'Confidence', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {sortedItems.length === 0 ? (
                <tr><td colSpan="7" className="px-5 py-12 text-center text-slate-400 font-medium">No duplicate complaints found.</td></tr>
              ) : (
                sortedItems.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-5 py-3.5">
                      <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => handleSelect(item.id)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900 text-sm">{item.id?.slice(-10)}</p>
                      <p className="text-xs text-slate-400 font-medium truncate max-w-[160px]">{item.title}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900 text-sm">{item.originalId?.slice(-10)}</p>
                      <p className="text-xs text-slate-400 font-medium truncate max-w-[160px]">{item.originalTitle}</p>
                    </td>
                    <td className="px-5 py-3.5">{getSimilarityBar(item.similarity)}</td>
                    <td className="px-5 py-3.5">{getConfidenceBadge(item.confidence)}</td>
                    <td className="px-5 py-3.5">{getStatusBadge(item.status)}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => handleSingleAction('merge', item.id)} disabled={actionInProgress}
                          className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition disabled:opacity-50" title="Merge">
                          <FaCopy size={13} />
                        </button>
                        <button onClick={() => handleSingleAction('ignore', item.id)} disabled={actionInProgress}
                          className="p-2 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100 transition disabled:opacity-50" title="Ignore">
                          <FaTimesCircle size={13} />
                        </button>
                        <button onClick={() => { setSelectedIds([item.id]); setShowDeleteModal(true); }} disabled={actionInProgress}
                          className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition disabled:opacity-50" title="Delete">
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

      {/* Add Manual Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl shadow-slate-900/20">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900">Add Manual Duplicate</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition">
                <FaTimes size={18} />
              </button>
            </div>
            <p className="text-slate-500 text-sm mb-5 font-medium">This feature is coming soon. You will be able to manually mark complaints as duplicates.</p>
            <button onClick={() => setShowAddModal(false)}
              className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm shadow-md shadow-blue-500/25">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl shadow-slate-900/20 text-center">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaExclamationTriangle className="text-red-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Delete Duplicates?</h3>
            <p className="text-slate-500 text-sm font-medium mb-6">
              Delete {selectedIds.length} selected duplicate(s)? This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition font-semibold text-sm">Cancel</button>
              <button onClick={async () => { setShowDeleteModal(false); await handleBulkAction('delete'); }}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition font-bold text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DuplicateComplaints;