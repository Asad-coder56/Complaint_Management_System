import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  FaDownload, FaCalendar, FaFilter, FaChartBar,
  FaChartLine, FaChartPie, FaSpinner, FaTimes
} from 'react-icons/fa';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { useAPI } from '../../Components/Context/AuthContext';
import toast from 'react-hot-toast';

const ReportsAnalytics = () => {
  const { getReports } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState('month');
  const [reportType, setReportType] = useState('overview');
  const [data, setData] = useState({
    complaintTrends: [],
    departmentPerformance: [],
    categoryDistribution: [],
    keyMetrics: {
      totalComplaints: 0,
      resolutionRate: 0,
      avgResolutionTime: '0 days',
      citizenSatisfaction: '0/5.0'
    },
    resolutionTimes: []
  });
  // Stable ref so getReports doesn't re-trigger the effect
  const getReportsRef = useRef(getReports);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#6B7280'];

  useEffect(() => {
    getReportsRef.current = getReports;
  });

  useEffect(() => {
    let cancelled = false;
    const fetchReports = async () => {
      setLoading(true);
      setError(null);
      try {
        const json = await getReportsRef.current(dateRange, reportType);
        if (!cancelled && json) setData(json);
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          toast.error('Failed to load reports');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchReports();
    return () => { cancelled = true; };
  }, [dateRange, reportType]);

  // Export data as CSV
  const handleExport = () => {
    const metrics = [
      ['Metric', 'Value'],
      ['Total Complaints', data.keyMetrics.totalComplaints],
      ['Resolution Rate (%)', data.keyMetrics.resolutionRate],
      ['Avg Resolution Time', data.keyMetrics.avgResolutionTime],
      ['Citizen Satisfaction', data.keyMetrics.citizenSatisfaction]
    ];

    const categories = [
      ['Category', 'Count'],
      ...data.categoryDistribution.map(cat => [cat.name, cat.value])
    ];

    const csvContent = [
      'KEY METRICS',
      ...metrics.map(row => row.join(',')),
      '',
      'CATEGORY DISTRIBUTION',
      ...categories.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reports_${dateRange}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Export started');
  };

  // Clear filters to default
  const clearFilters = () => {
    setDateRange('month');
    setReportType('overview');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Loading reports...</p>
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
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Reports & Analytics</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">Comprehensive insights and performance metrics</p>
        </div>
        <button onClick={handleExport}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition shadow-md shadow-blue-500/25 text-sm font-bold">
          <FaDownload /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Date Range</label>
            <select value={dateRange} onChange={e => setDateRange(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50">
              <option value="week">Last 7 days</option>
              <option value="month">Last 30 days</option>
              <option value="quarter">Last quarter</option>
              <option value="year">Last year</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Report Type</label>
            <select value={reportType} onChange={e => setReportType(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm font-medium text-slate-800 bg-slate-50">
              <option value="overview">Overview</option>
              <option value="department">Department</option>
              <option value="category">Category</option>
              <option value="trends">Trends</option>
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={clearFilters}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100 transition text-sm font-semibold text-slate-700">
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Complaints', value: data.keyMetrics.totalComplaints, color: 'blue' },
          { label: 'Resolution Rate', value: `${data.keyMetrics.resolutionRate}%`, color: 'emerald' },
          { label: 'Avg Resolution', value: data.keyMetrics.avgResolutionTime, color: 'purple' },
          { label: 'Satisfaction', value: data.keyMetrics.citizenSatisfaction, color: 'indigo' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 transition-all">
            <p className={`text-xs font-semibold text-slate-500 mb-1`}>{label}</p>
            <p className={`text-2xl font-bold text-${color}-600`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4">Complaint Trends</h3>
          {data.complaintTrends && data.complaintTrends.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.complaintTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }} />
                  <Line type="monotone" dataKey="complaints" stroke="#3B82F6" name="Total" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="resolved" stroke="#10B981" name="Resolved" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-slate-400 font-medium text-sm">No trend data available</div>
          )}
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4">Category Distribution</h3>
          {data.categoryDistribution && data.categoryDistribution.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data.categoryDistribution} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}>
                    {data.categoryDistribution.map((entry, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-slate-400 font-medium text-sm">No category data</div>
          )}
        </div>
      </div>

      {/* Department Performance */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-4">Department Performance</h3>
        {data.departmentPerformance && data.departmentPerformance.length > 0 ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.departmentPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }} />
                <Bar dataKey="complaints" fill="#3B82F6" name="Total Complaints" radius={[6, 6, 0, 0]} />
                <Bar dataKey="resolved" fill="#10B981" name="Resolved" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-400 font-medium text-sm">No department data</div>
        )}
      </div>
    </div>
  );
};

export default ReportsAnalytics;