import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft, FaExclamationTriangle, FaClock, FaCheckCircle,
  FaMapMarkerAlt, FaBuilding, FaUser, FaPaperclip,
  FaSpinner, FaEdit, FaSave, FaTimes, FaEnvelope, FaPhone,
  FaTag, FaCalendarAlt, FaComments, FaCheck, FaMagic,
  FaCloudUploadAlt, FaSyncAlt
} from 'react-icons/fa';
import { useAPI } from '../../Components/Context/AuthContext';
import toast from 'react-hot-toast';

const StaffComplaintManagement = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    getStaffComplaintById,
    updateStaffComplaint,
    addComment,
    escalateStaffComplaint,
    acceptStaffComplaint,
    rejectStaffComplaint,
    getAISuggestion
  } = useAPI();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [complaint, setComplaint] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [updateForm, setUpdateForm] = useState({
    status: '',
    assignedTo: '',
    notes: '',
    estimatedCompletion: '',
    resolutionImage: null
  });

  const fetchComplaint = async () => {
    try {
      const data = await getStaffComplaintById(id);
      data.id = data._id;
      data.submittedDate = new Date(data.createdAt).toLocaleDateString();
      data.submittedTime = new Date(data.createdAt).toLocaleTimeString();
      data.lastUpdated = new Date(data.updatedAt).toLocaleDateString();
      data.departmentName = data.department?.name || 'N/A';
      data.assignedOfficer = data.assignedTo || 'Unassigned';
      setComplaint(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  const handleAddComment = async () => {
    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }
    try {
      const updated = await addComment(id, newComment);
      setComplaint(updated);
      setNewComment('');
      toast.success('Comment added');
      fetchComplaint();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleStatusUpdate = async () => {
    setActionLoading(true);
    try {
      const submitData = new FormData();
      if (updateForm.status) submitData.append('status', updateForm.status);
      if (updateForm.assignedTo) submitData.append('assignedTo', updateForm.assignedTo);
      if (updateForm.notes) submitData.append('notes', updateForm.notes);
      if (updateForm.estimatedCompletion) submitData.append('estimatedCompletion', updateForm.estimatedCompletion);
      if (updateForm.resolutionImage) submitData.append('resolutionImage', updateForm.resolutionImage);

      let updated;
      if (updateForm.status === 'resolved') {
        const { resolveStaffComplaint } = useAPI();
        updated = await resolveStaffComplaint(id, submitData);
      } else {
        updated = await updateStaffComplaint(id, updateForm);
      }

      setComplaint(updated.complaint || updated);
      setShowUpdateModal(false);
      setUpdateForm({ status: '', assignedTo: '', notes: '', estimatedCompletion: '', resolutionImage: null });
      toast.success('Status updated');
      fetchComplaint();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleAccept = async () => {
    setActionLoading(true);
    try {
      await acceptStaffComplaint(id, "Accepted by staff.");
      toast.success('Complaint status: In Progress');
      fetchComplaint();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a reason");
      return;
    }
    setActionLoading(true);
    try {
      await rejectStaffComplaint(id, rejectReason);
      toast.success('Complaint Rejected');
      setShowRejectModal(false);
      fetchComplaint();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleAISuggestInput = async () => {
    setIsSuggesting(true);
    try {
      const data = await getAISuggestion(id);
      if (data && data.suggestion) {
        setUpdateForm(prev => ({ ...prev, notes: data.suggestion }));
        toast.success("AI Draft generated!");
      }
    } catch (err) {
      toast.error("Could not fetch AI suggestion");
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleEscalate = async () => {
    if (window.confirm('Escalate this complaint to higher authority?')) {
      try {
        const updated = await escalateStaffComplaint(id);
        setComplaint(updated);
        toast.success('Complaint escalated');
      } catch (err) {
        toast.error(err.message);
      }
    }
  };

  const statusConfig = {
    pending: { color: 'bg-amber-50 text-amber-700 border-amber-200', icon: <FaClock size={11} />, label: 'Pending' },
    processing: { color: 'bg-blue-50 text-blue-700 border-blue-200', icon: <FaSyncAlt className="animate-spin" size={11} />, label: 'Processing' },
    assigned: { color: 'bg-purple-50 text-purple-700 border-purple-200', icon: <FaUser size={11} />, label: 'Assigned' },
    'in-progress': { color: 'bg-orange-50 text-orange-700 border-orange-200', icon: <FaExclamationTriangle size={11} />, label: 'In Progress' },
    resolved: { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: <FaCheckCircle size={11} />, label: 'Resolved' },
    rejected: { color: 'bg-red-50 text-red-700 border-red-200', icon: <FaTimes size={11} />, label: 'Rejected' },
    escalated: { color: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: <FaExclamationTriangle size={11} />, label: 'Escalated' }
  };

  const priorityColors = {
    high: 'bg-red-50 text-red-700 border-red-200',
    medium: 'bg-amber-50 text-amber-700 border-amber-200',
    low: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  };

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
              <h1 className="text-2xl font-bold text-slate-900">Case Overview</h1>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${currentStatus.color}`}>
                {currentStatus.icon}
                {currentStatus.label}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium mt-0.5">
              Staff View — ID: {complaint.complaintId || complaint._id}
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {complaint.status === 'pending' && (
            <>
              <button
                onClick={handleAccept}
                disabled={actionLoading}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 transition shadow-md shadow-emerald-500/25 text-sm font-bold disabled:opacity-60"
              >
                {actionLoading ? <FaSpinner className="animate-spin" size={13} /> : <FaCheck size={13} />}
                Accept Case
              </button>
              <button
                onClick={() => setShowRejectModal(true)}
                disabled={actionLoading}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-xl hover:from-red-700 hover:to-rose-700 transition shadow-md shadow-red-500/25 text-sm font-bold disabled:opacity-60"
              >
                <FaTimes size={13} /> Reject
              </button>
            </>
          )}
          <button
            onClick={() => setShowUpdateModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold"
          >
            <FaEdit size={13} /> Update Status
          </button>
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
              </div>
              <div className="mt-4 sm:mt-0 text-right shrink-0">
                <div className="text-xs text-slate-400 font-semibold mb-0.5">Submitted</div>
                <div className="font-semibold text-slate-800 text-sm">{complaint.submittedDate}</div>
                <div className="text-xs text-slate-400 font-medium">{complaint.submittedTime}</div>
              </div>
            </div>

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

            {/* Attachments / Evidence Inline */}
            {(complaint.issueImage || complaint.resolutionImage) && (
              <div className="mb-5">
                <h3 className="text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Evidence</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {complaint.issueImage && (
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                      <p className="text-xs font-semibold text-slate-500 mb-2">Initial Proof</p>
                      <div className="rounded-lg overflow-hidden border border-slate-200">
                        <img
                          src={`${import.meta.env.VITE_API_URL}${complaint.issueImage}`}
                          alt="Incident Proof"
                          className="w-full object-cover hover:scale-105 transition-all duration-500"
                        />
                      </div>
                    </div>
                  )}
                  {complaint.resolutionImage && (
                    <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-3">
                      <p className="text-xs font-semibold text-emerald-600 mb-2">Resolution Proof</p>
                      <div className="rounded-lg overflow-hidden border border-emerald-200">
                        <img
                          src={`${import.meta.env.VITE_API_URL}${complaint.resolutionImage}`}
                          alt="Resolution Proof"
                          className="w-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {!complaint.issueImage && !complaint.resolutionImage && complaint.attachments?.length > 0 && (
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

          {/* Status Timeline & Internal Discussion */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-base font-bold text-slate-900">Status Timeline & Discussion</h3>
              <span className="text-xs font-bold bg-blue-50 px-3 py-1 rounded-lg text-blue-600">STAFF ONLY</span>
            </div>
            {complaint.updates?.length > 0 ? (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                {complaint.updates.map((update, index) => {
                  const dotColor = update.status === 'resolved' ? 'bg-emerald-500' :
                    update.status === 'in-progress' ? 'bg-orange-500' :
                      update.status === 'assigned' ? 'bg-purple-500' : 'bg-blue-500';

                  return (
                    <div key={index} className="relative pl-10">
                      {index < complaint.updates.length - 1 && (
                        <div className="absolute left-[18px] top-6 w-0.5 h-full bg-slate-100" />
                      )}
                      <div className={`absolute left-3 top-2 w-4 h-4 rounded-full border-2 border-white shadow-sm ${dotColor}`} />
                      <div className="rounded-xl p-4 border bg-slate-50 border-slate-100 text-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${update.status === 'resolved' ? 'bg-emerald-50 text-emerald-700' :
                                update.status === 'in-progress' ? 'bg-orange-50 text-orange-700' :
                                  update.status === 'assigned' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'
                              }`}>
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

            {/* Internal Notes */}
            {complaint.internalNotes?.length > 0 && (
              <div className="mt-5 pt-5 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-700 mb-3">Internal Notes</h4>
                <div className="space-y-3">
                  {complaint.internalNotes.map((note, i) => (
                    <div key={i} className="bg-amber-50/30 rounded-xl p-4 border border-amber-100/50">
                      <div className="flex justify-between items-start mb-1.5">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-bold">
                            <FaMagic size={10} />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900">{note.by?.name || 'Staff Note'}</p>
                            <p className="text-[10px] font-semibold text-amber-500 uppercase">Private Note</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 font-medium">{new Date(note.date).toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-slate-600 font-medium pl-9 italic">{note.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Comment Input */}
            <div className="mt-5 pt-5 border-t border-slate-100 flex gap-3">
              <input
                type="text"
                placeholder="Add an internal note or comment..."
                className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 transition-all"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
              />
              <button
                onClick={handleAddComment}
                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold"
              >
                <FaComments size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Right Column (1/3) ── */}
        <div className="space-y-5">

          {/* Assignment Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Management Panel</h3>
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
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <button onClick={() => setShowUpdateModal(true)}
                  className="w-full py-2.5 px-4 border border-slate-200 text-slate-700 rounded-xl hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition text-sm font-semibold">
                  Modify Parameters
                </button>
                <button onClick={handleEscalate}
                  className="w-full py-2.5 px-4 border border-red-100 text-red-600 rounded-xl hover:bg-red-50 hover:border-red-200 transition text-sm font-semibold">
                  Escalate Case
                </button>
              </div>
            </div>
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

      {/* Update Modal */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl shadow-slate-900/20">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900">Update Complaint Status</h3>
              <button onClick={() => setShowUpdateModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition">
                <FaTimes size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Status</label>
                <select
                  value={updateForm.status}
                  onChange={(e) => setUpdateForm({ ...updateForm, status: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-semibold text-slate-800 bg-slate-50"
                >
                  <option value="">Keep Current</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Assigned Officer</label>
                <input
                  type="text"
                  placeholder="Officer name"
                  value={updateForm.assignedTo}
                  onChange={(e) => setUpdateForm({ ...updateForm, assignedTo: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Est. Completion</label>
                <input
                  type="date"
                  value={updateForm.estimatedCompletion}
                  onChange={(e) => setUpdateForm({ ...updateForm, estimatedCompletion: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-700">Resolution Notes</label>
                  <button
                    onClick={handleAISuggestInput}
                    disabled={isSuggesting}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 disabled:opacity-50 transition"
                  >
                    {isSuggesting ? <FaSpinner className="animate-spin" size={10} /> : <FaMagic size={10} />}
                    AI Draft
                  </button>
                </div>
                <textarea
                  placeholder="Details about the actions taken..."
                  value={updateForm.notes}
                  onChange={(e) => setUpdateForm({ ...updateForm, notes: e.target.value })}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50 min-h-[100px]"
                />
              </div>

              {/* Resolution Image Upload */}
              {updateForm.status === 'resolved' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Resolution Proof (Photo)</label>
                  <div className="flex flex-col items-center p-4 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                    {updateForm.resolutionImage ? (
                      <div className="relative group">
                        <img src={URL.createObjectURL(updateForm.resolutionImage)} alt="Resolution" className="h-32 rounded-xl border border-slate-200" />
                        <button onClick={() => setUpdateForm({ ...updateForm, resolutionImage: null })} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 shadow-lg group-hover:scale-110 transition-all">
                          <FaTimes size={10} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <input type="file" id="res-photo" className="hidden" accept="image/*" onChange={(e) => setUpdateForm({ ...updateForm, resolutionImage: e.target.files[0] })} />
                        <label htmlFor="res-photo" className="cursor-pointer flex flex-col items-center">
                          <FaCloudUploadAlt className="text-2xl text-slate-300 mb-1" />
                          <span className="text-xs font-bold text-blue-600">Attach Proof Photo</span>
                        </label>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-3 justify-end mt-6">
              <button onClick={() => setShowUpdateModal(false)}
                className="px-5 py-2.5 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all text-sm">
                Cancel
              </button>
              <button
                onClick={handleStatusUpdate}
                disabled={actionLoading}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 font-bold text-sm disabled:opacity-60 flex items-center gap-2"
              >
                {actionLoading ? <FaSpinner className="animate-spin" size={13} /> : <FaSave size={13} />}
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl shadow-slate-900/20">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <FaExclamationTriangle className="text-rose-600" />
                Reject Complaint
              </h3>
              <button onClick={() => { setShowRejectModal(false); setRejectReason(''); }} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition">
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
                  onClick={() => { setShowRejectModal(false); setRejectReason(''); }}
                  className="px-5 py-2.5 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReject}
                  disabled={actionLoading}
                  className="px-5 py-2.5 bg-rose-600 text-white rounded-xl font-semibold shadow-md shadow-rose-500/25 hover:bg-rose-700 transition-all text-sm flex items-center gap-2 disabled:opacity-60"
                >
                  {actionLoading ? <FaSpinner className="animate-spin" size={13} /> : 'Confirm Rejection'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffComplaintManagement;