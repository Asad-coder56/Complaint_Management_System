import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft, FaExclamationTriangle, FaClock, FaCheckCircle,
  FaMapMarkerAlt, FaBuilding, FaUser, FaPaperclip, FaPrint, FaShareAlt,
  FaRobot, FaBrain, FaChartLine, FaShieldAlt, FaMagic, FaSyncAlt, FaSpinner,
  FaRedoAlt
} from 'react-icons/fa';
import { AIStatusBadge, AIConfidenceMeter } from '../AIIntegration';
import { motion } from 'framer-motion';
import { useAPI } from '../../Components/Context/AuthContext';

const ComplaintDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getComplaintById } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [complaint, setComplaint] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);

  const fetchComplaint = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getComplaintById(id);
      const mapped = {
        ...data, id: data._id, complaintId: data.complaintId,
        submittedDate: new Date(data.createdAt).toLocaleDateString(),
        department: data.department?.name || 'N/A',
        assignedOfficer: data.assignedTo || 'Unassigned',
        location: typeof data.location === 'object' ? data.location : { area: data.location },
        updates: data.updates?.map(u => ({
          ...u, by: u.by?.name || 'System',
          date: new Date(u.date).toLocaleDateString(),
          time: new Date(u.date).toLocaleTimeString(),
        })) || [],
      };
      setComplaint(mapped);
      setAiAnalysis(data.aiData || null);
    } catch (err) {
      setError(err.message || 'Failed to load complaint details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplaint(); }, [id]);

  const statusConfig = {
    pending: { color: 'bg-amber-50 text-amber-700 border-amber-100', icon: <FaClock />, label: 'Pending' },
    processing: { color: 'bg-blue-50 text-blue-700 border-blue-100', icon: <FaSyncAlt className="animate-spin" />, label: 'Processing' },
    assigned: { color: 'bg-purple-50 text-purple-700 border-purple-100', icon: <FaUser />, label: 'Assigned' },
    'in-progress': { color: 'bg-orange-50 text-orange-700 border-orange-100', icon: <FaExclamationTriangle />, label: 'In Progress' },
    resolved: { color: 'bg-emerald-50 text-emerald-700 border-emerald-100', icon: <FaCheckCircle />, label: 'Resolved' }
  };

  const priorityColors = {
    high: 'bg-red-50 text-red-700 border-red-100',
    medium: 'bg-amber-50 text-amber-700 border-amber-100',
    low: 'bg-emerald-50 text-emerald-700 border-emerald-100'
  };

  if (loading) {
    return (
      <div className="p-6 md:p-8 flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Loading complaint details...</p>
        </div>
      </div>
    );
  }

  if (error || !complaint) {
    return (
      <div className="p-6 md:p-8 flex items-center justify-center min-h-[60vh]">
        <div className="bg-white rounded-2xl border border-red-100 p-8 max-w-md text-center shadow-sm">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FaExclamationTriangle className="text-red-500 text-2xl" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Unable to load complaint</h2>
          <p className="text-slate-600 mb-6">{error || 'Complaint not found'}</p>
          <div className="flex justify-center space-x-3">
            <button onClick={() => navigate(-1)} className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 font-medium text-sm">Go Back</button>
            <button onClick={fetchComplaint} className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 text-sm">
              <FaRedoAlt className="mr-2" /> Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4 p-2 rounded-xl hover:bg-slate-100 transition-colors">
            <FaArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-slate-900 mr-3">Complaint Details</h1>
              {aiAnalysis && (
                <AIStatusBadge status={aiAnalysis.status || 'categorized'} confidence={aiAnalysis.confidence} category={aiAnalysis.category} />
              )}
            </div>
            <p className="text-slate-500 font-medium text-sm">Complaint Details</p>
          </div>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center text-sm font-medium"><FaPrint className="mr-2" /> Print</button>
          <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 flex items-center text-sm font-medium"><FaShareAlt className="mr-2" /> Share</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{complaint.title}</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${priorityColors[complaint.priority]}`}>{complaint.priority?.toUpperCase()} Priority</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusConfig[complaint.status]?.color}`}>
                    {statusConfig[complaint.status]?.icon}<span className="ml-1.5">{statusConfig[complaint.status]?.label}</span>
                  </span>
                  {aiAnalysis && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                      <FaRobot className="inline mr-1" /> AI Processed
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-4 sm:mt-0 text-right">
                <div className="text-xs text-slate-400 font-medium">Submitted</div>
                <div className="font-semibold text-slate-900 text-sm">{complaint.submittedDate}</div>
              </div>
            </div>

            {/* AI Analysis Summary */}
            {aiAnalysis && (
              <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
                <div className="flex items-center mb-3">
                  <FaBrain className="text-blue-600 mr-2" />
                  <h3 className="font-semibold text-slate-900 text-sm">AI Analysis Summary</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-white p-3 rounded-xl border border-slate-100"><div className="text-xs text-slate-400">AI Confidence</div><div className="font-bold text-lg text-slate-900">{aiAnalysis.confidence ?? 0}%</div></div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100"><div className="text-xs text-slate-400">Fake Risk</div><div className={`font-bold text-lg ${aiAnalysis.fakeRisk === 'low' ? 'text-emerald-600' : aiAnalysis.fakeRisk === 'medium' ? 'text-amber-600' : 'text-red-600'}`}>{aiAnalysis.fakeRisk || 'N/A'}</div></div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100"><div className="text-xs text-slate-400">Hotspot Rank</div><div className="font-bold text-lg text-slate-900">#{aiAnalysis.hotspotRank || 'N/A'}</div></div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100"><div className="text-xs text-slate-400">Similar Found</div><div className="font-bold text-lg text-slate-900">{aiAnalysis.similarComplaints?.length || 0}</div></div>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-slate-900 mb-3">Description</h3>
              <p className="text-slate-700 bg-slate-50 rounded-xl p-4 text-sm leading-relaxed border border-slate-100">{complaint.description}</p>
            </div>

            {/* Location */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-slate-900 mb-3">Location Details</h3>
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="flex items-start">
                  <FaMapMarkerAlt className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-semibold text-blue-900">{complaint.location.area || complaint.location}</div>
                    {complaint.location.street && <div className="text-blue-800 mt-1">{complaint.location.street}</div>}
                    {complaint.location.city && <div className="text-blue-700 mt-1">{complaint.location.city}</div>}
                    {complaint.location.landmark && <div className="text-blue-600 mt-1">Landmark: {complaint.location.landmark}</div>}
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Evidence */}
            {(complaint.issueImage || complaint.resolutionImage) && (
              <div className="mb-6 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Visual Evidence</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {complaint.issueImage && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Initial Evidence</p>
                      <div className="rounded-xl overflow-hidden border border-white shadow-sm aspect-video">
                        <img src={`${import.meta.env.VITE_API_URL}${complaint.issueImage}`} alt="Incident proof" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                  {complaint.resolutionImage && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider flex items-center gap-1"><FaCheckCircle /> Verified Resolution</p>
                      <div className="rounded-xl overflow-hidden border-2 border-emerald-100 shadow-sm aspect-video">
                        <img src={`${import.meta.env.VITE_API_URL}${complaint.resolutionImage}`} alt="Resolution proof" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Status Timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-6">Status Timeline</h3>
            <div className="space-y-5">
              {complaint.updates?.map((update, index) => (
                <div key={index} className="relative pl-10">
                  <div className={`absolute left-2.5 top-2 w-4 h-4 rounded-full border-4 border-white ${update.by?.includes('AI') ? 'bg-gradient-to-r from-blue-500 to-indigo-500' :
                      update.status === 'resolved' ? 'bg-emerald-500' :
                        update.status === 'in-progress' ? 'bg-orange-500' :
                          update.status === 'assigned' ? 'bg-purple-500' : 'bg-blue-500'
                    }`} />
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${update.status === 'resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            update.status === 'in-progress' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                              update.status === 'assigned' ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-blue-50 text-blue-700 border-blue-100'
                          }`}>
                          {update.by?.includes('AI') && <FaRobot className="mr-1" size={10} />}
                          {update.status}
                        </span>
                        <span className="ml-3 text-sm text-slate-600 font-medium">by {update.by}</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1 sm:mt-0 font-medium">{update.date} {update.time}</div>
                    </div>
                    <p className="text-slate-700 text-sm">{update.description}</p>
                  </div>
                </div>
              ))}
              {complaint.updates?.length === 0 && (
                <p className="text-slate-400 text-center py-4 text-sm">No updates yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Department Info */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-4">Department Information</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <FaBuilding className="w-5 h-5 text-blue-600 mr-3" />
                <div><div className="font-semibold text-slate-900 text-sm">{complaint.department}</div><div className="text-xs text-slate-500">Assigned Department</div></div>
              </div>
              <div className="flex items-center">
                <FaUser className="w-5 h-5 text-emerald-600 mr-3" />
                <div><div className="font-semibold text-slate-900 text-sm">{complaint.assignedOfficer}</div><div className="text-xs text-slate-500">Assigned Officer</div></div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-sm transition-all shadow-md shadow-blue-200">
                Request Follow-up
              </button>
              {complaint.status === 'resolved' ? (
                <Link to={`/citizen/feedback/${complaint.complaintId}`} className="block w-full text-center px-4 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 font-semibold text-sm transition-colors">
                  Provide Feedback
                </Link>
              ) : (
                <button className="w-full px-4 py-3 bg-slate-50 text-slate-700 rounded-xl hover:bg-slate-100 font-medium text-sm border border-slate-100 transition-colors">
                  Escalate Complaint
                </button>
              )}
            </div>
          </div>

          {/* Estimated Completion */}
          {complaint.estimatedCompletion && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 shadow-sm p-6">
              <h3 className="text-sm font-bold text-blue-900 mb-3">Estimated Completion</h3>
              <div className="flex items-center">
                <FaClock className="w-6 h-6 text-blue-600 mr-3" />
                <div>
                  <div className="text-xl font-bold text-blue-900">{new Date(complaint.estimatedCompletion).toLocaleDateString()}</div>
                  <div className="text-xs text-blue-700">AI prediction based on similar cases</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetailsPage;