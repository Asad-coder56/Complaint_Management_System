import React, { useState } from 'react';
import {
  FaSearch, FaSpinner, FaCheckCircle, FaClock, FaExclamationTriangle,
  FaMapMarkerAlt, FaBuilding, FaCalendarAlt, FaUser, FaInfoCircle,
  FaPrint, FaShareAlt, FaRegCopy, FaChevronRight, FaRobot, FaBrain,
  FaChartLine, FaShieldAlt, FaMagic, FaTimesCircle, FaPhone, FaEnvelope,
  FaRedoAlt
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AIStatusBadge } from '../AIIntegration';
import { useAPI } from '../../Components/Context/AuthContext';

const TrackComplaintPage = () => {
  const { trackComplaint } = useAPI();
  const [complaintId, setComplaintId] = useState('');
  const [complaintData, setComplaintData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('timeline');
  const [error, setError] = useState(null);

  const formatLocation = (location) => {
    if (!location) return null;
    if (typeof location === 'string') return location;
    const parts = [];
    if (location.area) parts.push(location.area);
    if (location.street) parts.push(location.street);
    if (location.city) parts.push(location.city);
    if (location.landmark) parts.push(location.landmark);
    return parts.length > 0 ? parts.join(', ') : null;
  };

  const handleTrack = async () => {
    if (!complaintId.trim()) { toast.error('Please enter a complaint ID'); return; }
    setIsLoading(true); setError(null); setComplaintData(null);
    try {
      const data = await trackComplaint(complaintId);
      setComplaintData(data); toast.success('Complaint found!');
    } catch (err) {
      setError(err.message || 'Complaint not found or server error');
      toast.error(err.message || 'Failed to track complaint');
    } finally { setIsLoading(false); }
  };

  const handleCopyId = () => {
    if (complaintData?.id) { navigator.clipboard.writeText(complaintData.id); toast.success('Complaint ID copied!'); }
  };

  const statusConfig = {
    pending: { color: 'bg-amber-50 text-amber-700 border-amber-100', icon: <FaClock />, label: 'Pending Review', progress: 20 },
    processing: { color: 'bg-blue-50 text-blue-700 border-blue-100', icon: <FaSpinner className="animate-spin" />, label: 'AI Processing', progress: 40 },
    assigned: { color: 'bg-purple-50 text-purple-700 border-purple-100', icon: <FaExclamationTriangle />, label: 'Department Assigned', progress: 60 },
    'in-progress': { color: 'bg-orange-50 text-orange-700 border-orange-100', icon: <FaSpinner />, label: 'Work In Progress', progress: 80 },
    resolved: { color: 'bg-emerald-50 text-emerald-700 border-emerald-100', icon: <FaCheckCircle />, label: 'Resolved', progress: 100 }
  };

  const priorityConfig = {
    high: { color: 'bg-red-500', label: 'High Priority' },
    medium: { color: 'bg-amber-500', label: 'Medium Priority' },
    low: { color: 'bg-emerald-500', label: 'Low Priority' }
  };

  const currentStatus = complaintData?.status;
  const statusInfo = statusConfig[currentStatus] || statusConfig.pending;

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Track Complaint with AI</h1>
        <p className="text-slate-500 mt-1 text-sm font-medium">Monitor status and AI-powered insights in real-time</p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm mb-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-4">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Complaint Tracking ID</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" value={complaintId} onChange={(e) => setComplaintId(e.target.value.toUpperCase())}
                onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
                className="pl-10 w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium transition-all"
                placeholder="Enter Complaint ID (e.g., SCMS-12345678)" />
            </div>
            <p className="text-[10px] text-slate-400 mt-1.5"><FaInfoCircle className="inline mr-1" />You can find your Complaint ID in the confirmation email or SMS</p>
          </div>
          <button onClick={handleTrack} disabled={isLoading}
            className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 transition-all text-sm">
            {isLoading ? <span className="flex items-center justify-center"><FaSpinner className="animate-spin mr-2" /> Tracking...</span>
              : <span className="flex items-center justify-center"><FaSearch className="mr-2" /> Track Complaint</span>}
          </button>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-pulse">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50"><div className="h-6 bg-slate-200 rounded w-48 mb-2"></div><div className="h-4 bg-slate-200 rounded w-64"></div></div>
          <div className="p-6 space-y-4"><div className="h-4 bg-slate-200 rounded w-full"></div><div className="h-4 bg-slate-200 rounded w-5/6"></div></div>
        </div>
      )}

      {/* Error */}
      {error && !isLoading && (
        <div className="bg-red-50 border border-red-100 text-red-700 p-5 rounded-2xl mb-6 flex items-center justify-between">
          <div className="flex items-center"><FaExclamationTriangle className="mr-3 text-red-500" /><span className="text-sm font-medium">{error}</span></div>
          <button onClick={handleTrack} className="flex items-center px-3 py-1.5 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 text-sm font-medium"><FaRedoAlt className="mr-2" /> Retry</button>
        </div>
      )}

      {/* Complaint Details */}
      {complaintData && !isLoading && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <div className="flex items-center mb-2">
                  <h2 className="text-lg font-bold text-slate-900 mr-3">{complaintData.title}</h2>
                  {complaintData.id && <button onClick={handleCopyId} className="flex items-center text-slate-500 hover:text-slate-900 text-sm"><FaRegCopy className="mr-1" /><span className="text-xs">Copy ID</span></button>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {complaintData.id && <div className="bg-slate-100 rounded-full px-3 py-1"><p className="text-slate-700 text-xs font-semibold">{complaintData.id}</p></div>}
                  {complaintData.status && <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${statusInfo.color}`}>{statusInfo.icon}<span className="ml-1.5">{statusInfo.label}</span></span>}
                  {complaintData.priority && <div className="flex items-center"><div className={`w-2.5 h-2.5 rounded-full ${priorityConfig[complaintData.priority]?.color || 'bg-slate-400'} mr-1.5`}></div><span className="text-xs font-semibold text-slate-700">{priorityConfig[complaintData.priority]?.label || complaintData.priority}</span></div>}
                  {complaintData.aiData && <AIStatusBadge status={complaintData.aiData.status || 'categorized'} confidence={complaintData.aiData.confidence} category={complaintData.aiData.category} />}
                </div>
              </div>
              <div className="flex gap-2 mt-3 md:mt-0">
                <button className="flex items-center px-3 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 text-sm font-medium"><FaPrint className="mr-2" /> Print</button>
                <button className="flex items-center px-3 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 text-sm font-medium"><FaShareAlt className="mr-2" /> Share</button>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Progress Bar */}
            {complaintData.status && (
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500">Progress</span>
                  <div className="flex items-center">
                    <span className="text-xs font-bold text-slate-700 mr-2">{statusInfo.progress}%</span>
                    {complaintData.aiData?.predictions?.resolutionTime && <span className="text-[10px] text-blue-600 font-medium"><FaRobot className="inline mr-1" />AI estimated: {complaintData.aiData.predictions.resolutionTime}</span>}
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className={`h-2 rounded-full transition-all ${statusInfo.progress < 40 ? 'bg-amber-500' : statusInfo.progress < 70 ? 'bg-blue-500' : statusInfo.progress < 100 ? 'bg-orange-500' : 'bg-emerald-500'}`} style={{ width: `${statusInfo.progress}%` }}></div>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {complaintData.submittedDate && (
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100"><div className="flex items-center mb-1"><FaCalendarAlt className="text-blue-600 mr-2 text-sm" /><div className="text-xs font-semibold text-blue-700">Submitted</div></div><div className="text-base font-bold text-slate-900">{complaintData.submittedDate}</div></div>
              )}
              {complaintData.department && (
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100"><div className="flex items-center mb-1"><FaBuilding className="text-emerald-600 mr-2 text-sm" /><div className="text-xs font-semibold text-emerald-700">Assigned To</div></div><div className="text-base font-bold text-slate-900">{complaintData.department}</div></div>
              )}
              {complaintData.citizenName && (
                <div className="bg-purple-50 rounded-xl p-4 border border-purple-100"><div className="flex items-center mb-1"><FaUser className="text-purple-600 mr-2 text-sm" /><div className="text-xs font-semibold text-purple-700">Citizen</div></div><div className="text-base font-bold text-slate-900">{complaintData.citizenName}</div></div>
              )}
              {complaintData.lastUpdated && (
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-100"><div className="flex items-center mb-1"><FaClock className="text-amber-600 mr-2 text-sm" /><div className="text-xs font-semibold text-amber-700">Last Updated</div></div><div className="text-base font-bold text-slate-900">{complaintData.lastUpdated}</div></div>
              )}
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div className="border-b border-slate-100">
                <nav className="flex -mb-px">
                  <button onClick={() => setActiveTab('timeline')} className={`mr-6 py-3 px-1 border-b-2 font-semibold text-sm ${activeTab === 'timeline' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-700'}`}>Status Timeline</button>
                  {complaintData.aiData && <button onClick={() => setActiveTab('ai-analysis')} className={`mr-6 py-3 px-1 border-b-2 font-semibold text-sm ${activeTab === 'ai-analysis' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-700'}`}><FaRobot className="inline mr-1" />AI Analysis</button>}
                  <button onClick={() => setActiveTab('details')} className={`py-3 px-1 border-b-2 font-semibold text-sm ${activeTab === 'details' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-700'}`}>Complete Details</button>
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            <div className="mb-8">
              {activeTab === 'timeline' && (
                <div className="space-y-5">
                  {complaintData.updates && complaintData.updates.length > 0 ? (
                    complaintData.updates.map((update, index) => (
                      <div key={index} className="relative pl-10">
                        <div className={`absolute left-0 top-2 w-7 h-7 rounded-lg flex items-center justify-center ${update.ai ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white' : update.status === 'resolved' ? 'bg-emerald-50 text-emerald-600' : update.status === 'in-progress' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                          {update.ai ? <FaRobot className="text-xs" /> : update.status === 'resolved' ? <FaCheckCircle className="text-xs" /> : <FaClock className="text-xs" />}
                        </div>
                        <div className={`bg-slate-50 rounded-xl p-4 border ${update.ai ? 'border-blue-100 bg-blue-50/30' : 'border-slate-100'}`}>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                            <div className="flex items-center">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${update.ai ? 'bg-blue-50 text-blue-700 border-blue-100' : update.status === 'resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-50 text-slate-700 border-slate-100'}`}>
                                {update.ai && <FaRobot className="mr-1" size={10} />}{update.status}
                              </span>
                              <span className="ml-3 text-xs font-medium text-slate-600">{update.officer || update.by?.name}</span>
                            </div>
                            <div className="text-xs text-slate-400 mt-1 sm:mt-0">{update.date} {update.time && `• ${update.time}`}</div>
                          </div>
                          <p className="text-slate-700 text-sm">{update.description}</p>
                          {update.ai && <div className="mt-2 text-[10px] text-blue-600 font-medium"><FaMagic className="inline mr-1" />AI-Powered Update</div>}
                        </div>
                      </div>
                    ))
                  ) : <p className="text-slate-400 text-center py-4 text-sm">No updates yet.</p>}
                </div>
              )}

              {activeTab === 'ai-analysis' && complaintData.aiData && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                    <div className="flex items-center mb-5">
                      <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mr-3 shadow-md shadow-blue-500/20"><FaRobot className="text-white text-sm" /></div>
                      <div><h3 className="text-sm font-bold text-slate-900">AI Analysis Summary</h3><p className="text-xs text-slate-500">Powered by machine learning models</p></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                      {complaintData.aiData.confidence !== undefined && <div className="bg-white p-4 rounded-xl border border-slate-100"><div className="text-xs text-slate-400 mb-1">AI Confidence</div><div className="text-xl font-bold text-slate-900">{complaintData.aiData.confidence}%</div><div className="mt-2 w-full bg-slate-100 rounded-full h-1.5"><div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${complaintData.aiData.confidence}%` }}></div></div></div>}
                      {complaintData.aiData.fakeRisk && <div className="bg-white p-4 rounded-xl border border-slate-100"><div className="text-xs text-slate-400 mb-1">Fake Risk</div><div className={`text-xl font-bold ${complaintData.aiData.fakeRisk === 'low' ? 'text-emerald-600' : complaintData.aiData.fakeRisk === 'medium' ? 'text-amber-600' : 'text-red-600'}`}>{complaintData.aiData.fakeRisk}</div></div>}
                      {complaintData.aiData.hotspotRank && <div className="bg-white p-4 rounded-xl border border-slate-100"><div className="text-xs text-slate-400 mb-1">Hotspot Rank</div><div className="text-xl font-bold text-slate-900">#{complaintData.aiData.hotspotRank}</div></div>}
                      {complaintData.aiData.processingTime && <div className="bg-white p-4 rounded-xl border border-slate-100"><div className="text-xs text-slate-400 mb-1">Processing Time</div><div className="text-xl font-bold text-slate-900">{complaintData.aiData.processingTime}</div></div>}
                    </div>
                  </div>
                  {complaintData.aiData.similarComplaints?.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-100 p-6">
                      <h3 className="text-sm font-bold text-slate-900 mb-4">Similar Complaints (AI Detected)</h3>
                      <div className="space-y-3">
                        {complaintData.aiData.similarComplaints.map((complaint, index) => (
                          <div key={index} className="border border-slate-100 rounded-xl p-4 hover:bg-slate-50 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                              <Link to={`/citizen/complaints/${complaint.id}`} className="text-sm font-semibold text-blue-600 hover:text-blue-800">{complaint.title}</Link>
                              {complaint.status && <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${complaint.status === 'resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-blue-50 text-blue-700 border-blue-100'}`}>{complaint.status}</span>}
                            </div>
                            {complaint.similarity && <div className="text-xs text-slate-500 font-medium"><FaChartLine className="inline mr-1" />{complaint.similarity}% similarity match</div>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'details' && (
                <div className="space-y-5">
                  {complaintData.description && <div className="bg-slate-50 rounded-xl p-4 border border-slate-100"><h3 className="text-sm font-bold text-slate-900 mb-2">Description</h3><p className="text-slate-700 text-sm">{complaintData.description}</p></div>}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {formatLocation(complaintData.location) && <div className="bg-blue-50 rounded-xl p-4 border border-blue-100"><h3 className="text-sm font-bold text-slate-900 mb-2">Location Details</h3><p className="text-slate-700 text-sm">{formatLocation(complaintData.location)}</p></div>}
                    {(complaintData.departmentContact || complaintData.departmentEmail) && (
                      <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100"><h3 className="text-sm font-bold text-slate-900 mb-2">Contact Information</h3>
                        {complaintData.departmentContact && <div className="flex items-center text-sm mb-1"><FaPhone className="text-slate-400 mr-2 text-xs" />{complaintData.departmentContact}</div>}
                        {complaintData.departmentEmail && <div className="flex items-center text-sm"><FaEnvelope className="text-slate-400 mr-2 text-xs" />{complaintData.departmentEmail}</div>}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(complaintData.departmentContact || complaintData.departmentEmail) && (
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                  <h3 className="text-sm font-bold text-blue-900 mb-3">Need Help?</h3>
                  {complaintData.departmentContact && <div className="flex items-center mb-3 text-sm"><FaPhone className="text-blue-600 mr-2" /><span>{complaintData.departmentContact}</span></div>}
                  <button className="w-full mt-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 text-sm"><FaPhone className="inline mr-2" />Contact Now</button>
                </div>
              )}
              {complaintData.aiData && (
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
                  <div className="flex items-center mb-4"><FaRobot className="text-indigo-600 mr-2" /><h3 className="text-sm font-bold text-indigo-900">AI Next Steps</h3></div>
                  <ul className="space-y-2 text-sm">
                    {['AI will continue monitoring similar complaints', "You'll receive AI-powered updates", 'Department will be notified via AI alerts'].map((step, i) => (
                      <li key={i} className="flex items-center"><FaChevronRight className="text-indigo-400 mr-2 text-xs" /><span className="text-slate-700">{step}</span></li>
                    ))}
                  </ul>
                  {complaintData.aiData.predictions && (
                    <div className="mt-4 p-3 bg-white/50 rounded-xl border border-white"><div className="text-xs font-bold text-slate-800">AI Prediction</div><div className="text-xs text-slate-600">{complaintData.aiData.predictions.resolutionTime} with {complaintData.aiData.predictions.confidence}% confidence</div></div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Help Section */}
      {!complaintData && !isLoading && !error && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">AI-Powered Complaint Tracking</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: 'AI Analysis', desc: 'Every complaint is analyzed by AI for categorization, duplicates, and risk assessment.', gradient: 'from-blue-50 to-indigo-50', iconGradient: 'from-blue-500 to-indigo-500', textColor: 'text-blue-700', titleColor: 'text-blue-900', icon: FaRobot },
              { title: 'Predictive Updates', desc: 'AI predicts resolution times based on historical data and current workload.', gradient: 'from-emerald-50 to-teal-50', iconGradient: 'from-emerald-500 to-teal-500', textColor: 'text-emerald-700', titleColor: 'text-emerald-900', icon: FaChartLine },
              { title: '24/7 AI Support', desc: 'Need help? AI assistant available 24/7.', gradient: 'from-purple-50 to-pink-50', iconGradient: 'from-purple-500 to-pink-500', textColor: 'text-purple-700', titleColor: 'text-purple-900', icon: FaPhone },
            ].map((card, i) => (
              <div key={i} className={`bg-gradient-to-r ${card.gradient} rounded-2xl p-6 border border-slate-100`}>
                <div className={`w-9 h-9 bg-gradient-to-br ${card.iconGradient} rounded-xl flex items-center justify-center mb-4 shadow-md`}><card.icon className="text-white text-sm" /></div>
                <h4 className={`font-bold ${card.titleColor} mb-2 text-sm`}>{card.title}</h4>
                <p className={`${card.textColor} text-xs leading-relaxed`}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackComplaintPage;