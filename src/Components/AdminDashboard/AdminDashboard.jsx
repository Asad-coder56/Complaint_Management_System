import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUsers, FaExclamationTriangle, FaCheckCircle, FaClock,
  FaArrowUp, FaArrowDown, FaChartPie, FaBuilding,
  FaChevronRight, FaSpinner, FaListAlt, FaUserCog, FaChartBar
} from 'react-icons/fa';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { useAPI } from '../../Components/Context/AuthContext';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

const StatCard = ({ label, value, icon, iconBg, iconColor, footer }) => (
  <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-200 group">
    <div className="flex items-start justify-between mb-4">
      <div>
        <p className="text-sm font-semibold text-slate-500">{label}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
      </div>
      <div className={`p-3 ${iconBg} rounded-xl group-hover:scale-110 transition-transform`}>
        <span className={`${iconColor} text-xl`}>{icon}</span>
      </div>
    </div>
    {footer}
  </div>
);

const AdminDashboard = () => {
  const { getAdminDashboard } = useAPI();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0, totalComplaints: 0, resolvedComplaints: 0,
    pendingComplaints: 0, avgResponseTime: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [departmentStats, setDepartmentStats] = useState([]);
  const [complaintStatusData, setComplaintStatusData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAdminDashboard();
        if (data) {
          setSystemStats(data.systemStats);
          setMonthlyData(data.monthlyData || []);
          setDepartmentStats(data.departmentStats || []);
          setComplaintStatusData(data.complaintStatusData || []);
        }
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [getAdminDashboard]);

  const calculatePercentage = (value, total) =>
    total > 0 ? Math.round((value / total) * 100) : 0;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-slate-500 font-medium text-sm">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl">
        <h3 className="text-lg font-bold mb-2">Error Loading Dashboard</h3>
        <p className="text-sm">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-5 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition text-sm font-semibold"
        >
          Retry
        </button>
      </div>
    );
  }

  const resolutionPct = calculatePercentage(systemStats.resolvedComplaints, systemStats.totalComplaints);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">Monitor and manage complaint system performance</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/complaints"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition text-sm font-semibold shadow-sm"
          >
            <FaListAlt className="text-blue-500" /> View All
          </Link>
          <Link
            to="/admin/users"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition text-sm font-semibold shadow-sm"
          >
            <FaUserCog className="text-indigo-500" /> Manage Users
          </Link>
          <Link
            to="/admin/reports"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition text-sm font-bold shadow-md shadow-blue-500/25"
          >
            <FaChartBar /> Reports
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-8">
        <StatCard
          label="Total Users"
          value={systemStats.totalUsers.toLocaleString()}
          icon={<FaUsers />}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
          footer={
            <div className="flex items-center gap-1 text-sm text-emerald-600 font-semibold">
              <FaArrowUp size={11} /> <span>Real-time count</span>
            </div>
          }
        />
        <StatCard
          label="Total Complaints"
          value={systemStats.totalComplaints.toLocaleString()}
          icon={<FaExclamationTriangle />}
          iconBg="bg-orange-50"
          iconColor="text-orange-600"
          footer={
            <div className="flex items-center gap-1 text-sm text-slate-500 font-medium">
              <span>{systemStats.pendingComplaints} pending</span>
            </div>
          }
        />
        <StatCard
          label="Resolved"
          value={systemStats.resolvedComplaints.toLocaleString()}
          icon={<FaCheckCircle />}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
          footer={
            <div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mb-1">
                <div
                  className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-1.5 rounded-full transition-all"
                  style={{ width: `${resolutionPct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 font-medium">{resolutionPct}% resolution rate</p>
            </div>
          }
        />
        <StatCard
          label="Avg. Response Time"
          value={`${systemStats.avgResponseTime} days`}
          icon={<FaClock />}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
          footer={
            <div className="flex items-center gap-1 text-sm text-emerald-600 font-semibold">
              <FaArrowDown size={11} /> <span>Time to resolve</span>
            </div>
          }
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
              <FaChartBar className="text-blue-600 text-sm" />
            </span>
            Complaint Trends (Last 6 Months)
          </h3>
          {monthlyData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-slate-400 font-medium text-sm">
              No data available yet
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }}
                  />
                  <Bar dataKey="complaints" fill="#3B82F6" name="Total" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="resolved" fill="#10B981" name="Resolved" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-purple-50 rounded-lg flex items-center justify-center">
              <FaChartPie className="text-purple-600 text-sm" />
            </span>
            Complaint Status
          </h3>
          {complaintStatusData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-slate-400 font-medium text-sm">
              No data yet
            </div>
          ) : (
            <>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={complaintStatusData}
                      cx="50%" cy="50%"
                      innerRadius={55} outerRadius={75}
                      dataKey="value" labelLine={false}
                    >
                      {complaintStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {complaintStatusData.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      {item.name}
                    </span>
                    <span className="font-bold text-slate-900">
                      {item.value} <span className="text-slate-400 font-medium text-xs">({calculatePercentage(item.value, systemStats.totalComplaints)}%)</span>
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Department Performance */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
              <FaBuilding className="text-indigo-600 text-sm" />
            </span>
            Department Performance
          </h3>
          <Link
            to="/admin/departments"
            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-bold"
          >
            View all <FaChevronRight size={10} />
          </Link>
        </div>
        {departmentStats.length === 0 ? (
          <p className="text-slate-400 text-sm font-medium text-center py-8">No department data available yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departmentStats.map((dept, index) => {
              const pct = calculatePercentage(dept.resolved, dept.complaints);
              return (
                <div key={index} className="border border-slate-100 rounded-xl p-4 hover:shadow-md hover:border-blue-100 transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-slate-800 text-sm truncate max-w-[140px]">{dept.name}</h4>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-lg">
                      {dept.resolved}/{dept.complaints}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-blue-600 h-1.5 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 font-medium">
                    <span>Resolution: {pct}%</span>
                    <span>{dept.avgTime || 'N/A'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;