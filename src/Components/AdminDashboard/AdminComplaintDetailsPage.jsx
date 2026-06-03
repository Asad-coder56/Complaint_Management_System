import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft, FaExclamationTriangle, FaClock, FaCheckCircle,
  FaMapMarkerAlt, FaBuilding, FaUser, FaPaperclip,
  FaRobot, FaBrain, FaSyncAlt, FaSpinner,
  FaEdit, FaSave, FaTimes, FaEnvelope, FaPhone, FaTag, FaCalendarAlt
} from 'react-icons/fa';
import { AIStatusBadge } from '../AIIntegration';
import { useAPI } from '../../Components/Context/AuthContext';
import toast from 'react-hot-toast';

const AdminComplaintDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAdminComplaintById, updateAdminComplaint, getAllDepartments } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [complaint, setComplaint] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState({
    status: '',
    priority: '',
    department: '',
    assignedTo: '',
    estimatedCompletion: ''
  });

  useEffect(() => {
    if (!id) { setError('No complaint ID provided'); setLoading(false); return; }
    const fetchData = async () => {
      try {
        const complaintData = await getAdminComplaintById(id);
        complaintData.id = complaintData._id;
        complaintData.submittedDate = new Date(complaintData.createdAt).toLocaleDateString();
        complaintData.submittedTime = new Date(complaintData.createdAt).toLocaleTimeString();
        complaintData.lastUpdated = new Date(complaintData.updatedAt).toLocaleDateString();
        complaintData.departmentName = complaintData.department?.name || 'N/A';
        complaintData.assignedOfficer = complaintData.assignedTo || 'Unassigned';
        setComplaint(complaintData);
        setEditForm({
          status: complaintData.status,
          priority: complaintData.priority,
          department: complaintData.department?._id || '',
          assignedTo: complaintData.assignedTo || '',
          estimatedCompletion: complaintData.estimatedCompletion
            ? new Date(complaintData.estimatedCompletion).toISOString().split('T')[0] : ''
        });
        const deptData = await getAllDepartments();
        setDepartments(deptData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, getAdminComplaintById, getAllDepartments]);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await updateAdminComplaint(id, editForm);
      toast.success('Complaint updated successfully');
      setIsEditing(false);
      const updated = await getAdminComplaintById(id);
      updated.id = updated._id;
      updated.submittedDate = new Date(updated.createdAt).toLocaleDateString();
      updated.submittedTime = new Date(updated.createdAt).toLocaleTimeString();
      updated.lastUpdated = new Date(updated.updatedAt).toLocaleDateString();
      updated.departmentName = updated.department?.name || 'N/A';
      updated.assignedOfficer = updated.assignedTo || 'Unassigned';
      setComplaint(updated);
    } catch (err) {
      toast.error(err.message || 'Failed to update complaint');
    } finally {
      setSaving(false);
    }
  };

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'assigned', label: 'Assigned' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' }
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Loading complaint details...</p>
      </div>
    );
  }

  if (error || !complaint) {
    return (
      <div className="max-w-xl mx-auto mt-12 p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-center">
        <FaExclamationTriangle className="mx-auto mb-3 text-red-500" size={32} />
        <h3 className="text-lg font-bold mb-2">Error Loading Complaint</h3>
        <p className="text-sm mb-4">{error || 'Complaint not found'}</p>
        <button onClick={() => navigate(-1)}
          className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm">
          Go Back
        </button>
      </div>
    );
  }

  const statusConfig = {
    pending: { color: 'bg-amber-50 text-amber-700 border-amber-200', icon: <FaClock size={11} />, label: 'Pending' },
    processing: { color: 'bg-blue-50 text-blue-700 border-blue-200', icon: <FaSyncAlt className="animate-spin" size={11} />, label: 'Processing' },
    assigned: { color: 'bg-purple-50 text-purple-700 border-purple-200', icon: <FaUser size={11} />, label: 'Assigned' },
    'in-progress': { color: 'bg-orange-50 text-orange-700 border-orange-200', icon: <FaExclamationTriangle size={11} />, label: 'In Progress' },
    resolved: { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: <FaCheckCircle size={11} />, label: 'Resolved' },
    rejected: { color: 'bg-red-50 text-red-700 border-red-200', icon: <FaTimes size={11} />, label: 'Rejected' }
  };

  const priorityColors = {
    high: 'bg-red-50 text-red-700 border-red-200',
    medium: 'bg-amber-50 text-amber-700 border-amber-200',
    low: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  };

  const currentStatus = statusConfig[complaint.status] || statusConfig.pending;

  return (
    <div className="p-4 md:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)}
            className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition text-slate-600">
            <FaArrowLeft size={14} />
          </button>
          <div>
            <div className="flex items-center flex-wrap gap-2">
              <h1 className="text-2xl font-bold text-slate-900">Complaint Details</h1>
              {complaint.aiData && (
                <AIStatusBadge
                  status={complaint.aiData.status || 'categorized'}
                  confidence={complaint.aiData.confidence}
                  category={complaint.aiData.category}
                />
              )}
            </div>
            <p className="text-slate-500 text-sm font-medium mt-0.5">Admin View — Manage and update complaint</p>
          </div>
        </div>

        <div className="flex gap-2">
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold">
              <FaEdit size={13} /> Edit Complaint
            </button>
          ) : (
            <>
              <button onClick={() => setIsEditing(false)}
                className="px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition text-sm font-semibold">
                Cancel
              </button>
              <button onClick={handleUpdate} disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 transition shadow-md shadow-emerald-500/25 text-sm font-bold disabled:opacity-60">
                {saving ? <FaSpinner className="animate-spin" size={13} /> : <FaSave size={13} />}
                Save Changes
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Left Column (2/3) ── */}
        <div className="lg:col-span-2 space-y-5">

          {/* Main Complaint Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-3">{complaint.title}</h2>
                {!isEditing ? (
                  <div className="flex flex-wrap gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${priorityColors[complaint.priority]}`}>
                      {complaint.priority?.toUpperCase()} Priority
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${currentStatus.color}`}>
                      {currentStatus.icon}
                      {currentStatus.label}
                    </span>
                    {complaint.category && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200">
                        <FaTag size={9} /> {complaint.category}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    <select name="status" value={editForm.status} onChange={handleEditChange}
                      className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-semibold text-slate-800 bg-slate-50">
                      {statusOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <select name="priority" value={editForm.priority} onChange={handleEditChange}
                      className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-semibold text-slate-800 bg-slate-50">
                      {priorityOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
              <div className="mt-4 sm:mt-0 text-right shrink-0">
                <div className="text-xs text-slate-400 font-semibold mb-0.5">Submitted</div>
                <div className="font-semibold text-slate-800 text-sm">{complaint.submittedDate}</div>
                <div className="text-xs text-slate-400 font-medium">{complaint.submittedTime}</div>
              </div>
            </div>

            {/* AI Analysis */}
            {complaint.aiData && (
              <div className="mb-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 border border-blue-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-blue-100 rounded-lg"><FaBrain className="text-blue-600" size={13} /></div>
                  <h3 className="font-bold text-slate-900 text-sm">AI Analysis Summary</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'AI Confidence', value: `${complaint.aiData.confidence}%` },
                    { label: 'Fake Risk', value: complaint.aiData.fakeRisk || 'N/A', colorClass: complaint.aiData.fakeRisk === 'low' ? 'text-emerald-600' : complaint.aiData.fakeRisk === 'medium' ? 'text-amber-600' : 'text-red-600' },
                    { label: 'Hotspot Rank', value: `#${complaint.aiData.hotspotRank || 'N/A'}` },
                    { label: 'Similar Found', value: complaint.aiData.similarComplaints?.length || 0 },
                  ].map(({ label, value, colorClass }) => (
                    <div key={label} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                      <div className="text-xs text-slate-500 font-semibold mb-1">{label}</div>
                      <div className={`font-bold text-base ${colorClass || 'text-slate-900'}`}>{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mb-5">
              <h3 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Description</h3>
              <p className="text-slate-700 bg-slate-50 rounded-xl p-4 text-sm leading-relaxed border border-slate-100">
                {complaint.description}
              </p>
            </div>

            {/* Location */}
            <div className="mb-5">
              <h3 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Location</h3>
              <div className="bg-blue-50/60 rounded-xl p-4 border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-xl mt-0.5 shrink-0">
                    <FaMapMarkerAlt className="text-blue-600" size={13} />
                  </div>
                  <div>
                    <div className="font-semibold text-blue-900 text-sm">
                      {typeof complaint.location === 'object'
                        ? complaint.location.area || complaint.location.address || JSON.stringify(complaint.location)
                        : complaint.location}
                    </div>
                    {complaint.location?.street && <div className="text-blue-800 text-sm mt-0.5">{complaint.location.street}</div>}
                    {complaint.location?.city && <div className="text-blue-700 text-sm mt-0.5">{complaint.location.city}</div>}
                    {complaint.location?.landmark && <div className="text-blue-600 text-xs mt-0.5">📍 {complaint.location.landmark}</div>}
                  </div>
                </div>
              </div>
            </div>

            {/* Attachments */}
            {complaint.attachments?.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Attachments</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {complaint.attachments.map((file, index) => (
                    <div key={index} className="bg-slate-50 border border-slate-100 rounded-xl p-3 hover:bg-slate-100 transition cursor-pointer">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-white rounded-lg border border-slate-200 shrink-0">
                          <FaPaperclip className="text-slate-400" size={12} />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 text-sm">{file.name}</div>
                          <div className="text-xs text-slate-400 font-medium">{file.type} • {file.size}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Status Timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-base font-bold text-slate-900 mb-5">Status Timeline</h3>
            {complaint.updates?.length > 0 ? (
              <div className="space-y-4">
                {complaint.updates.map((update, index) => {
                  const isAI =
                    (update.description && update.description.toLowerCase().includes('ai')) ||
                    (update.by && (
                      (typeof update.by === 'string' && update.by.toLowerCase().includes('ai')) ||
                      (update.by.name && update.by.name.toLowerCase().includes('ai'))
                    ));

                  const dotColor = isAI ? 'bg-gradient-to-br from-blue-500 to-indigo-500' :
                    update.status === 'resolved' ? 'bg-emerald-500' :
                      update.status === 'in-progress' ? 'bg-orange-500' :
                        update.status === 'assigned' ? 'bg-purple-500' : 'bg-blue-500';

                  return (
                    <div key={index} className="relative pl-10">
                      {index < complaint.updates.length - 1 && (
                        <div className="absolute left-[18px] top-6 w-0.5 h-full bg-slate-100" />
                      )}
                      <div className={`absolute left-3 top-2 w-4 h-4 rounded-full border-2 border-white shadow-sm ${dotColor}`} />
                      <div className={`rounded-xl p-4 border text-sm ${isAI ? 'bg-blue-50/50 border-blue-100' : 'bg-slate-50 border-slate-100'}`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${update.status === 'resolved' ? 'bg-emerald-50 text-emerald-700' :
                                update.status === 'in-progress' ? 'bg-orange-50 text-orange-700' :
                                  update.status === 'assigned' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'
                              }`}>
                              {isAI && <FaRobot size={9} />}
                              {update.status}
                            </span>
                            <span className="text-slate-500 text-xs font-medium">
                              by {update.by?.name || update.by || 'System'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 font-medium mt-1 sm:mt-0">
                            {new Date(update.date).toLocaleDateString()} {new Date(update.date).toLocaleTimeString()}
                          </div>
                        </div>
                        <p className="text-slate-700 text-sm">{update.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400 font-medium text-sm">
                No status history yet.
              </div>
            )}
          </div>
        </div>

        {/* ── Right Column (1/3) ── */}
        <div className="space-y-5">

          {/* Assignment Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Assignment</h3>
            {!isEditing ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-50 rounded-xl shrink-0">
                    <FaBuilding className="text-blue-600" size={14} />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{complaint.departmentName}</div>
                    <div className="text-xs text-slate-500 font-medium">Department</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-50 rounded-xl shrink-0">
                    <FaUser className="text-emerald-600" size={14} />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{complaint.assignedOfficer}</div>
                    <div className="text-xs text-slate-500 font-medium">Assigned Officer</div>
                  </div>
                </div>
                {complaint.estimatedCompletion && (
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-purple-50 rounded-xl shrink-0">
                      <FaCalendarAlt className="text-purple-600" size={14} />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">
                        {new Date(complaint.estimatedCompletion).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-slate-500 font-medium">Est. Completion</div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Department</label>
                  <select name="department" value={editForm.department} onChange={handleEditChange}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50">
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept._id} value={dept._id}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Assigned Officer</label>
                  <input type="text" name="assignedTo" value={editForm.assignedTo} onChange={handleEditChange}
                    placeholder="Officer name"
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Est. Completion</label>
                  <input type="date" name="estimatedCompletion" value={editForm.estimatedCompletion} onChange={handleEditChange}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50" />
                </div>
                <button onClick={handleUpdate} disabled={saving}
                  className="w-full mt-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm shadow-md shadow-blue-500/25 disabled:opacity-60">
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
          </div>

          {/* Citizen Info Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Citizen Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 rounded-xl shrink-0">
                  <FaUser className="text-blue-600" size={14} />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{complaint.citizen?.name || 'N/A'}</div>
                  <div className="text-xs text-slate-500 font-medium">Name</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 rounded-xl shrink-0">
                  <FaEnvelope className="text-indigo-600" size={14} />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 text-sm truncate">{complaint.citizen?.email || 'N/A'}</div>
                  <div className="text-xs text-slate-500 font-medium">Email</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-50 rounded-xl shrink-0">
                  <FaPhone className="text-emerald-600" size={14} />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{complaint.citizen?.phone || 'N/A'}</div>
                  <div className="text-xs text-slate-500 font-medium">Phone</div>
                </div>
              </div>
            </div>
          </div>

          {/* Meta Info Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Complaint Meta</h3>
            <div className="space-y-3">
              {[
                { label: 'Submitted', value: `${complaint.submittedDate} ${complaint.submittedTime}` },
                { label: 'Last Updated', value: complaint.lastUpdated },
                { label: 'Category', value: complaint.category || 'N/A' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                  <span className="text-xs text-slate-500 font-semibold">{label}</span>
                  <span className="text-xs font-bold text-slate-800 text-right max-w-[55%]">{value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminComplaintDetailsPage;