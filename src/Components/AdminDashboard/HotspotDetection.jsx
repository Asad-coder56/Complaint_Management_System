import React, { useState, useEffect, useRef } from 'react';
import {
  FaMapMarkerAlt,
  FaFire,
  FaChartBar,
  FaFilter,
  FaDownload,
  FaSearch,
  FaExclamationTriangle,
  FaCalendar,
  FaChevronRight,
  FaArrowUp,
  FaArrowDown,
  FaMinus,
  FaTimes,
  FaInfoCircle,
  FaSpinner
} from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAPI } from '../../Components/Context/AuthContext';
import toast from 'react-hot-toast';

const HotspotDetection = () => {
  const { getHotspots } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('month');
  const [searchTerm, setSearchTerm] = useState('');
  const [hotspots, setHotspots] = useState([]);
  const [timeSeriesData, setTimeSeriesData] = useState([]);
  const [categoryDistribution, setCategoryDistribution] = useState([]);
  const [stats, setStats] = useState({ total: 0, highSeverity: 0, totalComplaints: 0, aiConfidence: 0 });
  const [selectedArea, setSelectedArea] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Stable ref so getHotspots doesn't re-trigger the effect on every render
  const getHotspotsRef = useRef(getHotspots);
  useEffect(() => { getHotspotsRef.current = getHotspots; });

  // Fetch data when timeRange changes
  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getHotspotsRef.current(timeRange);
        if (!cancelled && data) {
          setHotspots(data.hotspots || []);
          setTimeSeriesData(data.timeSeriesData || []);
          setCategoryDistribution(data.categoryDistribution || []);
          setStats(data.stats || { total: 0, highSeverity: 0, totalComplaints: 0, aiConfidence: 0 });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          toast.error('Failed to load hotspots');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchData();
    return () => { cancelled = true; };
  }, [timeRange]);

  // Filter hotspots based on search term
  const filteredHotspots = hotspots.filter(h =>
    h.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (h.categories && h.categories.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  // Helper to get trend icon
  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing': return <FaArrowUp className="text-red-500" size={12} />;
      case 'decreasing': return <FaArrowDown className="text-green-500" size={12} />;
      default: return <FaMinus className="text-gray-500" size={12} />;
    }
  };

  // Helper to get severity badge
  const getSeverityBadge = (severity) => {
    const config = {
      high: 'bg-red-50 text-red-700 border-red-200',
      medium: 'bg-amber-50 text-amber-700 border-amber-200',
      low: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
    return (
      <div className={`inline-flex items-center px-2 py-1 rounded-lg ${config[severity]} text-xs font-medium`}>
        <FaExclamationTriangle className="mr-1" size={10} /> {severity}
      </div>
    );
  };

  // Export hotspots as CSV
  const handleExport = () => {
    if (filteredHotspots.length === 0) {
      toast.error('No data to export');
      return;
    }
    const headers = ['Area', 'Complaints', 'Severity', 'Trend', 'Categories', 'Last Updated'];
    const rows = filteredHotspots.map(h => [
      h.area,
      h.complaints,
      h.severity,
      h.trend,
      h.categories?.join(', ') || '',
      h.lastUpdated
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.map(cell => `"${cell}"`).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hotspots_${timeRange}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Export started');
  };

  // Clear filters
  const clearFilters = () => {
    setSearchTerm('');
    setTimeRange('month');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Loading hotspots...</p>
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
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Hotspot Detection</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">AI-powered identification of high-complaint areas</p>
        </div>
        <button onClick={handleExport}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold">
          <FaDownload /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Hotspots', value: stats.total, color: 'blue', icon: <FaMapMarkerAlt /> },
          { label: 'High Severity', value: stats.highSeverity, color: 'red', icon: <FaExclamationTriangle /> },
          { label: 'Total Complaints', value: stats.totalComplaints, color: 'emerald', icon: <FaFire /> },
          { label: 'AI Confidence', value: `${stats.aiConfidence}%`, color: 'purple', icon: <FaChartBar /> },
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
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Time Range</label>
            <select value={timeRange} onChange={e => setTimeRange(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50">
              <option value="week">Last 7 days</option>
              <option value="month">Last 30 days</option>
              <option value="quarter">Last 3 months</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Search Area or Category</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                placeholder="e.g., G-8, Johar Town..."
                className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50 transition-all" />
            </div>
          </div>
          <div className="flex items-end">
            <button onClick={clearFilters}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100 transition text-sm font-semibold text-slate-700">
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Hotspots Grid */}
      {filteredHotspots.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-400 font-medium shadow-sm">
          No hotspots found for the selected criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {filteredHotspots.map((hotspot, idx) => (
            <div key={idx}
              className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:shadow-blue-500/5 hover:border-blue-100 transition-all cursor-pointer group"
              onClick={() => setSelectedArea(hotspot)}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-blue-400" size={13} />
                    <h3 className="font-bold text-slate-900">{hotspot.area}</h3>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xl font-bold text-slate-900">{hotspot.complaints}</span>
                    <span className="text-sm text-slate-500 font-medium">complaints</span>
                    <span className="flex items-center gap-1 text-sm font-medium">
                      {getTrendIcon(hotspot.trend)}
                      <span className="capitalize text-slate-500">{hotspot.trend}</span>
                    </span>
                  </div>
                </div>
                {getSeverityBadge(hotspot.severity)}
              </div>
              {hotspot.categories?.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs text-slate-500 font-semibold mb-1.5">Main categories:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {hotspot.categories.map((cat, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg border border-blue-100">{cat}</span>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex justify-between items-center text-xs text-slate-400 font-medium border-t border-slate-50 pt-3 mt-2">
                <span className="flex items-center gap-1"><FaCalendar size={10} /> Updated: {hotspot.lastUpdated}</span>
                <span className="text-blue-500 font-semibold flex items-center gap-1 group-hover:text-blue-700">Details <FaChevronRight size={9} /></span>
              </div>
            </div>
          ))}
        </div>
      )}

      {timeSeriesData?.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm mb-5">
          <h3 className="text-base font-bold text-slate-900 mb-4">Weekly Trends (Top Areas)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }} />
                {Object.keys(timeSeriesData[0] || {}).filter(key => key !== 'week').map((area, index) => {
                  const colors = ['#EF4444', '#F59E0B', '#3B82F6', '#10B981', '#8B5CF6'];
                  return (
                    <Bar key={area} dataKey={area} fill={colors[index % colors.length]} name={area} radius={[6, 6, 0, 0]} />
                  );
                })}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {selectedArea && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl shadow-slate-900/20">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900">Hotspot Details</h3>
              <button onClick={() => setSelectedArea(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition">
                <FaTimes size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-600" size={15} />
                <span className="font-bold text-slate-900">{selectedArea.area}</span>
                {getSeverityBadge(selectedArea.severity)}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl">
                  <p className="text-xs text-slate-500 font-semibold mb-1">Total Complaints</p>
                  <p className="text-xl font-bold text-slate-900">{selectedArea.complaints}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <p className="text-xs text-slate-500 font-semibold mb-1">Trend</p>
                  <div className="flex items-center gap-1 mt-1">{getTrendIcon(selectedArea.trend)}<span className="capitalize font-bold text-slate-700 text-sm">{selectedArea.trend}</span></div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl col-span-2">
                  <p className="text-xs text-slate-500 font-semibold mb-1">Last Updated</p>
                  <p className="text-sm font-bold text-slate-900">{selectedArea.lastUpdated}</p>
                </div>
              </div>
              {selectedArea.categories?.length > 0 && (
                <div>
                  <p className="text-sm font-bold text-slate-700 mb-2">Main Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedArea.categories.map((cat, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-xl border border-blue-100 text-sm font-semibold">{cat}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button onClick={() => setSelectedArea(null)}
              className="mt-5 w-full px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition font-bold text-sm shadow-md shadow-blue-500/25">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotspotDetection;